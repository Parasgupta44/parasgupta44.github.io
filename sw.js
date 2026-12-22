// Self-destroying service worker.
// The site used gatsby-plugin-offline, which installed a service worker at
// /sw.js that cached pages (so new deploys sometimes needed a hard refresh).
// Browsers that still have it will fetch this file as an "update"; it clears
// the old caches, unregisters itself and reloads open tabs once.
self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.map(key => caches.delete(key))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(clients => clients.forEach(client => client.navigate(client.url)))
  )
})
