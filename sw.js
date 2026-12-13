// Offline support. Only caches the app itself and the pinned OCR files; never touches cycle data.
const CACHE = "mbc-v3";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "index.html"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("mbc-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  const own = url.origin === location.origin;
  if(e.request.method !== "GET" || !(own || url.hostname === "cdn.jsdelivr.net")) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(e.request);
    if(!own && hit) return hit;               // pinned library files: cache first
    try{
      const res = await fetch(e.request);     // the app: network first, so updates arrive
      if(res.ok) cache.put(e.request, res.clone());
      return res;
    }catch(err){
      if(hit) return hit;
      throw err;
    }
  }));
});
