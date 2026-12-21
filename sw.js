const CACHE_NAME = "kedir-app-v1";
const ASSETS = [
  "/kedir-app/",
  "/kedir-app/index.html",
  "/kedir-app/manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
