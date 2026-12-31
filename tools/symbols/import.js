#!/usr/bin/env node
/* Brings our own AAC drawings into the site. They are made outside the repository, in a folder with kit/ and sets/ (each set: map.json, reuse.json, svg/).
     staging/m/p/<number>.svg   one file for each drawing, named by the first number that uses it
     tools/symbols/map.json     number -> { d: the number whose drawing it shows, w: its words }. build.js makes the site's list from it
   Numbers are the ones our boards, games and lessons always used, and the ones inside what teachers saved. They are only names.
   Usage: node tools/symbols/import.js <the drawings folder> */
const fs = require('fs'), path = require('path');
const SRC = path.resolve(process.argv[2] || ''), OUT = path.join(__dirname, '..', '..', 'staging/m/p'), MAP = path.join(__dirname, 'map.json');
const json = f => fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {}, set = (n, f) => path.join(SRC, 'sets', n, f);
const file = {}, word = {}, map = {}, words = {}, bad = [], say = (id, all) => { for (const w of all.split(/,\s*/)) if (/^[\u05d0-\u05ea\d][\u05d0-\u05ea\d '"״׳־?!,()-]*$/.test(w)) (words[id] ??= new Set()).add(w.replace(/\s*\(.*?\)/g, '').replace(/'$/, '').trim()) };
/* words that the old lists gave to a number that no longer means them, and words of games that are only half a phrase */
const DROP = { 31801: ['אתה'], 15361: ['לתת מתנה'], 2247: ['על'], 17183: ['יוצא'], 26012: ['נהיה'], 4769: ['שמים'], 8226: ['למעלה'] };
/* the shared folder signs the files it keeps; the site needs only the drawing */
const tidy = s => s.replace(/<\?xml[^>]*\?>/g, '').replace(/<metadata[\s\S]*?<\/metadata>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/\s+xmlns:c2pa="[^"]*"/g, '').replace(/(\d+\.\d{2})\d+/g, '$1').trim().replace(/<svg[^>]*>/, m => /\swidth=/.test(m) ? m : m.slice(0, -1) + ' width="400" height="400">'); /* a size, or a canvas cannot draw it */
const K = require(path.join(SRC, 'kit/kit.js')).DONE, own = json(path.join(SRC, 'kit/own.json'));
for (const k in K) { const [w, s] = K[k]; file[k] = s.startsWith('<svg') ? s : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">' + s + '</svg>'; word[w] ??= k }
for (const id in own) { map[id] = own[id]; say(id, K[own[id]][0]) }
const sets = fs.readdirSync(path.join(SRC, 'sets')).filter(n => /^[A-D]-\d+$/.test(n)).sort((a, b) => a[0].localeCompare(b[0]) || a.slice(2) - b.slice(2));
for (const n of sets) { const m = json(set(n, 'map.json')); for (const id in m) { const d = m[id].file.replace(/\.svg$/, ''); file[d] ??= fs.readFileSync(set(n, 'svg/' + m[id].file), 'utf8'); word[m[id].word] ??= d; map[id] = d; say(id, m[id].word) } }
for (const n of sets) { const m = json(set(n, 'more-words.json')); for (const id in m) say(id, m[id].join(', ')) } /* another name for a symbol of an earlier set */
for (const n of sets) { const r = json(set(n, 'reuse.json')); for (const id in r) { const v = String(r[id]).replace(/^[A-D]-\d+\//, '').replace(/\.svg$/, ''), d = file[v] ? v : word[v]; d ? map[id] = d : bad.push(n + ' ' + id + ' ' + r[id]) } }
const M = json(path.join(SRC, 'kit/merge.json')).merge || {}; for (const id in M) { const d = map[M[id][0]]; d ? map[id] = d : bad.push('merge ' + id) }
/* corrections made after a set was finished: sets/fix-*, the same numbers with a new drawing */
for (const n of fs.readdirSync(path.join(SRC, 'sets')).filter(n => /^fix-/.test(n)).sort()) { const m = json(set(n, 'map.json')); for (const id in m) { const d = map[id]; if (!d) { bad.push(n + ' ' + id); continue } file[d] = fs.readFileSync(set(n, 'svg/' + m[id].file), 'utf8') } }
const inv = json(path.join(SRC, 'src/inv.json')); for (const id in inv) if (map[id]) for (const w of Object.keys(inv[id].w)) say(id, w);
/* the name of each drawing */
const name = {}; for (const id in own) name[map[id]] ??= id; for (const d of new Set(Object.values(map))) name[d] ??= d;
for (const f of Object.values(json(MAP)).map(x => x.d)) fs.rmSync(path.join(OUT, f + '.svg'), { force: true });
let size = 0; const used = new Set(Object.values(map)); for (const d of used) { const s = tidy(file[d]); size += s.length; fs.writeFileSync(path.join(OUT, name[d] + '.svg'), s) }
fs.writeFileSync(MAP, '{\n' + Object.keys(map).sort((a, b) => a - b || (a < b ? -1 : 1)).map(id => JSON.stringify(id) + ': ' + JSON.stringify({ d: name[map[id]], w: [...words[id] || []].filter((w, i, a) => !(DROP[id] || []).includes(w) && !a.some(x => x.startsWith(w + ' ') && !/^(לא|אני)/.test(x) && w.length < 7 && /^(מכונת|קופת|כרטיס|תחנה|חנות|שואב|קופסת|מייבשים|חגורת|ספר|חומרי|שקע|מכונת|בקופת)$/.test(w))) })).join(',\n') + '\n}\n');
const miss = Object.keys(inv).filter(id => !map[id] && !(+id < 100));
console.log(Object.keys(map).length, 'numbers,', used.size, 'drawings,', Math.round(size / 1024) + 'KB', bad.length ? '\nnot found: ' + bad.join(', ') : '', miss.length ? '\nno drawing yet (' + miss.length + '): ' + miss.join(' ') : '');
