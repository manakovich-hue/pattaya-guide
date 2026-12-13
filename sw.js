/* Pattaya Guide service worker.
   Bump CACHE_NAME when you change any asset so phones pick up the new version. */
const CACHE_NAME = "pattaya-guide-v1.3.2";

const PRECACHE = [
  "./",
  "./index.html",
  "./css/app.css",
  "./js/data.js",
  "./js/data2.js",
  "./js/faq.js",
  "./js/food.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./images/hero.jpg",
  "./images/koh-larn.jpg",
  "./images/jomtien.jpg",
  "./images/market.jpg",
  "./images/food.jpg",
  "./images/temple.jpg",
  "./images/mall.jpg",
  "./images/transport.jpg",
  "./images/events.jpg",
  "./images/walking.jpg",
  "./images/floating.jpg",
  "./images/skyline.jpg",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./data/live.json"
];

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // Live data: network first, fall back to cache.
  if (url.pathname.endsWith("/data/live.json")) {
    event.respondWith(
      fetch(req, { cache: "no-store" })
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || new Response("{}", { headers: { "Content-Type": "application/json" } })))
    );
    return;
  }

  // Navigations: network first, fall back to the cached shell.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put("./index.html", copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match("./index.html").then((r) => r || caches.match("./")))
    );
    return;
  }

  // Static assets: cache first.
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      });
    })
  );
});
