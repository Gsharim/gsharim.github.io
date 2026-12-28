/* On the pages of gsharim.github.io after the move to gsharim.net (tools/move/on.js puts it there). ES5, never blocks the page.
   It leaves only when the new address really answered: at a school that blocks it, or without internet, today's site goes on working. */
(function () {
  'use strict';
  var NEW = 'https://gsharim.net', L = location, busy = false, q;
  if (L.hostname !== 'gsharim.github.io' || window.parent !== window || /^\/(staging|move|films)(\/|$)/.test(L.pathname)) return;
  /* an icon on the home screen has a storage of its own, and leaving it opens a window inside the window: it stays */
  try { if (navigator.standalone || matchMedia('(display-mode: standalone)').matches) return; } catch (e) {}
  function used() { busy = true; }
  addEventListener('pointerdown', used, true); addEventListener('touchstart', used, true); addEventListener('keydown', used, true);
  function go() {
    if (busy) return; /* already working here: next time */
    var at = L.pathname + L.search + L.hash;
    /* a pupil with a link to a game never sees a question */
    L.replace(/^#play-/.test(L.hash) ? NEW + at : '/move/leave/?at=' + encodeURIComponent(at));
  }
  try {
    q = new XMLHttpRequest(); q.open('GET', NEW + '/move/ok.txt?' + new Date().getTime()); q.timeout = 5000;
    q.onload = function () { if (q.status === 200 && /^gsharim$/.test(q.responseText)) go(); };
    q.send();
  } catch (e) {}
})();
