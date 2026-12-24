// Tiene una copia dei file dell'app per l'uso offline. I dati personali non passano da qui.
// Quando cambi un file dell'app, aumenta il numero di versione.
const CACHE = "percorso-app-7";
const FILE = ["./", "index.html", "manifest.webmanifest", "font.woff2", "titoli.woff2", "icon-192.png", "icon-512.png", "icon-maschera-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE.map(f => new Request(f, { cache: "reload" })))));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith("percorso-app-") && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener("message", e => { if (e.data === "aggiorna") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c =>
    (await c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
