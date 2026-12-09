const C = "sorv-v1", ASSETS = ["/", "/icon.svg", "/manifest.json"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(ASSETS))));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (u.pathname.startsWith("/api/")) {
    e.respondWith(fetch(e.request).then((r) => { const k = r.clone(); caches.open(C).then((c) => c.put(e.request, k)); return r; })
      .catch(() => caches.match(e.request)));
  } else {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
  }
});
