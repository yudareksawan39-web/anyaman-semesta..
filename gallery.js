/* ==========================================================================
   Galeri Motif: foto nyata untuk setiap motif.

   Urutan sumber foto:
   1. Foto kurasi dari curated-photos.js (sudah diperiksa pengguna sendiri).
   2. Wikimedia Commons (lisensi terbuka, API resmi, tanpa kunci API).
   3. Jika tidak ada yang cocok, kartu menampilkan statusnya beserta tautan
      pencarian Google Images. Sketsa atau gambar buatan aplikasi tidak pernah
      ditampilkan sebagai foto.

   Berkas ini dimuat sebelum script.js, sehingga hanya berisi definisi fungsi
   dan konstanta. Nilai dari script.js (motifs, safe, $, go, dll.) baru dibaca
   saat fungsi dipanggil.
   ========================================================================== */

const GALLERY_DAY_MS = 24 * 60 * 60 * 1000;
const GALLERY_CACHE_KEY = 'anyamanSemesta_fotoCache_v1';
const GALLERY_CACHE_DAYS_FOUND = 30;
const GALLERY_CACHE_DAYS_MISSING = 1;
const GALLERY_MAX_PARALLEL = 3;

const COMMONS_API = 'https://commons.wikimedia.org/w/api.php';
const COMMONS_EXCLUDED_TITLE = /(logo|map|diagram|icon|flag|coat of arms|poster|book cover)/i;
const COMMONS_IMAGE_MIME = /^image\/(jpeg|png|webp|gif)$/;
const GENERIC_NAME_WORDS = ['motif', 'batik', 'inspirasi', 'warna', 'dan', 'geometri'];

const PHOTO_STATE_BADGE = {
  loading: 'Mencari foto asli…',
  missing: 'Foto belum ditemukan',
  error: 'Gagal memuat foto'
};

const galleryPhotoCache = readPhotoCache();
const galleryPhotoRequests = new Map(); // indeks motif -> Promise permintaan yang sedang berjalan
const galleryBadPhotoUrls = new Set();  // URL foto yang gagal dimuat pada sesi ini
const galleryPhotoSlots = { active: 0, waiting: [] };

/* ---------- Penyimpanan cache lokal ---------- */

function readPhotoCache() {
  try {
    return JSON.parse(localStorage.getItem(GALLERY_CACHE_KEY)) || {};
  } catch {
    return {};
  }
}

function writePhotoCache() {
  try {
    localStorage.setItem(GALLERY_CACHE_KEY, JSON.stringify(galleryPhotoCache));
  } catch {
    // Penyimpanan penuh atau diblokir: cache hanya membantu, tidak wajib.
  }
}

function isFreshCacheEntry(entry) {
  const maxAgeDays = entry.photo ? GALLERY_CACHE_DAYS_FOUND : GALLERY_CACHE_DAYS_MISSING;
  const usable = !entry.photo || !galleryBadPhotoUrls.has(entry.photo.url);
  return usable && Date.now() - entry.at < maxAgeDays * GALLERY_DAY_MS;
}

/* ---------- Teks dan pencocokan nama ---------- */

