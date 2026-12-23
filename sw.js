const CACHE = "zombinettes-v62", MEDIA = "zombinettes-audio";
const ASSETS = ["./", "index.html", "styles.css", "app.js", "manifest.webmanifest",
  "audio/manifest.json", "data/mots-1.json", "data/mots-2.json", "data/mots-3.json", "data/lecture.json", "data/sons.json", "data/syllabes.json", "data/phrases-desordre.json", "fonts/playwrite-ca.woff2", "fonts/atkinson-hyperlegible-next-latin-400-normal.woff2", "fonts/atkinson-hyperlegible-next-latin-700-normal.woff2", "fonts/andika-latin-400-normal.woff2", "fonts/andika-latin-700-normal.woff2",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png",
  "img/violet.svg", "img/zombie.svg", "img/vampire.svg", "img/loup.svg", "img/licorne.svg", "img/ocean.svg", "img/chanteuse.svg", "img/sirene.svg",
  "img/music/ronde.svg", "img/music/blanche.svg", "img/music/noire.svg", "img/music/croches.svg", "img/music/cle-sol.svg", "img/music/cle-fa.svg", "img/kenney/zombie.png", "img/kenney/robot.png",
  "img/kenney/ic/abonnes.png", "img/kenney/ic/audio.png", "img/kenney/ic/audiooff.png", "img/kenney/ic/back.png", "img/kenney/ic/basket.png", "img/kenney/ic/book.png", "img/kenney/ic/bookopen.png", "img/kenney/ic/brush.png", "img/kenney/ic/cards.png", "img/kenney/ic/character.png", "img/kenney/ic/check.png", "img/kenney/ic/clock.png", "img/kenney/ic/cloud.png", "img/kenney/ic/coin.png", "img/kenney/ic/cross.png", "img/kenney/ic/cube.png", "img/kenney/ic/dice.png", "img/kenney/ic/flag.png", "img/kenney/ic/gear.png", "img/kenney/ic/hand.png", "img/kenney/ic/headphones.png", "img/kenney/ic/heart.png", "img/kenney/ic/home.png", "img/kenney/ic/house.png", "img/kenney/ic/key.png", "img/kenney/ic/larger.png", "img/kenney/ic/lock.png", "img/kenney/ic/mic.png", "img/kenney/ic/music.png", "img/kenney/ic/notepad.png", "img/kenney/ic/order.png", "img/kenney/ic/palette.png", "img/kenney/ic/pencil.png", "img/kenney/ic/person.png", "img/kenney/ic/phone.png", "img/kenney/ic/photo.png", "img/kenney/ic/pitch.png", "img/kenney/ic/plant.png", "img/kenney/ic/play.png", "img/kenney/ic/plus.png", "img/kenney/ic/puzzle.png", "img/kenney/ic/question.png", "img/kenney/ic/repeat.png", "img/kenney/ic/shape.png", "img/kenney/ic/star.png", "img/kenney/ic/tens.png", "img/kenney/ic/tree.png", "img/kenney/ic/trophy.png", "img/kenney/ic/zoom.png", "img/kenney/ui/star.svg", "img/kenney/ui/star-off.svg",
  "img/kenney/animaux/bear.png", "img/kenney/animaux/chick.png", "img/kenney/animaux/chicken.png", "img/kenney/animaux/cow.png", "img/kenney/animaux/crocodile.png", "img/kenney/animaux/dog.png", "img/kenney/animaux/duck.png", "img/kenney/animaux/elephant.png", "img/kenney/animaux/frog.png", "img/kenney/animaux/giraffe.png", "img/kenney/animaux/goat.png", "img/kenney/animaux/gorilla.png", "img/kenney/animaux/hippo.png", "img/kenney/animaux/horse.png", "img/kenney/animaux/monkey.png", "img/kenney/animaux/moose.png", "img/kenney/animaux/owl.png", "img/kenney/animaux/panda.png", "img/kenney/animaux/parrot.png", "img/kenney/animaux/penguin.png", "img/kenney/animaux/pig.png", "img/kenney/animaux/rabbit.png", "img/kenney/animaux/rhino.png", "img/kenney/animaux/sloth.png", "img/kenney/animaux/snake.png", "img/kenney/animaux/whale.png", "img/kenney/animaux/zebra.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== MEDIA).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (/\/audio\/.+\.(mp3|m4a)$/.test(url.pathname)) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(MEDIA).then(c => c.put(e.request, copy)); }
      return res;
    })));
    return;
  }
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request)));
});
