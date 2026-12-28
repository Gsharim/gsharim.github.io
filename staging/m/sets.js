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
/* Emoji that came out after 2019 (a comb, a life ring, a slide...) are an empty square on an iPhone, iPad or board that was not updated.
   Only there, a small font (m/emoji-new.woff2, 72 pictures from Twemoji, credit in legal/) draws them. It goes under the names of the site's own fonts and only for these signs, so nothing else changes.
   Every group has its own test, because a device can know the older ones and not the newer ones */
(function () {
  try {
    if (!window.FontFace || !document.fonts) return;
    var me = document.currentScript && document.currentScript.src, url = /sets\.js/.test(me || '') ? me.replace(/sets\.js.*$/, 'emoji-new.woff2') : new URL('m/emoji-new.woff2', document.baseURI).href;
    var c = document.createElement('canvas'); c.width = c.height = 32; var x = c.getContext('2d', { willReadFrequently: true });
    /* a picture has colours, an empty square is only black */
    var drawn = function (ch) { x.clearRect(0, 0, 32, 32); x.fillStyle = '#000'; x.font = '24px sans-serif'; x.textBaseline = 'top'; x.fillText(ch, 2, 2); var d = x.getImageData(0, 0, 32, 32).data; for (var i = 0; i < d.length; i += 4) if (d[i + 3] > 90 && Math.abs(d[i] - d[i + 1]) + Math.abs(d[i + 1] - d[i + 2]) > 40) return true; return false; };
    if (!drawn('\u2764\ufe0f') && !drawn('\ud83d\ude00')) return;
    var no = [['\ud83e\udea5', 'U+1F6D6-1F6D7,U+1F972,U+1FA74,U+1FA83-1FA86,U+1FA96-1FAA8,U+1FAB0-1FAB6,U+1FAC0-1FAC2,U+1FAD0-1FAD6'], ['\ud83d\udedf', 'U+1F6DD-1F6DF,U+1F7F0,U+1FAB7-1FABA,U+1FAD7-1FAD9,U+1FAE0-1FAE7'], ['\ud83e\ude77', 'U+1FA75-1FA77,U+1FA87-1FA88,U+1FAAE,U+1FABB-1FABD']].filter(function (t) { return !drawn(t[0]); }).map(function (t) { return t[1]; });
    if (no.length) ['Heebo', 'Rubik', 'Varela Round', 'Secular One', 'Amatic SC', 'Noto Sans Hebrew'].forEach(function (f) { document.fonts.add(new FontFace(f, 'url(' + url + ')', { unicodeRange: no.join(','), weight: '100 900' })); });
  } catch (e) {}
})();
