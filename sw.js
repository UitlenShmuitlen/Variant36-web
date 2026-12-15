const VERSION = "v1";
const SCOPE = self.registration.scope;
const CACHE_PREFIX = `variant36-web:${SCOPE}:`;
const CACHE_NAME = CACHE_PREFIX + VERSION;

const FILES = [
  "./",
  "./index.html",
  "./catalog.html",
  "./form.html",
  "./style.css",
  "./catalog.js",
  "./catalog-page.js",
  "./form.js",
  "./manifest.webmanifest",
  "./images/icon-192.png",
  "./images/icon-512.png",
  "./images/lantern-1.jpeg",
  "./images/lantern-2.jpeg",
  "./images/lantern-3.jpeg",
  "./images/catalog-lantern.jpeg",
  "./images/catalog-backpack.jpeg",
  "./images/catalog-mat.jpeg",
  "./images/mountains.jpg",
  "./images/varya.jpg"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(FILES)));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(
    ks.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map((k) => caches.delete(k))
  )));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(SCOPE)) return;
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});