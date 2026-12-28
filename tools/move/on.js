/* `node tools/move/on.js`: turns the forwarding from gsharim.github.io to gsharim.net on. Run only after the owner said so. To turn it off, revert the commit.
   The site itself stays whole at both addresses; only move/go.js decides who leaves. In dist/ (Cloudflare) it does nothing, because the address is another. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '../..'), TAG = '<script src="/move/go.js" async></script>';
fs.mkdirSync(path.join(R, 'move/leave'), { recursive: true });
fs.copyFileSync(path.join(__dirname, 'go.js'), path.join(R, 'move/go.js'));
fs.copyFileSync(path.join(__dirname, 'leave.html'), path.join(R, 'move/leave/index.html'));
for (const f of ['index.html', 'staging/app/index.src.html', 'staging/index.html', ...['core.html', 'presentations/index.html', 'timer/index.html', 'legal/index.html'].flatMap(x => [x, 'staging/' + x])]) {
  const p = path.join(R, f), t = fs.readFileSync(p, 'utf8');
  if (t.includes(TAG)) continue;
  const i = t.indexOf('<head>'); if (i < 0) throw Error(f + ': no <head>');
  fs.writeFileSync(p, t.slice(0, i + 6) + TAG + t.slice(i + 6));
}
console.log('forwarding is on');
