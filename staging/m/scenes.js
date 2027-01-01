/* Two kinds of slides where something happens, for both presentation engines (m/deck.html and presentations/index.html):
     judge  "מה יקרה?"   one big picture and a question. The class chooses, and then sees what comes out of it. opts: {t,e,ok,img,say,simg,ssay}; s.soft = the gentler ending (simg, ssay)
     story  "ככה עושים"  steps, each a big moving picture with a sentence. items: {t,e}. An item with sc is a drawn scene (m/puppet.js), and e is only its replacement where scenes are not known. In a social story (m/tales.js) an item with me is the child: a photo stands in a round frame, and s.who is that photo in the corner of the other pages
   Our own pictures (m/p/road-*.svg, tools/scenes) are small films: every showing takes a fresh copy, so it starts from the beginning. Any other picture or photo works too. In the editor and in small pictures everything stands still */
(function () {
  var HOME = /^https?:$/.test(location.protocol) ? location.origin + location.pathname.replace(/(?:(?:h\/)?m|h|presentations)\/[^/]*$|[^/]*$/, '') + 'm/p/' : 'https://gsharim.github.io/staging/m/p/';
  var own = function (u) { var m = /\/m\/p\/((?:road|lang|tale|safe|feel|buy|care|num|when|zoo|hue|cook|fest|town|body|school|mind|sense|home|trip|net|sci)-[\w-]+)\.svg(?:#still)?$/.exec(String(u || '')); return m ? m[1] : ''; };
  var still = function (u) { var k = own(u); return k ? HOME + k + '.svg#still' : u; };
  var TX = {}, load = function (u) { return TX[u] || (TX[u] = fetch(u).then(function (r) { if (!r.ok) throw 0; return r.text(); }).catch(function () { delete TX[u]; return ''; })); };
  var css = document.createElement('style'); css.textContent =
    '.sc.snx{padding:26px 28px!important;gap:24px!important}.snx .scp{position:relative;flex:none;border-radius:26px;overflow:hidden;background:#dff3ff;box-shadow:0 0 0 6px #fff,0 10px 0 6px rgba(20,40,60,.14)}' +
    '.snx .scp>*{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;opacity:0;transition:opacity .2s;display:grid;place-items:center;border-radius:0!important}.snx .scp>.on{opacity:1}.snx .scp .sce{font-size:170px;line-height:1;background:#fff}.snx .scp .scu{transition:none}.snx .scp .sce img{width:62%;height:78%;object-fit:contain}' +
    '.snx .scq{flex:1;min-width:0;align-self:stretch;display:flex;flex-direction:column;justify-content:center;gap:14px;color:#22323c}.snx .sct{background:#fff;border-radius:24px;padding:16px 18px;font-size:30px;line-height:1.2;box-shadow:0 7px 0 rgba(20,40,60,.1);text-wrap:balance;overflow-wrap:anywhere}.snx .sct.lg{font-size:25px}' +
    '.snx .sca{appearance:none;font:inherit;color:inherit;background:#fff;border:4px solid var(--k);border-bottom-width:9px;border-radius:22px;min-height:76px;padding:8px 14px;display:flex;align-items:center;justify-content:center;gap:12px;font-size:26px;line-height:1.15;text-align:center;overflow-wrap:anywhere}.snx .sca .sci{font-size:38px;line-height:1;flex:none}.snx .sca .sci.ph{width:84px;height:62px;border-radius:12px;overflow:hidden}.snx .sca .sci.ph img{display:block;width:100%!important;height:100%!important;max-width:none;max-height:none;object-fit:cover;margin:0;padding:0;border-radius:0;box-shadow:none}.snx .sci.ph+span{font-size:21px;min-width:0;overflow-wrap:normal}.live .snx .sca{cursor:pointer}.snx .sca.pick{background:#fff4c9}.snx .sca:focus-visible,.snx .scb:focus-visible,.snx .scn1:focus-visible{outline:5px solid #1cb0f6;outline-offset:4px}' +
    '.snx .scr{background:#fff;border:5px solid #58cc02;border-radius:24px;padding:16px 16px 18px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;font-size:22px;line-height:1.3;font-weight:700}.snx .scr.no{border-color:#ffd257}.snx .scr b{font-size:32px;font-weight:800}.snx .scr .scm{width:58px;height:58px;border-radius:50%;background:#58cc02;display:grid;place-items:center}.snx .scr.no .scm{background:none;font-size:46px;line-height:1}.snx .scm svg{width:36px;height:36px;fill:none;stroke:#fff;stroke-width:4;stroke-linecap:round;stroke-linejoin:round}' +
    '.snx .scb{appearance:none;border:0;font:inherit;font-weight:800;font-size:25px;color:#fff;background:#46a302;box-shadow:0 6px 0 #357c02;border-radius:20px;min-height:66px;padding:0 18px}.snx .scb.alt{background:#fff;color:#22323c;box-shadow:inset 0 0 0 3px #cfdbe6}.live .snx .scb{cursor:pointer}' +
    '.snx .scp>.sccov{z-index:4;background:#eef3f7}.snx .sccov .scb{min-width:260px}.snx .scs1[aria-pressed="true"]{background:#1c89c4;color:#fff}' +
    '.sc.snx.sty{flex-direction:column!important;gap:20px!important}.snx .scl{display:flex;align-items:center;gap:16px;width:100%;color:#22323c}.snx .scl .sct{flex:1;padding:12px 24px;font-size:32px}.snx .scl .scb{min-width:130px}.snx .scs{position:absolute;top:26px;bottom:134px;inset-inline-start:26px;display:flex;flex-direction:column;justify-content:center;gap:9px}' +
    '.snx .scn1{appearance:none;font:inherit;font-weight:800;width:58px;height:58px;border-radius:50%;border:4px solid #fff;background:#fff;color:#5d7180;font-size:27px;display:grid;place-items:center;box-shadow:0 4px 0 rgba(20,40,60,.14)}.live .snx .scn1{cursor:pointer}.snx .scn1.was{background:#58cc02;color:#fff}.snx .scn1.on{background:var(--acc,#1c89c4);color:#fff;transform:scale(1.12)}' +
    '.snx .scp .scf{background:radial-gradient(circle at 50% 42%,#fff7d6,#ffe39a)}.snx .scp .scf>span,.snx .scwho{border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 0 0 8px #fff,0 8px 20px 4px rgba(20,40,60,.22)}.snx .scp .scf>span{position:relative;width:310px;height:310px}.snx .scwho{position:absolute;z-index:2;inset:auto;top:16px;inset-inline-end:16px;width:92px;height:92px;box-shadow:0 0 0 5px #fff,0 5px 12px 3px rgba(20,40,60,.22);opacity:1!important}.snx .scp>.scwho{width:92px!important;height:92px!important;border-radius:50%!important;display:block}.snx .scf .avpic,.snx .scwho .avpic{position:absolute;inset:0}' +
    '.snx .scs1{appearance:none;border:0;width:66px;height:66px;flex:none;border-radius:20px;background:#fff;color:#1c89c4;display:grid;place-items:center;box-shadow:0 6px 0 rgba(20,40,60,.14)}.snx .scs1 svg{width:36px;height:36px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.live .snx .scs1{cursor:pointer}.snx .scs1:focus-visible{outline:5px solid #1cb0f6;outline-offset:4px}' +
    '.slide img.pic.scw{width:100%!important;max-width:250px;height:auto!important;aspect-ratio:1.6;object-fit:cover;border-radius:16px;display:block;margin:0 auto}.slide [data-opts]>.scwc{flex:0 1 280px!important;padding:14px 14px 16px!important;border-radius:26px}' +
    '.slide.t-title img.pic.scw{max-width:400px;border-radius:24px;box-shadow:0 0 0 5px #fff,0 8px 18px 4px rgba(20,40,60,.14)}' +
    '.slide.dk [data-opts]>button.card{color:#22323c!important}' +
    '@media(prefers-reduced-motion:reduce){.snx .scp>*{transition:none}}';
  document.head.appendChild(css);
  var WORDS = false, NOPIC = '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10 5h9a2 2 0 012 2v9M17 19H5a2 2 0 01-2-2V7a2 2 0 012-2M3 17l5-5 4 4"/></svg>';
  var SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>';
  var CK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>', XX = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  /* the picture's place. put() lays the new picture over the old one, so nothing blinks */
  var stage = function (w, x) {
    var box = document.createElement('div'), run = 0; box.className = 'scp'; box.style.width = w + 'px'; box.style.height = Math.round(w / 1.6) + 'px';
    var put = function (v, alt, face) {
      var me = ++run, old = [].slice.call(box.children).filter(function (n) { return !n.classList.contains('scwho') && !n.classList.contains('sccov'); }), on = function (el) { if (me !== run) return el.remove(); el.classList.add('on'); if (x.live) setTimeout(function () { old.forEach(function (n) { n.remove(); }); }, x.calm() ? 0 : 220); else old.forEach(function (n) { n.remove(); }); };
      var k = own(v), photo = x.isPic(v) && !k && !(window.OWN && OWN.is(v)) && !/\.png(#c=|$)/.test(v) || /^data:image\/|_blob\//.test(v || '');
      if (photo && face && x.face && x.face(v, 310)) { var fc = document.createElement('div'); fc.className = 'scf'; fc.innerHTML = '<span>' + x.face(v, 310) + '</span>'; box.appendChild(fc); return on(fc); }
      if (!k && !photo) { var d = document.createElement('div'); d.className = 'sce'; d.innerHTML = x.pic(v || '🖼️'); box.appendChild(d); return on(d); }
      var im = document.createElement('img'); im.alt = alt || ''; im.draggable = false; im.setAttribute('decoding', 'sync'); box.appendChild(im);
      if (!k) { im.src = String(v).replace(/#c=[\d.,]*$/, ''); return on(im); }
      if (!x.live || x.calm()) { im.src = still(v); return on(im); }
      im.onload = im.onerror = function () { on(im); };
      var u = HOME + k + '.svg'; load(u).then(function (t) { if (!t) return void (im.src = u); var b = URL.createObjectURL(new Blob([t], { type: 'image/svg+xml' })); im.src = b; setTimeout(function () { URL.revokeObjectURL(b); }, 9000); });
    };
    /* a drawn scene (m/puppet.js). Who was already in the picture moves to the new place, also when the picture before was on another slide (from) */
    var scene = function (sc, alt, from) {
      var o = { still: !x.live || x.calm(), pic: x.url, alt: alt || 'ציור', glide: x.calm() ? 0 : 1.1 }, up = box._pup;
      if (up && up.isConnected && x.live) return PUP.go(up, sc, o);
      var d = document.createElement('div'); d.className = 'scu'; d.innerHTML = PUP.svg(from || sc, o); ++run; var old = [].slice.call(box.children).filter(function (n) { return !n.classList.contains('scwho'); }); box.appendChild(d); d.classList.add('on'); old.forEach(function (n) { n.remove(); }); box._pup = d.firstChild;
      if (from) requestAnimationFrame(function () { requestAnimationFrame(function () { PUP.go(d.firstChild, sc, o); }); });
    };
    return { box: box, put: function (v, alt, face) { box._pup = null; put(v, alt, face); }, scene: scene };
  };
  var btn = function (cls, html, f) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.innerHTML = html; if (f) b.onclick = function (e) { e.stopPropagation(); f(b); }; else b.tabIndex = -1; return b; };
  var COL = ['#2f97dd', '#9b6bec', '#e08a00'];
  window.SCN = {
    own: own, still: still, load: function (v) { var k = own(v); if (k) load(HOME + k + '.svg'); },
    /* one of our pictures inside a card of another kind of slide is a wide picture, not a small sign */
    wide: function (w) { [].forEach.call(w.querySelectorAll('img.pic'), function (im) { var k = own(im.getAttribute('src')), c; if (!k) return; im.classList.add('scw'); im.src = still(im.getAttribute('src')); if ((c = im.closest('.card'))) c.classList.add('scwc'); }); },
    judge: function (s, C, x) {
      C.classList.add('sc', 'snx'); C.style.flexDirection = 'row';
      var P = stage(622, x), Q = document.createElement('div'); Q.className = 'scq'; C.appendChild(P.box); C.appendChild(Q); if (!x.live) P.box.dataset.e = 'emoji';
      var opts = s.opts || [], out = function (o) { return s.soft === '1' && (o.simg || o.ssay) ? { img: o.simg || o.img, say: o.ssay || o.say } : o; };
      if (x.live) opts.forEach(function (o) { SCN.load(out(o).img); });
      var ask = function (again) {
        P.put(s.emoji, s.title); Q.innerHTML = '<div class="sct' + (String(s.title || '').length > 40 ? ' lg' : '') + '">' + x.esc(s.title || '') + '</div>'; var busy = false;
        opts.forEach(function (o, i) {
          var shot = s.pics && o.img && x.isPic(o.img), v = shot ? o.img : o.e; /* pics: the button shows the child doing it, not a sign */
          var b = btn('sca', (v ? '<span class="sci' + (shot ? ' ph' : '') + '">' + (x.isPic(v) ? x.pic(v) : x.esc(v)) + '</span>' : '') + '<span>' + x.esc(o.t || '') + '</span>', x.live && function (b) { if (busy) return; busy = true; b.classList.add('pick'); act(o); });
          b.style.setProperty('--k', COL[i % 3]); Q.appendChild(b); if (again && !i) b.focus({ preventScroll: true });
        });
      };
      var act = function (o) {
        var r = out(o), k = own(r.img), film = k && !x.calm(); if (r.img) P.put(r.img, r.say); if (x.hush) x.hush();
        setTimeout(function () { if (Q.isConnected) told(o, r); }, film && window.WFILM && WFILM(k) || (!r.img ? 250 : !film ? 700 : /^lang-t-/.test(k) ? 3200 : !o.ok && /-(hit|stop)$/.test(k) ? 2300 : /-go$/.test(k) ? 2600 : /-wait$/.test(k) ? 4200 : 1500));
      };
      var told = function (o, r) {
        var free = opts.every(function (z) { return !z.ok; }), good = o.ok || free, head = free ? '' : good ? 'נכון!' : 'כמעט! בואו נסתכל שוב.';
        Q.innerHTML = '<div class="scr ' + (good ? '' : 'no') + '" role="status"><span class="scm">' + (good ? CK : '🤔') + '</span>' + (head ? '<b>' + head + '</b>' : '') + '<span>' + x.esc(r.say || o.t || '') + '</span></div>';
        if (good) x.burst(); x.say((head + ' ' + (r.say || o.t || '')).trim());
        if (!good) Q.appendChild(btn('scb', 'לנסות שוב', function () { ask(true); }));
        if (r.img) Q.appendChild(btn('scb alt', 'לראות שוב', function () { P.put(r.img, r.say); x.say(r.say || o.t || ''); }));
        var f = Q.querySelector('.scb'); if (f) f.focus({ preventScroll: true });
      };
      ask();
    },
    story: function (s, C, x) {
      C.classList.add('sc', 'snx', 'sty');
      var L = (s.items || []).length ? s.items : [{ t: s.title || '', e: '🖼️' }], n = L.length, P = stage(608, x), row = document.createElement('div'), bar, at = 0; row.className = 'scl';
      C.appendChild(P.box); C.appendChild(row);
      if (s.who && x.face && x.face(s.who, 92)) { var wh = document.createElement('span'); wh.className = 'scwho'; wh.innerHTML = x.face(s.who, 92); P.box.appendChild(wh); }
      if (n > 1) { bar = document.createElement('div'); bar.className = 'scs'; C.appendChild(bar); L.forEach(function (z, i) { var b = btn('scn1', String(i + 1), x.live && function () { go(i); }); b.setAttribute('aria-label', 'צעד ' + (i + 1) + ': ' + (z.t || '')); bar.appendChild(b); }); }
      if (x.live) L.forEach(function (z) { SCN.load(z.e); });
      var go = function (i, first) {
        at = i; var z = L[i]; z.sc && window.PUP ? P.scene(z.sc, z.t, first && x.from) : P.put(z.e, z.t, z.me); row.innerHTML = '<div class="sct' + (String(z.t || '').length > 44 ? ' lg' : '') + '" role="status"' + (z.t ? '' : ' style="visibility:hidden"') + '>' + x.esc(z.t || '') + '</div>';
        if (bar) [].forEach.call(bar.children, function (b, j) { b.className = 'scn1' + (j === i ? ' on' : j < i ? ' was' : ''); });
        if (z.t) { var h = btn('scs1', SPK, x.live && function () { x.say(z.t); }); h.setAttribute('aria-label', 'להקריא'); h.title = 'להקריא'; row.appendChild(h); }
        /* a social story can be read without the picture first: off until someone presses the eye, and it stays for the next slides */
        var old = P.box.querySelector('.sccov'); if (old) old.remove();
        if (x.live && z.t && /(^|\/|@)tale-/.test(z.e || '')) {
          var cover = function () {
            var c = document.createElement('div'); c.className = 'sccov on';
            c.appendChild(btn('scb', 'לראות את התמונה', function () { c.remove(); })); P.box.appendChild(c);
          };
          var eye = btn('scs1', NOPIC, function () {
            WORDS = !WORDS; eye.setAttribute('aria-pressed', WORDS); var c = P.box.querySelector('.sccov'); if (c) c.remove(); if (WORDS) cover();
          });
          eye.setAttribute('aria-label', 'לקרוא בלי התמונה'); eye.title = 'לקרוא בלי התמונה'; eye.setAttribute('aria-pressed', WORDS); row.appendChild(eye); if (WORDS) cover();
        }
        if (n > 1) { var b = btn('scb', i < n - 1 ? 'הלאה' : 'מהתחלה', x.live && function () { go(at < n - 1 ? at + 1 : 0); }); row.appendChild(b); if (!first && x.live) b.focus({ preventScroll: true }); }
        if (!first) { x.say(z.t || ''); if (i === n - 1 && n > 2) x.burst(); }
      };
      go(0, true);
    }
  };
})();
