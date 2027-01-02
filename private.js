/* What never leaves the teacher's computer in the open, and the gate that makes sure of it. It leaves only as closed packets, for the same teacher's
   other devices (sync.js), or when the teacher chose to share it.
   Shared by index.html and presentations/index.html. sw.js serves the files kept here at the address /_blob/<id>.
   Three parts:
   1. files   - pictures, videos and documents, kept in this browser's own database. In games and boards they are written as /_blob/<id>.
   2. hidden  - names and photos inside a deck or a wheel. The account gets "ילד 1" with an invisible number; the real words stay here.
   3. wrap()  - every write to the server goes through it. It takes out whatever may not leave, whoever wrote it.
   The rule and the reasons: legal/index.html and AGENTS.md. Plain ES5 on purpose: old iPads load this file as is. */
(function () {
  'use strict';
  var TEST = /^\/staging(\/|$)/.test(location.pathname), NAME = 'gesher-private' + (TEST ? '-stg' : '');
  var DEV = /\/_blob\/([\w-]+)/, DEVALL = /\/_blob\/([\w-]+)/g, MINE = /https:\/\/firebasestorage\.googleapis\.com\/v0\/b\/[\w.-]+\/o\/users%2F([\w-]+)%2Fm%2F([\w.%-]+?)(\?[\w=&%.-]*)?(?=$|["'\\#\s)])/g;
  var MARK = /[\u200B\u200C]{32}/, user = '', opening = null;
  var hid = {}, back = {}, whose = {}, have = {}, sure = {}, held = {}, ups = {}; /* sure: written for certain. held: could not be written, and waits in the memory */

  /* ---------- the database ---------- */
  function open() {
    return opening || (opening = new Promise(function (done) {
      /* a storage that never answers counts as no storage: see L in core.html */
      var t = setTimeout(function () { t = 0; done(null); }, 10000), ok = function (d) { if (!t) { if (d) d.close(); return; } clearTimeout(t); done(d); };
      try {
        var q = indexedDB.open(NAME, 1);
        q.onupgradeneeded = function () { q.result.createObjectStore('files', { keyPath: 'id' }); q.result.createObjectStore('kv', { keyPath: 'id' }); };
        q.onsuccess = function () { var d = q.result; d.onversionchange = function () { d.close(); opening = null; }; d.onclose = function () { opening = null; }; ok(d); };
        q.onerror = function () { opening = null; ok(null); };
      } catch (e) { ok(null); }
    }));
  }
  /* an iPhone that comes back from the background may cut the connection, while the page stays open. So one more try, with a new connection */
  function run(store, mode, fn, again) {
    var mine = open();
    return mine.then(function (d) {
      if (!d) throw Error('storage');
      return new Promise(function (ok, no) { var t = d.transaction(store, mode), r = fn(t.objectStore(store)); t.oncomplete = function () { ok(r && r.result); }; t.onerror = t.onabort = function () { no(t.error || r && r.error || Error('storage')); }; });
    }).catch(function (e) {
      if (again || noRoom(e) || e && e.message === 'storage' && opening === mine) throw e;
      if (opening === mine) { opening = null; mine.then(function (d) { try { if (d) d.close(); } catch (x) {} }); }
      return run(store, mode, fn, true);
    });
  }
  function noRoom(e) { return !!e && /quota/i.test((e.name || '') + (e.message || '')); }
  function kv(id) { return run('kv', 'readonly', function (s) { return s.get(id); }).then(function (r) { return r ? r.v : undefined; }, function () { return undefined; }); }
  function kvPut(id, v) { return run('kv', 'readwrite', function (s) { return s.put({ id: id, v: v, owner: user }); }); }
  function kvDel(id) { return run('kv', 'readwrite', function (s) { return s.delete(id); }).catch(function () {}); }
  function rnd() { var a = new Uint8Array(12); (window.crypto || window.msCrypto).getRandomValues(a); return [].map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }
  function hash(s) { var h = 5381, g = 52711, i, c; for (i = 0; i < s.length; i++) { c = s.charCodeAt(i); h = (h * 33) ^ c; g = (g * 31) ^ c; } return (h >>> 0).toString(36) + (g >>> 0).toString(36) + s.length.toString(36); }
  function keep() { try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {} }

  var ready = Promise.all([
    run('kv', 'readonly', function (s) { return s.getAll(); }).catch(function () { return []; }),
    run('files', 'readonly', function (s) { return s.getAllKeys(); }).catch(function () { return []; })
  ]).then(function (r) {
    r[0].forEach(function (x) { if (x.id.indexOf('names:') === 0) byUser[x.id.slice(6)] = x.v || []; if (x.id.indexOf('h:') === 0) { hid[x.id.slice(2)] = x.v; whose[x.id.slice(2)] = x.owner || ''; back[x.owner + '\n' + x.v] = x.id.slice(2); } if (x.id === 'ups') ups = x.v || {}; });
    r[1].forEach(function (k) { have[k] = sure[k] = 1; });
  });

  /* ---------- files ---------- */
  function put(id, blob) { return arrive(id, blob).then(function (r) { hint(); return r; }); }
  function arrive(id, blob) { keep(); have[id] = 1; return run('files', 'readwrite', function (s) { return s.put({ id: id, blob: blob, type: blob.type || '', owner: user, at: Date.now() }); }).then(function () { sure[id] = 1; delete held[id]; if (window.Private && Private.onarrive) Private.onarrive(id); return '/_blob/' + id; }, function (e) { delete have[id]; if (noRoom(e) && window.Private && Private.onfull) Private.onfull(); throw e; }); }
  function add(blob) { return put(rnd(), blob); }
  function get(id) { return run('files', 'readonly', function (s) { return s.get(id); }).then(function (r) { return r ? r.blob : held[id] || null; }, function () { return held[id] || null; }); }
  /* deleted by the teacher: sync.js takes it off the account and the other devices too */
  function del(id) { var u = user; delete have[id]; delete sure[id]; delete held[id]; return run('files', 'readwrite', function (s) { return s.delete(id); }).catch(function () {}).then(function () { return u ? goneQ = goneQ.then(function () { return kv('gone:' + u); }).then(function (g) { g = g || {}; g[id] = 1; return kvPut('gone:' + u, g); }).catch(function () {}) : 0; }).then(hint); }
  var goneQ = Promise.resolve();
  function ungone(u, ids) { return goneQ = goneQ.then(function () { return kv('gone:' + u); }).then(function (g) { g = g || {}; ids.forEach(function (i) { delete g[i]; }); return kvPut('gone:' + u, g); }).catch(function () {}); }
  /* deleted on another device, before t */
  function drop(id, t) { return run('files', 'readonly', function (s) { return s.get(id); }).then(function (r) { if (!r || r.at > t) return; delete have[id]; delete sure[id]; delete urls[id]; return run('files', 'readwrite', function (s) { return s.delete(id); }); }).catch(function () {}); }
  /* deleted on another device, but something here still shows it: it counts as new, and goes back to the account */
  function again(id, t) { return run('files', 'readonly', function (s) { return s.get(id); }).then(function (r) { if (!r) return; r.at = Math.max(Date.now(), t + 1); return run('files', 'readwrite', function (s) { return s.put(r); }); }).catch(function () {}); }
  function list() { return run('files', 'readonly', function (s) { return s.getAll(); }).then(function (l) { return l.filter(mine).map(function (x) { return { id: x.id, size: x.blob.size, type: x.type, at: x.at || 0 }; }); }); }
  function hint() { if (window.Private && window.Private.onchange) window.Private.onchange(); }
  function bytes(u) { var m = /^data:([^;,]*)(;base64)?,([\s\S]*)$/.exec(u); if (!m) return null; var raw = m[2] ? atob(m[3]) : decodeURIComponent(m[3]), b = new Uint8Array(raw.length), i; for (i = 0; i < raw.length; i++) b[i] = raw.charCodeAt(i); return new Blob([b], { type: m[1] }); }
  /* a picture written inside a game becomes a file here, and the game keeps only its address. The same picture always gets the same address */
  var saving = Promise.resolve();
  function fromData(u) { var c = u.indexOf('#') > 0 ? u.slice(u.indexOf('#')) : '', b = c ? u.slice(0, u.indexOf('#')) : u, id = 'd' + hash(b); if (!have[id]) { var f; try { f = bytes(b); saving = Promise.all([saving, put(id, f).catch(function () { held[id] = f; })]); } catch (e) { return ''; } } return '/_blob/' + id + c; }
  /* a file that an earlier version put on the server. The address here is made from the address there, so two computers agree on it */
  function fromUrl(path) { return 'u' + hash(decodeURIComponent(path)); }
  function ids(o) { var s = typeof o === 'string' ? o : JSON.stringify(o) || '', out = {}, m; s = s.replace(/%2F_blob%2F/g, '/_blob/'); DEVALL.lastIndex = 0; while ((m = DEVALL.exec(s))) out[m[1]] = 1; return Object.keys(out); }
  function oldUrls(o, uid) { var s = typeof o === 'string' ? o : JSON.stringify(o) || '', out = {}, m, i, t = [s]; if (/firebasestorage\.googleapis\.com%2F/.test(s)) t.push(s.replace(/https%3A%2F%2Ffirebasestorage[\w.%~*'()!-]*/g, function (x) { try { return ' ' + decodeURIComponent(x) + ' '; } catch (e) { return x; } }));
    for (i = 0; i < t.length; i++) { MINE.lastIndex = 0; while ((m = MINE.exec(t[i]))) if (m[1] === uid) out[m[2]] = m[0]; } return out; }
  /* moves addresses: map is { path on the server: id here } */
  function moveUrls(o, uid, map) {
    return walk(o, function (v) {
      if (v.indexOf('firebasestorage') < 0) return v;
      var cut = v.indexOf('#v='), one = function (x) { MINE.lastIndex = 0; var m = MINE.exec(x); return m && m[1] === uid && map[m[2]] ? '/_blob/' + map[m[2]] + x.slice(m.index + m[0].length) : x; };
      if (cut < 0) return one(v);
      var vid = v.slice(cut + 3); try { vid = decodeURIComponent(vid); } catch (e) {} return one(v.slice(0, cut)) + '#v=' + encodeURIComponent(one(vid));
    });
  }

  /* ---------- names and photos inside something that is kept in the account ---------- */
  function walk(o, f) { if (typeof o === 'string') return f(o); if (Array.isArray(o)) return o.map(function (x) { return walk(x, f); }); if (o && typeof o === 'object') { var r = {}, k; for (k in o) if (Object.prototype.hasOwnProperty.call(o, k)) r[k] = walk(o[k], f); return r; } return o; }
  function hide(v, label) {
    if (typeof v !== 'string' || !v || MARK.test(v)) return v;
    var k = user + '\n' + v, id = back[k], i, a;
    if (!id) { a = new Uint8Array(4); window.crypto.getRandomValues(a); id = ''; for (i = 0; i < 32; i++) id += (a[i >> 3] >> (i & 7)) & 1 ? '\u200C' : '\u200B'; hid[id] = v; back[k] = id; whose[id] = user; keep(); kvPut('h:' + id, v).then(hint, function () {}); }
    return label + id;
  }
  /* the hidden words of this teacher, and those that came from another device */
  function hidden() { var r = {}, k; for (k in hid) if (!whose[k] || whose[k] === user) r[k] = hid[k]; return r; }
  function adopt(m) { return Promise.all(Object.keys(m).map(function (id) { hid[id] = m[id]; whose[id] = user; if (!back[user + '\n' + m[id]]) back[user + '\n' + m[id]] = id; return kvPut('h:' + id, m[id]).catch(function () {}); })); }
  function show(o) { return walk(o, function (v) { var m = MARK.exec(v); return m && Object.prototype.hasOwnProperty.call(hid, m[0]) ? hid[m[0]] : v; }); }
  function plain(o) { return walk(o, function (v) { return v.replace(/[\u200B\u200C]{32}/g, ''); }); }

  /* a pupil's name that the teacher typed anywhere else: a title, a question, a card on the general board, a message to the site.
     The account gets "תלמיד" in its place, and the full words stay here. A name that is also an everyday word (COMMON) is left alone only
     in what is read aloud, searched or shared, where swapping it would spoil the game and it points at no one */
  var byUser = {}, res = {}, COMMON = ' אביב אגם אור אורה אושר אלה אמת ארז אריה בן בר בת גיל גל גפן דב דבש דגן דור דקל דרור הדס הדר ורד זאב זוהר זיו חיים חן טוהר טל יונה ים יער ירדן כוכב כרמל לב לביא מור מים מתן נוי נור נחל ניצן ספיר סתיו עדי עדן עופר ענבר פז פנינה פרח צבי צור קשת רון רותם רז רינה שוקו שושנה שחר שי שיר שלום שמש שקד תום תות תמר ';
  /* a name stays on the list after the pupil is deleted: old titles may still have it */
  function names(list) { list = (byUser[user] || []).concat((list || []).filter(function (n) { return n && (byUser[user] || []).indexOf(n) < 0; })); if (JSON.stringify(byUser[user] || []) === JSON.stringify(list)) return false; byUser[user] = list; kvPut('names:' + user, list).catch(function () {}); return true; }
  function nameRe(open, extra) {
    var l = {}, k, out;
    (byUser[user] || []).concat(extra || []).forEach(function (n) { n = String(n).trim(); [n, n.split(/\s+/)[0]].forEach(function (x) { if (x.length > 1 && /[A-Za-z\u05d0-\u05ea]/.test(x) && !(open && COMMON.indexOf(' ' + x + ' ') >= 0)) l[x] = 1; }); });
    out = Object.keys(l).sort(function (a, b) { return b.length - a.length; }); if (!out.length) return null; k = out.join('\n');
    return res[k] || (res[k] = new RegExp('(^|[^\u05d0-\u05eaA-Za-z0-9])([ושהלבכמ]{0,2})(?:' + out.map(function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')(?=$|[^\u05d0-\u05eaA-Za-z0-9])', 'g'));
  }
  function swap(v, re) { return /^(https?:|data:|blob:|\/_blob\/)/.test(v) || MARK.test(v) ? v : v.replace(re, '$1$2תלמיד'); }
  /* the child of a social story. Its sentences say "my name is", so here also a name that is an everyday word is never sent to be read aloud */
  var tales = {};
  function tale(n) { n = String(n || '').trim(); if (n.length < 2) return; tales[n] = 1; names([n]); }
  function inTale(t) { t = String(t || ''); return Object.keys(tales).some(function (n) { return t.indexOf(n) >= 0 && new RegExp('(^|[^\u05d0-\u05eaA-Za-z0-9])[\u05d5\u05e9\u05d4\u05dc\u05d1\u05db\u05de]{0,2}' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=$|[^\u05d0-\u05eaA-Za-z0-9])').test(t); }); }
  /* the voice gets the text with vowel points, and a name must be found in it all the same */
  function named(t) { t = String(t || '').replace(/[\u05b0-\u05bd\u05bf-\u05c7\u064b-\u0652\u0670\u0301]/g, '').replace(/\u05f3/g, "'"); if (inTale(t)) return true; var re = nameRe(true); return !!re && swap(String(t || ''), re) !== String(t || ''); }
  function words(o) { var re = nameRe(true); return re ? walk(o, function (v) { return swap(v, re); }) : o; }
  function veil(o, extra) { var re = nameRe(false, extra); return re ? walk(o, function (v) { var x = swap(v, re); return x === v ? v : hide(v, x); }) : o; }
  /* every slide, and also the slide that is kept inside a part that was copied (els[].src). A copy may hold the same names and photos */
  function all(d) { var r = [], go = function (s) { if (!s) return; r.push(s); (s.els || []).forEach(function (e) { if (e && e.src) go(e.src); }); }; (d.slides || d.sl || []).forEach(go); return r; }
  function peopleOf(d) { var l = []; all(d).forEach(function (s) { if (s && PEOPLE[s.type]) (s.people || []).forEach(function (q) { if (q.n && !MARK.test(q.n)) l.push(q.n); }); if (s) (s.els || []).forEach(function (e) { if (e && e.prv && e.kind === 'text' && e.text && !MARK.test(e.text) && l.indexOf(e.text) < 0) l.push(e.text); }); }); var t = d.style && d.style.tale; if (t && t.n && !MARK.test(t.n)) l.push(t.n); drawn(d, function (o) { if (own(o.nm) && !MARK.test(o.nm) && l.indexOf(o.nm) < 0) l.push(o.nm); }); return l; }
  /* the characters of a drawing (m/puppet.js), in a story and in any slide. A name that comes with the site is nobody's name */
  var CAST = ' ילד ילדה נועה עומר אדם מאיה איתי ליה אבא אמא סבא סבתא מורה רופאה תינוק גיבור-על ';
  function own(n) { return typeof n === 'string' && !!n.trim() && CAST.indexOf(' ' + n.trim().replace(/ /g, '-') + ' ') < 0; }
  function drawn(d, f) { all(d).forEach(function (s) { if (s) (s.items || []).concat(s.els || []).forEach(function (x) { if (x && x.sc) (x.sc.o || []).forEach(function (o) { if (o && o.k === 'kid') f(o); }); }); }); }

  /* a deck: who is here, a guest, the names on a wheel, birthdays, and every photo */
  var PEOPLE = { 'class': 1, staffin: 1, kidsin: 1, pick: 1, vote: 1 };
  function deck(d, share) {
    var H = share ? function (v, l) { return l; } : hide, kid = 0, staff = 0, day = 0, row = 0;
    d = JSON.parse(JSON.stringify(d));
    all(d).forEach(function (s) {
      if (share) { delete s.note; (s.els || []).forEach(function (e) { if (e) { delete e.rec; delete e.rw; delete e.rs; } }); } /* the teacher's line to themselves, and the teacher's own voice */
      if (PEOPLE[s.type]) (s.people || []).forEach(function (q) { var st = q.r === 'staff', l = st ? 'צוות ' + (++staff) : 'ילד ' + (++kid); if (q.n) q.n = H(q.n, l);
        ['e', 'img'].forEach(function (k) { if (pic(q[k])) q[k] = H(q[k], st ? '👩‍🏫' : '🙂'); }); });
      if (s.type === 'guest') { if (s.sub) s.sub = H(s.sub, 'מי שמגיע היום'); ['emoji', 'e', 'img', 'pic'].forEach(function (k) { if (pic(s[k])) s[k] = H(s[k], '🙋'); }); }
      if (s.type === 'wheel') (s.names || []).forEach(function (x, i, a) { a[i] = H(x, 'שם ' + (++row)); });
      if (s.type === 'month') (s.events || []).forEach(function (v) { if (v.y && v.t) v.t = H(v.t, 'יום הולדת ' + (++day)); });
      /* a name or a face that was copied by itself (prv) */
      (s.els || []).forEach(function (e) { if (e && e.prv && e.text) e.text = H(e.text, e.kind === 'text' ? 'ילד' : '🙂'); });
    });
    /* a social story is told by one child. The account gets it closed like every name (peopleOf). What is shared has no name and no photo at all */
    var t = d.style && d.style.tale, me = t && t.g === 'g' ? 'הילדה' : 'הילד';
    if (share && t && (t.n || t.p)) { var tn = t.n, tp = t.p, re = tn ? new RegExp('(^|[^\u05d0-\u05eaA-Za-z0-9])([\u05d5\u05e9\u05dc\u05d1\u05db\u05de]{0,2})' + tn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=$|[^\u05d0-\u05eaA-Za-z0-9])', 'g') : null;
      d = walk(d, function (v) { return tp && v === tp ? '🙂' : re && !/^(https?:|data:|\/_blob\/)/.test(v) ? v.replace(re, '$1$2' + me) : v; }); d.style.tale = { id: t.id, g: t.g }; }
    /* the same for a character that was drawn: the photo of a face and a name that was written stay here */
    if (share) { var ns = []; drawn(d, function (o) { if (o.look) delete o.look.ph; if (own(o.nm)) { if (ns.indexOf(o.nm.trim()) < 0) ns.push(o.nm.trim()); o.nm = 'ילד'; } });
      if (ns.length) { var nr = new RegExp('(^|[^\u05d0-\u05eaA-Za-z0-9])([\u05d5\u05e9\u05dc\u05d1\u05db\u05de]{0,2})(?:' + ns.sort(function (a, b) { return b.length - a.length; }).map(function (n) { return n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')(?=$|[^\u05d0-\u05eaA-Za-z0-9])', 'g'); d = walk(d, function (v) { return /^(https?:|data:|\/_blob\/)/.test(v) ? v : v.replace(nr, '$1$2הילד'); }); } }
    return share ? d : walk(d, function (v) { return pic(v) && v.indexOf('data:') === 0 ? hide(v, '🙂') : v; });
  }
  function pic(v) { return typeof v === 'string' && /^(data:image\/|\/_blob\/)/.test(v); }

  /* a game: items that came from the pupils' list, and every picture that is written inside it */
  function game(g, share) {
    var n = 0; g = JSON.parse(JSON.stringify(g));
    /* run and jump: the pupil who runs. In a shared copy a drawn child runs instead */
    if (share && g.type === 'run') { g.items = []; if (g.runWho === 'kid') g.runWho = g.runGirl ? 'g1' : 'b1'; }
    (g.items || []).forEach(function (x) { if (!x || !x.stu) return; n++; if (share) { x.text = 'תלמיד ' + n; if (pic(x.img)) x.img = ''; delete x.stu; } else { x.text = hide(x.text, 'תלמיד ' + n); } });
    /* what was changed in the other choices of the card (app/same.js) is the teacher's alone: not in a shared copy */
    if (share) delete g.smk; else if (g.smk) Object.keys(g.smk).forEach(function (k) { (g.smk[k].items || []).forEach(function (x, i) { if (x && x.stu) x.text = hide(x.text, 'תלמיד ' + (i + 1)); }); });
    if (g.pnames) g.pnames = share ? '' : hide(g.pnames, 'שחקן 1, שחקן 2, שחקן 3, שחקן 4');
    return share ? g : dataOut(g);
  }
  /* the same, but a picture leaves the thing it is written in only after the file is written for certain. wait() is over when all of them were tried */
  function outSure(o) { return walk(o, function (v) { if (!/^data:(image|video)\//.test(v)) return v; var x = fromData(v), m = DEV.exec(x); return m && sure[m[1]] ? x : v; }); }
  function wait() { return saving; }
  function dataOut(o) { return walk(o, function (v) { return v.indexOf('data:') === 0 && /^data:(image|video)\//.test(v) ? fromData(v) : v; }); }

  /* the teacher's own record. Only what is listed here may leave: a new kind of detail stays on the computer until someone adds it on purpose */
  var OPEN = ['id', 'updated', 'defaults', 'styles', 'communicationBoard', 'shortcuts', 'symFav', 'emoFav', 'bytes'], PRIV = ['students', 'sinfo', 'studentBoards', 'studentGroups', 'mfolders', 'mediaFav', 'qw', 'says'];
  function meta(m) { var r = {}; OPEN.forEach(function (k) { if (m[k] !== undefined) r[k] = m[k]; }); if (Array.isArray(r.shortcuts)) r.shortcuts = r.shortcuts.filter(open1); return dataOut(r); }
  function open1(x) { var s = x && x.target && x.target.scope; return !s || s === 'general'; }

  /* ---------- the gate ---------- */
  function clean(path, o, bare) { /* bare: without looking for pupils' names in free text */
    var p = path.split('/'), V = bare ? function (x) { return x; } : veil;
    if (p[0] === 'data') {
      if (p[1] === 'users' && p.length === 4) return o && o.type ? V(game(o)) : null;
      if (p[3] !== 'lists') return null;
      if (/^safe(stg|key)?$/.test(p[4])) { var at = sealed.indexOf(o); if (at < 0) return null; sealed.splice(at, 1); return o; } /* only what was closed here, by the functions below */
      if (p[4] === 'meta') return V(meta(o));
      if (p[4] === 'boardparts') return typeof o.data === 'string' ? { board: o.board, order: o.order, data: JSON.stringify(V(dataOut(JSON.parse(o.data)))) } : null;
      if (p[4] === 'decks') { if (o.deleted) return o; var raw = JSON.parse(o.deck), who = peopleOf(raw); return { id: o.id, updated: o.updated, name: V(o.name, who), deck: JSON.stringify(V(deck(raw), who)) }; }
      if (p[4] === 'remote') { var seen = sealed.indexOf(o); if (seen >= 0) { sealed.splice(seen, 1); return o; } return p[5] === 'state' || p[5] === 'cmd' ? V(dataOut(o)) : null; } /* the new remote sends only closed notes, the one of the old presentations page has these two */
      return null; /* pupils' progress, the storage list, and whatever is added one day */
    }
    /* what the teacher chose to share, the member's own record and messages to the site: never an address of a file on this computer */
    o = walk(plain(o), function (v) { return DEV.test(v) || /%2F_blob%2F/.test(v) ? '' : v; });
    if (p[0] === 'members') return o;
    var w = words(o); if (o.author) w.author = o.author; if (p[0] === 'feedback' && o.name) w.name = o.name; /* the teacher's own name */
    return w;
  }
  function wrap(F) {
    var doc = F.db.doc;
    F.db.doc = function (p) {
      var d = doc(p), set = d.set, merge = d.merge, r = {}, k; for (k in d) r[k] = d[k];
      function go(fn, o) { return ready.then(function () { var c = clean(p, o); return c ? fn(c) : undefined; }); }
      r.set = function (o) { return go(set, o); };
      if (merge) r.merge = function (o) { return go(merge, o); };
      return r;
    };
    if (F.st && F.st.upload) { var up = F.st.upload; F.st.upload = function (path, blob, onp, why) { if (why === 'sealed') { var at = sealed.indexOf(blob); if (at < 0) return Promise.reject(Error('open')); sealed.splice(at, 1); return up(path, blob, onp); } return why === 'share' ? (TEST ? Promise.resolve(URL.createObjectURL(blob)) : up(path, blob, onp)) : Promise.reject(Error('stays on this computer')); }; }
    return F;
  }

  /* ---------- a picture that the teacher chose to share goes up once, and comes down when nothing shared uses it ---------- */
  function upSave() { return kvPut('ups', ups).catch(function () {}); }
  function shareUp(F, uid, src, by, onp) {
    var data = src.indexOf('data:') === 0, id = data ? 'd' + hash(src.split('#')[0]) : (DEV.exec(src) || [])[1], u = ups[id];
    if (u) { if (u.by.indexOf(by) < 0) { u.by.push(by); upSave(); } return Promise.resolve(u.url); }
    return (data ? Promise.resolve(bytes(src.split('#')[0])) : get(id)).then(function (b) {
      if (!b) throw Error('missing');
      return F.st.upload('users/' + uid + '/m/s-' + rnd() + '.' + ((b.type.split('/')[1] || 'bin').replace('jpeg', 'jpg').replace(/\W.*/, '')), b, onp, 'share');
    }).then(function (url) { ups[id] = { url: url, by: [by] }; upSave(); return url; });
  }
  /* o with its pictures on the server, or without them */
  function share(F, uid, o, by, withPics, onp) {
    var list = {}, done = 0;
    walk(o, function (v) { var a = v.split('#v='); if (pic(v)) list[a[0]] = 1; if (a[1]) { try { a[1] = decodeURIComponent(a[1]); } catch (e) {} if (/^\/_blob\//.test(a[1])) list[a[1]] = 1; } return v; });
    var all = Object.keys(list), map = {};
    return ready.then(function () { return withPics ? all.reduce(function (p, src) { return p.then(function () { return shareUp(F, uid, src, by); }).then(function (url) { map[src] = url; done++; if (onp) onp(done, all.length); }); }, Promise.resolve()) : 0; }).then(function () {
      return walk(o, function (v) { if (!pic(v) && v.indexOf('#v=') < 0) return v; var a = v.split('#v='), b = a[1]; if (!b) return pic(v) ? map[v] || '' : v; try { b = decodeURIComponent(b); } catch (e) {} b = /^\/_blob\//.test(b) ? map[b] || '' : b; a[0] = pic(a[0]) ? map[a[0]] || '' : a[0]; return b && a[0] ? a[0] + '#v=' + encodeURIComponent(b) : ''; });
    });
  }
  function shareAdopt(id, url, by) { ups[id] = ups[id] || { url: url, by: [] }; if (ups[id].by.indexOf(by) < 0) ups[id].by.push(by); return upSave(); }
  function unshare(F, by) { return ready.then(function () { var gone = Object.keys(ups).filter(function (id) { var u = ups[id], i = u.by.indexOf(by); if (i < 0) return false; u.by.splice(i, 1); return !u.by.length; });
    return Promise.all(gone.map(function (id) { var url = ups[id].url; return Promise.resolve(F.st && F.st.delUrl ? F.st.delUrl(url) : Promise.reject()).then(function () { delete ups[id]; }, function () {}); })).then(upSave); }); }
  function shared() { return Object.keys(ups).map(function (k) { return ups[k].url; }); }

  /* ---------- closed packets for the teacher's other devices (sync.js) ---------- */
  var sealed = [], CHUNK = 4194304;
  function newKey(raw) { var o = { k: raw || b64(crypto.getRandomValues(new Uint8Array(32))) }; sealed.push(o); return o; }
  function openKey(raw) { return crypto.subtle.importKey('raw', un64(raw), 'AES-GCM', false, ['encrypt', 'decrypt']).then(function (k) { k = { aes: k, raw: raw }; return k; }); }
  function shut(K, data, name) { var iv = crypto.getRandomValues(new Uint8Array(12)); return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: new TextEncoder().encode(name) }, K.aes, data).then(function (x) { var r = new Uint8Array(12 + x.byteLength); r.set(iv); r.set(new Uint8Array(x), 12); return r; }); }
  function unshut(K, a, name) { a = new Uint8Array(a); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: a.slice(0, 12), additionalData: new TextEncoder().encode(name) }, K.aes, a.slice(12)); }
  function long64(a) { var s = '', i; for (i = 0; i < a.length; i += 32768) s += String.fromCharCode.apply(null, a.subarray(i, i + 32768)); return btoa(s); }
  function lock(K, text, name) { return shut(K, new TextEncoder().encode(text), name).then(function (a) { closed = long64(a); return closed; }); }
  function unlock(K, s, name) { return unshut(K, un64(s), name).then(function (x) { return new TextDecoder().decode(x); }); }
  /* a closed note between two devices of the same teacher (the phone as a remote) */
  function wire(K, text, name) { return shut(K, new TextEncoder().encode(text), name).then(function (a) { var o = { d: long64(a) }; sealed.push(o); return o; }); }
  /* a packet may go up only if its letters came out of lock() */
  var closed = '';
  function packet(s) { if (!s || closed.indexOf(s) < 0) throw Error('open'); var o = { d: s }; sealed.push(o); return o; }
  function packetHead(m) { for (var k in m) if (!/^[a-z0-9]{1,40}$/.test(k) || !/^[a-f0-9]{12}$/.test(m[k][0]) || typeof m[k][1] !== 'number') throw Error('open'); var o = { r: m }; sealed.push(o); return o; }
  function tag(K, text) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(K.raw + '\n' + text)).then(function (x) { return [].map.call(new Uint8Array(x).slice(0, 10), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }); }
  /* a file is closed in pieces of 4MB, so a video does not have to fit in memory at once */
  function lockFile(K, blob, name) { var n = Math.max(1, Math.ceil(blob.size / CHUNK)), out = [], i = 0;
    function next() { if (i === n) { var b = new Blob(out, { type: 'application/octet-stream' }); sealed.push(b); return b; } var j = i++; return buf(blob.slice(j * CHUNK, (j + 1) * CHUNK)).then(function (x) { return shut(K, x, name + '/' + j + '/' + n); }).then(function (x) { out.push(new Blob([x])); return next(); }); } return Promise.resolve().then(next); }
  function unlockFile(K, blob, name, type) { var S = CHUNK + 28, n = Math.max(1, Math.ceil(blob.size / S)), out = [], i = 0;
    function next() { if (i === n) return new Blob(out, { type: type || '' }); var j = i++; return buf(blob.slice(j * S, (j + 1) * S)).then(function (x) { return unshut(K, x, name + '/' + j + '/' + n); }).then(function (x) { out.push(new Blob([x])); return next(); }); } return Promise.resolve().then(next); }
  function keysOf(pre) { return run('kv', 'readonly', function (s) { return s.getAllKeys(); }).then(function (l) { return l.filter(function (k) { return k.indexOf(pre) === 0; }).map(function (k) { return k.slice(pre.length); }); }, function () { return []; }); }

  /* ---------- the file that moves everything to another computer: a line that lists the parts, then the parts ---------- */
  function mine(x) { return !x.owner || x.owner === user; }
  function key(pw, salt) { return crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']).then(function (k) { return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: 310000, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); }); }
  function buf(b) { return b.arrayBuffer ? b.arrayBuffer() : new Response(b).arrayBuffer(); }
  function b64(a) { return btoa(String.fromCharCode.apply(null, new Uint8Array(a))); }
  function un64(s) { var r = atob(s), a = new Uint8Array(r.length), i; for (i = 0; i < r.length; i++) a[i] = r.charCodeAt(i); return a; }
  function pack(data, pw, extra) { /* extra: { id: blob } kept elsewhere */
    var salt = crypto.getRandomValues(new Uint8Array(16)), K = null;
    var seal = function (b) { if (!K) return Promise.resolve(b); var iv = crypto.getRandomValues(new Uint8Array(12)); return buf(b).then(function (x) { return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, K, x); }).then(function (x) { return new Blob([iv, x]); }); };
    return ready.then(function () { return pw ? key(pw, salt) : null; }).then(function (k) { K = k; return Promise.all([run('files', 'readonly', function (s) { return s.getAll(); }), run('kv', 'readonly', function (s) { return s.getAll(); })]); }).then(function (r) {
      var files = r[0].filter(mine), k; for (k in extra || {}) files.push({ id: k, blob: extra[k], type: extra[k].type });
      var parts = [], list = [];
      return files.reduce(function (p, f) { return p.then(function () { return seal(f.blob); }).then(function (b) { list.push({ id: f.id, type: f.type || f.blob.type || '', size: b.size }); parts.push(b); }); }, Promise.resolve()).then(function () {
        return seal(new Blob([JSON.stringify({ data: data, hidden: r[1].filter(function (x) { return x.id.indexOf('h:') === 0 && mine(x); }).map(function (x) { return [x.id.slice(2), x.v]; }), files: list })]));
      }).then(function (main) { return new Blob([JSON.stringify({ app: 'gesher-private', v: 1, salt: pw ? b64(salt) : '', main: main.size }) + '\n', main].concat(parts), { type: 'application/octet-stream' }); });
    });
  }
  function head(file) { return buf(file.slice(0, 300)).then(function (a) { var t = new TextDecoder().decode(a), n = t.indexOf('\n'), h = null; try { h = JSON.parse(t.slice(0, n)); } catch (e) {} if (!h || h.app !== 'gesher-private') throw Error('file'); h.at = new TextEncoder().encode(t.slice(0, n)).length + 1; return h; }); }
  function unpack(file, pw) {
    var K = null, h, rd = function (b) { return K ? buf(b).then(function (x) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(x, 0, 12) }, K, new Uint8Array(x, 12)); }) : buf(b); };
    return head(file).then(function (x) { h = x; return h.salt ? key(pw || '', un64(h.salt)) : null; }).then(function (k) { K = k; return rd(file.slice(h.at, h.at + h.main)); }).then(function (a) {
      var m = JSON.parse(new TextDecoder().decode(a)), at = h.at + h.main;
      m.hidden.forEach(function (x) { hid[x[0]] = x[1]; whose[x[0]] = user; back[user + '\n' + x[1]] = x[0]; });
      return m.hidden.reduce(function (p, x) { return p.then(function () { return kvPut('h:' + x[0], x[1]); }); }, Promise.resolve()).then(function () {
        return m.files.reduce(function (p, f) { return p.then(function () { var b = file.slice(at, at + f.size); at += f.size; return rd(b); }).then(function (x) { return put(f.id, new Blob([x], { type: f.type })); }); }, Promise.resolve());
      }).then(function () { return m.data; });
    });
  }
  function wipe() { return Promise.all(['files', 'kv'].map(function (st) { return run(st, 'readonly', function (s) { return s.getAll(); }).then(function (l) { return run(st, 'readwrite', function (s) { l.forEach(function (x) { if (mine(x) && x.id !== 'ups') s.delete(x.id); }); }); }).catch(function () {}); })).then(function () { hid = {}; back = {}; whose = {}; have = {}; sure = {}; held = {}; byUser[user] = []; }); } /* 'ups' stays: only what was shared in public, so that it can still be taken down */

  /* ---------- showing a file when the service worker is not there yet, and a quiet sign when the file has not arrived from another device ---------- */
  var AWAY = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="16" fill="#eef4f8"/><g fill="none" stroke="#6d8594" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><rect x="26" y="30" width="68" height="46" rx="6"/><path d="M50 90h20M60 76v14M38 66l14-14 10 10 6-6 12 12"/></g></svg>'), urls = {};
  function url(id) { return urls[id] ? Promise.resolve(urls[id]) : get(id).then(function (b) { return b || (window.Sync ? Sync.file(id) : null); }).then(function (b) { return b ? (urls[id] = URL.createObjectURL(b)) : ''; }); }
  document.addEventListener('error', function (e) {
    var t = e.target, m = t && t.getAttribute && /^(IMG|VIDEO)$/.test(t.tagName) && DEV.exec(t.getAttribute('src') || ''); if (!m || t._dev === m[1]) return; t._dev = m[1];
    e.stopImmediatePropagation();
    url(m[1]).then(function (u) { if (u) t.src = u; else if (t.tagName === 'IMG') { t.src = AWAY; t.title = 'התמונה עוד לא הגיעה למכשיר הזה'; away.push([t, m[1]]); } else away.push([t, m[1]]); });
  }, true);
  var away = [];
  function retry() { var l = away; away = []; l.forEach(function (x) { if (x[0].isConnected === false) return; url(x[1]).then(function (u) { if (u) { x[0].src = u; x[0].removeAttribute('title'); } else away.push(x); }); }); }
  var net = window.fetch;
  if (net) window.fetch = function (a, o) { var m = typeof a === 'string' && /^(https?:\/\/[^\/]+)?\/_blob\/([\w-]+)/.exec(a); return m && (!m[1] || m[1] === location.origin) ? get(m[2]).then(function (b) { return b || (window.Sync ? Sync.file(m[2]) : null); }).then(function (b) { return b ? new Response(b, { headers: { 'Content-Type': b.type || 'application/octet-stream' } }) : new Response('', { status: 404 }); }) : net.call(window, a, o); };

  window.Private = { names: names, tale: tale, named: named, words: words, ready: ready, user: function (u) { user = u || ''; }, add: add, put: put, get: get, del: del, has: function (id) { return !!have[id]; }, ids: ids, fromData: fromData, fromUrl: fromUrl, bytes: bytes, oldUrls: oldUrls, moveUrls: moveUrls,
    kv: kv, kvPut: kvPut, kvDel: kvDel, walk: walk, hide: hide, show: show, plain: plain, deck: deck, game: game, meta: meta, clean: clean, keys: PRIV, general: open1, isPic: pic, out: dataOut, outSure: outSure, wait: wait, noRoom: noRoom, again: again,
    wrap: wrap, share: share, shareUp: shareUp, shareAdopt: shareAdopt, unshare: unshare, shared: shared, pack: pack, head: head, unpack: unpack, wipe: wipe,
    hash: hash, rnd: rnd, arrive: arrive, drop: drop, list: list, ungone: ungone, hidden: hidden, adopt: adopt, keysOf: keysOf, newKey: newKey, openKey: openKey, lock: lock, unlock: unlock, wire: wire, packet: packet, packetHead: packetHead, tag: tag, lockFile: lockFile, unlockFile: unlockFile, retry: retry, nameList: function () { return byUser[user] || []; }, onchange: null };
})();
