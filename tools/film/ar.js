/* Arabic subtitles for the films (ar.txt: a line for each Hebrew subtitle, in the same order). The film itself is heard in Hebrew ("of").
   node tools/film/ar.js   after times.js made the files of staging/h/film again, or after ar.txt changed */
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '../../staging/h/film/'), A = {}; let k;
for (const l of fs.readFileSync(path.join(__dirname, 'ar.txt'), 'utf8').trim().split('\n')) if (l.startsWith('## ')) A[k = l.slice(3)] = []; else A[k].push(l);
for (const f of fs.readdirSync(D).filter(f => f.endsWith('.js'))) {
  const t = fs.readFileSync(D + f, 'utf8'), m = /^([\s\S]*?window\.(\w+)=)(\{[\s\S]*\})(;?\s*)$/.exec(t), T = JSON.parse(m[3]), a = A[m[2]];
  if (!a || a.length !== T.he.cc.length) { console.error(f + ': ' + (a ? a.length : 0) + ' lines in ar.txt, ' + T.he.cc.length + ' in the film'); process.exitCode = 1; continue; }
  T.ar = { of: 'he', cc: T.he.cc.map(([x, y], i) => [x, y, a[i]]) }; fs.writeFileSync(D + f, m[1] + JSON.stringify(T) + m[4]); console.log(f, a.length);
}
