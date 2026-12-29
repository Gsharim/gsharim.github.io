/* A presentation with a schedule for every day shows only the picked day: the arrows, the keys, the phone and a press on the day.
   node tools/days-test/run.js            (staging)      node tools/days-test/run.js live   (the files in the root) */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(process.env.ROOT || path.join(__dirname, '..', '..')), SUB = process.argv.includes('live') ? '/' : '/staging/', OUT = process.env.SHOTS;
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', json: 'application/json', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', T[f.split('.').pop()] || 'application/octet-stream'); r.end(fs.readFileSync(f)); });
const N = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי'];
/* title, which day, 2-3 slides for each day, a fixed slide, one more box of days, a fixed slide */
const deck = o => { const s = [{ id: 'a', type: 'title', title: 'בוקר טוב', els: [] }, { id: 'w', type: 'weather', title: 'איזה יום היום?', dayGo: {}, dayV: 2, els: [], ...o }], day = (i, k) => ({ id: 'd' + i + k, type: 'title', title: N[i] + ' ' + k, _dayOf: 'w', ...(k > 1 ? { _dayN: i } : {}), els: [] });
  N.forEach((_, i) => { s[1].dayGo[i] = 'd' + i + '1'; s.push(day(i, 1), day(i, 2)); }); s.push({ id: 'f', type: 'title', title: 'קבועה', els: [{ id: 'nx', kind: 'button', text: 'הלאה', x: 40, y: 400, size: 30, action: 'next', go: 'next' }] }); N.forEach((_, i) => s.push(day(i, 3))); s.push({ id: 'z', type: 'title', title: 'להתראות', els: [] }); return s; };
