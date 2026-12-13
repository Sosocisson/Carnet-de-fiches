/* Service worker : l'appli fonctionne hors connexion une fois ouverte une première fois.
   Après une mise à jour de l'appli, augmente le numéro de VERSION ci-dessous. */
const VERSION = 'mes-fiches-v3';
const CORE = ['./', './index.html', './app.js', './manifest.webmanifest', './vendor/purify.min.js', './vendor/html2pdf.bundle.min.js', './vendor/fonts/edu-hand-latin.woff2', './vendor/fonts/edu-hand-latin-ext.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname === 'api.anthropic.com') return;
  const fonts = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (u.origin !== location.origin && !fonts) return;
  // Réseau d'abord pour l'appli (mises à jour immédiates), cache en secours hors connexion.
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(r, { ignoreSearch: !fonts });
    if (fonts && hit) return hit;
    try { const res = await fetch(r); if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }
    catch (err) { return hit || (r.mode === 'navigate' ? c.match('./index.html') : Response.error()); }
  }));
});
