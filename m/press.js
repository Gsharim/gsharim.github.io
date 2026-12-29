/* A small child rests a hand on the screen, or the finger slides a little while pressing. The browser then gives no click,
   and the board or the game stays silent. Here such a touch still presses the button it started and ended on.
   A mouse, a clean tap and a drag are left to the browser. Plain ES5: core.html loads it on old iPads. */
(function () {
  'use strict';
  if (window.PRESSFIX || !('ontouchstart' in window)) return; window.PRESSFIX = 1;
  /* only where the child presses */
  var WHERE = '#play, #aac, #qwsheet, #qw, .bh, #stage, .slide', PRESS = 'button, [role="button"]';
  /* these handle fingers themselves */
  var OWN = '.dr, .bal, .tc, .bdopt, [draggable="true"], [data-aac-drag], input, textarea, select, canvas';
  var down = {}, done = [];
  function near(el, sel) { while (el && el.nodeType === 1) { if ((el.matches || el.webkitMatchesSelector).call(el, sel)) return el; el = el.parentNode; } return null; }
  function each(e, f) { for (var i = 0; i < e.changedTouches.length; i++) f(e.changedTouches[i]); }
  function go(t, d) { d.far = Math.max(d.far, Math.abs(t.clientX - d.x) + Math.abs(t.clientY - d.y)); }
  /* touch events and not pointer events: when a finger slides, the browser drops the pointer but still says where the touch ended */
  var opt = { capture: true, passive: true };
  document.addEventListener('touchstart', function (e) {
    var first = e.touches.length === 1;
    if (first) down = {};
    each(e, function (t) {
      var b = near(t.target, PRESS); if (!b || !near(b, WHERE) || near(t.target, OWN)) return;
      var r = b.getBoundingClientRect();
      down[t.identifier] = { b: b, x: t.clientX, y: t.clientY, bx: r.left, by: r.top, first: first, far: 0 };
    });
  }, opt);
  document.addEventListener('touchmove', function (e) { each(e, function (t) { var d = down[t.identifier]; if (d) go(t, d); }); }, opt);
  document.addEventListener('touchcancel', function (e) { each(e, function (t) { delete down[t.identifier]; }); }, opt);
  document.addEventListener('touchend', function (e) {
    each(e, function (t) {
      var d = down[t.identifier]; if (!d) return; delete down[t.identifier]; go(t, d);
      if (d.far > 60 || (d.first && d.far < 6)) return; /* a swipe, or a clean tap the browser counts by itself */
      var at = document.elementFromPoint(t.clientX, t.clientY), r = d.b.getBoundingClientRect();
      if (!at || near(at, PRESS) !== d.b || d.b.disabled || Math.abs(r.left - d.bx) + Math.abs(r.top - d.by) > 4) return; /* or the page scrolled */
      var p = { b: d.b, t: 0 };
      p.wait = setTimeout(function () { done.splice(done.indexOf(p), 1); if (document.contains(d.b) && !d.b.disabled) { p.t = Date.now(); done.push(p); d.b.click(); } }, 90);
      done.push(p);
    });
  }, opt);
  /* one press is one click: if the browser does send its own, ours is not sent, and a late one is dropped */
  document.addEventListener('click', function (e) {
    if (e.isTrusted === false) return;
    for (var i = done.length - 1; i >= 0; i--) {
      var p = done[i];
      if (p.t && Date.now() - p.t > 600) { done.splice(i, 1); continue; }
      if (near(e.target, PRESS) !== p.b) continue;
      if (!p.t) { clearTimeout(p.wait); done.splice(i, 1); } else { e.stopImmediatePropagation(); e.preventDefault(); done.splice(i, 1); }
    }
  }, true);
})();
