// 版の名前は bundle.cjs が中身から付ける。手で直さない。
const cacheName = 'hatake-631683ed553e';
// 畑の3Dの絵は大きいので別に置き、絵が変わったときだけ取り直す。無くても画面は開く。
const viewName = 'hatake-view-4486cd6fb444';
const views = ['./assets/grow/negi.webp','./assets/grow/kiwi.webp','./assets/grow/carrot.webp','./assets/grow/onion.webp','./assets/grow/rice.webp','./assets/grow/hakusai.webp',
  './assets/grow/daikon.webp','./assets/grow/potato.webp','./assets/grow/cabbage.webp','./assets/grow/lettuce.webp','./assets/grow/spinach.webp','./assets/grow/broccoli.webp',
  './assets/grow/tomato.webp','./assets/grow/nasu.webp','./assets/grow/cucumber.webp','./assets/grow/piman.webp','./assets/grow/satoimo.webp',
  './assets/grow/corn.webp','./assets/grow/edamame.webp','./assets/grow/soramame.webp','./assets/grow/peanut.webp','./assets/grow/ingen.webp',
  './assets/grow/endo.webp','./assets/grow/kabocha.webp','./assets/grow/suika.webp','./assets/grow/zucchini.webp','./assets/grow/goya.webp',
  './assets/grow/kansho.webp','./assets/grow/shoga.webp','./assets/grow/gobo.webp','./assets/grow/kabu.webp','./assets/grow/ninniku.webp',
  './assets/grow/okra.webp','./assets/grow/ichigo.webp','./assets/grow/komatsuna.webp','./assets/grow/shungiku.webp','./assets/grow/nira.webp',
  './assets/grow/kuri.webp','./assets/grow/kaki.webp','./assets/grow/mikan.webp','./assets/grow/yuzu.webp','./assets/grow/lemon.webp','./assets/grow/avocado.webp','./assets/grow/gekkeiju.webp'];
