/* Keeps the site working without internet: the pages, the Firebase code, the fonts, and the AAC symbols and storage pictures that were already seen.
   One file for both copies: /staging/sw.js looks after /staging/ only, /sw.js after everything else.
   Pages always come from the network first, so an update is seen at once; the saved copy is used only when there is no answer.
   Spoken words are not here: the app keeps them itself, in the cache called mk-voice.
   To drop all the saved copies on every device, raise VERSION. */
'use strict';
var VERSION = 36;
var HERE = new URL(self.registration.scope).pathname;
var TEST = /\/staging\/$/.test(HERE);
var PREFIX = TEST ? 'gesher-stg-' : 'gesher-app-';
var PAGES = PREFIX + VERSION, PICS = 'gesher-pics';
var FB = 'https://www.gstatic.com/firebasejs/10.14.1/firebase-';
/* the new pages, the engine with the account (core.html), the player of games and the player of presentations. The pictures around them are kept when they are first seen */
var FIRST = ['h/index.html', 'h/base.js', 'h/base.css', 'h/home.js', 'h/home.css', 'h/more.js', 'h/more.css', 'h/shell.css', 'h/link.js', 'h/logo.svg', 'h/m/play.html', 'm/emoji.js', 'm/own.js', 'm/road.js', 'm/road-decks.js', 'm/lang.js', 'm/lang-decks.js', 'm/safe.js', 'm/safe-decks.js', 'm/sets.js', 'm/again.js', 'm/readalong.js', 'm/press.js', 'm/nikud.js', 'm/nikud.txt', 'm/names.js', 'm/again-pool.js', 'm/sounds.js', 'm/feel.js', 'm/feel-decks.js', 'm/buy.js', 'm/buy-decks.js', 'm/care.js', 'm/care-decks.js', 'm/num.js', 'm/num-decks.js', 'm/when.js', 'm/when-decks.js', 'm/zoo.js', 'm/zoo-decks.js', 'm/hue.js', 'm/hue-decks.js', 'm/cook.js', 'm/cook-decks.js', 'm/fest.js', 'm/fest-decks.js', 'm/town.js', 'm/town-decks.js', 'm/body.js', 'm/body-decks.js', 'm/school.js', 'm/school-decks.js', 'm/mind.js', 'm/mind-decks.js', 'm/sense.js', 'm/sense-decks.js', 'm/home.js', 'm/home-decks.js', 'm/trip.js', 'm/trip-decks.js', 'm/net.js', 'm/net-decks.js', 'm/sci.js', 'm/sci-decks.js', 'm/joy.js', 'm/joy-play.js', 'm/tales.js', 'm/scenes.js', 'm/puppet-art.js', 'm/puppet.js', 'm/puppet-moves.js', 'm/puppet-close.js', 'm/deck.html', 'm/tha.webp', 'fonts.css', 'h/varela-he.woff2', 'h/amatic-he.woff2', 'site-menu.js', 'a11y.js', 'legal.js', 'private.js', 'sync.js', 'legal/', 'logo.svg', FB + 'app.js', FB + 'auth.js', FB + 'storage.js', FB + 'firestore.js'];

/* The first visit has to stay light. So the install takes only what the page has just loaded, at the very same addresses, and the browser gives it from what it already has.
   All the rest (FIRST, about a hundred files) comes two at a time when the page says that it is quiet ({rest:1}, in app/index.src.html and in core.html) */
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(PAGES).then(function (c) {
    var get = function (u, key) { return fetch(u).then(function (r) { if (r.ok) return c.put(key, r); }).catch(function () {}); };
    return fetch('./').then(function (r) {
      if (!r.ok) return;
      return r.clone().text().then(function (t) {
        var v = (/app\.js(\?v=\w{8})/.exec(t) || ['', ''])[1];
        return Promise.all([c.put(HERE, r), get('core.html?shell=1', HERE + 'core.html'), get('app.js' + v, 'app.js' + v), get('app.css' + v, 'app.css' + v)]);
      });
    }).catch(function () {});
  }));
});
/* what was brought is written down, so a visit that ended in the middle goes on from there next time */
var resting = null;
function rest() {
  return resting = resting || caches.open(PAGES).then(function (c) {
    return c.match('_rest').then(function (r) { return r ? r.json() : []; }).then(function (done) {
      var left = FIRST.filter(function (u) { return done.indexOf(u) < 0; });
      var next = function () {
        var u = left.shift(); if (!u) return;
        return c.add(u).then(function () { done.push(u); return c.put('_rest', new Response(JSON.stringify(done))); }).catch(function () {}).then(next);
      };
      return Promise.all([next(), next()]);
    });
  }).catch(function () {}).then(function () { resting = null; });
}
self.addEventListener('message', function (e) { if (e.data && e.data.rest) e.waitUntil(rest()); });
/* an older copy goes away. Until rest() brings the new files, its pages and code still serve a visit without internet. Drawings and sounds are not passed on: that is what VERSION is for */
function pass(n) {
  return Promise.all([caches.open(n), caches.open(PAGES)]).then(function (o) {
    return Promise.all(FIRST.map(function (u) {
      if (/\.(webp|woff2|svg)$/.test(u)) return;
      return Promise.all([o[0].match(u), o[1].match(u)]).then(function (r) { if (r[0] && !r[1]) return o[1].put(u, r[0]); });
    }));
  }).catch(function () {}).then(function () { return caches.delete(n); });
}
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (names) {
    return Promise.all(names.map(function (n) { return n.indexOf(PREFIX) === 0 && n !== PAGES ? pass(n) : null; }));
  }).then(function () { return self.clients.claim(); }));
});

