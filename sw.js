/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - ÇEVRİMDIŞI PWA SERVİS ÇALIŞANI (sw.js)
 * Strateji:
 *  - HTML / JS / CSS / JSON (Uygulama Kabuğu): Network-First (güncellemeleri
 *    anında alır, internet yoksa önbellekten kesintisiz açar).
 *  - Soru Görselleri ve İkonlar (.png, .ico, .webp): Cache-First (bir kez
 *    görüntülenen veya ön-yüklenen soru görselleri çevrimdışı kalıcı saklanır).
 * ============================================================================ */

const KABUK_ONBELLEK = 'mat5-kabuk-v3';
const GORSEL_ONBELLEK = 'mat5-gorseller-v3';

const UYGULAMA_KABUGU = [
  './',
  './index.html',
  './manifest.json',
  './stil.css',
  './motor_ve_tahta.js',
  './sinav_ve_formul_ussu.js',
  './tema1_paket1.js',
  './tema1_paket2.js',
  './tema2_paket1.js',
  './tema2_paket2.js',
  './tema3_paket1.js',
  './tema4_paket1.js',
  './tema4_paket2.js',
  './tema5_paket1.js',
  './tema6_paket1.js',
  './tema6_paket2.js',
  './tema7_paket1.js',
  './favicon.png',
  './favicon.ico',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(KABUK_ONBELLEK).then((cache) => cache.addAll(UYGULAMA_KABUGU))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((anahtarlar) =>
      Promise.all(
        anahtarlar
          .filter((k) => k !== KABUK_ONBELLEK && k !== GORSEL_ONBELLEK)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const istek = event.request;
  if (istek.method !== 'GET') return;

  const url = new URL(istek.url);
  if (url.origin !== self.location.origin) return;

  const gorselMi = /\.(png|ico|webp|jpg|jpeg|svg)$/i.test(url.pathname);

  if (gorselMi) {
    // Soru görselleri ve ikonlar: Önce önbellek, yoksa ağdan çekip sakla
    event.respondWith(
      caches.open(GORSEL_ONBELLEK).then((cache) =>
        cache.match(istek).then((eslesen) => {
          if (eslesen) return eslesen;
          return fetch(istek).then((yanit) => {
            if (yanit && yanit.ok) {
              cache.put(istek, yanit.clone());
            }
            return yanit;
          });
        })
      )
    );
    return;
  }

  // HTML, JS, CSS ve Manifest: İnternet varsa en günceli çekip önbelleği yenile, yoksa önbellekten aç
  event.respondWith(
    fetch(istek)
      .then((yanit) => {
        if (yanit && yanit.ok) {
          const kopya = yanit.clone();
          caches.open(KABUK_ONBELLEK).then((cache) => cache.put(istek, kopya));
        }
        return yanit;
      })
      .catch(() =>
        caches.match(istek).then((eslesen) => eslesen || caches.match('./index.html'))
      )
  );
});
