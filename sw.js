self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<!doctype html><meta name="viewport" content="width=device-width"><body style="font-family:system-ui;padding:24px"><h3>No connection</h3><p>Check your internet connection and try again.</p></body>', { headers: { 'Content-Type': 'text/html' } });
  }));
});
