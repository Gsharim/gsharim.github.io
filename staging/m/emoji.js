/* Emoji that this device does not know (a teddy bear on a board from 2018, a toothbrush on an old iPhone, a flag on Windows) are an empty square, or nothing at all.
   Every one of them is tried here. Only what is missing is drawn by a small font (m/emoji-new.woff2, pictures from Twemoji, credit in legal/); nothing else changes, and a device that knows them all loads nothing.
   There are two such fonts: emoji-new (2017 and newer, most old devices) and emoji-old (all the rest: a board with a cut emoji font, or with none). Each is loaded only when something of it is missing.
   What was found is remembered on the device for a week, so the check is not made on every page.
   Drawing 1,400 emoji for the first time is slow (on Windows about 4 thousandths of a second each), so it is done in a worker, away from the page: on the page itself it froze a first visit for seconds.
   One worker serves the page and all its frames (top.__gem). A browser that cannot draw in a worker makes the check on the page, as before.
   The font goes under the names of the fonts of the page, once for every weight they are declared with: the browser chooses by weight first, so a face with another weight is never looked at (that is why it did not work in games until Dec 31 2026).
   For a canvas, and for a list of fonts without ours, there is the name GEmoji.
     GEM.ready()      a promise: the pictures are here (at once when nothing is missing). Before drawing an emoji on a canvas
     GEM.lost(text)   is there something in it that this device does not know? While the check still runs the answer is yes, so whoever asks waits for ready()
     GEM.src          the address of this file, for a game that is saved as a file
     GEM.css(f)       the same as CSS, for a page that is made for printing. f = its fonts: [[name, weight], ...]
   Loaded by every page, before its content. Plain old JavaScript. ONE, SEQ, OLD and VS are written by tools/emoji/build.py */
