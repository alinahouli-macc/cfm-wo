self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(function () {   // no-store: always the newest app page (2026-12-04)
    return new Response('<!doctype html><meta name="viewport" content="width=device-width"><body style="font-family:system-ui;padding:24px"><h3>No connection</h3><p>Check your internet connection and try again.</p></body>', { headers: { 'Content-Type': 'text/html' } });
  }));
});
// App notifications (Web Push, 2026-11-30): n8n "Push messages" -> show it; tap -> open the pending approvals.
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || 'CFM WO', {
    body: d.body || 'A new request is waiting for your approval.', tag: d.tag || 'cfm-wo', icon: 'icon-192.png', badge: 'icon-192.png',
    data: { url: d.url || './#approvals' },
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = new URL((e.notification.data && e.notification.data.url) || './#approvals', self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { if ('focus' in list[i]) { list[i].postMessage(url); return list[i].focus(); } }
    return clients.openWindow(url);
  }));
});