function keep(name, key, res) {
  var copy = res.clone();
  return caches.open(name).then(function (c) { return c.put(key, copy); }).catch(function () {});
}
/* network first; after six seconds without an answer the saved copy is shown, if there is one.
   The site loads one file after another, so the waits would add up: after one such wait the next files wait only a second, for half a minute */
var weak = 0;
function fresh(e, key) {
  var saved = caches.open(PAGES).then(function (c) { return c.match(key); });
  var net = fetch(e.request).then(function (res) {
    if (res.ok && res.type === 'basic') e.waitUntil(keep(PAGES, key, res));
    return res;
  });
  e.waitUntil(net.catch(function () {}));
  return new Promise(function (ok, no) {
    var t = setTimeout(function () { weak = Date.now(); saved.then(function (r) { if (r) ok(r); }); }, Date.now() - weak < 30000 ? 1000 : 6000);
    net.then(function (r) { clearTimeout(t); ok(r); }, function (err) {
      clearTimeout(t); saved.then(function (r) { if (r) ok(r); else no(err); }, no);
    });
  });
}
/* app.js?v=...: what is saved with the same v is used at once, and checked quietly for the next time. Another v is used only when the network does not answer. One copy is kept */
function same(e, key) {
  return caches.open(PAGES).then(function (c) {
    return c.match(e.request.url).then(function (hit) {
      var net = fetch(e.request).then(function (res) {
        if (res.ok && res.type === 'basic') {
          var copy = res.clone();
          e.waitUntil(c.put(e.request.url, copy).then(function () { return c.keys(); }).then(function (l) { return Promise.all(l.map(function (q) { return q.url.split('?')[0] === key && q.url !== e.request.url ? c.delete(q) : null; })); }).catch(function () {}));
        }
        return res;
      });
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return new Promise(function (ok, no) {
        var old = function (err) { c.match(key, { ignoreSearch: true }).then(function (r) { if (r) ok(r); else if (err) no(err); }, no); }, t = setTimeout(old, 15000);
        net.then(function (r) { clearTimeout(t); ok(r); }, function (err) { clearTimeout(t); old(err); });
      });
    });
  });
}
/* the drawings and sounds of the pages: the saved copy at once, and a newer one is fetched quietly for the next time */
function soon(e, key) {
  return caches.open(PAGES).then(function (c) { return c.match(key); }).then(function (hit) {
    var net = fetch(e.request).then(function (res) { if (res.ok && res.type === 'basic') return keep(PAGES, key, res).then(function () { return res; }); return res; });
    if (!hit) return net; e.waitUntil(net.catch(function () {})); return hit;
  });
}
/* files that never change at their address */
function once(e, name, url) {
  return caches.open(name).then(function (c) {
    return c.match(url).then(function (hit) {
      if (hit) return hit;
      /* asked with cors, so the browser counts the real size and not a padded one */
      return fetch(url, { mode: 'cors', credentials: 'omit' }).then(function (res) {
        if (res.ok) e.waitUntil(keep(name, url, res));
        return res;
      });
    });
  }).catch(function () { return fetch(e.request); });
}

/* pictures from the teacher's storage: each address holds one picture for good, so a copy that was seen once shows without internet too.
   Asked with cors first (real size); if the storage does not allow that, the picture is kept as the browser loaded it. */
function upic(e, url) {
  return caches.open(PICS).then(function (c) {
    return c.match(url).then(function (hit) {
      if (hit) return hit;
      return fetch(url, { mode: 'cors', credentials: 'omit' }).then(function (res) {
        if (res.ok) e.waitUntil(keep(PICS, url, res)); return res;
      }, function () {
        return fetch(e.request).then(function (res) { if (res.ok || res.type === 'opaque') e.waitUntil(keep(PICS, url, res)); return res; });
      });
    });
  }).catch(function () { return fetch(e.request); });
}

