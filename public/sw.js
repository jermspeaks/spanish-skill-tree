/*
 * Spanish Star Path service worker. Deliberately minimal: a network
 * passthrough so the app is installable, with no asset caching — the API
 * is Access-protected and every response is personal state. Offline
 * support would cache stale lessons/reviews, so v1 ships without it.
 */
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(fetch(event.request));
});