const files = ['./','./index.html','./early.js','./app.js','./timer.js','./map.js','./photo.js','./machine.js','./fridge.js','./signs.js','./drug.js','./drugs.js','./quick.js','./dayplan.js','./nowcrops.js','./orchard.js','./events.js','./gear.js','./goods.js','./loan.js','./look.js','./stroll.js','./year.js','./weather.js','./backup.js','./walk.js','./style.css','./manifest.webmanifest',
  './assets/mark.svg','./assets/farm.webp','./assets/negi.svg','./assets/kiwi.svg','./assets/carrot.svg','./assets/onion.svg','./assets/rice.svg',
  './assets/hakusai.svg','./assets/daikon.svg','./assets/potato.svg','./assets/garden.svg','./assets/cabbage.svg','./assets/lettuce.svg','./assets/spinach.svg','./assets/broccoli.svg',
  './assets/tomato.svg','./assets/nasu.svg','./assets/cucumber.svg','./assets/piman.svg','./assets/satoimo.svg','./assets/stake.svg','./assets/sprout.svg',
  './assets/tractor.svg','./assets/planter.svg','./assets/combine.svg','./assets/tiller.svg','./assets/mower.svg','./assets/sprayer.svg','./assets/truck.svg','./assets/tools.svg',
  './assets/hoe.svg','./assets/bag.svg','./assets/basket.svg','./assets/carton.svg','./assets/seedling.svg','./assets/weed.svg','./assets/can.svg','./assets/boots.svg','./assets/shears.svg','./assets/rope.svg','./assets/flower.svg','./assets/pick.svg','./assets/seeds.svg','./assets/thin.svg','./assets/harrow.svg','./assets/paddy.svg','./assets/bottle.svg','./assets/sack.svg',
  './assets/fridge.svg','./assets/eat.svg','./assets/discard.svg','./assets/inspect.svg','./assets/tally.svg',
  './assets/weeds.svg','./assets/parched.svg','./assets/puddle.svg','./assets/bug.svg','./assets/sick.svg',
  './assets/base.svg','./assets/bucket.svg','./assets/bud.svg','./assets/cart.svg','./assets/compost.svg','./assets/crack.svg','./assets/ditch.svg','./assets/drain.svg',
  './assets/dry.svg','./assets/dryer.svg','./assets/hang.svg','./assets/huller.svg','./assets/levee.svg','./assets/mound.svg','./assets/mulch.svg','./assets/peel.svg',
  './assets/pollen.svg','./assets/ridge.svg','./assets/rinse.svg','./assets/ripen.svg','./assets/seedpotato.svg','./assets/sort.svg','./assets/sticks.svg','./assets/store.svg',
  './assets/straw.svg','./assets/sunshears.svg','./assets/tie.svg','./assets/tray.svg','./assets/trim.svg','./assets/unroll.svg','./assets/wash.svg','./assets/wind.svg',
  './assets/corn.svg','./assets/edamame.svg','./assets/soramame.svg','./assets/peanut.svg','./assets/ingen.svg','./assets/endo.svg','./assets/kabocha.svg','./assets/suika.svg',
  './assets/zucchini.svg','./assets/goya.svg','./assets/kansho.svg','./assets/shoga.svg','./assets/gobo.svg','./assets/kabu.svg','./assets/ninniku.svg','./assets/okra.svg',
  './assets/ichigo.svg','./assets/komatsuna.svg','./assets/shungiku.svg','./assets/nira.svg',
  './assets/kuri.svg','./assets/kaki.svg','./assets/mikan.svg','./assets/yuzu.svg','./assets/lemon.svg','./assets/avocado.svg','./assets/gekkeiju.svg','./assets/astringent.svg','./assets/driedkaki.svg','./assets/repot.svg','./assets/laureldry.svg',
  './assets/pinch.svg','./assets/lowleaf.svg','./assets/strawbed.svg','./assets/turn.svg',
  './assets/swarm.svg','./assets/holes.svg','./assets/trail.svg','./assets/scrape.svg','./assets/powder.svg','./assets/rust.svg','./assets/mold.svg','./assets/spots.svg',
  './assets/mosaic.svg','./assets/yellow.svg','./assets/burn.svg','./assets/wilt.svg','./assets/rotten.svg','./assets/gall.svg','./assets/fall.svg','./assets/bore.svg','./assets/rough.svg',
  './assets/crate.svg','./assets/flatcrate.svg','./assets/kuwa.svg','./assets/shovel.svg','./assets/kama.svg','./assets/pruner.svg','./assets/nokogiri.svg','./assets/kyatatsu.svg','./assets/barrow.svg','./assets/daisha.svg','./assets/naebako.svg','./assets/shichu.svg','./assets/pail.svg','./assets/sheet.svg','./assets/danball.svg','./assets/pack.svg','./assets/drug.svg','./assets/soil.svg','./assets/roll.svg','./assets/fuel.svg','./assets/tape.svg','./assets/twine.svg','./assets/stuff.svg',
  './assets/lecture.svg','./assets/meeting.svg','./assets/event.svg','./assets/joint.svg','./assets/shopping.svg','./assets/repair.svg','./assets/hospital.svg','./assets/home.svg',
  './assets/netting.svg','./assets/birdnet.svg','./assets/cover.svg','./assets/budstalk.svg','./assets/vinelift.svg','./assets/vinecut.svg','./assets/runner.svg','./assets/split.svg',
  './assets/icon-180.png','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(cacheName).then(c => c.addAll(files.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('hatake-') && k !== cacheName && k !== viewName)
    .map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// 電波の弱い畑でもすぐ開くよう、端末に入れた一式を先に使う。新しい版は sw.js の変化で入れ替わる。
self.addEventListener('fetch', e => {
  const listed = list => list.some(f => new URL(f, self.registration.scope).href === e.request.url), view = listed(views);
  if (e.request.method !== 'GET' || !(view || listed(files))) return;
  e.respondWith(caches.open(view ? viewName : cacheName).then(async c => {
    const hit = await c.match(e.request);
    if (hit) return hit;
    const answer = await fetch(e.request);
    if (view && answer.ok) await c.put(e.request, answer.clone()).catch(() => {});
    return answer;
  }));
});
// 画面が開いたあとで、まだ入っていない3Dの絵を1枚ずつ入れる。
self.addEventListener('message', e => {
  if (e.data === 'views') e.waitUntil(caches.open(viewName).then(async c => {
    for (const f of views) if (!await c.match(f)) await c.add(new Request(f, { cache: 'reload' })).catch(() => {});
  }));
});
