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
})();
