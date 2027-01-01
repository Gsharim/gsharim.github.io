/* The same game, different every time (Dec 28 2026).
   Every round of a ready game takes its things from a larger list: first what was not shown yet, then what was shown longest ago. The lists are in m/again-pool.js.
   How hard: easy / mid / full ("קשה"). mid is the ready game as it was written, easy has less of it, full has more.
   A game of a teacher keeps only what the teacher put in it. A copy of a ready game goes on taking new things as long as its content was not changed, or when the teacher asked for it (mix).
   What was shown is remembered only while the page is open. Nothing of it is saved.
   Loaded by the engine and the player. Plain old JavaScript, because legacy.js needs it too */
(function () {
  var A = window.AGAIN = { P: {}, C: {} }, SEEN = {}, TURN = {}, MADE = {}, IDX = null, LOOSE = false, BUILT = [], norm, clone, hasFace, symURL;
  /* what the engine lends: its ready games and its small helpers */
  A.init = function (e) { BUILT = e.BUILT; TOP = e.topics || TOP; norm = e.norm; clone = e.clone; hasFace = e.hasFace; symURL = e.symURL || function (n) { return '@' + n; } /* how the pages write a symbol */; BUILT.forEach(function (g) { if (SYM[g.id] && g.type !== 'spell') g.items.forEach(function (i) { wear(i, i.b && i.b.text); }); }); };
  A.add = function (o) { for (var k in o) A.P[k] = o[k]; };
  A.cat = function (o) { for (var k in o) A.C[k] = o[k]; };

  /* food games that show our own symbols and not emoji (Dec 31 2026): a drawing of ours is a file, so it looks the same on every device. The emoji stays on the thing, for the case that the drawing does not load.
     A whole game at a time, never a mix: every thing of the game itself must have a symbol of exactly its word, and what comes from the pool without one is left out. tools/pics-test/sym.js checks it */
  var TOP = function () { return []; }, SYM = {}, WORD = null, MORE = {
    '🍪עוגייה': 2402, '🍧ברד': 'food-slush', '🍒דובדבנים': 8303, '🫒זיתים': 8317, '👟נעל': 2621, '🧦גרב': 2298, '🍓תותים': 2400, '📚ספרים': 25191, '🥤משקה מתוק': 4732, '🍬ממתק': 22182, '🍬סוכרייה': 22182, '🍭סוכרייה': 2832, '🥚ביצה קשה': 2428, '🍿פופקורן מתוק': 5534, '🎮משחק': 10162, '🏠בית': 6964 };
  'mem find money veg listen odd nmem nlisten shop-super shop-veg lg-wear buy-one buy-first buy-where buy-fridge buy-odd buy-cake buy-words cook-pop cook-fruit cook-rainbow cook-from cook-fsalad hol-shavuot-find sort nodd nballoon plate plate2 plate3 meal meal2 nfind buy-need'.split(' ').forEach(function (k) { SYM['b-' + k] = 1; });
  function wear(i, also) {
    if (!WORD) { WORD = {}; (window.OWN ? OWN.list : []).forEach(function (o) { o.w.forEach(function (x) { if (!WORD[x]) WORD[x] = o.id; }); }); }
    var ok = true; if (i.emoji && !i.img) { var x = i.text || also || '', n = MORE[bare(i.emoji) + x] || WORD[x]; if (n) i.img = symURL(/^\d+$/.test(n) ? +n : n); else ok = false; }
    if (i.b && !wear(i.b, i.text)) ok = false; (i.opts || []).forEach(function (o) { if (!wear(o)) ok = false; }); return ok;
  }
  A.syms = SYM;
  /* a copy that a teacher made while the game still had emoji goes on with emoji */
  function plainAs(i, its) { if (its.some(function (x) { return x.img || x.b && x.b.img; })) return; [i, i.b].concat(i.opts || []).forEach(function (o) { if (o && o.emoji) o.img = ''; }); }

  /* games whose whole point is one fixed list or order: they stay as they are */
  var FIX = { 'b-when-sleep': 1, 'b-when-patt': 1, 'b-body-pat': 1, 'b-sense-pat': 1, 'b-num-hear': 1, 'b-sf-callm': 1 };
  /* least and most things in one round */
  var MIN = { memory: 3, sort: 4, match: 3, find: 4, balloon: 4, quiz: 3, snakes: 5, tf: 4, listen: 4, spell: 3, count: 3, clock: 3, money: 3, shadow: 3 };
  var MAX = { memory: 8, sort: 12, match: 6, find: 12, balloon: 12, quiz: 10, snakes: 12, tf: 12, listen: 10, spell: 8, count: 8, clock: 8, money: 8, shadow: 6 };
  var LEV = 'memory sort match find balloon quiz snakes tf listen spell count clock money shadow math puzzle pattern odd vanish more shop plate meal'.split(' ');
  var FREE = ['flash', 'wheel'], MATHE = '🍎 🍓 🍪 ⭐ 🎈 🐟 🌸 ⚽ 🐥 🍊'.split(' ');

  function byId(id) { for (var i = 0; i < BUILT.length; i++) if (BUILT[i].id === id) return BUILT[i]; return null; }
  function mini(id) { return /mem3$/.test(id); }
  function still(g) { return FIX[g.id] || FIX[g.bank] || g.shuffle === false; }
  /* does a ready game ask how hard? */
  A.asks = function (g) { return LEV.indexOf(g.type) >= 0 && !still(g) && !mini(g.id); };
  A.free = function (t) { return FREE.indexOf(t) >= 0; };

  /* ---------- from words to things ---------- */
  function world(k) { var L = { road: window.ROAD, lang: window.LANG, safe: window.SAFE }; if (L[k]) return L[k]; for (var i = 0; i < (window.WSETS || []).length; i++) if (WSETS[i].k === k) return WSETS[i]; return null; }
  function names(k) { var w = world(k); return w && w.N || {}; }
  function sits(k) { var w = world(k), o = []; if (w) for (var x in w.S) if (w.S[x] && typeof w.S[x][0] === 'string' && w.S[x].length > 4) o.push(x); return o; }
  /* what comes out of a wrong choice, when the picture is one of the situations of a world (its third line) */
  function hurt(img) { var m = /^@([a-z]+)-([a-z0-9]+)$/.exec(img || ''), w = m && world(m[1]), s = w && w.S[m[2]]; return s && s[2] || ''; }
  function whys(o) { o.forEach(function (x, n) { var w = n && hurt(x.img); if (w) x.why = w; }); return o; }
  /* one thing: 🍎תפוח, @care-hands, $2939שקדייה, or only words. _ is a space. Words that begin with a digit, or that would stick to the name: @num-n2[2] */
  function face1(s, lab) {
    var o = { text: '', img: '', emoji: '' }, m;
    if ((m = /^@([a-z]+)-([a-z0-9-]*[a-z0-9])(.*)$/.exec(s))) { o.img = '@' + m[1] + '-' + m[2]; s = m[3].replace(/^\[(.*)\]$/, '$1'); if (!s && lab) s = names(m[1])[m[2]] || ''; }
    else if ((m = /^\$([a-z0-9-]+)(.*)$/.exec(s))) { o.img = symURL(/^\d+$/.test(m[1]) ? +m[1] : m[1]); s = m[2]; }
    else if ((m = /^([^א-ת0-9a-zA-Z"'׳״(⁦]+)(.*)$/.exec(s)) && !/^[_\s.,!?-]+$/.test(m[1])) { o.emoji = m[1]; s = m[2]; }
    o.text = s.replace(/_/g, ' ').trim(); return o;
  }
  /* a list of things in one line. In it: -x is not right, x>2 belongs to the second group, x=y are a pair, x^3 a number or a price, x^07:30 an hour,
     %name a list from A.C, ~id the things of another ready game (~id+ only the right ones, ~id! only the wrong ones), *care all the situations of a world, #home-p- all its drawings that begin so, !home-p-me without this one */
  function list(str, g, deep) {
    var out = [], out2, drop = {}, T = str.split(/\s+/);
    T.forEach(function (t) {
      if (!t) return; var no = false, col = 0, num = '', m;
      if (t.charAt(0) === '!') { drop['@' + t.slice(1)] = 1; return; }
      if (t.charAt(0) === '-' && t.length > 1) { no = true; t = t.slice(1); }
      if ((m = /^(.*)\^(\d[\d:]*)$/.exec(t))) { t = m[1]; num = m[2]; }
      if ((m = /^(.*)>(\d)$/.exec(t))) { t = m[1]; col = +m[2]; }
      var add = function (i) { if (no) i.ok = 0; else if (i.ok == null) i.ok = 1; if (col) i._c = col; if (num) { if (/:/.test(num)) i.time = num; else { i.n = +num; i.price = +num; } } out.push(i); };
      if (t.charAt(0) === '%') { if (!A.C[t.slice(1)]) throw new Error('again: ' + t); if (deep < 4) list(A.C[t.slice(1)], g, deep + 1).forEach(add); return; }
      if (t.charAt(0) === '~') {
        m = /^~([\w-]+)([+!]?)(?:<(\d))?$/.exec(t); var q = m && byId('b-' + m[1]); if (!q) throw new Error('again: ' + t);
        q.items.forEach(function (i) { if (m[2] === '+' && !+i.ok || m[2] === '!' && +i.ok) return; if (m[3] && i.col !== q.cols[+m[3] - 1].id) return; var c = { text: i.text, img: i.img, emoji: i.emoji }; if (g.type === 'match' || g.type === 'flash' || g.type === 'memory') c.b = { text: i.b.text, img: i.b.img, emoji: i.b.emoji }; if (i.price !== 5) c.price = i.price; if (g.type === q.type && !m[2]) { c.ok = +i.ok; } add(c); }); return;
      }
      if (t.charAt(0) === '*') {
        m = /^\*([a-z]+)([+!]?)$/.exec(t); var N = names(m[1]), W = world(m[1]);
        sits(m[1]).forEach(function (k) {
          var full = W.S[k][4], a = '@' + m[1] + '-' + k;
          if (g.type === 'flash') return add({ text: '', img: a + '-ok', emoji: '', b: { text: full } });
          if (g.type === 'listen') return add({ text: full, img: a + '-ok', emoji: '' });
          if (m[2] !== '!' && N[k + '-ok']) add({ text: N[k + '-ok'], img: a + '-ok', emoji: '', ok: 1, _c: 1 });
          if (m[2] !== '+' && N[k]) add({ text: N[k], img: a, emoji: '', ok: 0, _c: 2 });
        }); return;
      }
      if (t.charAt(0) === '#') { m = /^#([a-z]+)-(.*)$/.exec(t); var L = names(m[1]); for (var k in L) if (k.indexOf(m[2]) === 0 && L[k]) add({ text: L[k], img: '@' + m[1] + '-' + k, emoji: '' }); return; }
      var p = t.indexOf('='), i = face1(p < 0 ? t : t.slice(0, p), g.type !== 'flash' && p < 0); if (p >= 0) i.b = face1(t.slice(p + 1), false); add(i);
    });
    out2 = out.filter(function (i) { return !drop[i.img]; }); return out2;
  }
  /* questions: one in a line, the right answer first. 🍎 What is it?|apple|pear
     *safe Who is careful?: this question for every situation of the world, the picture of the right way against the other one.  ~quiz ~sent: the questions of other games */
  function asks(str) {
    var o = [];
    str.split('\n').map(function (l) { return l.trim(); }).filter(Boolean).forEach(function (l) {
      if (l.charAt(0) === '~') { l.split(/\s+/).forEach(function (x) { var s = byId('b-' + x.slice(1)); if (!s) throw new Error('again: ' + x); o = o.concat(clone(s.items)); }); return; }
      var p = l.split('|'), m = /^\*([a-z]+)\s+(.*)$/.exec(l), i;
      if (m) { sits(m[1]).forEach(function (k) { var a = '@' + m[1] + '-' + k; o.push({ text: m[2], img: '', emoji: '', opts: whys([{ text: '', img: a + '-ok', emoji: '' }, { text: '', img: a + (m[1] === 'hue' ? '-hit' : ''), emoji: '' }]), ans: 0 }); }); return; }
      m = /^(?![?!.,_]+\s)((?:@|\$)[a-z0-9-]+|[^א-ת0-9a-zA-Z"'(⁦\s]+)\s+(.*)$/.exec(p[0]); i = m ? face1(m[1], false) : face1('', false); i.text = m ? m[2] : p[0].trim();
      i.opts = whys(p.slice(1).map(function (o) { return face1(o.replace(/ /g, '_'), false); })); i.ans = 0; o.push(i);
    });
    return o;
  }
  /* what every ready "yes or no" game says about a picture, by the picture */
  function said() {
    if (IDX) return IDX; IDX = {};
    BUILT.forEach(function (g) { if (g.type === 'tf') g.items.forEach(function (i) { if (!/^@/.test(i.img) || !i.yes) return; var o = IDX[i.img]; if (!o || !+o.ans && +i.ans) IDX[i.img] = i; }); });
    return IDX;
  }
  /* sentences: + is right, - is not. What happens after the answer comes from a ready game with the same picture, or after |
     @road-belt alone: the whole item of that picture from another ready game.  ~sci-float: all the items of another game.
     & @body-m-jump קופץ: this is what the picture shows. All such lines together make right sentences, and wrong ones that belong to another picture */
  function says(str) {
    var o = [], pairs = [], S = said();
    str.split('\n').map(function (l) { return l.trim(); }).filter(Boolean).forEach(function (l) {
      if (l.charAt(0) === '~') { l.split(/\s+/).forEach(function (x) { var s = byId('b-' + x.slice(1)); if (s) o = o.concat(clone(s.items)); }); return; }
      if (/^@\S+(\s+@\S+)*$/.test(l)) { l.split(/\s+/).forEach(function (x) { if (S[x]) o.push(clone(S[x])); }); return; }
      var w = l.split('|'), m = /^([+&-])\s*((?:@|\$)[a-z0-9-]+|[^א-ת0-9a-zA-Z"'(\s]*)\s+(.*)$/.exec(w[0].trim()), i = face1(m[2], false), f = w[1] ? { text: w[1].trim() } : S[i.img] && S[i.img].yes; i.text = m[3];
      if (m[1] === '&') return pairs.push(i);
      i.ans = m[1] === '+' ? 1 : 0; if (f) { i.yes = clone(f); i.no = clone(f); if (/-(ask)$/.test(i.img) && !i.yes.img && S[i.img]) i.yes.img = i.no.img = (S[i.img].yes || {}).img || ''; } o.push(i);
    });
    pairs.forEach(function (i, k) {
      var r = clone(i); r.ans = 1; r.yes = { text: 'זה בדיוק מה שרואים.' }; r.no = { text: 'דווקא כן. כאן רואים: ' + i.text + '.' }; o.push(r);
      for (var n = 1; n < 4 && n < pairs.length; n++) { var x = pairs[(k + n * 2 + 1) % pairs.length]; if (x.text === i.text) continue; r = clone(i); r.text = x.text; r.ans = 0; r.yes = { img: x.img, text: 'ככה נראה: ' + x.text + '.' }; r.no = { text: 'נכון, זה לא מתאים. כאן רואים: ' + i.text + '.' }; o.push(r); }
    });
    return o;
  }
  /* a situation that is played has its other side too: as one should, or not */
  function sides(l) {
    var S = said(), o = []; l.forEach(function (i) { if (!/^@/.test(i.img) || !i.yes) return; var q = S[/-ok$/.test(i.img) ? i.img.slice(0, -3) : i.img + '-ok']; if (q) o.push(clone(q)); }); return o;
  }
  /* everything that a ready game can show besides its own things */
  A.more = function (t) {
    if (MADE[t.id]) return MADE[t.id];
    var s = A.P[t.id.slice(2)], o = [];
    if (s) o = t.type === 'quiz' || t.type === 'snakes' ? asks(s) : t.type === 'tf' ? says(s) : list(s, t, 0);
    if (t.type === 'tf') o = o.concat(sides(t.items.concat(o)));
    if (t.type === 'clock' && t.items.every(function (i) { return !i.text && !i.img && !i.emoji; })) { var mm = {}; t.items.forEach(function (i) { mm[i.time.split(':')[1]] = 1; }); for (var h = 1; h < 13; h++) for (var k in mm) o.push({ text: '', time: (h < 10 ? '0' : '') + h + ':' + k }); }
    if (t.type === 'sort' || t.type === 'meal') { o = o.filter(function (i) { return i._c && t.cols[i._c - 1]; }); o.forEach(function (i) { i.col = t.cols[i._c - 1].id; }); }
    if (SYM[t.id]) o = o.filter(function (i) { return wear(i, i.b && i.b.text); });
    return MADE[t.id] = o;
  };

  /* ---------- which things now ---------- */
  function bare(s) { return String(s || '').replace(/\ufe0f/g, ''); }
  function pic(i) { return i.img ? bare(i.img).replace(/^(@.*)-ok$/, '$1') : bare(i.emoji); }
  function opt(i) { var o = i.opts[i.ans] || {}; return bare(o.text) + bare(o.img || o.emoji); }
  function key(i) { return [i.opts && i.opts.length ? opt(i) : '', bare(i.text), bare(i.img || i.emoji), i.b ? bare(i.b.text) || bare(i.b.img || i.b.emoji) : '', i.time && i.time !== '08:00' ? i.time : ''].join('|'); }
  /* two things that cannot stand in one round: the same word, the same picture, or the same answer */
  function clash(t, i) {
    if (t === 'tf' && LOOSE) return ['s' + bare(i.text) + pic(i)];
    if (t === 'quiz' || t === 'snakes') return ['q' + bare(i.text) + pic(i) + opt(i)];
    if (t === 'clock' && !i.text) return ['h' + i.time];
    var o = [], p = pic(i); if (i.text) o.push('t' + i.text); if (p) o.push('p' + p); if (i.b && t !== 'flash') { if (i.b.text) o.push('b' + i.b.text); var q = pic(i.b); if (q) o.push('b' + q); if (t === 'memory' && i.b.text) o.push('t' + i.b.text); }
    return o;
  }
  function mix(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  /* first: what comes before the rest in the first round, the game's own things */
  function draw(id, type, from, n, used, first) {
    var seen = SEEN[id] || (SEEN[id] = {}), l = mix(from.slice()).map(function (i, k) { return [i, seen[key(i)] || 0, k, first && first.indexOf(i) < 0 ? 1 : seen['#' + key(i)] || 0]; }), out = [];
    l.sort(function (a, b) { return a[1] - b[1] || a[3] - b[3] || a[2] - b[2]; });
    for (var k = 0; k < l.length && out.length < n; k++) { var c = clash(type, l[k][0]); if (c.some(function (x) { return used[x]; })) continue; c.forEach(function (x) { used[x] = 1; }); out.push(l[k][0]); }
    out.forEach(function (i) { var k = key(i); seen[k] = TURN[id]; seen['#' + k] = (seen['#' + k] || 0) + 1; }); return out;
  }
  function size(g, m, have, lv, own) {
    var lo = Math.min(have, MIN[g.type] || 3), hi = Math.max(MAX[g.type] || m, own ? m : 0), mid = Math.min(m, hi), n;
    if (own) n = lv === 'easy' ? Math.ceil(m * .45) : lv === 'mid' ? Math.ceil(m * .7) : m;
    else if (have > mid) n = lv === 'easy' ? Math.ceil(mid * .6) : lv === 'full' ? Math.max(mid + 1, Math.round(mid * 1.4)) : mid;
    else n = lv === 'easy' ? Math.ceil(have * .55) : lv === 'full' ? have : Math.ceil(have * .8);
    return Math.min(have, hi, Math.max(lo, n));
  }
  function rand(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

  /* ---------- how hard. mid = as it was written ---------- */
  function tune(g, lv, own) {
    if (lv !== 'easy' && lv !== 'full' || own && lv === 'full') return; var e = lv === 'easy', c = +g.countOpts || 3;
    g.hints = e ? true : false; g.autoSolve = e ? Math.min(+g.autoSolve || 3, 3) : 0;
    switch (g.type) {
      case 'memory': g.preview = e ? Math.max(+g.preview || 0, 4) : 0; break;
      case 'quiz': case 'snakes': if (e) g.items.forEach(function (q) { var r = q.opts[q.ans], w = mix(q.opts.filter(function (o, i) { return i !== q.ans && hasFace(o); })).slice(0, 1); q.opts = [r].concat(w); q.ans = 0; }); if (g.type === 'snakes') g.board = e ? 20 : 40; break;
      case 'count': g.countOpts = e ? 2 : Math.min(5, c + 1); break;
      case 'listen': case 'clock': g.countOpts = e ? 2 : Math.min(4, c + 1); break;
      case 'math': g.countOpts = e ? Math.max(2, c - 1) : Math.min(5, c + 1); if (e) { g.max = g.max > 5 ? Math.ceil(g.max / 2) : g.max; g.mathVis = true; } else if (g.max <= 20) g.mathVis = false; break;
      case 'spell': g.ghost = e; g.extraLetters = e ? 0 : Math.max(+g.extraLetters || 0, 3); break;
      case 'money': g.showSum = e; break;
      case 'puzzle': g.pieces = e ? 4 : 12; if (e) g.ghost = true; break;
      case 'pattern': if (e) { if ((g.pkinds || []).length > 1) g.pkinds = g.pkinds.slice(0, 1); g.pmiss = 'last'; } else g.pmiss = 'any'; break;
      case 'odd': g.oddN = e ? 3 : 6; break;
      case 'vanish': g.vshow = e ? 3 : 6; g.vsec = e ? 7 : 4; break;
      case 'more': g.max = e ? Math.min(g.max, 5) : g.max < 10 ? g.max : 15; break;
      case 'balloon': g.bspeed = e ? 'slow' : g.bspeed === 'slow' ? 'mid' : 'fast'; break;
      case 'shop': g.listN = e ? Math.max(1, (+g.listN || 3) - 1) : Math.min(5, (+g.listN || 3) + 2); if (e && g.listN < 2) g.shopPay = 0; break;
      case 'plate': g.plateN = e ? 4 : 8; g.plateBad = e ? 2 : 4; break;
      case 'meal': g.mealPer = e ? 1 : 3; break;
    }
  }
  function word(i) { return String(i.text || '').replace(/[^א-ת]/g, '').length; }

  /* is this copy of a ready game still as it was? Then it may go on taking new things */
  A.same = function (g) { var t = g.bank && byId(g.bank); if (!t || t.type !== g.type || t.items.length !== (g.items || []).length) return false; var h = {}; t.items.forEach(function (i) { h[bare(i.text) + '|' + (i.b ? bare(i.b.text) : '')] = 1; }); return g.items.every(function (i) { return h[bare(i.text) + '|' + (i.b ? bare(i.b.text) : '')]; }); };
  A.mixes = function (g) { var t = g.bank && byId(g.bank); return !!t && t.type === g.type && !still(g) && (g.mix === true || g.mix !== false && A.same(g)); };
  A.has = function (id) { var t = byId(id); return !!t && !still(t) && (['math', 'more', 'count', 'clock'].indexOf(t.type) >= 0 || A.more(t).length > 0); };

  /* the round itself. g is a clean copy of the game. lv is empty when nobody asks and nothing was fixed */
  A.round = function (g, lv) {
    var type = g.type, ready = g.builtin || g.kind === 'template', lev = LEV.indexOf(type) >= 0, free = FREE.indexOf(type) >= 0;
    if (!lev && !free) return null;
    if (still(g)) return ready ? g : null;
    var t = ready ? byId(g.id) || g : A.mixes(g) ? byId(g.bank) : null, own = !t, id = g.id, face = type === 'clock' ? function (i) { return i.time; } : hasFace;
    lv = lv || (own ? 'full' : 'mid'); TURN[id] = (TURN[id] || 0) + 1;
    var its = g.items.filter(face), m = +g.pick || its.length, pool = its.slice();
    if (t) {
      var have = {}, tk = {}; its.forEach(function (i) { have[key(i)] = 1; }); if (!ready) t.items.forEach(function (i) { i = clone(i); if (SYM[t.id]) plainAs(i, its); tk[key(i)] = 1; });
      A.more(t).forEach(function (i) {
        var c = clone(i), k; if (!ready && SYM[t.id]) plainAs(c, its); k = key(c); if (have[k] || tk[k]) return; have[k] = 1; delete c.id;
        if (c._c && c.col && !ready) { var q = t.cols[c._c - 1], f = g.cols.filter(function (x) { return x.title === q.title; })[0]; if (!f) return; c.col = f.id; }
        pool.push(c);
      });
    }
    var used = {}, n, out = null, d = function (from, k) { return draw(id, type, from, k, used, type === 'tf' && TURN[id] === 1 ? its : null); };
    var yes = pool.filter(function (i) { return +i.ok; }), no = pool.filter(function (i) { return !+i.ok; });
    if (own && lv === 'full' && (free || !+g.pick)) out = its;
    else if (free) out = d(pool, its.length);
    else if (mini(ready ? id : g.bank || '')) out = d(pool, 3);
    else if (type === 'sort' && g.cols.length) {
      n = size(g, m, pool.length, lv, own); var by = g.cols.map(function (c) { return pool.filter(function (i) { return i.col === c.id; }); }).filter(function (a) { return a.length; });
      n = Math.max(n, Math.min(pool.length, lv === 'easy' ? by.length : by.length * 2 > 4 ? by.length * 2 : 4)); out = []; mix(by);
      by.forEach(function (a, k) { out = out.concat(d(a, Math.max(1, Math.round((n - out.length) / (by.length - k))))); }); if (out.length < n) out = out.concat(d(pool.filter(function (i) { return out.indexOf(i) < 0 && i.col; }), n - out.length));
    } else if (type === 'find' || type === 'balloon') {
      n = size(g, m, pool.length, lv, own); var ko = its.filter(function (i) { return +i.ok; }).length / Math.max(1, its.length); ko = Math.min(yes.length, Math.max(1, Math.round(n * ko))); out = d(yes, ko); out = out.concat(d(no, n - out.length));
    } else if (type === 'tf') {
      /* few pictures (counting up to five): the same picture may come twice, with another question */
      var pcs = {}, pn = 0; pool.forEach(function (i) { var q = pic(i); if (!pcs[q]) { pcs[q] = 1; pn++; } }); LOOSE = pn < m;
      yes = pool.filter(function (i) { return +i.ans; }); no = pool.filter(function (i) { return !+i.ans; }); n = size(g, m, pool.length, lv, own); var ky = Math.min(yes.length, Math.max(1, Math.round(n * (.4 + Math.random() * .2))));
      if (own) out = d(pool, n); else { out = d(yes, ky); out = out.concat(d(no, n - out.length)); if (out.length < n) out = out.concat(d(yes.filter(function (i) { return out.indexOf(i) < 0; }), n - out.length)); }
    } else if (type === 'odd') {
      if (!own || +g.pick) { var R = lv === 'easy' ? 4 : lv === 'full' && !own ? 8 : +g.rounds || 5; if (!own) g.rounds = R; out = d(yes, 12).concat(d(no, Math.max(R, 4))); } else out = its;
      if (own && lv === 'easy') g.rounds = Math.max(3, Math.ceil((+g.rounds || 5) * .6));
    } else if (type === 'vanish') out = own ? its : d(pool, (lv === 'full' ? 6 : +g.vshow || 4) + 4);
    else if (type === 'pattern' || type === 'puzzle') out = own && lv === 'full' ? its : d(pool, own ? Math.max(type === 'puzzle' ? 1 : 2, size(g, its.length, its.length, lv, true)) : its.length);
    else if (type === 'shop') out = own ? its : d(pool, 12);
    else if (type === 'plate' || type === 'meal') out = own ? its : d(pool, 999);
    else if (type === 'math' || type === 'more') { out = g.items; if (!own && g.mathEmoji === '🍎') g.mathEmoji = MATHE[rand(0, MATHE.length - 1)]; }
    else {
      var from = pool; n = size(g, m, pool.length, lv, own);
      /* short words when it is easy, longer ones when it is hard */
      if (type === 'spell' && !own && lv !== 'mid') { var w = pool.filter(function (i) { return lv === 'easy' ? word(i) < 4 : word(i) > 3; }); if (w.length >= n * 2) from = w; }
      out = d(from, n);
      if (type === 'count' && !own) { var hi = 0, lo = 99, was = {}; t.items.forEach(function (i) { hi = Math.max(hi, i.n); lo = Math.min(lo, i.n); }); lo = lo > 9 ? lo : 2; if (lv === 'easy') hi = Math.max(lo + 2, lo > 9 ? hi - 2 : Math.ceil(hi * .6)); out = out.map(function (i) { var c = clone(i), k = 0; do c.n = rand(lo, hi); while (was[c.n] && k++ < 30); was[c.n] = 1; return c; }); }
    }
    /* the order the teacher chose stays, also when only a part is shown */
    if (g.shuffle === false) out = out.slice().sort(function (a, b) { return pool.indexOf(a) - pool.indexOf(b); }); else if (out !== its && out !== g.items) mix(out);
    g.items = clone(out); g._ag = 1; tune(g, lv, own); g.pick = 0; return norm(g);
  };
  /* a story or a game with one right order cannot change. Another one like it can come instead */
  A.like = function (g) {
    return LEV.indexOf(g.type) >= 0 && !still(g) ? null : A.next(g);
  };
  /* the next game, always about the same thing (the owner, Jan 1 2027): first the same kind of game in the same world, then another kind of game there. A game of a holiday goes on only to the same holiday.
     The oldest games have no world in their name: their neighbours are the games of the same topic (the engine's TOPICS). With nothing about the same thing there is no next game, and the button does not show */
  A.next = function (g) {
    if (!(g.builtin || g.kind === 'template') || FREE.indexOf(g.type) >= 0 || g.type === 'touch' || g.type === 'run') return null;
    var t = g.id.split('-'), h = t[1] === 'fest' || t[1] === 'hol', l = [], top = TOP().filter(function (x) { return x.t && x.t.indexOf(g.id) >= 0; }).sort(function (a, b) { return (a.id === 'sense') - (b.id === 'sense'); })[0];
    if (t.length > 2 && ['wi', 'spot', 'shop', 'touch'].indexOf(t[1]) < 0) l = BUILT.filter(function (x) { var y = x.id.split('-'); return h ? (y[1] === 'fest' || y[1] === 'hol') && y[2] === t[2] : y[1] === t[1] && y.length > 2; });
    else if (top) l = BUILT.filter(function (x) { return top.t.indexOf(x.id) >= 0; });
    l = l.filter(function (x) { return x.id === g.id || FREE.indexOf(x.type) < 0 && x.type !== 'touch' && x.type !== 'run'; });
    var k = l.filter(function (x) { return x.type === g.type; }); if (k.length > 1) l = k; if (l.length < 2) return null;
    var i = -1; l.forEach(function (x, n) { if (x.id === g.id) i = n; }); return i < 0 ? null : l[(i + 1) % l.length];
  };
})();
