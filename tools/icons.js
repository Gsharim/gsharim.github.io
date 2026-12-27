// Draws the PNG icons of the site from staging/logo.svg: node tools/icons.js (needs playwright)
//   apple-touch-icon.png  iPhone and iPad home screen. A full square without transparency: iOS rounds the corners itself, and builds its dark and tinted looks from it
//   logo-192, logo-512    browsers and Android, with the rounded corners of the logo
//   favicon.ico           the browser tab, 16, 32 and 48
// After a change raise ?v= in the icon links of the pages.
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const dir = path.join(__dirname, '..', 'staging');
const svg = fs.readFileSync(path.join(dir, 'logo.svg'), 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/, '');
const bg = svg.match(/<rect width="64" height="64" rx="16" fill="(#\w+)"\/>/);
if (!bg) throw new Error('logo.svg changed: the background square was not found');
const full = svg.replace(/ width="64" height="64"/, ' width="100%" height="100%"');
// the drawing alone, a little smaller and exactly in the middle (it spans 7-57 across, 6.5-56 down)
const flat = full.replace(bg[0], `<rect width="64" height="64" fill="${bg[1]}"/><g transform="translate(32 32) scale(.9) translate(-32 -31.25)">`).replace('</svg>', '</g></svg>');
(async () => {
  const b = await chromium.launch();
  const draw = async (size, art) => {
    const p = await b.newPage({ viewport: { width: size, height: size } });
    await p.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${art}`);
    const png = await p.screenshot({ omitBackground: art !== flat });
    await p.close();
    return png;
  };
  for (const [name, size, art] of [['apple-touch-icon', 180, flat], ['logo-192', 192, full], ['logo-512', 512, full]]) fs.writeFileSync(path.join(dir, name + '.png'), await draw(size, art));
  // an .ico file is a short list of sizes and places, and then the pictures themselves
  const sizes = [16, 32, 48], pics = [];
  for (const s of sizes) pics.push(await draw(s, full));
  const head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
  let at = head.length;
  sizes.forEach((s, i) => { const o = 6 + 16 * i; head[o] = head[o + 1] = s; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(pics[i].length, o + 8); head.writeUInt32LE(at, o + 12); at += pics[i].length; });
  fs.writeFileSync(path.join(dir, 'favicon.ico'), Buffer.concat([head, ...pics]));
  await b.close();
})();