(function (w) {
  var ONE = '1f6d5-1f6d7 1f6dc-1f6df 1f6f7-1f6fc 1f7e0-1f7eb 1f7f0 1f90c-1f90f 1f91f 1f928-1f92f 1f931-1f932 1f93f 1f94c-1f94f 1f95f-1f97f 1f992-1f9af 1f9b4-1f9bf 1f9c1-1f9ff 1fa70-1fa7c 1fa80-1fa88 1fa90-1fabd 1fabf-1fac5 1face-1fadb 1fae0-1fae8 1faf0-1faf8', SEQ = '🧑‍🍳 🧑‍🏫 😮‍💨 👩‍🏫 👩‍⚕️ 👨‍⚕️ 👨‍🏫 👱‍♀️ 👨‍👩‍👧‍👦 👨‍👩‍👧 👨‍👧 👩‍🦱 👨‍🍳 👨‍🚀 👩‍🚀 🇮🇱', OLD = '231a-231b 23e9-23ec 23f0 23f3 25fd-25fe 2614-2615 2648-2653 267f 2693 26a1 26aa-26ab 26bd-26be 26c4-26c5 26ce 26d4 26ea 26f2-26f3 26f5 26fa 26fd 2705 270a-270b 2728 274c 274e 2753-2755 2757 2795-2797 27b0 27bf 2b1b-2b1c 2b50 2b55 1f004 1f0cf 1f18e 1f191-1f19a 1f201 1f21a 1f22f 1f232-1f236 1f238-1f23a 1f250-1f251 1f300-1f320 1f32d-1f335 1f337-1f37c 1f37e-1f393 1f3a0-1f3ca 1f3cf-1f3d3 1f3e0-1f3f0 1f3f4 1f3f8-1f3fa 1f400-1f43e 1f440 1f442-1f4fc 1f4ff-1f53d 1f54b-1f54e 1f550-1f567 1f57a 1f595-1f596 1f5a4 1f5fb-1f64f 1f680-1f6c5 1f6cc 1f6d0-1f6d2 1f6eb-1f6ec 1f6f4-1f6f6 1f910-1f91e 1f920-1f927 1f930 1f933-1f93a 1f93c-1f93e 1f940-1f945 1f947-1f94b 1f950-1f95e 1f980-1f991 1f9c0', VS = '203c 2049 2122 2139 2194-2199 21a9-21aa 2328 23cf 23ed-23ef 23f1-23f2 23f8-23fa 24c2 25aa-25ab 25b6 25c0 25fb-25fc 2600-2604 260e 2611 2618 261d 2620 2622-2623 2626 262a 262e-262f 2638-263a 2640 2642 2660 2663 2665-2666 2668 267b 2692 2694-2697 2699 269b-269c 26a0 26b0-26b1 26c8 26cf 26d1 26d3 26e9 26f0-26f1 26f4 26f7-26f9 2702 2708-2709 270c-270d 270f 2712 2714 2716 271d 2721 2733-2734 2744 2747 2763-2764 27a1 2934-2935 2b05-2b07 3030 303d 3297 3299 1f170-1f171 1f17e-1f17f 1f202 1f237 1f321 1f324-1f32c 1f336 1f37d 1f396-1f397 1f399-1f39b 1f39e-1f39f 1f3cb-1f3ce 1f3d4-1f3df 1f3f3 1f3f5 1f3f7 1f43f 1f441 1f4fd 1f549-1f54a 1f56f-1f570 1f573-1f579 1f587 1f58a-1f58d 1f590 1f5a5 1f5a8 1f5b1-1f5b2 1f5bc 1f5c2-1f5c4 1f5d1-1f5d3 1f5dc-1f5de 1f5e1 1f5e3 1f5e8 1f5ef 1f5f3 1f5fa 1f6cb 1f6cd-1f6cf 1f6e0-1f6e5 1f6e9 1f6f0 1f6f3';
  var GEM = w.GEM = { off: {}, src: '', ready: function () { return Promise.resolve(); }, lost: function () { return false; }, css: function () { return ''; } }, d = document;
  try {
    if (!w.FontFace || !d.fonts || !d.fonts.add || !w.Promise) return;
    /* this file is also a part of app.js and of h/base.js */
    var me = d.currentScript && d.currentScript.src || '';
    var dir = new URL(/\/m\/emoji\.js/.test(me) ? './' : /\/h\/base\.js/.test(me) ? '../m/' : 'm/', me || d.baseURI).href; GEM.src = dir + 'emoji.js';
    var list = function (s) { var l = []; s.split(' ').forEach(function (r) { var a = r.split('-'), z = parseInt(a[1] || a[0], 16); for (var c = parseInt(a[0], 16); c <= z; c++) l.push(String.fromCodePoint(c)); }); return l; };
    /* all = every old emoji too. Otherwise only one of every 40 of them, a quick look that finds a device without them */
    var paper = function (w, h) { var c = d.createElement('canvas'); c.width = w; c.height = h; return c; };
    var find = function (all, paper, part) {
      var few = function (c, i) { return all || i % 40 === 0; };
      var one = list(ONE), seq = SEQ.split(' '), old = list(OLD).filter(few), vs = list(VS).filter(few).map(function (c) { return c + '\ufe0f'; }), L = ['\ud83d\ude00'].concat(one, seq, old, vs), i;
      /* all of them on one canvas, in a green that no picture has: what comes out only green, or empty, is not a picture */
      /* part 1 to 20: one slice of the long look. Only the first one has the new emoji */
      if (part) { var mine = function (c, i) { return i % 20 === part - 1; }; if (part > 1) { one = []; seq = []; } old = old.filter(mine); vs = vs.filter(mine); L = [L[0]].concat(one, seq, old, vs); }
      var B = 20, N = 40, cv = paper(B * N, B * Math.ceil((L.length + 1) / N));
      var x = cv.getContext('2d', { willReadFrequently: true }); x.font = '14px sans-serif'; x.textBaseline = 'middle'; x.textAlign = 'left';
      /* a square of our own at the end: when it is not read back, the browser hides what is on a canvas, and nothing can be learned */
      var own = function (n, c) { x.fillStyle = c; x.fillRect(n % N * B, Math.floor(n / N) * B, B, B); };
      own(L.length, '#f0f'); x.fillStyle = '#0f0';
      var wide = x.measureText(L[0]).width * 1.5;
      for (i = 0; i < L.length; i++) { x.save(); x.beginPath(); x.rect(i % N * B, Math.floor(i / N) * B, B, B); x.clip(); x.fillText(L[i], i % N * B + 1, Math.floor(i / N) * B + B / 2); x.restore(); }
      var P = x.getImageData(0, 0, cv.width, cv.height).data, at = ((L.length % N) * B + 10 + (Math.floor(L.length / N) * B + 10) * cv.width) * 4;
      if (P[at] < 200 || P[at + 1] > 60 || P[at + 2] < 200 || P[at + 3] < 200) return null;
      var drawn = function (n) { var X = n % N * B, Y = Math.floor(n / N) * B; for (var y = Y; y < Y + B; y++) for (var k = (y * cv.width + X) * 4, e = k + B * 4; k < e; k += 4) if (P[k + 3] > 60 && (P[k] > 60 || P[k + 2] > 60 || P[k + 1] < 200)) return true; return false; };
      if (typeof document === 'undefined' && !drawn(0)) throw 0; /* a worker that has no emoji at all says nothing about the page */
      var off = [], n1 = one.length, n2 = n1 + seq.length;
      for (i = 1; i < L.length; i++) if (!drawn(i) || i > n1 && i <= n2 && x.measureText(L[i]).width > wide) off.push(L[i]);
      return off;
    };
    /* the mark is the lists themselves (their length) and the browser: a new one is asked again */
    var KEY = 'gem', mark = [ONE.length + SEQ.length + OLD.length + VS.length, navigator.userAgent].join('|'), off = null, kept;
    try { kept = JSON.parse(localStorage.getItem(KEY)); if (kept && kept.m === mark && Date.now() - kept.t < 6048e5 && kept.t <= Date.now()) off = kept.off; } catch (e) {}
    var save = function (l) { try { localStorage.setItem(KEY, JSON.stringify({ m: mark, t: Date.now(), off: l })); } catch (e) {} };
    var isOld = function (l) { var news = SEQ.split(' ').concat(list(ONE)); return l.some(function (s) { return news.indexOf(s) < 0; }); };
    /* the check on the page itself */
    var here = function () {
      var l = find(false, paper); if (!l) return [];
      if (isOld(l)) { l = find(true, paper); save(l || []); }
      /* the long look waits until the page is quiet. What it finds is used by the next page (a game is a page of its own) */
      else { var later = function () { setTimeout(function () { try { save(find(true, paper)); } catch (e) {} }, 4000); }; if (d.readyState === 'complete') later(); else w.addEventListener('load', later); }
      return l || [];
    };
    /* the same in a worker: first the quick look, and the long one a little later. null = it cannot be done there */
    var away = function () {
      if (!w.Worker || !w.OffscreenCanvas || !w.Blob) return null;
      return new Promise(function (ok, no) {
        var src = 'var ONE=' + JSON.stringify(ONE) + ',SEQ=' + JSON.stringify(SEQ) + ',OLD=' + JSON.stringify(OLD) + ',VS=' + JSON.stringify(VS) + ',list=' + list + ',find=' + find + ',paper=function(w,h){return new OffscreenCanvas(w,h)};onmessage=function(e){if(!e.data.all){var r=null;try{r={off:find(false,paper)}}catch(x){r={bad:1}}return postMessage(r)}var k=1,got=[];(function next(){try{var o=find(true,paper,k);if(!o)return postMessage({off:null});got=got.concat(o)}catch(x){return postMessage({bad:1})}if(++k>20)return postMessage({off:got});setTimeout(next,40)})()}';
        var url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })), wk = new Worker(url), all = false, done = false;
        var end = function () { wk.terminate(); URL.revokeObjectURL(url); }, fail = function () { end(); if (!done) no(); };
        wk.onerror = function (e) { if (e && e.preventDefault) e.preventDefault(); fail(); };
        wk.onmessage = function (e) {
          var l = e.data.off; if (e.data.bad) return fail();
          if (all) { if (l) save(l); end(); if (!done) { done = true; ok(l || []); } return; }
          if (!l) { end(); done = true; return ok([]); }
          all = true; if (isOld(l)) return wk.postMessage({ all: true });
          done = true; ok(l); setTimeout(function () { wk.postMessage({ all: true }); }, 4000);
        };
        wk.postMessage({ all: false });
      });
    };
    var use = function (off) {
      if (!off.length) return;
      var a = {}, b = {}, ONES = {}; list(ONE).forEach(function (c) { ONES[c] = 1; });
      off.forEach(function (s) { GEM.off[s] = 1; GEM.off[s.replace('\ufe0f', '')] = 1; var h = Array.from(s), to = ONES[s] || h.length > 1 && h[1] !== '\ufe0f' ? a : b; h.forEach(function (c) { to[c.codePointAt(0)] = 1; }); });
      for (var q in a) delete b[q];
      var range = function (o) { var run = []; Object.keys(o).map(Number).sort(function (p, q) { return p - q; }).forEach(function (n) { var l = run[run.length - 1]; if (l && l[1] === n - 1) l[1] = n; else run.push([n, n]); }); return run.map(function (l) { return 'U+' + l[0].toString(16) + (l[1] > l[0] ? '-' + l[1].toString(16) : ''); }).join(','); };
      /* the files that are needed: [address, what is taken from it] */
      var F = [[dir + 'emoji-new.woff2', range(a)], [dir + 'emoji-old.woff2', range(b)]].filter(function (f) { return f[1]; });
      GEM.lost = function (t) { t = String(t || ''); for (var k in GEM.off) if (t.indexOf(k) >= 0) return true; return false; };
      GEM.css = function (f) { return f.concat([['GEmoji', '100 900']]).map(function (o) { return F.map(function (u) { return "@font-face{font-family:'" + o[0] + "';src:url('" + u[0] + "') format('woff2');font-weight:" + o[1] + ';unicode-range:' + u[1] + '}'; }).join('\n'); }).join('\n'); };
      var put = function (n, wt, st) { return F.map(function (u) { var f = new FontFace(n, 'url("' + u[0] + '")', { unicodeRange: u[1], weight: wt, style: st }); f._gem = 1; d.fonts.add(f); return f; }); };
      var mine = Promise.all(put('GEmoji', '100 900', 'normal').map(function (f) { return f.load().catch(function () {}); }));
      /* the fonts of the page itself, as they are declared. Asked again when more of them come */
      var seen = {}, look = function () {
        var l = []; d.fonts.forEach(function (f) { if (!f._gem) l.push([f.family.replace(/["']/g, ''), f.weight, f.style]); });
        l.forEach(function (o) { var k = o.join('|'); if (seen[k]) return; seen[k] = 1; put(o[0], o[1], o[2]); });
      };
      look(); d.addEventListener('DOMContentLoaded', look); w.addEventListener('load', look); if (d.fonts.addEventListener) d.fonts.addEventListener('loadingdone', look);
      return mine;
    };
    var wait = function (p, ms) { return Promise.race([p, new Promise(function (ok) { setTimeout(ok, ms); })]); };
    var use0 = function (l) { var p = use(l); if (p) GEM.ready = function () { return wait(p, 5000); }; };
    if (off) { use0(off); return; }
    var ask = null, box = w; try { if (w.top.document) box = w.top; } catch (e) {}
    try { ask = box.__gem = box.__gem || away(); } catch (e) {}
    if (!ask) { use0(here()); return; }
    GEM.lost = function () { return true; };
    var got = ask.then(function (l) { return l; }, here).then(function (l) { GEM.lost = function () { return false; }; return use(l); }).catch(function () {});
    GEM.ready = function () { return wait(got, 8000); };
  } catch (e) {}
})(window);
