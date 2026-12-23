/* Service Worker mínimo de EAMR Player.
   Solo permite que el navegador ofrezca instalar la app. No guarda archivos ni toca los .mp3 (la música sigue yendo directo a la red). */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    try { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } catch (_) {}
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', () => { /* sin respondWith: todo pasa directo a la red */ });
