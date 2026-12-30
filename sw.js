const CACHE = 'ledger-phone-v26-5-final-polish';
const APP_FILES = [
  './',
  './index.html',
  './app.js',
  './select-ui.js',
  './manifest.webmanifest',
  './icon.svg',
  './ef-monogram.svg',
  './ledger-icon-192.png',
  './ledger-icon-512.png',
  './ledger-mark.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Cache each resource independently: one unavailable optional asset must
    // not abort the entire service-worker installation.
    await Promise.all(APP_FILES.map(async file => {
      try {
        const response = await fetch(new Request(new URL(file, self.registration.scope), { cache: 'reload' }));
        if (response.ok) await cache.put(new URL(file, self.registration.scope).href, response);
      } catch (error) {
        // The online app remains usable; a failed resource can be fetched later.
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('ledger-phone-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  const url = new URL(event.request.url);
  const isAppShell = url.pathname.endsWith('/') || /\/(index\.html|app\.js|manifest\.webmanifest|icon\.svg|select-ui\.js)$/.test(url.pathname);

  if (isAppShell) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(event.request);
      if (cached) return cached;
      try {
        const response = await fetch(event.request);
        if (response.ok) await cache.put(event.request, response.clone());
        return response;
      } catch {
        return (await cache.match('./index.html')) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    if (cached) return cached;
    try { return await fetch(event.request); }
    catch { return (await caches.match('./index.html')) || Response.error(); }
  })());
});
