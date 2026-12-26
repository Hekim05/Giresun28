const VERSION = '2026.12.26-18';
const AD = 'giresun28-' + VERSION;
const DOSYA = ['./', './index.html', './manifest.webmanifest', './insan-veri.js', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYA.map(u => new Request(u, {cache: 'reload'}))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(a => a.startsWith('giresun28-') && a !== AD).map(a => caches.delete(a)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    // Önce internet; yavaşsa 3 saniye sonra telefondaki kopya açılır.
    const yedek = () => caches.match('./index.html');
    const ag = fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(AD).then(c => c.put('./index.html', k)); } return r; });
    e.respondWith(Promise.race([ag, new Promise((_, x) => setTimeout(x, 3000))]).catch(async () => (await yedek()) || ag));
  } else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
