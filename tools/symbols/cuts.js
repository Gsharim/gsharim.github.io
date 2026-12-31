#!/usr/bin/env node
/* Drawings of the ready games are 1200 on 750, and a card shows a square from their middle. Where the middle is not the thing itself, this makes a square copy of its own:
     staging/m/p/cut-<name>.svg    listed in SCENES of staging/app/picfind.js like any other drawing
   name: [x, y, size, colour outside the drawing, change]
   Usage: node tools/symbols/cuts.js        after changing a drawing that is listed here */
const fs = require('fs'), path = require('path'), P = path.join(__dirname, '..', '..', 'staging/m/p');
/* a day of the week: its name comes over the child, near the letter of the day */
const day = x => [Math.min(1200 - 640, Math.max(0, x - 320)), 110, 640, '', s => s.replace(/<g transform="translate\(600 150\) scale\(1 1\)">(?=<rect x="-190")/, `<g transform="translate(${Math.min(1200 - 320, Math.max(320, x))} 200) scale(1.12)">`)];
const CUT = {
  'school-w-fixer': [470, 40, 710], 'school-w-escort': [380, 190, 560], 'school-bagf-ok': [600, 120, 600], 'home-f-baby': [130, 15, 735], 'buy-n50': [90, -140, 1020, '#f3f0ea'], 'safe-b1': [370, 200, 550],
  'sci-r4': [390, 0, 620], 'sci-r2': [392, 20, 730], 'net-d-keys': [120, -105, 960, '#fff0c9'], 'fest-o-cha0': [180, -90, 880, '#ffe3ee'], 'sense-k-tent': [330, 210, 540], 'cook-x-egg-go': [300, 40, 700],
  'when-w-1': day(1080), 'when-w-2': day(920), 'when-w-3': day(760), 'when-w-4': day(600), 'when-w-5': day(440), 'when-w-6': day(280) };
for (const k in CUT) { const [x, y, w, bg, f] = CUT[k]; let s = fs.readFileSync(path.join(P, k + '.svg'), 'utf8'); if (f) { const t = f(s); if (t == s) throw Error('nothing changed in ' + k); s = t }
  s = s.replace(/<svg[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" id="still" viewBox="${x} ${y} ${w} ${w}" width="600" height="600">` + (bg ? `<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="${bg}"/>` : '')); fs.writeFileSync(path.join(P, 'cut-' + k + '.svg'), s) }
console.log(Object.keys(CUT).length, 'square copies');
