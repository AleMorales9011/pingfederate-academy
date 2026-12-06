/* PingFederate Academy PWA — static assets only, no user answers or backups cached. */
const CACHE = 'pingfederate-academy-static-v1';
const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './icons/rex-192.png', './icons/rex-512.png', './icons/rex-maskable-512.png'];
const APP_URL = new URL('./index.html', self.registration.scope).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('pingfederate-academy-static-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        if (response.ok && response.type === 'basic') await cache.put(APP_URL, response.clone());
        return response;
      } catch (error) {
        return (await cache.match(APP_URL)) || Response.error();
      }
    })());
    return;
  }
  if (APP_SHELL.some(p => new URL(p, self.registration.scope).href === url.href)) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      return cached || fetch(request);
    })());
  }
});
