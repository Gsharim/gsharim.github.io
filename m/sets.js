/* The newer ready topics (Dec 27 2026). Each has its own files, and nothing else has to change when its content grows:
     m/<k>.js            window.<K>=WSET('<k>',{tp,sg,jb,S,G,J}): situations and games, like m/safe.js. Loaded by the engine, the player and the pages
     m/<k>-decks.js      <K>.DK (presentations) and <K>.jS (a situation as a slide), like m/safe-decks.js
     app/<k>-tpl.js      tplAdd('<tp>',[...]): the cards on the templates page
     app/<k>-lessons.js  lnAdd(...): lesson topics. In sc a situation is written '@<k>-<situation>'
     app/<k>-pics.js     picAdd('svg','...'): the names of the drawings
     tools/scenes/<k>.js the drawings, m/p/<k>-*.svg
   tp = the topic of the games (TOPICS in core.html), sg = the row on the presentations page, jb = the id of the "as it should be?" game that a lesson copies its settings from.
   Plain old JavaScript, because legacy.js needs it too */
(function () {
  window.WSETS = [];
  window.WSET = function (k, o) { o.k = k; o.G = o.G || []; o.DK = o.DK || []; window.WSETS.push(o); return o; };
  /* a set may have film(name): how many ms an answer picture needs before the words come (counting takes longer than a fall). 0 = as usual */
  window.WFILM = function (n) { for (var i = 0; i < window.WSETS.length; i++) { var w = window.WSETS[i]; if (w.film && String(n).indexOf(w.k + '-') === 0) return w.film(n) || 0; } return 0; };
  /* Topics that were added after Dec 28 2026. They appear in the engine (TOPICS) and on the templates page (TOPIC) only once a set has games for them, so a world that is still empty shows nowhere */
  var T = [
    { id: 'home', n: 'בית ומשפחה', e: '🏡', c: '#d9653b', rec: ['tf', 'order', 'whatif', 'spot', 'quiz', 'match'] },
    { id: 'trip', n: 'טיולים ונסיעות', e: '✈️', c: '#0288d1', rec: ['tf', 'order', 'whatif', 'spot', 'quiz', 'sort'] },
    { id: 'net', n: 'מסכים ואינטרנט', e: '💻', c: '#3f51b5', rec: ['tf', 'order', 'whatif', 'quiz', 'sort', 'match'] },
    { id: 'sci', n: 'מדע וחלל', e: '🚀', c: '#6a4fc9', rec: ['tf', 'order', 'whatif', 'spot', 'quiz', 'match'] }
  ];
  window.WTOP = function () { return T.filter(function (t) { return window.WSETS.some(function (w) { return w.tp === t.id && w.G.length; }); }).map(function (t) { return { id: t.id, n: t.n, e: t.e, c: t.c, rec: t.rec, t: [] }; }); };
})();
