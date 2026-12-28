/* Reading along: while a sentence is read aloud, the word that is heard now is marked on the screen, one after the other. Shared by the games (h/m/play.html) and the presentations (m/deck.html).
   They live in frames and the page around them reads (app/voice.js). It sends {uttered:{on:{t,ms}}} when a part begins, {uttered:{at:{t,c}}} when the voice of the device tells which letter it is at, and {uttered:{end}}.
   Nothing in the page is changed: the mark is one box that lies over the word, so no slide or game needs to know about it. A text that is not on the screen, or a single word, gets no mark.
   When each word is heard is worked out from its length (measured against the real times of the voice: 0.14 of a second off on average, half a second at most).
   Off: "סימון המילה" in the accessibility window (follow). Then app/voice.js does not send {on}. ES5 */
(function () {
  var box = null, now = null, raf = 0, said = '', used = 0;
  var bare = function (t) { return String(t || '').replace(/[^0-9A-Za-z\u0400-\u04ff\u05d0-\u05ea\u0620-\u064a]/g, ''); };
  /* the text nodes of an element, letter by letter, so that a place in the sentence can be found on the screen */
  var nodes = function (el) { var w = document.createTreeWalker(el, 4, null, false), l = [], n; while ((n = w.nextNode())) if (n.nodeValue.trim()) l.push(n); return l; };
  var seen = function (el) { var r = el.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return 0; for (var p = el; p && p !== document.body; p = p.parentElement) { var s = getComputedStyle(p); if (s.visibility === 'hidden' || +s.opacity < .3) return 0; } return parseFloat(getComputedStyle(el).fontSize) * r.height; };
  /* the element that shows exactly these words. Of a few, the largest */
  var find = function (t) {
    var want = bare(t), best = null, top = 0; if (want.length < 3) return null;
    var w = document.createTreeWalker(document.body, 4, { acceptNode: function (n) { var p = n.parentNode && n.parentNode.nodeName; return p === 'SCRIPT' || p === 'STYLE' || p === 'TEXTAREA' ? 2 : 1; } }, false), n;
    while ((n = w.nextNode())) {
      var b = bare(n.nodeValue); if (!b || want.indexOf(b) !== 0) continue;
      var el = n.parentElement, x = b;
      while (el && el !== document.body && x.length < want.length) { el = el.parentElement; x = el ? bare(el.textContent) : ''; }
      if (!el || x !== want || el.closest('[contenteditable=true]')) continue;
      var v = seen(el) / (el.closest('#caption') ? 1e6 : 1); if (v > top) { top = v; best = el; }
    }
    return best;
  };
  /* the words of the sentence as ranges on the screen, with how long each one lasts */
  var words = function (el) {
    var out = [];
    nodes(el).forEach(function (n) {
      var re = /\S+/g, m; while ((m = re.exec(n.nodeValue))) { var b = bare(m[0]); if (!b) { continue; } var r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); out.push({ r: r, n: b.length, w: b.length + 1.5 + (/[.?!:]["\u05f4]?$/.test(m[0]) ? 3 : 0) }); }
    });
    return out;
  };
  var clear = function () { cancelAnimationFrame(raf); now = null; if (box) box.style.opacity = 0; };
  var put = function (r) {
    var q = [].slice.call(r.getClientRects()).filter(function (x) { return x.width > 1; })[0]; if (!q) { box.style.opacity = 0; return; }
    var d = Math.max(2, q.height * .08), z = now.z;
    box.style.left = (q.left - d) / z + 'px'; box.style.top = q.top / z + 'px'; box.style.width = (q.width + 2 * d) / z + 'px'; box.style.height = q.height / z + 'px'; box.style.borderRadius = q.height * .22 / z + 'px'; box.style.opacity = 1;
  };
  var draw = function () {
    if (!now) return; if (!now.el.isConnected) return clear();
    var L = now.l, i = now.i, t = performance.now() - now.t0;
    if (now.free) { i = now.a; while (i < now.b - 1 && t >= L[i].end) i++; if (t > now.ms + 250) { box.style.opacity = 0; raf = requestAnimationFrame(draw); return; } }
    put(L[i].r); raf = requestAnimationFrame(draw);
  };
  var start = function (o) {
    var part = bare(o.t), el, l, i;
    /* a sentence in two languages comes in parts, one after the other */
    if (now && !(now.el.isConnected && now.text.indexOf(part, now.from) >= 0)) clear();
    if (!now) {
      el = find(said) || find(o.t); if (!el) return; l = words(el); if (l.length < 2) return;
      if (!box) { box = document.createElement('div'); box.id = 'readmark'; box.setAttribute('aria-hidden', 'true'); box.style.cssText = 'position:fixed;z-index:2147483000;pointer-events:none;background:#ffd23f;opacity:0;mix-blend-mode:multiply'; }
      if (!box.isConnected) document.documentElement.appendChild(box);
      box.style.width = '100px'; now = { el: el, l: l, text: bare(el.textContent), from: 0, z: box.getBoundingClientRect().width / 100 || 1 };
    }
    var at = now.text.indexOf(part, now.from), sum = 0, c = 0, a = -1, b = 0; if (at < 0) return clear();
    for (i = 0; i < now.l.length; i++) { if (a < 0 && c + now.l[i].n > at) a = i; if (c < at + part.length) b = i + 1; now.l[i].c = c; c += now.l[i].n; }
    now.a = Math.max(0, a); now.b = b; now.from = at + part.length; now.at0 = at; now.t = o.t;
    for (i = now.a; i < b; i++) sum += now.l[i].w; for (i = now.a, c = 0; i < b; i++) { c += now.l[i].w; now.l[i].end = c / sum * (o.ms - 100); }
    now.ms = o.ms; now.t0 = performance.now(); now.free = true; now.i = now.a; cancelAnimationFrame(raf); draw();
  };
  /* the voice of the device knows its place: from then on there is no guessing */
  var place = function (o) { if (!now || now.t !== o.t) return; var c = now.at0 + bare(o.t.slice(0, o.c)).length; now.free = false; for (var i = now.a; i < now.b; i++) if (now.l[i].c <= c) now.i = i; };
  addEventListener('message', function (e) { if (e.source !== parent) return; var u = e.data && e.data.uttered; if (!u) return; if (u.say) said = u.say; if (u.on) { used = u.n; start(u.on); } if (u.at) place(u.at); /* the end of a sentence that was cut can arrive after the next one began */ if ((u.end || u.fail) && !(u.n < used)) clear(); });
  window.READALONG = { clear: clear };
})();
