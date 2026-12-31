/* Emoji that this device does not know (a teddy bear on a board from 2018, a toothbrush on an old iPhone, a flag on Windows) are an empty square, or nothing at all.
   Every one of them is tried here. Only what is missing is drawn by a small font (m/emoji-new.woff2, pictures from Twemoji, credit in legal/); nothing else changes, and a device that knows them all loads nothing.
   The font goes under the names of the fonts of the page, once for every weight they are declared with: the browser chooses by weight first, so a face with another weight is never looked at (that is why it did not work in games until Dec 31 2026).
   For a canvas, and for a list of fonts without ours, there is the name GEmoji.
     GEM.ready()      a promise: the pictures are here (at once when nothing is missing). Before drawing an emoji on a canvas
     GEM.lost(text)   is there something in it that this device does not know?
     GEM.src          the address of this file, for a game that is saved as a file
     GEM.css(f)       the same as CSS, for a page that is made for printing. f = its fonts: [[name, weight], ...]
   Loaded by every page, before its content. Plain old JavaScript. ONE and SEQ are written by tools/emoji/build.py */
(function (w) {
  var ONE = '1f6d5-1f6d7 1f6dc-1f6df 1f6f7-1f6fc 1f7e0-1f7eb 1f7f0 1f90c-1f90f 1f91f 1f928-1f92f 1f931-1f932 1f93f 1f94c-1f94f 1f95f-1f97f 1f992-1f9af 1f9b4-1f9bf 1f9c1-1f9ff 1fa70-1fa7c 1fa80-1fa88 1fa90-1fabd 1fabf-1fac5 1face-1fadb 1fae0-1fae8 1faf0-1faf8', SEQ = '🧑‍🍳 🧑‍🏫 😮‍💨 👩‍🏫 👩‍⚕️ 👨‍⚕️ 👨‍🏫 👱‍♀️ 👨‍👩‍👧‍👦 👨‍👩‍👧 👨‍👧 👩‍🦱 👨‍🍳 🇮🇱';
  var GEM = w.GEM = { off: {}, range: '', url: '', src: '', ready: function () { return Promise.resolve(); }, lost: function () { return false; }, css: function () { return ''; } }, d = document;
  try {
    if (!w.FontFace || !d.fonts || !d.fonts.add || !w.Promise) return;
    /* this file is also a part of app.js and of h/base.js */
    var me = d.currentScript && d.currentScript.src || '';
    GEM.url = new URL((/\/m\/emoji\.js/.test(me) ? '' : /\/h\/base\.js/.test(me) ? '../m/' : 'm/') + 'emoji-new.woff2', me || d.baseURI).href; GEM.src = GEM.url.replace('emoji-new.woff2', 'emoji.js');
    var L = [], i, r = ONE.split(' '), a, c, z;
    for (i = 0; i < r.length; i++) { a = r[i].split('-'); z = parseInt(a[1] || a[0], 16); for (c = parseInt(a[0], 16); c <= z; c++) L.push(String.fromCodePoint(c)); }
    var one = L.length; L = ['\ud83d\ude00'].concat(L, SEQ.split(' '));
    /* all of them on one canvas, in a green that no picture has: what comes out only green, or empty, is not a picture */
    var B = 20, N = 32, cv = d.createElement('canvas'); cv.width = B * N; cv.height = B * Math.ceil(L.length / N);
    var x = cv.getContext('2d', { willReadFrequently: true }); x.font = '14px sans-serif'; x.textBaseline = 'middle'; x.textAlign = 'left'; x.fillStyle = '#0f0';
    var wide = x.measureText(L[0]).width * 1.5;
    for (i = 0; i < L.length; i++) { x.save(); x.beginPath(); x.rect(i % N * B, Math.floor(i / N) * B, B, B); x.clip(); x.fillText(L[i], i % N * B + 1, Math.floor(i / N) * B + B / 2); x.restore(); }
    var P = x.getImageData(0, 0, cv.width, cv.height).data;
    var drawn = function (n) { var X = n % N * B, Y = Math.floor(n / N) * B; for (var y = Y; y < Y + B; y++) for (var k = (y * cv.width + X) * 4, e = k + B * 4; k < e; k += 4) if (P[k + 3] > 60 && (P[k] > 60 || P[k + 2] > 60)) return true; return false; };
    if (!drawn(0)) return; /* no colour pictures at all, or the browser hides what is on a canvas */
    var cps = {}, any = 0;
    for (i = 1; i < L.length; i++) if (!drawn(i) || i > one && x.measureText(L[i]).width > wide) { any = 1; GEM.off[L[i]] = 1; Array.from(L[i]).forEach(function (h) { cps[h.codePointAt(0)] = 1; }); }
    if (!any) return;
    var run = []; Object.keys(cps).map(Number).sort(function (p, q) { return p - q; }).forEach(function (n) { var l = run[run.length - 1]; if (l && l[1] === n - 1) l[1] = n; else run.push([n, n]); });
    GEM.range = run.map(function (l) { return 'U+' + l[0].toString(16) + (l[1] > l[0] ? '-' + l[1].toString(16) : ''); }).join(',');
    GEM.lost = function (t) { t = String(t || ''); for (var k in GEM.off) if (t.indexOf(k) >= 0) return true; return false; };
    GEM.css = function (f) { return f.concat([['GEmoji', '100 900']]).map(function (o) { return "@font-face{font-family:'" + o[0] + "';src:url('" + GEM.url + "') format('woff2');font-weight:" + o[1] + ';unicode-range:' + GEM.range + '}'; }).join('\n'); };
    var src = 'url("' + GEM.url + '")', put = function (n, wt, st) { var f = new FontFace(n, src, { unicodeRange: GEM.range, weight: wt, style: st }); f._gem = 1; d.fonts.add(f); return f; };
    var mine = put('GEmoji', '100 900', 'normal').load().catch(function () {});
    GEM.ready = function () { return Promise.race([mine, new Promise(function (ok) { setTimeout(ok, 5000); })]); };
    /* the fonts of the page itself, as they are declared. Asked again when more of them come */
    var seen = {}, look = function () {
      var l = []; d.fonts.forEach(function (f) { if (!f._gem) l.push([f.family.replace(/["']/g, ''), f.weight, f.style]); });
      l.forEach(function (o) { var k = o.join('|'); if (seen[k]) return; seen[k] = 1; put(o[0], o[1], o[2]); });
    };
    look(); d.addEventListener('DOMContentLoaded', look); w.addEventListener('load', look); if (d.fonts.addEventListener) d.fonts.addEventListener('loadingdone', look);
  } catch (e) {}
})(window);
