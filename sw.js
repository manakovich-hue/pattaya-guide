/* Pattaya Guide service worker.
   Bump CACHE_NAME when you change any asset so phones pick up the new version. */
const CACHE_NAME = "pattaya-guide-v1.7.0";

const PRECACHE = [
  "./",
  "./index.html",
  "./css/app.css",
  "./js/data.js",
  "./js/data2.js",
  "./js/extras.js",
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
  "./images/airport.svg",
  "./images/money.svg",
  "./images/news.svg",
  "./images/tdac.svg",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./data/live.json",
  "./data/news.json",
  "./audio/index.json"
];

// Phrase pronunciations are listed in audio/index.json so this file stays short.
async function precacheAudio() {
  const cache = await caches.open(CACHE_NAME);
  try {
    const res = await fetch("./audio/index.json", { cache: "no-store" });
    const list = await res.json();
    const files = (list && list.files) || [];
    for (let i = 0; i < files.length; i += 12) {
      await Promise.all(
        files.slice(i, i + 12).map((f) => cache.add("./audio/" + f).catch(() => {}))
      );
    }
  } catch (e) {}
}

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE).catch(() => {}))
      .then(precacheAudio)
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

  // Live data (rates, weather, news): network first, fall back to cache.
  if (url.pathname.endsWith("/data/live.json") || url.pathname.endsWith("/data/news.json")) {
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
