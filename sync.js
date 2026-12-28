/* Pupils, their progress, the teacher's storage and files, on every device of the same account. Nothing to press: it runs after signing in.
   Shared by index.html and presentations/index.html, after private.js. ES5 on purpose.

   What is kept in the account: closed packets (AES-GCM) that private.js seals. The key is in the account too (lists/safekey), so whoever opens the
   database sees only letters and numbers. It is a lock against a glance or a leak of the packets alone. It is not a secret from the owner of the
   Firebase project: legal/index.html says so, and must keep saying so.

   How: everything is a list of small things, "key: value, time of change", in drawers. Two copies of a drawer are joined thing by thing, the later wins,
   and a deletion is a thing too. So devices can work at the same time or without internet, and whoever comes back later loses nothing.
     lists/safe/head        which version of each drawer is the present one
     lists/safe/<drawer>.<version>.<n>   the packet, in parts of up to 700,000 letters
     users/<uid>/v/<id>     a file, closed
   Drawers: m pupils and groups, b* a pupil's board, l* progress by month, d the storage list, h* names hidden in decks and wheels, n the names to swap in free text, f the list of files. */
(function () {
  'use strict';
  var P = window.Private, TEST = /^\/staging(\/|$)/.test(location.pathname), BOX = TEST ? 'safestg' : 'safe', DIR = TEST ? 'vs' : 'v';
  var PART = 700000, WAIT = 2500, LIMIT = 500 * 1048576, BIG = 20 * 1048576;
  var F = null, uid = '', app = null, K = null, base = {}, stamp = '', timer = 0, running = null, again = false, fails = 0, refused = {}, state = 'off', last = 0, lost = {}, full = false, seen = {}, gen = 0, touched = false;
  function ready() { return !!(P && F && uid && window.crypto && crypto.subtle && window.Promise); }
  function race(p) { return Promise.race([p, new Promise(function (r, no) { setTimeout(function () { no(Error('slow')); }, 20000); })]); }
  function box(id) { return F.db.doc('data/users/' + uid + '/lists/' + BOX + '/' + id); }
  function read(d) { return race((d.getFresh || d.get)()).then(function (s) { return s.exists ? s.data() : null; }); }
  function h(v) { return P.hash(typeof v === 'string' ? v : JSON.stringify(v)); }
  function set(s) { if (state === s) return; state = s; if (app && app.state) app.state(s); }
  function each(o, f) { for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) f(k, o[k]); }
  function chain(list, f) { return list.reduce(function (p, x) { return p.then(function () { return f(x); }); }, Promise.resolve()); }

  /* one key for the account. The rules let it be made once and never changed, so two new devices cannot make two */
  function getKey() {
    if (K) return Promise.resolve(K);
    var d = F.db.doc('data/users/' + uid + '/lists/safekey/' + (TEST ? 'test' : 'main'));
    return read(d).then(function (x) {
      if (x && x.k) return x.k;
      return P.kv('sk:' + uid).then(function (mine) { return race(d.set(P.newKey(mine))).catch(function () {}); }).then(function () { return read(d); }).then(function (y) { if (!y || !y.k) throw Error('key'); return y.k; });
    }).then(function (raw) { return P.kvPut('sk:' + uid, raw).catch(function () {}).then(function () { return P.openKey(raw); }); }).then(function (k) { K = k; return k; });
  }
  function load(name) { return base[name] ? Promise.resolve() : P.kv('sy:' + uid + ':' + name).then(function (b) { if (!base[name]) base[name] = b && (!app.stamp || own(name) || b.s === stamp) ? b : { rev: '', n: 0, e: {} }; }); }
  function chk(g) { if (g !== gen) throw Error('left'); }
  function own(name) { return name === 'f' || name === 'n' || name.charAt(0) === 'h'; } /* these live in private.js, for both pages */
  function save(name) { touched = true; base[name].s = stamp; return P.kvPut('sy:' + uid + ':' + name, base[name]).catch(function () {}); }
  function wants(name) { return own(name) || !app.only; }

  /* ---------- a drawer: down, join, up ---------- */
  function fetchDrawer(name, at) {
    var ids = [], i; for (i = 0; i < at[1]; i++) ids.push(name + '.' + at[0] + '.' + i);
    return Promise.all(ids.map(function (id) { return read(box(id)); })).then(function (l) { if (l.some(function (x) { return !x || !x.d; })) throw Error('part'); return P.unlock(K, l.map(function (x) { return x.d; }).join(''), uid + '/' + name); }).then(JSON.parse);
  }
  function drawer(name, at, cur) {
    var g = gen, b = base[name], fresh = !b.rev, now = Date.now(), moved = !!at && at[0] !== b.rev, dirty = !at && !fresh, local = {};
    each(cur, function (k, v) { var x = b.e[k], same = x && !x.d && x.h === h(v); if (!same) dirty = true; local[k] = { t: same ? x.t : fresh ? 1 : Math.max(now, x ? x.t + 1 : 0), v: v }; });
    each(b.e, function (k, x) { if (local[k]) return; if (x.d) local[k] = { t: x.t, d: 1 }; else if (!own(name) || name === 'f') { dirty = true; local[k] = { t: Math.max(now, x.t + 1), d: 1 }; } else if (at) moved = true; });
    if (!moved && !dirty) return Promise.resolve();
    return (moved ? fetchDrawer(name, at) : Promise.resolve(null)).then(function (R) {
      chk(g); var out = {}, take = {}, up = !R;
      if (R) each(R, function (k, x) { out[k] = x; });
      each(local, function (k, x) {
        var r = out[k];
        if (!r) { out[k] = x; up = true; return; }
        if (fresh && !r.d && !x.d && app.both) { var j = app.both(name, k, x.v, r.v); if (j !== undefined) { out[k] = { t: Math.max(now, r.t + 1), v: j }; up = true; return; } }
        if (x.t > r.t) { if (r.d && x.d) return; if (!r.d && !x.d && h(r.v) === h(x.v)) return; out[k] = x; up = true; }
      });
      if (R || fresh) each(out, function (k, x) { var c = cur[k]; if (x.d ? c !== undefined : c === undefined || h(c) !== h(x.v)) take[k] = x; });
      return apply(name, cur, take, out).then(function (skipped) {
        chk(g); if (!up) return done(at[0], at[1], out, skipped);
        return P.lock(K, JSON.stringify(out), uid + '/' + name).then(function (s) {
          chk(g); var rev = P.rnd().slice(0, 12), n = Math.ceil(s.length / PART), ids = [], i, m = {}; for (i = 0; i < n; i++) ids.push(i);
          return chain(ids, function (i) { chk(g); return race(box(name + '.' + rev + '.' + i).set(P.packet(s.slice(i * PART, (i + 1) * PART)))); }).then(function () { chk(g); m[name] = [rev, n]; return race(box('head').merge(P.packetHead(m))); }).then(function () {
            chk(g); var old = []; [at, b.rev && b.rev !== (at || [])[0] ? [b.rev, b.n] : null].forEach(function (a) { if (a) for (var i = 0; i < a[1]; i++) old.push(name + '.' + a[0] + '.' + i); });
            old.forEach(function (id) { box(id)['delete']().catch(function () {}); });
            return done(rev, n, out, skipped);
          });
        });
      });
    });
    function done(rev, n, out, skipped) {
      var e = {}, nw = name === 'f' ? null : seen[name] || {};
      each(out, function (k, x) { if (skipped[k]) { if (b.e[k]) e[k] = b.e[k]; else if (!x.d) e[k] = { t: x.t, h: '-' }; return; }
        if (x.d) e[k] = { t: x.t, d: 1 }; else { e[k] = { t: x.t, h: nw && nw[k] !== undefined ? nw[k] : h(x.v) }; if (name === 'f') e[k].v = x.v; } });
      base[name] = { rev: rev, n: n, e: e }; return save(name);
    }
  }
  /* what came from another device goes in, except where the teacher changed the same thing while we were waiting for the network */
  function apply(name, cur, take, out) {
    var skipped = {}; seen[name] = {};
    if (name === 'f') { var gone = []; each(take, function (k, x) { if (x.d) gone.push(k); }); var used = gone.length && app.uses ? app.uses() : ''; /* what is shown here in something the other device did not know about stays, and goes up again */
      return Promise.all(gone.map(function (id) { return used.indexOf(id) >= 0 ? P.again(id, out[id].t) : P.drop(id, out[id].t); })).then(function () { return skipped; }); }
    if (name === 'n') { if (take.l && take.l.v) P.names(take.l.v); return Promise.resolve(skipped); } /* joined with the names that are here; the next round sends the joined list */
    if (name.charAt(0) === 'h') { var add = {}; each(take, function (k, x) { if (!x.d) add[k] = x.v; }); return P.adopt(add).then(function () { if (Object.keys(add).length && app.names) app.names(); return skipped; }); }
    if (!Object.keys(take).length) return Promise.resolve(skipped);
    var all = app.read(); if (!all) throw Error('left'); var now = all[name] || {}, go = {};
    each(take, function (k, x) { var a = now[k], c = cur[k]; if ((a === undefined) !== (c === undefined) || a !== undefined && h(a) !== h(c)) skipped[k] = 1; else go[k] = x; });
    app.write(name, go); lost.changed = true;
    var after = app.read()[name] || {}; each(go, function (k, x) { if (!x.d && after[k] !== undefined) seen[name][k] = h(after[k]); });
    return Promise.resolve(skipped);
  }

  /* ---------- files ---------- */
  function path(id) { return 'users/' + uid + '/' + DIR + '/' + id; }
  function total() { var n = 0; each(base.f.e, function (k, x) { if (!x.d && x.v) n += x.v.s || 0; }); return n; }
  /* up: what is here and not there yet. Returns the list of files as it should be */
  function filesUp() {
    var cur = {}, sum = total();
    each(base.f.e, function (k, x) { if (!x.d) cur[k] = x.v; });
    return Promise.all([P.list(), P.kv('gone:' + uid)]).then(function (r) {
      var gone = r[1] || {}, have = {}, todo;
      r[0].forEach(function (x) { have[x.id] = x; });
      each(gone, function (id) { if (!have[id]) { if (cur[id]) sum -= cur[id].s || 0; delete cur[id]; } });
      todo = r[0].filter(function (x) { var y = base.f.e[x.id]; return !cur[x.id] && (!y || !y.d || x.at > y.t); }).sort(function (a, b) { return (refused[a.id] || 0) - (refused[b.id] || 0) || a.size - b.size; }); /* those that were refused before wait for the end */
      full = false; var g = gen, sent = 0, bytes = 0, bad = 0;
      return chain(todo, function (x) {
        chk(g); if (bad > 2) return; if (sum + x.size > LIMIT) { full = true; return; }
        if (sent >= 20 || bytes > 30 * 1048576) { again = true; return; } sent++; bytes += x.size; /* the list is written now and then, so a break in the middle costs little */
        return P.get(x.id).then(function (b) { return b ? P.lockFile(K, b, uid + '/' + x.id) : null; }).then(function (b) { return b ? F.st.upload(path(x.id), b, null, 'sealed') : null; }).then(function (u) { if (u !== null) { cur[x.id] = { s: x.size, ty: x.type }; sum += x.size; } }).catch(function (e) { chk(g); bad++; refused[x.id] = (refused[x.id] || 0) + 1; if (window.console) console.warn('sync file', e && (e.code || e.message)); }); /* one file that did not go up does not hold the others, nor the list of those that did */
      }).then(function () {
        return { bad: bad, cur: cur, ids: Object.keys(gone).filter(function (id) { return !have[id]; }) };
      });
    });
  }
  /* only after the list says they are gone */
  function filesGone(ids) { return ids.length ? Promise.all(ids.map(function (id) { return Promise.resolve(F.st.delUrl(path(id))).catch(function () {}); })).then(function () { return P.ungone(uid, ids); }) : null; }
  var asking = {};
  /* down: a file that is on another device */
  function file(id) {
    if (asking[id]) return asking[id];
    if (!ready() || !F.st || !F.st.read) return Promise.resolve(null);
    return asking[id] = getKey().then(function () { return load('f'); }).then(function () { var x = base.f.e[id]; if (!x || x.d) return null; return F.st.read(path(id)).then(function (b) { return P.unlockFile(K, b, uid + '/' + id, x.v.ty); }).then(function (b) { return P.arrive(id, b).catch(function () {}).then(function () { return b; }); }); })
      .then(function (b) { delete asking[id]; return b; }, function () { delete asking[id]; return null; });
  }
  function filesDown() {
    var l = []; each(base.f.e, function (id, x) { if (!x.d && !P.has(id) && x.v && x.v.s < BIG) l.push([id, x.v.s]); }); if (!l.length) return;
    l.sort(function (a, b) { return a[1] - b[1]; }); var g = gen, got = 0;
    chain(l, function (x) { return g === gen ? file(x[0]).then(function (b) { if (b) got++; }) : null; }).then(function () { if (g === gen && got) { P.retry(); if (app.redraw) app.redraw(); } });
  }

  /* ---------- one round ---------- */
  function round() {
    var head, cur, g = gen, st = F.st && F.st.read; touched = false;
    function still() { chk(g); }
    return P.ready.then(getKey).then(function () { return read(box('head')); }).then(function (x) {
      still(); head = x && x.r || {}; return app.before ? app.before(function (n) { return P.tag(K, n); }) : null;
    }).then(function () {
      still(); cur = app.only ? {} : app.read(); if (!cur) throw Error('left'); each(P.hidden(), function (k, v) { var d = 'h' + parseMark(k); (cur[d] = cur[d] || {})[k] = v; }); if (P.nameList().length) cur.n = { l: P.nameList() };
      var names = { f: 1 }; each(cur, function (k) { names[k] = 1; }); each(head, function (k) { if (wants(k)) names[k] = 1; });
      return P.keysOf('sy:' + uid + ':').then(function (l) { l.forEach(function (k) { if (wants(k)) names[k] = 1; }); return Object.keys(names).sort(function (a, b) { return (a === 'f') - (b === 'f') || (a < b ? -1 : 1); }); });
    }).then(function (names) {
      return chain(names, function (n) { return load(n).then(function () { still();
        if (n !== 'f') return drawer(n, head[n], cur[n] || {});
        if (!st) return;
        /* first what the others did with files, then ours */
        return (head.f && head.f[0] !== base.f.rev ? drawer('f', head.f, onlyLive()) : Promise.resolve()).then(filesUp).then(function (r) { still(); return drawer('f', base.f.rev ? [base.f.rev, base.f.n] : undefined, r.cur).then(function () { still(); return filesGone(r.ids); }).then(function () { if (r.bad) { filesDown(); P.retry(); throw Error('files'); } }); });
      }); });
    }).then(function () { still(); if (touched && app.setStamp) { stamp = P.rnd(); app.setStamp(stamp); return Promise.all(Object.keys(base).filter(function (n) { return !own(n); }).map(save)); } }).then(function () { still(); last = Date.now(); if (st) { if (app.bytes) app.bytes(total(), full); P.retry(); filesDown(); } if (lost.changed) { lost.changed = false; if (app.redraw) app.redraw(); } });
  }
  function onlyLive() { var c = {}; each(base.f.e, function (k, x) { if (!x.d) c[k] = x.v; }); return c; }
  function parseMark(k) { var n = 0, i; for (i = 0; i < 4; i++) n = n * 2 + (k.charAt(i) === '\u200C' ? 1 : 0); return n.toString(16); }
  function go() {
    clearTimeout(timer); timer = 0;
    if (!ready() || !app) return Promise.reject(Error('off'));
    if (navigator.onLine === false) { set('off'); return Promise.reject(Error('offline')); }
    if (running) { again = true; return running; }
    set('busy');
    var one = function () { return round(); }, lock = navigator.locks && navigator.locks.request ? function () { return navigator.locks.request('gesher-sync' + (TEST ? '-stg' : ''), one); } : one;
    var g = gen, mine = lock().then(function () { chk(g); running = null; fails = 0; set('ok'); if (again) { again = false; return go(); } }, function (e) { if (g !== gen) throw e; running = null; again = false; set('fail'); if (window.console) console.warn('sync', e && (e.code || e.message)); if (/part|slow/.test(e && e.message)) touch(15000); else if (navigator.onLine !== false && e && e.message !== 'left') touch(Math.min(1800000, 10000 * Math.pow(2, fails++))); throw e; });
    return running = mine;
  }
  function touch(ms) { if (!app || !uid) return; clearTimeout(timer); timer = setTimeout(function () { go().catch(function () {}); }, typeof ms === 'number' ? ms : WAIT); }

  /* a: read() -> { drawer: { key: value } }, write(drawer, { key: { v } or { d: 1 } }), and what to do afterwards */
  function start(fbx, user, a) {
    if (uid !== user) { gen++; running = null; again = false; K = null; base = {}; last = 0; asking = {}; } F = fbx; uid = user; app = a; stamp = a.stamp ? a.stamp() : '';
    if (P) P.onchange = touch; return go();
  }
  function stop() { gen++; running = null; again = false; uid = ''; app = null; K = null; base = {}; clearTimeout(timer); set('off'); }
  document.addEventListener('visibilitychange', function () { if (!app) return; if (document.visibilityState === 'hidden') { if (timer) go().catch(function () {}); } else if (Date.now() - last > 20000) touch(300); });
  window.addEventListener('online', function () { touch(1500); });

  window.Sync = { key: function () { return ready() ? getKey() : Promise.reject(Error('off')); }, start: start, stop: stop, touch: touch, now: go, file: file, state: function () { return state; }, on: function () { return !!(app && uid); }, waiting: function () { return full || !!timer || !!running || state !== 'ok'; },
    /* the account is being deleted: everything of this kind goes, on the server */
    wipe: function (fbx, user) { var L = 'data/users/' + user + '/lists/'; stop();
      return chain(['safe', 'safestg', 'safekey'], function (c) { return fbx.db.collection(L + c).get().then(function (s) { return chain(s.docs || [], function (d) { return fbx.db.doc(L + c + '/' + d.id)['delete'](); }); }); }).then(function () { return fbx.st && fbx.st.wipe ? fbx.st.wipe('users/' + user + '/v').then(function () { return fbx.st.wipe('users/' + user + '/vs'); }) : 0; }); } };
})();
