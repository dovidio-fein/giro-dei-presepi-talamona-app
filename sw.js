/* Giro dei Presepi Talamona: service worker (offline mode).
   The build fills in VERSION (a fingerprint of every file of the app) and FILES (every file to keep on the phone). Because sw.js changes
   whenever anything else changes, the browser notices the new version, saves it next to the old one, and the app offers an "Update" button.
   Rules: only this app's own files, only GET; files come from the saved copy first (so the app opens with no signal); nothing else is touched. */
'use strict';
const VERSION = 'a6d8c930ce';
const CACHE = 'gdp-' + VERSION;
const FILES = [
 "./",
 "index.html",
 "app.css",
 "app.js",
 "data.js",
 "game.html",
 "manifest.webmanifest",
 "icons/apple-touch-icon.png",
 "icons/favicon-32.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png",
 "photos/01.jpg",
 "photos/02.jpg",
 "photos/03.jpg",
 "photos/04.jpg",
 "photos/05.jpg",
 "photos/06.jpg",
 "photos/07.jpg",
 "photos/08.jpg",
 "photos/09.jpg",
 "photos/10.jpg",
 "photos/11.jpg",
 "photos/12.jpg",
 "photos/13.jpg",
 "photos/14.jpg",
 "photos/15.jpg"
];

self.addEventListener('install', event => {
  // 'reload' skips the browser's own HTTP cache, so a new version is saved fresh (GitHub Pages lets browsers keep files for ten minutes)
  // if any file cannot be saved the install fails (the old version keeps running); the half-filled cache is removed so that nothing is left behind
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).catch(err => caches.delete(CACHE).then(() => { throw err; })));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('gdp-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {                      // the "Update" button: the new version takes over now
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });  // ignoreSearch: ?lang=en opens the same saved page
    if (hit) return hit;
    if (req.mode === 'navigate') { const shell = await cache.match('index.html'); if (shell) return shell; }
    return fetch(req);
  }));
});
