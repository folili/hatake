// 版の名前は bundle.cjs が中身から付ける。手で直さない。
const cacheName = 'hatake-dd03180fda07';
const files = ['./','./index.html','./early.js','./app.js','./timer.js','./map.js','./photo.js','./machine.js','./style.css','./manifest.webmanifest',
  './assets/mark.svg','./assets/farm.webp','./assets/negi.svg','./assets/kiwi.svg','./assets/carrot.svg','./assets/onion.svg','./assets/rice.svg',
  './assets/hakusai.svg','./assets/daikon.svg','./assets/potato.svg','./assets/garden.svg','./assets/sprout.svg',
  './assets/tractor.svg','./assets/planter.svg','./assets/combine.svg','./assets/tiller.svg','./assets/mower.svg','./assets/sprayer.svg','./assets/truck.svg','./assets/tools.svg',
  './assets/icon-180.png','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(cacheName).then(c => c.addAll(files.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('hatake-') && k !== cacheName)
    .map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// 電波の弱い畑でもすぐ開くよう、端末に入れた一式を先に使う。新しい版は sw.js の変化で入れ替わる。
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !files.some(f => new URL(f, self.registration.scope).href === e.request.url)) return;
  e.respondWith(caches.open(cacheName).then(c => c.match(e.request)).then(hit => hit || fetch(e.request)));
});
