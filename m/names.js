/* Pupils' names in the voice of the site, without sending a name anywhere: common names were recorded once, and wait here in files by their first letter.
   The browser asks only for the file of a letter, and the name is looked for on the device. A name that has several ways ("אורי": Uri, Ori) has them all, the common one first.
   m/names/<letter>.json: {name: [[how it is written with points, the sound], ...]}. The letter is its place in the alphabet, 0 to 21. How it is made: AGENTS.md, "שמות תלמידים בקול" */
(function () {
  var got = {}, AB = 'אבגדהוזחטיכלמנסעפצקרשת';
  function file(n) {
    var i = AB.indexOf(n.charAt(0)); if (i < 0) return Promise.resolve({});
    return got[i] || (got[i] = fetch('m/names/' + i + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { delete got[i]; return {}; }));
  }
  function norm(n) { return String(n || '').replace(/[\u05b0-\u05bd\u05bf-\u05c7]/g, '').replace(/[\u05be-]/g, ' ').replace(/['\u2019]/g, '\u05f3').replace(/\s+/g, ' ').trim(); }
  function find(n) { n = norm(n); return file(n).then(function (o) { return Object.prototype.hasOwnProperty.call(o, n) ? o[n] : []; }); }
  window.SAYNAMES = {
    ways: function (n) { return find(n).then(function (l) { return l.map(function (x) { return x[0]; }); }); },
    url: function (n, i) { return find(n).then(function (l) { var x = l[i] || l[0]; return x ? 'data:audio/mpeg;base64,' + x[1] : ''; }); }
  };
})();
