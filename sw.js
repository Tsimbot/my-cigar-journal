// Offline cache for My Cigar Journal. PRECACHE is filled in at build time (see vite.config.ts).
const VERSION = '1797565395524'
const CACHE = 'cigar-journal-' + VERSION
const PRECACHE = ["./","./html2canvas-BB6sSekp.js","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./icon.svg","./index-DH-FIj8Z.js","./index-Dhjzb_4P.css","./index.es-D2x49Ae2.js","./index.html","./manifest.webmanifest","./purify.es-D0l3hBMH.js"]

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('cigar-journal-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)) }
    return res
  }).catch(() => req.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
})
