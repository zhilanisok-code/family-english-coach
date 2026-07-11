const CACHE_NAME = "family-english-coach-v1-5-1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css?v=1.5.1",
  "./app.js?v=1.5.1",
  "./manifest.webmanifest",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)))
      )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const request = event.request;
  const shouldPreferNetwork =
    request.mode === "navigate" || ["document", "script", "style"].includes(request.destination);

  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchAndCache = fetch(request).then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        return response;
      });

      if (shouldPreferNetwork) {
        return fetchAndCache.catch(() => cached || caches.match("./index.html"));
      }

      return cached || fetchAndCache.catch(() => caches.match("./index.html"));
    })
  );
});
