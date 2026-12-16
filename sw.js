/* offline cache: app works with no internet after the first visit */
const V = "andiamo2-936ad7fc75";
const FILES = ["./", "index.html", "app.js", "config.js", "manifest.json", "icon-192.png", "icon-512.png", "triv.js", "course.js", "notebook.js", "u1.js", "u2.js", "u3.js", "u4.js", "u5.js", "grammar1.js", "u6.js", "u7.js", "u8.js", "u9.js", "u10.js", "grammar2.js", "u11.js", "u12.js", "u13.js", "u14.js", "u15.js", "u16.js", "u17.js", "u18.js", "u19.js", "u20.js", "grammar3.js", "idioms.js", "opposites.js", "extras.js", "phrases.js", "dict.js", "listen.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("andiamo2-") && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = (e.request.mode === "navigate" ? fetch(e.request) : fetch(e.request.url, { cache: "no-cache" })).then(r => { if (r && r.ok && !u.search) c.put(e.request, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || (e.request.mode === "navigate" ? c.match("index.html") : Response.error());
  }));
});
