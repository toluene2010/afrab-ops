// AFRAB Operations PWA service worker
// Cache only this application's same-origin static shell. Never cache Apps Script API data.
const CACHE_PREFIX = "afrab-ops-";
const CACHE_VERSION = CACHE_PREFIX + "v7";
const STATIC_ASSETS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    await Promise.all(STATIC_ASSETS.map((asset) => cache.add(asset).catch(() => null)));
    // Activate promptly; the page asks the user before sending SKIP_WAITING.
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "AFRAB_SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // Delete only caches owned by AFRAB Operations; leave other apps' caches alone.
    await Promise.all(keys.filter((key) => key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE_VERSION)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isShell = url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");
  // Do not cache query-driven application/API requests except the app-shell URL.
  if (url.search && !isShell) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cached = await cache.match(request, { ignoreSearch: isShell });
    if (cached) {
      event.waitUntil(fetch(request).then((response) => {
        if (response && response.ok && response.type === "basic") cache.put(request, response.clone());
      }).catch(() => {}));
      return cached;
    }
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === "basic") cache.put(request, response.clone());
      return response;
    } catch (error) {
      const fallback = await cache.match("./index.html");
      return fallback || new Response("AFRAB Operations is offline. Reconnect and try again.", { status: 503 });
    }
  })());
});
