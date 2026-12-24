/* Keeps the site working without internet: the pages, the Firebase code, the fonts, and the AAC symbols and storage pictures that were already seen.
   One file for both copies: /staging/sw.js looks after /staging/ only, /sw.js after everything else.
   Pages always come from the network first, so an update is seen at once; the saved copy is used only when there is no answer.
   Spoken words are not here: the app keeps them itself, in the cache called mk-voice.
   To drop all the saved copies on every device, raise VERSION. */
'use strict';
var VERSION = 3;
var HERE = new URL(self.registration.scope).pathname;
var TEST = /\/staging\/$/.test(HERE);
var PREFIX = TEST ? 'gesher-stg-' : 'gesher-app-';
var PAGES = PREFIX + VERSION, PICS = 'gesher-pics';
var FB = 'https://www.gstatic.com/firebasejs/10.14.1/firebase-';
var FIRST = ['./', 'site-menu.js', 'a11y.js', 'legal.js', 'private.js', 'sync.js', 'legal/', 'logo.svg', FB + 'app.js', FB + 'auth.js', FB + 'storage.js', FB + 'firestore.js'];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(PAGES).then(function (c) {
    return Promise.all(FIRST.map(function (u) { return c.add(u).catch(function () {}); }));
  }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (names) {
    return Promise.all(names.map(function (n) { return n.indexOf(PREFIX) === 0 && n !== PAGES ? caches.delete(n) : null; }));
  }).then(function () { return self.clients.claim(); }));
});

function keep(name, key, res) {
  var copy = res.clone();
  return caches.open(name).then(function (c) { return c.put(key, copy); }).catch(function () {});
}
/* network first; after six seconds without an answer the saved copy is shown, if there is one */
function fresh(e, key) {
  var saved = caches.open(PAGES).then(function (c) { return c.match(key); });
  var net = fetch(e.request).then(function (res) {
    if (res.ok && res.type === 'basic') e.waitUntil(keep(PAGES, key, res));
    return res;
  });
  e.waitUntil(net.catch(function () {}));
  return new Promise(function (ok, no) {
    var t = setTimeout(function () { saved.then(function (r) { if (r) ok(r); }); }, 6000);
    net.then(function (r) { clearTimeout(t); ok(r); }, function (err) {
      clearTimeout(t); saved.then(function (r) { if (r) ok(r); else no(err); }, no);
    });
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
function own(id, range) {
  return new Promise(function (ok) {
    var q = indexedDB.open(PRIVATE);
    q.onupgradeneeded = function () { q.transaction.abort(); };
    q.onerror = function () { ok(null); };
    q.onsuccess = function () {
      var d = q.result, g; d.onversionchange = function () { d.close(); };
      try { g = d.transaction('files').objectStore('files').get(id); } catch (e) { d.close(); return ok(null); }
      g.onsuccess = function () { d.close(); ok(g.result ? g.result.blob : null); }; g.onerror = function () { d.close(); ok(null); };
    };
  }).then(function (b) {
    if (!b) return new Response('', { status: 404 });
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
    e.respondWith(fresh(e, u.origin + u.pathname)); return;
  }
  if (u.hostname === 'static.arasaac.org') { e.respondWith(once(e, PICS, r.url)); return; }
  if (u.hostname === 'firebasestorage.googleapis.com' && r.destination === 'image') { e.respondWith(upic(e, r.url)); return; }
  if (u.hostname === 'fonts.gstatic.com' || u.href.indexOf(FB) === 0) { e.respondWith(once(e, PAGES, r.url)); return; }
  if (u.hostname === 'fonts.googleapis.com') { e.respondWith(once(e, PAGES, r.url)); return; }
});
