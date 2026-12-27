#!/usr/bin/env node
/* The pictures that are made from our symbols, so that a page loads one file and not many:
     staging/m/b-<board>.webp   the cards of a ready board, four in a row, in the order of the board
     staging/h/m/symbols.webp, ink.webp, day.webp   the symbols of the home page (SYMS and DAY in h/more.js). ink is the pale green wall behind the numbers
   Usage: node tools/symbols/sheets.js      after build.js, or after changing the cards of a ready board. Needs Playwright */
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const R = path.join(__dirname, '..', '..'), S = path.join(R, 'staging'), T = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png' };
const srv = http.createServer((q, a) => { let f = path.join(R, decodeURIComponent(q.url.split(/[?#]/)[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, b) => { a.writeHead(e ? 404 : 200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); a.end(e ? '' : b); }); });
srv.listen(0, '127.0.0.1', async () => {
  const at = 'http://127.0.0.1:' + srv.address().port + '/staging/', b = await chromium.launch(), c = await b.newContext({ serviceWorkers: 'block' }), p = await c.newPage();
  await p.route(u => !u.href.startsWith(at.slice(0, -9)), r => r.abort());
  await p.goto(at); await p.waitForFunction(() => window.CORE && window.APP_UP, null, { timeout: 60000 });
  const ids = fs.readdirSync(path.join(S, 'm')).map(f => (f.match(/^b-([\w-]+)\.webp$/) || [])[1]).filter(Boolean);
  const more = fs.readFileSync(path.join(S, 'h/more.js'), 'utf8'), SYMS = eval(more.match(/const SYMS = (\[\[[\s\S]*?\]\]);/)[1]), DAY = JSON.parse(more.match(/const DAY = (\{.*\});/)[1]);
  await p.evaluate(() => { window.sheet = async (urls, n, cell, pad, ink) => {
    const k = document.createElement('canvas'), x = k.getContext('2d'); k.width = n * cell; k.height = Math.ceil(urls.length / n) * cell; const bad = [];
    await Promise.all(urls.map(async (u, i) => { if (!u) return bad.push(i); const im = new Image; im.src = u.startsWith('blob') ? u : u.replace(/#.*$/, ''); try { await im.decode(); } catch (e) { return bad.push(u); }
      const s = (cell - pad * 2) / Math.max(im.naturalWidth, im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s; x.drawImage(im, i % n * cell + (cell - w) / 2, Math.floor(i / n) * cell + (cell - h) / 2, w, h); }));
    if (ink) { const d = x.getImageData(0, 0, k.width, k.height), q = d.data; for (let i = 0; i < q.length; i += 4) { const v = 1 - (.3 * q[i] + .59 * q[i + 1] + .11 * q[i + 2]) / 255; /* towards the bottom of each picture it fades, so that a figure drawn down to its waist does not end in a line */ const y = Math.floor(i / 4 / k.width) % cell / cell, f = Math.min(1, Math.max(0, (.95 - y) / .42)); q[i + 3] *= v * f * f * (3 - 2 * f); q[i] = 37; q[i + 1] = 92; q[i + 2] = 21; } x.putImageData(d, 0, 0); }
    return [k.toDataURL('image/webp', .86).split(',')[1], bad]; }; });
  let size = 0; const say = [];
  for (const id of ids) {
    const r = await p.evaluate(async id => { const g = CORE.readyBoard(id); return g && await sheet(g.items.map(i => OWN.pic(i.img || '')), 4, 200, 6); }, id);
    if (!r) { say.push('no such board: ' + id); continue; } if (r[1].length) say.push(id + ': no picture for ' + r[1].join(', '));
    const f = Buffer.from(r[0], 'base64'); size += f.length; fs.writeFileSync(path.join(S, 'm/b-' + id + '.webp'), f);
  }
  /* the home page: a word of DAY takes the picture that a ready board gives it */
  const day = []; for (const [, l] of DAY.b) for (const [w, i] of l) day[i] ??= w;
  const urls = await p.evaluate(([syms, day, ids]) => { const by = {}; for (const id of ids) for (const i of CORE.readyBoard(id)?.items || []) if (i.img) by[i.text] ??= OWN.pic(i.img); for (const o of OWN.list) for (const w of o.w) by[w] ??= OWN.at(o.id); return [syms.map(OWN.at), day.map(w => by[w] || '')]; }, [SYMS.map(x => x[0]), day, ids]);
  const put = async (f, u, n, cell, ink) => { const r = await p.evaluate(a => sheet(...a), [u, n, cell, 6, ink]); if (r[1].length) say.push(f + ': no picture for ' + r[1].map(i => (f === 'day' ? day : SYMS)[i]).join(', ')); fs.writeFileSync(path.join(S, 'h/m', f + '.webp'), Buffer.from(r[0], 'base64')); };
  await put('symbols', urls[0], 8, 200); await put('ink', urls[0], 8, 200, 1); await put('day', urls[1], 10, 240);
  console.log(ids.length, 'boards,', Math.round(size / 1024) + 'KB', say.length ? '\n' + say.join('\n') : ''); await b.close(); srv.close();
});
