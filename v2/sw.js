const CACHE_NAME = "family-language-v2-shell-20260813-natural-female-1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.mjs",
  "./state.mjs",
  "./content/week-01.mjs",
  "./manifest.webmanifest",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) => Promise.all(names.map(async (name) => {
      if (name.startsWith("family-language-v2-") && name !== CACHE_NAME) {
        return caches.delete(name);
      }

      const cache = await caches.open(name);
      const requests = await cache.keys();
      return Promise.all(
        requests
          .filter((request) => new URL(request.url).pathname.includes("/v2/audio/"))
          .map((request) => cache.delete(request))
      );
    })))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const requestUrl = new URL(event.request.url);
  if (event.request.destination === "audio" || /\.(?:mp3|zip)$/i.test(requestUrl.pathname)) {
    event.respondWith(fetch(event.request));
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).catch(() => caches.match("./index.html")))
  );
});
