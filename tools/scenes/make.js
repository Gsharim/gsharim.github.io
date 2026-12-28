#!/usr/bin/env node
/* draws the ready scenes: node tools/scenes/make.js (or only one topic: node tools/scenes/make.js feel). Writes staging/m/p/<name>.svg. A new name also goes into app/pic-list.js and h/m/play.html (list PIC, "svg") */
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '../../staging/m/p');
let n = 0, b = 0;
for (const f of ['road', 'lang', 'tale', 'tale2', 'safe', 'feel', 'buy', 'care', 'num', 'when', 'zoo', 'hue', 'cook', 'fest', 'town', 'body', 'school', 'mind', 'sense', 'home', 'trip', 'net', 'sci'].filter(f => (!process.argv[2] || process.argv[2] == f) && fs.existsSync(path.join(__dirname, f + '.js'))).concat(!process.argv[2] && fs.existsSync(path.join(__dirname, 'more.js')) ? ['more'] : [])) for (const [k, s] of Object.entries(require('./' + f + '.js'))) { if (/NaN|undefined/.test(s)) console.error('broken drawing: ' + k, s.match(/.{60}(NaN|undefined).{40}/)[0]); fs.writeFileSync(path.join(D, k + '.svg'), s); n++; b += s.length; }
console.log(n + ' scenes', Math.round(b / 1024) + 'KB');
