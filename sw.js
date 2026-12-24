// Keeps a full copy of the guide on the phone. VERSION changes whenever any file does.
const PRE = "japan-guide-", VERSION = PRE + "fbff3e59bd";
const FILES = [
 "./",
 "fonts/shippori-mincho-japanese-400.woff2",
 "fonts/shippori-mincho-latin-400.woff2",
 "fonts/zen-kaku-gothic-new-japanese-400.woff2",
 "fonts/zen-kaku-gothic-new-japanese-500.woff2",
 "fonts/zen-kaku-gothic-new-latin-400.woff2",
 "fonts/zen-kaku-gothic-new-latin-500.woff2",
 "icon-180.png",
 "icon-192.png",
 "icon-512.png",
 "img/counter.jpg",
 "img/ginza.jpg",
 "img/hirafu.jpg",
 "img/hotel.jpg",
 "img/kayaba.jpg",
 "img/lanterns.jpg",
 "img/meiji.jpg",
 "img/nybar.jpg",
 "img/omoide.jpg",
 "img/otaru.jpg",
 "img/senso.jpg",
 "img/skier.jpg",
 "img/soba.jpg",
 "img/sunset.jpg",
 "img/sushi.jpg",
 "img/tokyo-map-night.webp",
 "img/tokyo-map.webp",
 "img/tokyo.jpg",
 "img/yakitori.jpg",
 "img/yotei-dusk.jpg",
 "img/yotei.jpg",
 "manifest.webmanifest"
];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PRE) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(VERSION).then(async c => (await c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
