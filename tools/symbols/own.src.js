/* our own AAC symbols: m/p/<number>.svg, drawn for this site (tools/symbols).
   In everything that is saved, a symbol stays the address it always had (static.arasaac.org/pictograms/<number>/..., or vendor/sym/<name>.png). It is only a name now:
   nothing is loaded from there, and OWN.pic turns it into our drawing wherever it is shown. So every board, game and presentation that was ever saved, or sent as a link, shows our drawings.
     OWN.pic(address)  our drawing for it, or the same address when it is not a symbol
     OWN.key(address)  the other way: the address to save for one of our drawings
     OWN.at(number)    the address of the drawing, or ''
     OWN.id(number)    one name for all the numbers that share a drawing
     OWN.fit(thing)    a saved board or game: a card with an old symbol that we never drew gets our drawing when the word on the card is one of our words. It changes the thing itself
     OWN.all           every number there is
     OWN.list          [{id, w:[words]}] */
(function (w) {
  var home = (document.currentScript && document.currentScript.src || location.href).replace(/[^\/]*$/, ''), base = home + (/\/m\/$/.test(home) ? '' : 'm/') + 'p/' /* it is also a part of app.js, one folder up */, list = [], has = {}, same = {};
  'WORDS'.split('|').forEach(function (x) { var i = x.indexOf('='), id = x.slice(0, i); has[id] = 1; list.push({ id: id, w: x.slice(i + 1).split('/').filter(Boolean) }) });
  'SAME'.split('|').forEach(function (x) { x = x.split(' '); same[x[0]] = x[1] });
  var id = function (n) { n = String(n); return has[n] ? n : same[n] || '' }, at = function (n) { n = id(n); return n && base + n + '.svg' };
  var RE = /^https:\/\/(?:static\.arasaac\.org\/pictograms\/(\d+)\/\d+_\d+\.png|gesher-ronaramon\.github\.io\/vendor\/sym\/([\w-]+)\.png)(#.*)?$/;
  var MINE = /^https?:\/\/[^\/]+\/(?:staging\/)?m\/p\/([\w-]+)\.svg(#c=.*)?$/;
  var plain = function (t) { return String(t || '').replace(/[\u0591-\u05c7?!.,"'\u05f3\u05f4]/g, '').trim() }, words, word = function () { if (!words) { words = Object.create(null); list.forEach(function (o) { o.w.forEach(function (x) { x = plain(x); if (x && !words[x]) words[x] = o.id }) }) } return words };
  w.OWN = { id: id, at: at, list: list, all: Object.keys(has).concat(Object.keys(same)),
    key: function (u) { var m = typeof u === 'string' && MINE.exec(u), k = m && has[m[1]] && m[1]; return k ? (/^\d+$/.test(k) ? 'https://static.arasaac.org/pictograms/' + k + '/' + k + '_300.png' : 'https://gesher-ronaramon.github.io/vendor/sym/' + k + '.png') + (m[2] || '') : u },
    is: function (u) { return typeof u === 'string' && RE.test(u = this.key(u)) },
    fit: function fit(o, d) { d = d || 0; if (!o || typeof o !== 'object' || d > 9) return o;
      if (!Array.isArray(o) && typeof o.img === 'string') { var m = RE.exec(o.img), k = m && !at(m[1] || m[2]) && word()[plain(o.text || o.speech)]; if (k) o.img = w.OWN.key(at(k)) }
      for (var i in o) if (o[i] && typeof o[i] === 'object') fit(o[i], d + 1); return o },
    pic: function (u) { if (typeof u !== 'string') return u; var m = RE.exec(u), a = m && at(m[1] || m[2]); return a ? a + (m[3] || '') : u } };
})(window);
