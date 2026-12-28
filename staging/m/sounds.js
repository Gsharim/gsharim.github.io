/* Real sounds of pictures. A picture '@sense-h-dog' (or m/p/sense-h-dog.svg) has a sound: m/s/dog.mp3. Nothing is written in the item itself, so a sound stays with its picture also in a game the teacher edits or makes.
   The pages say when to play it: say() in core.html and in h/m/play.html, and the slides in m/scenes.js. Made by tools/sounds (see AGENTS.md). Plain old JavaScript, because legacy.js needs it too */
(function () {
  var LIST = ' acc alarm baby bee bell bird car cat clap clock cow cym dog door drip drum duck fast flut frog guitar harm high horse kettle keys knock laugh loud low mara phone piano rain rooster sea sheep siren slow sneeze snore soft tamb thunder train tri trum vac viol wind xylo ';
  var me = document.currentScript && document.currentScript.src, base = (me ? me.replace(/[^\/]*$/, '') : 'm/') + 's/', mem = {}, now = null, turn = 0;
  /* the name of the sound of a picture, or '' */
  var of = function (img) { var m = /(?:^@|\/)sense-[hio]-([a-z]+)(?:\.svg)?(?:[?#]|$)/.exec(typeof img === 'string' ? img : ''); return m && LIST.indexOf(' ' + m[1] + ' ') >= 0 ? m[1] : ''; };
  var load = function (ctx, n) {
    if (!mem[n]) mem[n] = fetch(base + n + '.mp3').then(function (r) { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(function (b) { return new Promise(function (ok, no) { var p = ctx.decodeAudioData(b, ok, no); if (p && p.then) p.then(ok, no); }); });
    mem[n]['catch'](function () { delete mem[n]; });
    return mem[n];
  };
  var stop = function () { turn++; var n = now; now = null; if (n && n.src) { n.src.onended = null; try { n.src.stop(); } catch (e) { /* it was over already */ } } };
  /* plays one sound. done: it was heard to the end. fail: there is no sound now (no network, or the browser still waits for a press) */
  var play = function (ctx, n, done, fail) {
    stop(); var my = turn, over = false, me = now = { src: null };
    var end = function (f) { if (over || my !== turn) return; over = true; now = null; clearTimeout(late); if (f) f(); };
    var late = setTimeout(function () { end(fail); }, 2500);
    if (!ctx || !window.fetch) return end(fail);
    try { if (ctx.state !== 'running' && ctx.resume) ctx.resume(); } catch (e) { /* the check below tells */ }
    load(ctx, n).then(function (buf) {
      if (over || my !== turn) return;
      var go = function () {
        if (over || my !== turn) return;
        if (ctx.state !== 'running') return end(fail);
        clearTimeout(late); var s = ctx.createBufferSource(); s.buffer = buf; s.connect(ctx.destination); me.src = s; s.onended = function () { end(done); }; s.start();
        late = setTimeout(function () { end(done); }, buf.duration * 1000 + 700);
      };
      if (ctx.state === 'running') go(); else setTimeout(go, 350);
    })['catch'](function () { end(fail); });
  };
  window.SNDS = { of: of, play: play, stop: stop, busy: function () { return !!now; }, load: load };
})();