let bad = 0; const ok = (n, a, b) => { const g = JSON.stringify(a) === JSON.stringify(b); if (!g) bad++; console.log((g ? 'ok   ' : 'FAIL ') + n + (g ? '' : '\n   got  ' + JSON.stringify(a) + '\n   want ' + JSON.stringify(b))); };
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const at = 'http://127.0.0.1:' + srv.address().port + SUB, b = await chromium.launch();
  const open = async (sl, i = 0, day = '2026-12-29T08:30:00') => { const c = await b.newContext({ viewport: { width: 1366, height: 768 }, serviceWorkers: 'block' }), p = await c.newPage(); await c.route(u => u.hostname !== '127.0.0.1', r => r.abort());
    await p.clock.setFixedTime(new Date(day)); p.on('pageerror', e => { bad++; console.log('FAIL page error', e.message); }); await p.goto(at, { waitUntil: 'load' }); await p.waitForFunction(() => { try { return !!SITE.playD; } catch (e) { return false; } });
    await p.evaluate(([sl, i]) => SITE.playD({ n: 'בדיקה', custom: sl.map(x => x.type), sl, st: {}, th: 'sky', k: sl.length, d: DECKS.length + TK.length }, i), [sl, i]);
    await p.waitForFunction(() => document.querySelector('.sh1 iframe')?.style.opacity == 1); await p.waitForTimeout(700); const f = await (await p.$('.sh1 iframe')).contentFrame();
    const id = () => f.evaluate(() => D.slides[pIdx].id), no = () => p.evaluate(() => document.querySelector('.fk').textContent), next = async (d = 1, how = 'key') => { how == 'key' ? await p.keyboard.press(d > 0 ? 'ArrowLeft' : 'ArrowRight') : await p.click(d > 0 ? '[data-f=n]' : '[data-f=p]'); await p.waitForTimeout(250); };
    const walk = async (d = 1, how) => { const l = [await id()]; for (let k = 0; k < 30; k++) { await next(d, how); const x = await id(); if (x === l.at(-1)) break; l.push(x); if (await p.$(d > 0 ? '[data-f=n]:disabled' : '[data-f=p]:disabled')) break; } return l; };
    const pick = async i => { await f.evaluate(i => document.querySelector(`.pslide:not(.pgone) .wpick[data-di="${i}"]`).click(), i); }; return { p, f, id, no, next, walk, pick, end: () => c.close() }; };
  const run = (i, ...pre) => [...pre, `d${i}1`, `d${i}2`, 'f', `d${i}3`, 'z'];
  let x = await open(deck()); ok('keys, nothing picked: today (Tuesday)', await x.walk(), run(2, 'a', 'w')); ok('and back', await x.walk(-1), run(2, 'a', 'w').reverse()); ok('the number counts what is shown', await x.no(), '1 מתוך 7');
  await x.next(1, 'b'); if (OUT) await x.p.screenshot({ path: OUT + '/w.png' }); await x.pick(2); await x.next(1, 'b'); ok('Tuesday pressed and at once "next"', await x.id(), 'd21'); await x.p.waitForTimeout(1800); ok('and it stays there', await x.id(), 'd21'); if (OUT) await x.p.screenshot({ path: OUT + '/d.png' }); ok('buttons, to the end', await x.walk(1, 'b'), run(2));
  await x.end();
  x = await open(deck(), 1); await x.pick(2); await x.p.waitForTimeout(2000); ok('Tuesday pressed, and waiting', await x.id(), 'd21'); await x.next(-1); ok('back to the days', await x.id(), 'w');
  await x.pick(0); await x.p.waitForTimeout(1400); ok('Sunday pressed', await x.walk(), run(0)); await x.walk(-1); await x.next(); await x.pick(2); await x.next(); ok('Sunday was shown, then Tuesday: only Tuesday', await x.walk(), run(2)); await x.end();
  x = await open(deck(), 2); ok('presenting from a slide of Sunday', await x.walk(), run(0)); await x.end();
  x = await open(deck(), 14); await x.f.click('.pslide:not(.pgone) .el[data-id=nx]', { force: true }); await x.p.waitForTimeout(300); ok('a "next" button on a slide', await x.id(), 'd23');
  ok('the phone: next and what it lists', await x.p.evaluate(() => { RH.hear('v', { go: 1 }); const a = [dk1()]; RH.hear('v', { go: -1 }); a.push(dk1()); let s; const o = RH.out; RH.out = m => { s = m; }; RH.state(1); RH.out = o; return [a, s.v.length, s.pn]; function dk1() { return RH.dk.sl[RH.dk.at].id; } }), [['z', 'd23'], 7, [true, true]]); await x.end();
  x = await open(deck(), 0, '2027-01-02T08:30:00'); ok('Saturday, nothing picked: only the fixed slides', await x.walk(), ['a', 'w', 'f', 'z']); await x.end();
  let d = deck(); d.forEach(s => { if (s.id == 'd01') s._dayN = 2; }); x = await open(d); ok('a Sunday slide with an old mark of Tuesday', await x.walk(), run(2, 'a', 'w')); await x.end();
  d = deck().filter(s => s.id != 'w' && s.id[0] != 'd'); x = await open(d); ok('a presentation with no days', await x.walk(), ['a', 'f', 'z']); ok('its number', await x.no(), '3 מתוך 3'); await x.end();
  /* the page and the engine follow the same rules, on many random orders */
  x = await open(deck()); const r = await x.p.evaluate(([base]) => { const out = [], rnd = n => Math.floor(Math.random() * n), P = document.querySelector('.sh1 iframe').contentWindow;
    for (let t = 0; t < 1500; t++) { const sl = JSON.parse(JSON.stringify(base)).filter(s => s.id == 'w' || rnd(5)); for (let k = rnd(12); k--;) sl.splice(rnd(sl.length), 0, sl.splice(rnd(sl.length), 1)[0]);
      const w = sl.find(s => s.id == 'w'); if (!rnd(3)) delete w.dayV; if (!rnd(4)) w.dayJump = 1; for (const k in w.dayGo) if (!sl.some(s => s.id == w.dayGo[k])) delete w.dayGo[k]; sl.forEach(s => { if (s._dayOf && !rnd(12)) delete s._dayOf; if (s._dayOf && !rnd(12)) s._dayN = rnd(6); });
      const at = rnd(sl.length), pd = rnd(2) ? { w: rnd(6) } : {}, dk = { sl: JSON.parse(JSON.stringify(sl)), k: sl.length, at, pd: { ...pd } }; dayLand(dk);
      const mine = [daySeen(dk), dayStep(dk, 1), dayStep(dk, -1)], his = P.eval(`(()=>{const o=[D,pIdx,PDAY],d={slides:${JSON.stringify(sl)}};dayOld(d);D=d;pIdx=${at};PDAY=${JSON.stringify(pd)};pLand();const s=D.slides.map((x,i)=>pSees(x)?i:-1).filter(i=>i>=0),e=j=>j===pIdx?-1:j,r=[s,e(pStep(1)),e(pStep(-1))];[D,pIdx,PDAY]=o;return JSON.stringify(r)})()`);
      if (JSON.stringify(mine) !== his) out.push([JSON.stringify(mine), his, JSON.stringify(sl.map(s => [s.id, s._dayOf, s._dayN, s.dayGo, s.dayV, s.dayJump])), at, pd]); } return out; }, [deck()]);
  ok('the page and the engine agree, 1500 random presentations', r.slice(0, 2), []); await x.end();
  await b.close(); srv.close(); console.log(bad ? bad + ' failed' : 'all good'); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
