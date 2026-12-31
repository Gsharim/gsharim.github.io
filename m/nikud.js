/* Vowel points for the voice only: the ready content of the site, sentence by sentence, as it should be said (m/nikud.txt).
   The screen and the marking of the word that is read stay without them. In a sentence that is not in the list, only words that are sure get points (guess).
   A line in the list is the sentence with its points. When the voice needs other letters ("2 נרות" is said "שני נרות"), the line is: the text, a tab, what is said.
   How the list is made and corrected: AGENTS.md, "ניקוד לקול" */
(function () {
  var MARKS = /[\u05b0-\u05bd\u05bf-\u05c7]/g, E = '[\\s"\u201c\u201d\u201e\'()\\[\\].,!?:;\u2026\u00b7-]*', EDGE = new RegExp('^(' + E + ')([\\s\\S]*?)(' + E + ')$');
  var map = null, job = null, many = null, sole = null;
  var bare = function (s) { return s.replace(MARKS, ''); }, core = function (s) { return EDGE.exec(s)[2]; };
  function load() {
    return job || (words(), job = fetch('m/nikud.txt').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      var m = new Map();
      t.split('\n').forEach(function (l) { if (!l) return; var i = l.indexOf('\t'); if (i < 0) m.set(bare(l), l); else m.set(l.slice(0, i), l.slice(i + 1)); });
      map = m;
    }).catch(function () { job = null; }));
  }
  /* what the teacher corrected (app/sayfix.js): "s:" a whole sentence, "w:" a word in every sentence. {p: how it is said, a: a recording of hers} */
  var mine = function () { return null; };
  function fixed(c) { var m = mine(), x = m && m['s:' + bare(c)]; return x && x.p || ''; }
  /* one piece, with the marks around it kept as they are */
  function one(s) { var p = EDGE.exec(s), v = p[2] && (fixed(p[2]) || word(map && map.get(p[2]) || '')); return v ? p[1] + v + p[3] : ''; }
  /* the words that she corrected everywhere */
  function word(t) { var m = mine(); return m && t ? t.replace(/[\u05d0-\u05ea][\u05b0-\u05bd\u05bf-\u05c7\u05d0-\u05ea\u05f3'"\u05f4]*/g, function (w) { var x = m['w:' + bare(w)]; return x && x.p || w; }) : t; }
  function cut(s, by, rest) { var a = s.split(by); return a.length < 2 ? rest(s) : a.map(function (x, i) { return i % 2 ? x : x && (one(x) || rest(x)); }).join(''); }
  /* ---------- text that a teacher wrote ----------
     Points only the words that are sure: a word that has one way in all the ready sentences, or one that is written the same way beside the same neighbour.
     A word that can be read in two ways and has no such neighbour stays without points, and the voice decides as before. */
  var ways = null, near = null;
  function count(o, k, s, w) { var x = o.get(k); if (!x) o.set(k, x = {}); (x[s] || (x[s] = { n: 0, p: w })).n++; }
  function learn() {
    if (ways) return; ways = new Map(); near = new Map();
    /* the same words come back many times: each one is worked out once */
    var seen = new Map(), L = [], of = function (w) { var x = seen.get(w); if (!x) seen.set(w, x = { w: w, b: plain(w), s: w.search(MARKS) < 0 ? '' : sound(w) }); return x; };
    map.forEach(function (v, k) { if (bare(v) === k) L.push((v.match(WORD) || []).map(of)); });
    L.forEach(function (l) { l.forEach(function (x) { if (x.s) count(ways, x.b, x.s, x.w); }); });
    var two = {}; ways.forEach(function (c, b) { if (Object.keys(c).length > 1) two[b] = 1; });
    L.forEach(function (l) { l.forEach(function (x, i) {
      if (!x.s || !two[x.b]) return;
      if (i) count(near, l[i - 1].b + ' ' + x.b + '<', x.s, x.w); if (l[i + 1]) count(near, x.b + ' ' + l[i + 1].b + '>', x.s, x.w);
    }); });
  }
  function plain(w) { return bare(w).replace(/'/g, '\u05f3').replace(/"/g, '\u05f4'); }
  function guess(t) {
    if (!map) return t; learn();
    var W = (t.match(WORD) || []).map(plain), i = -1;
    return t.replace(WORD, function (w) {
      i++; if (w.length < 2 || w.search(MARKS) >= 0) return w;
      var c = ways.get(W[i]); if (!c) return sole && sole[W[i]] || w; var k = Object.keys(c);
      var own = function (p) { return w.indexOf("'") < 0 && w.indexOf('"') < 0 ? p : p.replace(/\u05f3/g, "'").replace(/\u05f4/g, '"'); };
      /* "do" and "did" are written the same ("\u05e7\u05e4\u05e6\u05d5"), and so are "in the" and "in a": not sure */
      var q = c[k[0]].p, doubt = many && many[W[i]] || !i && /^(.\u05b8..\u05b0?.|\u05d4\u05b4.*)\u05d5\u05bc$/.test(q) || /^[\u05d1\u05db\u05dc]\u05bc?\u05b0/.test(q) && ways.has('\u05d4' + W[i].slice(1));
      if (k.length === 1) return c[k[0]].n > 1 && !doubt ? own(q) : w;
      var a = i && near.get(W[i - 1] + ' ' + W[i] + '<') || {}, b = W[i + 1] && near.get(W[i] + ' ' + W[i + 1] + '>') || {}, all = 0, top = null, most = 0;
      k.forEach(function (s) { var n = (a[s] ? a[s].n : 0) + (b[s] ? b[s].n : 0); all += n; if (n > most) { most = n; top = c[s].p; } });
      return all > 1 && most / all >= .9 ? own(top) : w;
    });
  }
  /* the whole text, then its sentences, then the parts between commas. "rest" says what to do with a part that is not in the list */
  function put(t, rest0) {
    var rest = function (x) { return word(guess(rest0(x))); };
    if (!map && !mine()) return rest0(t);
    if (t.search(MARKS) >= 0) return one(t) || rest(t); /* points that were written on purpose stay */
    t = t.replace(/\u05be/g, '-').replace(/\s+/g, ' ').trim();
    return one(t) || cut(t, /([.!?:\u2026]\s+)/, function (s) { return cut(s, /(,\s+)/, rest); });
  }
  /* ---------- for the teacher's window: the ways a word can be said ---------- */
  var WORD = /[\u05d0-\u05ea][\u05b0-\u05bd\u05bf-\u05c7\u05d0-\u05ea\u05f3'"\u05f4]*/g, seen = null, known = null;
  /* two spellings with the same sound are one way: kamatz and patah, tsere and segol, a dagesh that is not heard */
  function sound(w) {
    return w.replace(/[\u05b2\u05b8]/g, '\u05b7').replace(/[\u05b1\u05b5]/g, '\u05b6').replace(/[\u05b3\u05c7\u05ba]/g, '\u05b9').replace(/\u05d5\u05b9/g, '\u05b9').replace(/\u05d5\u05bc/g, '\u05bb')
      .replace(/([\u05d0-\u05ea])([\u05b0-\u05bb\u05c1\u05c2]*)\u05bc/g, function (m, c, v) { return '\u05d1\u05db\u05da\u05e4'.indexOf(c) < 0 ? c + v : '#' + c + v; }).replace(/[\u05b0\u05c1]/g, '').replace(/\u05b4\u05d9/g, '\u05b4').replace(/\u05b6\u05d9(?=[\u05d0-\u05ea#])/g, '\u05b6');
  }
  function add(o, w, p, hint, n) { var l = o[w] || (o[w] = []), k = sound(p), x = l.filter(function (y) { return y.k === k; })[0]; if (x) { x.n += n; if (hint && !x.h) x.h = hint; } else l.push({ k: k, p: p, h: hint || '', n: n }); }
  function index() {
    if (seen) return; seen = Object.create(null);
    map.forEach(function (v, k) { if (bare(v) !== k) return; (v.match(WORD) || []).forEach(function (w) { if (w.search(MARKS) >= 0) add(seen, bare(w), w, '', 1); }); });
  }
  function words() {
    return known || (known = fetch('m/nikud-words.txt').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      var o = Object.create(null); t.split('\n').forEach(function (l) { var a = l.split('|'); if (a.length > 1) a.slice(1).forEach(function (x) { var i = x.indexOf(' '); add(o, a[0], i < 0 ? x : x.slice(0, i), i < 0 ? '' : x.slice(i + 1), 0); }); });
      many = Object.create(null); sole = Object.create(null); Object.keys(o).forEach(function (w) { if (o[w].length > 1) many[w] = 1; else sole[w] = o[w][0].p; }); return o;
    }).catch(function () { known = null; return {}; }));
  }
  var PRE = { '\u05d4': ['\u05d4\u05b7'], '\u05d5': ['\u05d5\u05b0'], '\u05e9': ['\u05e9\u05c1\u05b6'], '\u05d1': ['\u05d1\u05bc\u05b7', '\u05d1\u05bc\u05b0'], '\u05dc': ['\u05dc\u05b7', '\u05dc\u05b0'], '\u05db': ['\u05db\u05bc\u05b0'], '\u05de': ['\u05de\u05b5'] };
  /* a word that nobody pointed: the usual shapes of Hebrew words, for her to listen to and choose */
  function shapes(w) {
    var L = w.split(''), n = L.length, A = '\u05b7', E = '\u05b6', I = '\u05b4', O = '\u05b9', U = '\u05bb', S = '\u05b0', slots = [], i, c;
    if (!/^[\u05d0-\u05ea]{2,7}$/.test(w)) return [];
    var base = L.map(function (c, i) { return c + (c === '\u05e9' ? '\u05c1' : i === 0 && '\u05d1\u05db\u05e4'.indexOf(c) >= 0 ? '\u05bc' : ''); }), last = n - 1;
    for (i = 0; i < last; i++) { c = L[i + 1]; if (L[i] === '\u05d5' && i || L[i] === '\u05d9' && i && i < last) continue; if (c === '\u05d5' && i + 1 < n) { slots.push([i, 'o']); continue; } if (c === '\u05d9' && i + 1 < last) { slots.push([i, 'i']); continue; } if (c === '\u05d9' && i + 1 === last) { slots.push([i, 'i']); continue; } if ((c === '\u05d4' || c === '\u05d0') && i + 1 === last) { slots.push([i, 'h']); continue; } slots.push([i, 'x']); }
    var free = slots.filter(function (s) { return s[1] === 'x'; }).length, sets = free === 0 ? [[]] : free === 1 ? [[A], [E], [I], [O], [S]] : free === 2 ? [[A, A], [E, E], [A, E], [I, E], [S, A], [O, E]] : [[A, S, A], [I, S, A], [S, A, A], [A, A, A]], out = [];
    var vow = { o: ['o', 'u'], i: ['i', 'e'], h: [A, E] };
    sets.forEach(function (set) { [0, 1].forEach(function (alt) {
      var r = base.slice(), q = 0; slots.forEach(function (s) { var i = s[0];
        if (s[1] === 'x') r[i] += set[Math.min(q++, set.length - 1)];
        else if (s[1] === 'h') r[i] += vow.h[alt];
        else if (s[1] === 'i') r[i] += alt ? '\u05b5' : I;
        else r[i + 1] = '\u05d5' + (alt ? '\u05bc' : O); });
      out.push(r.join('').replace(/\u05b7([\u05d4\u05d0])$/, '\u05b8$1')); }); });
    return out;
  }
  function readings(w) {
    return words().then(function (K) {
      if (map) index(); var o = {}, w0 = bare(w), take = function (l, f, g) { (l || []).slice().sort(function (a, b) { return b.n - a.n; }).forEach(function (x) { add(o, w0, f ? f + x.p.replace(/^([\u05d1\u05db\u05e4])\u05bc/, g ? '$1\u05bc' : '$1') : x.p, x.h, x.n); }); };
      take(K[w0]); if (seen) take(seen[w0]);
      if ((o[w0] || []).length < 2 && w0.length > 3 && PRE[w0[0]]) { var r = w0.slice(1); PRE[w0[0]].forEach(function (f, i) { take(K[r], f, i === 0 && w0[0] !== '\u05d5'); if (seen) take(seen[r], f, i === 0 && w0[0] !== '\u05d5'); }); }
      var good = (o[w0] || []).slice(0, 5), more = {}; good.forEach(function (x) { add(more, w0, x.p, x.h, 0); }); shapes(w0).forEach(function (p) { add(more, w0, p, '', 0); });
      return { good: good, more: (more[w0] || []).slice(good.length, 6 + good.length) };
    });
  }
  /* the same without what she corrected */
  function raw(t, rest) { var m = mine; mine = function () { return null; }; try { return put(t, rest); } finally { mine = m; } }
  window.NIKUD = { raw: raw, guess: guess, WORD: WORD, sound: sound, readings: readings, from: function (f) { mine = f; }, load: load, put: put, core: core, bare: bare,
    /* the first word does not wait long for the list */
    say: function (t, rest) {
      if (map || !/[\u05d0-\u05ea]/.test(t)) return Promise.resolve(put(t, rest));
      return Promise.race([load(), new Promise(function (r) { setTimeout(r, 1500); })]).then(function () { return put(t, rest); });
    } };
})();
