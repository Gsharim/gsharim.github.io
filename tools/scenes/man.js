/* A person with real joints for the ready scenes: shoulder, elbow, hip, knee, ankle, neck. It is the character of the story maker (staging/m/puppet.js), so it looks and moves the same,
   and what comes out is plain CSS inside the picture file, like everything in kit.js.
     man(S, who, o, track)
       S      the scene (Sc of kit.js), who = a name in LOOK
       o      {x, y feet, z size, v 'f'|'b'|'r'|'l', face name or {e,m,b,x}, faces [[second, face], ...], go [[second, x, y, turn], ...], hold [{n thing, h 'r'|'l', s, r, f}], lin even speed, look {...}, still: no breathing}
       track  [[second, pose], ...]. A pose is an object like {ra:[shoulder, elbow], la, rl, ll, b body, h head, hip how much lower}, or a function of c = {R(x,y), L(x,y) a hand reaches a point, S(o) sits, H, m, y, d, sd}. What is missing hangs down as usual
     rep(name, t0, t1)  a ready movement (m/puppet-moves.js) again and again between two seconds, as a track; per = seconds of one round */
const path = require('path'), K = require('./kit.js');
global.window = global.window || global;
for (const f of ['puppet-art', 'puppet', 'puppet-moves', 'puppet-close']) require(path.join(__dirname, '../../staging/m/' + f + '.js'));
const P = window.PUP, { f1 } = K, cast = n => P.CAST.find(x => x[0] == n)[1];
const LOOK = { noa: cast('נועה'), omer: { ...cast('עומר'), bt: '' }, adam: cast('אדם'), lia: { ...cast('ליה'), bt: '', b: '#6b4a8c' }, itay: cast('איתי'), maya: { ...cast('מאיה'), x: [], hs: 'pony', bt: '', b: '#33415f' }, tal: { z: 'c', s: '#f7ceaa', h: '#e0a548', hs: 'mop', t: '#38a9ea', b: '#6b4a8c', sh: '#46c08a' }, teacher: cast('מורה'), mom: cast('אמא'), dad: cast('אבא'), baby: cast('תינוק') };
const FACE = {}; P.FACES.forEach(x => FACE[x[0]] = x[2]); FACE.effort = { e: 'open', m: 'grit', b: 'up' };
const fc = f => typeof f == 'string' ? FACE[f] : f || FACE.happy;
let got; const C = {}; P.ANIM._c = { fr: c => { got = c; return [{}]; } };
const ctx = (look, v) => { const k = (look.z || 'c') + (v == 'r' || v == 'l' ? 's' : 'f'); if (!C[k]) { P.pose({ look, v, mv: '_c' }); C[k] = got; } return C[k]; };
const REST = { la: [12, -8], ra: [-12, 8], ll: [0, 0], rl: [0, 0], h: 0, b: 0, hip: 0 };
const fill = (q, sd) => { const r = { ...q }; for (const j in REST) if (r[j] == null) r[j] = sd && j == 'ra' ? [4, -10] : sd && j == 'la' ? [-4, -10] : REST[j]; return r; };
const joints = s => { const m = {}; s.replace(/data-j="([^"]+)" style="transform:([^"]+)"/g, (a, j, t) => { m[j] = t; }); return m; };
const clean = s => s.replace(/ data-[a-z]+="[^"]*"/g, '').replace(/ class="(pup-in|p[lkaeohb]\d|)"/g, '').replace(/<g>(<ellipse[^>]*>)<\/g>/g, '$1');
/* the group that begins at i, whole */
const group = (s, i) => { let n = 0; const re = /<g\b|<\/g>/g; re.lastIndex = i; for (let m; (m = re.exec(s));) { n += m[0] == '</g>' ? -1 : 1; if (!n) return [i, re.lastIndex]; } };
const BL = '@keyframes bl{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.08)}}.pup-bl{animation:bl 4.6s linear infinite}@keyframes te{0%{transform:none;opacity:0}25%{opacity:1}100%{transform:translateY(20px);opacity:0}}.pup-te{animation:te 1.8s ease-in infinite}';
const man = (S, who, o = {}, track = [[0, {}]]) => {
  const look = { ...LOOK[who], ...(o.look || {}) }, v = o.v || 'f', sd = v == 'r' || v == 'l', id = 'm' + (S.men = (S.men || 0) + 1), z = o.z || 1.5, c = ctx(look, v);
  const th = (o.hold || []).map((h, i) => ({ s: 1, ...h, id: id + 'h' + i, k: 'obj', s: (h.s || 1) / z, in: { f: id, h: h.h || 'r' } }));
  const draw = (q, f) => P.one({ id, k: 'kid', x: 0, y: 0, s: 1, v, look, face: fc(f), g: (f && f.g) || o.g, up: o.up, p: q }, { sc: { o: th } });
  const tr = track.map(([t, q]) => [t, fill(typeof q == 'function' ? q(c) : q, sd)]).sort((a, b) => a[0] - b[0]);
  /* an arm goes on the short way: 170 to -170 is 20 degrees, not a whole turn */
  for (let i = 1; i < tr.length; i++) for (const j of ['ra', 'la']) { const q = tr[i][1], w = tr[i - 1][1][j]; q[j] = q[j].map((a, n) => { let r = a; while (r - w[n] > 180) r -= 360; while (r - w[n] < -180) r += 360; return r; }); }
  const J = tr.map(([t, q]) => [t, joints(draw(q, 'happy'))]);
  const faces = o.faces || [[0, o.face || 'happy']]; let s = draw(tr[0][1], faces[0][1]);
  if (faces.length > 1) { const T = '<g data-f="1">', part = f => { const d = draw(tr[0][1], f), r = group(d, d.indexOf(T)); return d.slice(r[0] + T.length, r[1] - 4); }, r = group(s, s.indexOf(T)); s = s.slice(0, r[0]) + '<g>' + faces.map(([a, f], i) => S.vis(a ? a - .01 : 0, i + 1 < faces.length ? faces[i + 1][0] : S.T, part(f), .01)).join('') + '</g>' + s.slice(r[1]); }
  if (!S.bl) { S.bl = 1; S.css.push(BL); }
  /* only the joints that really move are written; two joints that move alike share the rule */
  S.mm = S.mm || {};
  s = s.replace(/data-j="([^"]+)" style="transform:([^"]+)"/g, (a, j, t) => { const k = J.map(([t, m]) => [t, 'transform:' + m[j]]); if (!k.every(x => x[1] == k[0][1])) { const key = JSON.stringify(k) + !!o.lin; return `class="${S.mm[key] || (S.mm[key] = S.a(k, o.lin ? 'linear' : 'ease-in-out'))}"`; } return `style="transform:${j == id ? 'none' : k[0][1].slice(10)}"`; });
  s = clean(s).replace(/ style="transform:none"/g, '').replace(/ class="" /g, ' ');
  if (!o.still && tr.length < 2) s = S.g(S.spin(1.7, 'transform:scaleY(1.012)', 'transform:none', 'alternate'), s);
  const go = o.go || [[0, o.x ?? 600, o.y ?? 700, o.r || 0]], g = ([, x, y = 700, r = 0]) => `translate(${f1(x)}px,${f1(y)}px) rotate(${r}deg)`;
  s = `<g transform="scale(${z})">${s}</g>`;
  if (go.length > 1) return S.g(S.a(go.map(k => [k[0], 'transform:' + g(k) + (k[4] != null ? ';opacity:' + k[4] : '')]), o.ease || 'linear'), s);
  return `<g transform="translate(${f1(go[0][1])} ${f1(go[0][2] ?? 700)}) rotate(${go[0][3] || 0})">${s}</g>`;
};
const rep = (name, t0, t1, v = 'f', z = 'c', per) => { const an = P.ANIM[name], F = an.fr(ctx({ z }, v)), n = Math.max(1, Math.round((t1 - t0) / (per || an.t))) * F.length, k = []; for (let i = 0; i <= n; i++) k.push([t0 + (t1 - t0) * i / n, F[i % F.length]]); return k; };
/* a place and a thing of the story maker. Things stand on y, small ones are measured from their middle */
const poseOf = (who, name, v = 'f') => P.setPose({ look: LOOK[who], v }, name).p;
const place = (n, bc) => clean(P.svg({ bg: n, bc, o: [] }, { bare: 1, still: 1 }).replace(/^<svg[^>]*>/, '').replace(/<g data-all="1"><\/g><\/svg>$/, ''));
const thing = (n, x = 0, y = 0, s = 1, o = {}) => clean(P.one({ id: 't', k: 'obj', n, x, y, s, ...o }, { still: 1, sc: { o: [] } })).replace(/style="transform:([^"]+)"/, (a, t) => `transform="${t.replace(/px|deg/g, '')}"`);
/* a close look: mouth, eyes, nose, ear, hand (m/puppet-close.js), in a round lens */
const closeUp = (S, n, a, x, y, z = 1, look = {}) => { if (!S.cu) { S.cu = 1; S.css.push(P.cuCss.replace(/\.pup /g, '')); } return `<g transform="translate(${x} ${y}) scale(${z})">${clean(P.one({ id: 'c', k: 'cu', n, a, x: 0, y: 0, s: 1, c: look.s, h: look.h }, { sc: { o: [] } }).replace(/ style="transform:[^"]*"/, '')).replace(/pupu\d+/g, 'cu' + (S.lens = (S.lens || 0) + 1) + n)}</g>`; };
module.exports = { man, rep, place, thing, closeUp, LOOK, FACE, P, ctx, poseOf };
