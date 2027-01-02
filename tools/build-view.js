/* The phone as a remote draws the slide or the game in a light page of its own: the styles of the engine and the mirror script, without the engine.
   Run after every change in staging/m/deck.html, staging/m/scenes.js, staging/m/puppet.js or staging/h/m/play.html, otherwise the phone shows new things without their design:
     node tools/build-view.js            (staging)
     node tools/build-view.js .          (the live files, when publishing)
   Needs Playwright. build-site.js says when these pages are out of date. */
const fs = require('fs'), path = require('path'), http = require('http'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), PAIRS = [['m/deck.html', 'm/deckview.html', ['m/scenes.js', 'm/doing.js', 'm/puppet.js', 'm/puppet-moves.js', 'm/puppet-close.js']], ['h/m/play.html', 'h/m/playview.html', []]];
const mark = (D, [src, , more]) => crypto.createHash('sha1').update([src, ...more].map(f => path.join(D, f)).filter(f => fs.existsSync(f)).map(f => fs.readFileSync(f, 'utf8')).join('\n')).digest('hex').slice(0, 10);
exports.stale = D => PAIRS.filter(p => !fs.readFileSync(path.join(D, p[1]), 'utf8').includes('data-of="' + mark(D, p) + '"')).map(p => p[1]);
const build = async D => {
  const { chromium } = require('playwright'), type = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
  const srv = http.createServer((q, r) => { const f = path.join(D, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(D) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() } r.setHeader('content-type', type[path.extname(f)] || 'application/octet-stream'); r.end(fs.readFileSync(f)) });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const at = 'http://127.0.0.1:' + srv.address().port + '/', b = await chromium.launch();
  for (const p of PAIRS) {
    const old = fs.readFileSync(path.join(D, p[1]), 'utf8'), g = await b.newPage(); await g.route(u => u.hostname !== '127.0.0.1', r => r.abort());
    await g.goto(at + p[0], { waitUntil: 'domcontentloaded' }); await g.waitForFunction('window.__mirCss'); const css = await g.evaluate('window.__mirCss');
    /* the mirror script comes from the engine itself; what follows it in the page (touch) stays as it was */
    const eng = fs.readFileSync(path.join(D, p[0]), 'utf8'), i = eng.indexOf('<script data-mir>') + 17, J = eng.slice(i, eng.indexOf('</script>', i)), rest = old.slice(old.indexOf('</script>', old.indexOf('window.MIRVIEW=1</script>') + 24) + 9);
    if (i < 17 || !/^<script>[^]+<\/script><\/body><\/html>\s*$/.test(rest)) throw Error('unexpected page: ' + p[1]);
    fs.writeFileSync(path.join(D, p[1]), '<!DOCTYPE html><html lang="he" dir="rtl" data-of="' + mark(D, p) + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>המסך של המחשב</title><script src="' + (/^h\//.test(p[1]) ? '../../m/' : '') + 'emoji.js"></script></head><body>' + css.map(x => '<style>' + x + '</style>').join('') + '<script>window.MIRVIEW=1</script><script>' + J + '</script>' + rest);
    console.log(p[1], css.length, 'styles');
  }
  await b.close(); srv.close();
};
if (require.main === module) build(path.resolve(ROOT, process.argv[2] || 'staging')).catch(e => { console.error(e); process.exit(1) });