const plainText = (value = '') => String(value)
  .replace(/<[^>]*>/g, '')
  .replace(/&quot;/g, '"')
  .replace(/&#039;/g, "'")
  .replace(/&amp;/g, '&')
  .trim();

const normalizeForMatch = (value = '') => String(value)
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

// Kata khas dari nama motif, misalnya "Pa’tedong" menjadi ["tedong"].
function distinctiveWords(name) {
  return normalizeForMatch(name)
    .split(' ')
    .filter(word => word.length > 2 && !GENERIC_NAME_WORDS.includes(word));
}

// Judul foto harus memuat hampir semua kata khas agar foto yang hanya mirip tidak ikut terpakai.
function requiredWordMatches(count) {
  return count <= 2 ? count : count - 1;
}

function googleImagesUrl(m) {
  return 'https://www.google.com/search?tbm=isch&q=' +
    encodeURIComponent(`${m.name} batik Indonesia ${m.region || ''}`);
}

/* ---------- Wikimedia Commons ---------- */

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function commonsSearch(query) {
  const url = `${COMMONS_API}?action=query&list=search&srnamespace=6&srlimit=20&format=json&origin=*` +
    `&srsearch=${encodeURIComponent(query)}`;
  const data = await fetchJson(url);
  return data.query?.search || [];
}

async function commonsFileDetails(result) {
  const url = `${COMMONS_API}?action=query&pageids=${result.pageid}&prop=imageinfo` +
    `&iiprop=url|extmetadata|mime&iiurlwidth=900&format=json&origin=*`;
  const data = await fetchJson(url);
  const info = data.query?.pages?.[result.pageid]?.imageinfo?.[0];
  if (!info || !COMMONS_IMAGE_MIME.test(info.mime || '')) return null;

  const meta = info.extmetadata || {};
  return {
    url: info.thumburl || info.url,
    pageUrl: info.descriptionurl,
    title: result.title.replace(/^File:/, ''),
    license: plainText(meta.LicenseShortName?.value) || 'Periksa lisensi di halaman sumber',
    author: plainText(meta.Artist?.value),
    source: 'commons'
  };
}

// Mengembalikan foto pertama yang lolos pencocokan, atau null jika tidak ada.
// Kesalahan jaringan dibiarkan naik agar kartu dapat menawarkan "Coba lagi".
async function commonsPhotoFor(m) {
  const words = distinctiveWords(m.name);
  if (!words.length) return null;

  const needed = requiredWordMatches(words.length);
  const queries = [`"${m.name}"`, `${m.name} batik`, `${m.name} Sulawesi`];

  for (const query of queries) {
    const candidates = (await commonsSearch(query))
      .filter(result => !COMMONS_EXCLUDED_TITLE.test(result.title))
      .map(result => ({
        result,
        hits: words.filter(word => normalizeForMatch(result.title).includes(word)).length
      }))
      .filter(candidate => candidate.hits >= needed)
      .sort((a, b) => b.hits - a.hits)
      .slice(0, 6);

    for (const { result } of candidates) {
      const photo = await commonsFileDetails(result);
      if (photo && !galleryBadPhotoUrls.has(photo.url)) return photo;
    }
  }
  return null;
}

/* ---------- Status foto dan pembantu antrean ---------- */

// Batasi jumlah permintaan bersamaan agar Commons tidak dibanjiri.
function runInPhotoSlot(task) {
  return new Promise((resolve, reject) => {
    const start = () => {
      galleryPhotoSlots.active++;
      Promise.resolve()
        .then(task)
        .then(resolve, reject)
        .finally(() => {
          galleryPhotoSlots.active--;
          const next = galleryPhotoSlots.waiting.shift();
          if (next) next();
        });
    };
    if (galleryPhotoSlots.active < GALLERY_MAX_PARALLEL) start();
    else galleryPhotoSlots.waiting.push(start);
  });
}

function setPhotoState(i, state, photo = null) {
  const m = motifs[i];
  m.photoState = state;
  m.photo = photo;
  m.photoUrl = photo?.url || null; // dibaca oleh Studio Kreasi
  paintMotifCard(i);
  paintMotifModal(i);
}

async function resolveMotifPhoto(i, skipCurated) {
  const m = motifs[i];

  if (!skipCurated) {
    const curated = (window.ANYAMAN_FOTO_KURASI?.[m.name] || []).find(photo => photo?.url);
    if (curated) {
      setPhotoState(i, 'found', { ...curated, source: 'curated' });
      return;
    }
  }

  const cached = galleryPhotoCache[m.name];
  if (cached && isFreshCacheEntry(cached)) {
    if (cached.photo) setPhotoState(i, 'found', cached.photo);
    else setPhotoState(i, 'missing');
    return;
  }

  const photo = await commonsPhotoFor(m);
  galleryPhotoCache[m.name] = { at: Date.now(), photo };
  writePhotoCache();

  if (photo) setPhotoState(i, 'found', photo);
  else setPhotoState(i, 'missing');
}

// Satu pintu untuk meminta foto. Permintaan yang sama tidak dijalankan dua kali.
function requestMotifPhoto(i, { force = false, skipCurated = false } = {}) {
  const m = motifs[i];
  if (!m) return Promise.resolve();

  if (force) {
    delete galleryPhotoCache[m.name];
    writePhotoCache();
    galleryPhotoRequests.delete(i);
  }

  if (!galleryPhotoRequests.has(i)) {
    setPhotoState(i, 'loading');
    const request = runInPhotoSlot(() => resolveMotifPhoto(i, skipCurated))
      .catch(() => {
        galleryPhotoRequests.delete(i);
        setPhotoState(i, 'error');
      });
    galleryPhotoRequests.set(i, request);
  }
  return galleryPhotoRequests.get(i);
}

/* ---------- Tampilan kartu dan modal ---------- */

function badgeText(m) {
  if (m.photoState === 'found') {
    return m.photo.source === 'curated' ? 'Foto kurasi' : 'Foto Wikimedia Commons';
  }
  return PHOTO_STATE_BADGE[m.photoState] || PHOTO_STATE_BADGE.loading;
}

function mediaStateClass(m) {
  if (m.photoState === 'found') return '';
  if (m.photoState === 'error') return 'photo-unavailable is-error';
  if (m.photoState === 'missing') return 'photo-unavailable';
  return 'photo-loading';
}

function mediaHtml(m, i, context) {
  if (m.photoState !== 'found') return '';
  const p = m.photo;
  const attribute = context === 'modal' ? 'data-modal-img' : 'data-motif-img';
  const className = context === 'modal' ? 'motif-modal-image' : '';
  return `<img ${attribute}="${i}" class="${className}" src="${safe(p.url)}" ` +
    `alt="Foto ${safe(m.name)}: ${safe(p.title)}" loading="lazy" decoding="async">`;
}

function modalMediaHtml(m, i) {
  if (m.photoState === 'found') return mediaHtml(m, i, 'modal');
  if (m.photoState === 'error') {
    return `<div class="photo-placeholder"><div>Foto belum dapat dimuat.<br>` +
      `<button type="button" class="btn btn-small" data-retry-photo="${i}">Coba lagi</button></div></div>`;
  }
  const text = m.photoState === 'missing'
    ? 'Belum ada foto yang cocok secara otomatis. Gunakan Google Images untuk mencari.'
    : 'Mencari foto asli…';
  return `<div class="photo-placeholder">${text}</div>`;
}

function creditHtml(m, i) {
  if (m.photoState === 'found') {
    const p = m.photo;
    const title = p.pageUrl
      ? `<a href="${safe(p.pageUrl)}" target="_blank" rel="noopener">${safe(p.title)}</a>`
      : safe(p.title);
    const label = p.source === 'curated' ? 'Foto kurasi' : 'Foto';
    return `${label}: ${title} · ${safe(p.license)}${p.author ? ' · ' + safe(p.author) : ''}`;
  }
  if (m.photoState === 'missing') {
    return 'Belum ada foto yang cocok secara otomatis. Gunakan Google Images untuk mencari, lalu periksa lisensinya.';
  }
  if (m.photoState === 'error') {
    return `Foto belum dapat dimuat. <button type="button" class="btn-link" data-retry-photo="${i}">Coba lagi</button>`;
  }
  return 'Mencari foto asli…';
}

function paintMotifCard(i) {
  const m = motifs[i];
  const media = $(`[data-motif-media="${i}"]`);
  if (!media) return; // kartu belum dirender

  media.className = `motif-image ${mediaStateClass(m)}`.trim();
  media.querySelectorAll('img').forEach(img => img.remove());
  media.insertAdjacentHTML('afterbegin', mediaHtml(m, i, 'card'));
  media.querySelector('.motif-badge').textContent = badgeText(m);
  $(`[data-photo-credit="${i}"]`).innerHTML = creditHtml(m, i);
}

function paintMotifModal(i) {
  const m = motifs[i];
  const media = $(`#modalBody [data-modal-media="${i}"]`);
  if (!media) return; // modal untuk motif ini tidak sedang terbuka

  media.innerHTML = modalMediaHtml(m, i);
  const credit = $(`#modalBody [data-modal-credit="${i}"]`);
  if (credit) credit.innerHTML = creditHtml(m, i);
  const link = $(`#modalBody [data-modal-link="${i}"]`);
  if (link) {
    link.href = m.photo?.pageUrl || googleImagesUrl(m);
    link.textContent = m.photo ? 'Buka halaman foto ↗' : 'Cari di Google Images ↗';
  }
}

function motifCard(m, i) {
  return `<article class="motif-card" data-card-motif="${i}" tabindex="0" aria-label="Baca tentang ${safe(m.name)}">
    <div class="motif-image ${mediaStateClass(m)}" data-motif-media="${i}">${mediaHtml(m, i, 'card')}<span class="motif-badge">${safe(badgeText(m))}</span></div>
    <div class="motif-card-body">
      <h3>${safe(m.name)}</h3>
      <p>${safe(m.description.slice(0, 130))}${m.description.length > 130 ? '…' : ''}</p>
      <div class="inline-actions">
        <a href="${safe(m.source)}" target="_blank" rel="noopener">Sumber & cerita ↗</a>
        <a href="${safe(googleImagesUrl(m))}" target="_blank" rel="noopener">Google Images ↗</a>
        <button type="button" class="btn btn-small" data-studio-motif="${i}">🎨 Studio</button>
      </div>
      <small class="photo-credit" data-photo-credit="${i}">${creditHtml(m, i)}</small>
    </div>
  </article>`;
}

function renderGallery() {
  const page = $('#page-galeri');
  page.innerHTML = `<p class="eyebrow">Galeri budaya Sulawesi Selatan</p>
    <h1 class="page-title">Setiap motif punya cerita.</h1>
    <p class="lead">Galeri ini berfokus pada motif tekstil dan ragam hias Sulawesi Selatan yang menjadi konteks pembelajaran buku Anyaman Semesta. Istilah <i>batik</i> digunakan secara luas sebagaimana dalam buku, mencakup motif kain yang ditenun maupun ragam hias yang dialihkan ke kain. Teknik setiap karya tetap dibedakan dalam keterangannya. Pilih <b>Studio</b> untuk mengeksplorasi bentuk dan transformasinya.</p>
    <div class="gallery-tools">
      <input id="gallerySearch" class="field" placeholder="Cari motif atau daerah…" aria-label="Cari galeri">
      <select id="galleryFilter" class="field" aria-label="Filter kategori">
        <option value="all">Semua motif</option>
        <option>Budaya lokal</option>
        <option>Aksara & identitas</option>
        <option>Sastra & cerita</option>
        <option>Arsitektur & ornamen</option>
        <option>Motif kerbau</option>
        <option>Anyaman & pola</option>
        <option>Pola garis</option>
      </select>
    </div>
    <div class="gallery-grid" id="galleryGrid">${motifs.map(motifCard).join('')}</div>
    <div class="source-note">
      <b>Tentang foto dan sumber:</b> Foto diambil dari foto kurasi (jika sudah diisi) atau Wikimedia Commons, dengan pencocokan nama yang ketat. Pencocokan judul bukan bukti keaslian budaya, jadi periksa halaman sumber, asal, dan lisensi sebelum mengutip atau menerbitkan. Jika foto tidak ditemukan, kartu menyatakan statusnya dan tidak menampilkan gambar pengganti. Gunakan tombol <b>Google Images</b> untuk mencari sendiri.
    </div>
    <div class="inline-actions">
      <a class="btn btn-ghost" href="https://www.iwarebatik.org/south-sulawesi/?lang=id" target="_blank" rel="noopener">Jelajahi sumber iWareBatik ↗</a>
    </div>`;

  $('#gallerySearch').oninput = filterGallery;
  $('#galleryFilter').onchange = filterGallery;

  motifs.forEach((m, i) => {
    if (!['found', 'missing', 'error'].includes(m.photoState)) requestMotifPhoto(i);
  });
}

function filterGallery() {
  const query = $('#gallerySearch').value.trim().toLowerCase();
  const category = $('#galleryFilter').value;

  $$('[data-card-motif]').forEach(card => {
    const m = motifs[Number(card.dataset.cardMotif)];
    const haystack = [m.name, m.region, m.description, m.math, m.category].join(' ').toLowerCase();
    const visible = haystack.includes(query) && (category === 'all' || m.category === category);
    card.style.display = visible ? '' : 'none';
  });
}

function openStudioForMotif(i) {
  studioMotifIndex = i;
  studioPhoto = motifs[i].photoUrl || null;
  go('studio');
}

function openMotif(i) {
  const m = motifs[i];
  if (!m) return;
  if (!['found', 'missing'].includes(m.photoState)) requestMotifPhoto(i);

  openModal(`
    <p class="eyebrow">${safe(m.region)} · ${safe(m.category)}</p>
    <h2 class="subheading">${safe(m.name)}</h2>
    <div class="motif-modal-photo-wrap" data-modal-media="${i}">${modalMediaHtml(m, i)}</div>
    <p class="muted photo-credit" data-modal-credit="${i}">${creditHtml(m, i)}</p>
    <h3>🌿 Cerita budaya</h3>
    <p>${safe(m.description)}</p>
    <h3>🔷 Lihat dengan mata matematis</h3>
    <p>${safe(m.math || '')}</p>
    <div class="callout"><b>Coba jawab:</b><br>${safe(m.question || '')}
      <details style="margin-top:12px"><summary style="cursor:pointer;font-weight:700">Lihat pembahasan</summary><p>${safe(m.answer || '')}</p></details>
    </div>
    <div class="inline-actions">
      <a class="btn" data-modal-link="${i}" href="${safe(m.photo?.pageUrl || googleImagesUrl(m))}" target="_blank" rel="noopener">${m.photo ? 'Buka halaman foto ↗' : 'Cari di Google Images ↗'}</a>
      <button class="btn btn-ghost" data-open-studio="${i}">🎨 Edit pola di Studio</button>
    </div>`);

  $$('[data-open-studio]', $('#modalBody')).forEach(button => {
    button.onclick = () => {
      closeModal();
      openStudioForMotif(i);
    };
  });
}

/* ---------- Penanganan kejadian (delegasi di dokumen) ---------- */

document.addEventListener('click', event => {
  const studioButton = event.target.closest('[data-studio-motif]');
  if (studioButton) {
    event.preventDefault();
    openStudioForMotif(Number(studioButton.dataset.studioMotif));
    return;
  }

  const retryButton = event.target.closest('[data-retry-photo]');
  if (retryButton) {
    event.preventDefault();
    requestMotifPhoto(Number(retryButton.dataset.retryPhoto), { force: true });
    return;
  }

  const card = event.target.closest('[data-card-motif]');
  if (card && !event.target.closest('a, button')) {
    openMotif(Number(card.dataset.cardMotif));
  }
});

// Foto yang gagal dimuat tidak diganti sketsa. Foto kurasi yang rusak beralih ke Commons.
document.addEventListener('error', event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || !img.matches('[data-motif-img], [data-modal-img]')) return;

  const i = Number(img.dataset.motifImg ?? img.dataset.modalImg);
  const m = motifs[i];
  if (!m?.photo) return;

  galleryBadPhotoUrls.add(m.photo.url);
  if (m.photo.source === 'curated') {
    requestMotifPhoto(i, { force: true, skipCurated: true });
  } else {
    setPhotoState(i, 'error');
  }
}, true);
