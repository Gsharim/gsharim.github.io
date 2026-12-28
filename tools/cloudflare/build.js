/* The copy of the site for its own address (gsharim.net, Cloudflare). `node tools/cloudflare/build.js` writes it to dist/; wrangler runs it before every upload.
   The pages in the repository are not touched: GitHub Pages goes on serving them as they are. Pictures inside saved games keep the old address on purpose: it is their name, and the site finds them by it.
   Every change must be found, or the build stops: better no new copy than a copy without voice */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../..'), OUT = path.join(ROOT, 'dist'), SITE = 'gsharim.net';
const SKIP = new Set(['.git', '.github', '.gitignore', '.wrangler', 'node_modules', 'dist', 'tools', 'wrangler.jsonc', 'package.json', 'package-lock.json']);
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
for (const f of fs.readdirSync(ROOT)) if (!SKIP.has(f) && !/\.md$/.test(f)) fs.cpSync(path.join(ROOT, f), path.join(OUT, f), { recursive: true });
for (const f of ['_redirects', '_headers']) fs.copyFileSync(path.join(__dirname, f), path.join(OUT, f));
/* where the voice and the translation of Google work */
const HOSTS = [/\/\(\^\|\\\.\)\(gesher-ronaramon\|gsharim\)\\\.github\\\.io\$\//g, '/(^|\\.)((gesher-ronaramon|gsharim)\\.github\\.io|gsharim\\.net)$/'];
const LEGAL = [/'https:\/\/gsharim\.github\.io\/'(?= ?\+ ?\()/g, `'https://${SITE}/'`], CREDIT = [/href="https:\/\/gsharim\.github\.io\/"/g, `href="https://${SITE}/"`], WORDS = [/gsharim\.github\.io\/legal/g, SITE + '/legal'];
const EDITS = { 'core.html': [HOSTS, LEGAL, CREDIT], 'presentations/index.html': [HOSTS], 'legacy.js': [HOSTS], 'a11y.js': [LEGAL], 'm/deck.html': [LEGAL], 'h/m/deck.html': [LEGAL], 'h/m/play.html': [LEGAL, CREDIT], 'app.js': [WORDS], 'legal/index.html': [WORDS] };
let n = 0;
for (const base of ['', 'staging/']) for (const f in EDITS) {
  const p = path.join(OUT, base + f); let t = fs.readFileSync(p, 'utf8');
  for (const [from, to] of EDITS[f]) { const c = (t.match(from) || []).length; if (!c) throw Error(base + f + ': not found ' + from); n += c; t = t.replace(from, () => to); }
  fs.writeFileSync(p, t);
}
/* the work that teachers saved in the browser at gsharim.github.io is received here; ok.txt tells that address that this one can be reached (tools/move/go.js) */
{
  const p = path.join(OUT, 'move/index.html'), t = fs.readFileSync(p, 'utf8'), old = "var OLD = 'https://gesher-ronaramon.github.io'";
  if (!t.includes(old)) throw Error('move/index.html: not found ' + old);
  fs.writeFileSync(p, t.replace(old, "var OLD = 'https://gsharim.github.io'")); n++;
  fs.writeFileSync(path.join(OUT, 'move/ok.txt'), 'gsharim');
}
console.log('dist ready,', n, 'changes');