/* files that stay on this computer (private.js keeps them). Nothing here goes to the network. A video is read in pieces */
var PRIVATE = 'gesher-private' + (TEST ? '-stg' : '');
var AWAY = '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 120 120"><rect width="120" height="120" rx="16" fill="#eef4f8"/><g fill="none" stroke="#6d8594" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><rect x="26" y="30" width="68" height="46" rx="6"/><path d="M50 90h20M60 76v14M38 66l14-14 10 10 6-6 12 12"/></g></svg>';
/* a file that is still on another device of the teacher: the page with the account brings it (sync.js) and answers */
var asked = {};
function ask(id) {
  return asked[id] = asked[id] || self.clients.matchAll({ includeUncontrolled: true }).then(function (l) {
    l = l.filter(function (c) { return /\/(core|presentations\/(index)?)(\.html)?([?#]|$)/.test(c.url); }); if (!l.length) return false;
    return new Promise(function (ok) {
      var t = setTimeout(function () { ok(false); }, 25000), left = l.length;
      l.forEach(function (c) { var ch = new MessageChannel(); ch.port1.onmessage = function (m) { if (m.data) { clearTimeout(t); ok(true); } else if (!--left) { clearTimeout(t); ok(false); } }; c.postMessage({ blob: id }, [ch.port2]); });
    });
  }).then(function (r) { delete asked[id]; return r; }, function () { delete asked[id]; return false; });
}
function own(id, range, again, raw) {
  return new Promise(function (ok) {
    var q = indexedDB.open(PRIVATE);
    q.onupgradeneeded = function () { q.transaction.abort(); };
    q.onerror = function () { ok(null); };
    q.onsuccess = function () {
      var d = q.result, g; d.onversionchange = function () { d.close(); };
      try { g = d.transaction('files').objectStore('files').get(id); } catch (e) { d.close(); return ok(null); }
      g.onsuccess = function () { d.close(); ok(g.result ? g.result.blob : null); }; g.onerror = function () { d.close(); ok(null); };
    };
  }).then(function (b) { return b || (again ? null : ask(id).then(function (ok) { return ok ? own(id, 0, 1, 1) : null; })); }).then(function (b) {
    if (raw) return b;
    if (!b) return range ? new Response('', { status: 404 }) : new Response(AWAY, { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'no-store', 'X-Away': '1' } });
    var h = { 'Content-Type': b.type || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox" }, m = /bytes=(\d*)-(\d*)/.exec(range || '');
    if (!m) { h['Content-Length'] = b.size; return new Response(b, { headers: h }); }
    var from = m[1] ? +m[1] : Math.max(0, b.size - +m[2]), to = m[1] && m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
    if (from > to) return new Response('', { status: 416, headers: { 'Content-Range': 'bytes */' + b.size } });
    h['Content-Range'] = 'bytes ' + from + '-' + to + '/' + b.size; h['Content-Length'] = to - from + 1;
    return new Response(b.slice(from, to + 1, b.type), { status: 206, headers: h });
  });
}

self.addEventListener('fetch', function (e) {
  var r = e.request, dev = new RegExp('^' + self.location.origin + '/_blob/([\\w-]+)').exec(r.url);
  if (dev) { e.respondWith(own(dev[1], r.headers.get('range'))); return; }
  if (r.method !== 'GET' || r.headers.get('range')) return;
  var u = new URL(r.url);
  if (u.origin === self.location.origin) {
    if (!TEST && /\/staging\//.test(u.pathname)) return;
    if (/^\/films\//.test(u.pathname)) return; /* the explaining films: too heavy to keep */
    if (/^\?v=\w{8}$/.test(u.search) && /\/app\.(js|css)$/.test(u.pathname)) { e.respondWith(same(e, u.origin + u.pathname)); return; }
    e.respondWith((/\/(m|h\/m|h\/y)\/.*\.(webp|png|jpg|svg|mp3)$|\.woff2$/.test(u.pathname) ? soon : fresh)(e, u.origin + u.pathname)); return;
  }
  /* only an old symbol that has no drawing of ours (m/own.js) still comes from there */
  if (u.hostname === 'static.arasaac.org') { e.respondWith(once(e, PICS, r.url)); return; }
  if (u.hostname === 'firebasestorage.googleapis.com' && r.destination === 'image') { e.respondWith(upic(e, r.url)); return; }
  if (u.hostname === 'fonts.gstatic.com' || u.href.indexOf(FB) === 0) { e.respondWith(once(e, PAGES, r.url)); return; }
  if (u.hostname === 'fonts.googleapis.com') { e.respondWith(once(e, PAGES, r.url)); return; }
});
