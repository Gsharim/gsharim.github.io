/* safe at home and outside (m/safe.js). Every situation is one place and one child, drawn four times:
     safe-<key>       what the child does, not as it should be
     safe-<key>-hit   what comes out of it
     safe-<key>-stop  the gentler ending: an adult stops it in time
     safe-<key>-ok    the right way, in the same place
     safe-<key>-ask   (some of them) before anything was done: what shall we do?
   Calm on purpose: no blood, no frightening face. Then the steps (f fire, b burn, l lost) and one big home to look for dangers in */
const K = require('./kit.js'), { Sc, el, rc, p, ln, front, side, mix, WHO, star, tree, hurt } = K;
const { at, INK, win, room, park, sh, table, chair, sofa, glass, apple, plaster, q, heart, say, joy, dog, sitF, drops2, boxB, boxF, book } = require('./lang.js').kit;
const out = {}, sc = (n, T, t0, f) => { const S = new Sc(T, t0); out['safe-' + n] = S.svg(f(S)); }, once = (n, T, f) => { const S = new Sc(T, 0, 1); out['safe-' + n] = S.svg(f(S)); };
/* ---------- people ---------- */
/* nobody stands like a statue: the eyes blink (not all at the same moment) and the body breathes a little */
const own = (S, n, sec, k) => { S.own = S.own || {}; if (!S.own[n]) { const id = S.own[n] = 'a' + S.n++; S.css.push(`@keyframes ${id}{${k}}.${id}{animation:${id} ${sec}s ease-in-out infinite;transform-box:${n[0] == 'b' ? 'fill-box;transform-origin:center' : 'view-box'}}`); } return S.own[n]; };
const blk = S => { S.bk = (S.bk || 0) + 1; const i = S.bk % 3; return own(S, 'b' + i, [3.7, 4.6, 5.3][i], [30, 62, 84].slice(0, 2).map((t, j) => `${t + i * 9 - 3}%{transform:none}${t + i * 9 - 1.4}%{transform:scaleY(.08)}${t + i * 9}%{transform:none}`)[i % 2] + '0%,100%{transform:none}'); };
const br = (S, o, b) => o.walk || o.noBreath ? b : `<g class="${own(S, 'r', 3.2, '0%,100%{transform:none}50%{transform:scaleY(1.011)}')}">${b}</g>`;
const F = (S, k, o, x, z = 1.5, y = 712) => at(x, y, z, br(S, o, front(S, k, { blink: o.back ? '' : blk(S), ...o }))), Z = (S, k, o, x, flip, z = 1.5, y = 712) => at(x, y, z, br(S, o, side(S, k, { blink: blk(S), ...o })), flip), BIG = 1.42;
const pair = (S, a, b, oa = {}, ob = {}) => K.pair(S, a, b, { blink: blk(S), ...oa }, { blink: blk(S), ...ob });
/* the cloud of the moment itself jumps out and does not just appear */
const boom = (S, a, x, y, z = 1) => S.mv([[0, x, y, .4], [Math.max(0, a - .1), x, y, .4], [a + .1, x, y, 1.12], [a + .24, x, y, 1], [5, x, y, 1]], K.boom(S, a, 0, 0, z));
const MAN = { t: '#7d8aa0', b: '#41495a', h: '#6b5a4c', hair: 'short', sh: '#3b332f' }, GUARD = { t: '#ff5a4f', b: '#ffc12e', h: '#3a2a20', hair: 'short', sh: '#fff', s: '#d79c6c' }, SHOP = { t: '#2f97dd', b: '#3d4b6e', h: '#4a2c1d', hair: 'bun', sh: '#5b4033', s: '#f3c49b' }, FIRE = { t: '#d8842a', b: '#c4741f', h: '#2b1d17', hair: 'short', sh: '#2b2b2b', s: '#e2ab7f' };
/* it hurts: a red star that beats on the place, from a second on */
const pain = (S, x, y, a = 0, z = 1) => S.vis(a, 99, at(x, y, z, S.g(S.spin(.7, 'transform:scale(1.18)', 'transform:none', 'alternate'), p('M0-30L8-10 28-16 14 2 26 20 6 14-4 32-10 12-30 14-16 0-26-18-8-12Z', '#ff6b5e'))));
const seen = (S, a, b, body) => S.vis(a < 0 ? a : a - .01, b, body, .01);
/* the child changes what he does and moves: the same child all the way, startled, with a small jump. A and B are drawn at 0,0 */
const hop = (S, t, x0, x1, A, B, y = 712, h = 16) => S.mv([[0, x0, y], [t, x0, y], [t + .13, (x0 + x1) / 2, y - h], [t + .3, x1, y], [5, x1, y]], seen(S, -1, t, A) + seen(S, t + .01, 99, B));
/* a thing that goes from one place to another once: [second, x, y, turn] */
const fly = (S, k, body) => S.g(S.a(k.map(([t, x, y, a = 0]) => [t, `transform:translate(${x}px,${y}px) rotate(${a}deg)`]), 'ease-in'), body);
/* walks or runs in, and starts again. Never backwards. hold = second of standing still at the end */
const goes = (S, T, x0, x1, tw, body, y = 712, z = 1.5) => S.mv([[0, x0, y, z, 1], [tw, x1, y, z, 1], [Math.max(tw, T - .3), x1, y, z, 1], [T - .08, x1 + (tw >= T - .3 ? 60 : 0), y, z, 0], [T, x1 + (tw >= T - .3 ? 60 : 0), y, z, 0]], body);
const RUN = ln('M-130-128H-84M-150-88H-90M-130-48H-84', '#fff', 7), LOOK = [44, -84, 112, -34];
/* sad, with one hand held up in front, and the place that hurts. hand on the right side of the picture */
const sore = (S, k, x, a, from = x) => S.mv([[0, from, 0], [a, from, 0], [a + .14, (from + x) / 2, -14], [a + .34, x, 0], [5, x, 0]], seen(S, a, 99, F(S, k, { mood: 'sad', L: [2, 62], R: [30, 4, 40, 40] }, 0) + drops2(S, -24, 408)) + pain(S, 84, 480, a, .95));
const bellyL = [22, 62, -20, 40], bellyR = [-22, 62, 20, 40];
/* an adult comes in and stops it: the hand is up, and so is the sign */
const stopS = (x, y, z = 1) => at(x, y, z, p('M-32-76H32L76-32V32L32 76H-32L-76 32V-32Z', '#fff') + p('M-32-76H32L76-32V32L32 76H-32L-76 32V-32Z', '#e23b32', 'transform="scale(.88)"') + p('M-26 34V-14q0-9 8-9t8 9v-20q0-9 8-9t8 9v18-22q0-9 8-9t8 9v26l0-10q0-9 8-9t8 9v30q0 30-32 30-22 0-32-18Z', '#fff', 'transform="translate(-2 6)"'));
const adult = (S, who, from, to, flip, w) => S.mv([[0, from, 712, BIG], [1.3, to, 712, BIG], [5, to, 712, BIG]], `<g transform="scale(${flip ? -1 : 1} 1)">${side(S, who, { mood: 'wow', walk: [[0, 1.3]], near: [84, -16, 46, 16], w, blink: blk(S) })}</g>`) + (x => S.mv([[0, x, 190, .2, 0], [1.2, x, 190, .2, 0], [1.4, x, 190, 1.1, 1], [1.56, x, 190, .95, 1], [5, x, 190, .95, 1]], stopS(0, 0)))(to + (flip ? -150 : 150));
/* ---------- things ---------- */
const steam = (S, x, y, z = 1, c = '#fff') => at(x, y, z, [-26, 0, 26].map((a, i) => S.g('', S.g(S.spin(1.1 + i * .2, 'transform:translateY(-16px);opacity:.45', 'transform:none;opacity:.95', 'alternate'), ln('M0 0Q-12-16 0-32T0-64', c, 9)), `translate(${a} ${i % 2 ? -10 : 0})`)).join(''));
const flame = (S, x, y, z = 1) => at(x, y, z, S.g(S.spin(.34, 'transform:scale(1.07,1.14)', 'transform:scale(.96,.94)', 'alternate'), p('M0 0C-44 0-50-40-24-70-22-52-12-50-10-62-8-92-6-104 8-122 8-92 44-66 40-32 38-10 22 0 0 0Z', '#ff8a2b') + p('M2 0C-22 0-26-24-10-44-8-30 2-34 4-56 18-40 26-26 22-14 18-2 12 0 2 0Z', '#ffd84f')));
const smoke = (S, l, c = '#9aa5b1') => l.map(([x, y, r], i) => S.g('', S.g(S.spin(1.8 + i % 3 * .4, 'transform:translate(12px,-16px) scale(1.07)', 'transform:none', 'alternate'), el(0, 0, r, r * .72, c, 'opacity=".62"') + el(-r * .5, r * .2, r * .6, r * .46, c, 'opacity=".5"')), `translate(${x} ${y})`)).join('');
const zap = (x, y, z = 1) => at(x, y, z, p('M8-54L-26 8H-4L-14 54 28-12H4L22-54Z', '#ffd23f', 'stroke="#f0a020" stroke-width="5" stroke-linejoin="round"'));
const pot = rc(-72, -78, 144, 78, 16, '#e8504a') + rc(-80, -88, 160, 18, 9, '#c43c37') + rc(-100, -64, 30, 16, 8, '#c43c37') + rc(70, -64, 30, 16, 8, '#c43c37') + rc(-14, -104, 28, 18, 8, '#3b4658');
const cup = (c = '#6f7ff0') => ln('M30-46Q58-46 56-28T28-14', c, 9) + p('M-34-58H34L28 0H-28Z', c) + el(0, -58, 34, 8, '#8a4b24', `stroke="${mix(c, .4)}" stroke-width="4"`);
const socket = rc(-34, -34, 68, 68, 14, '#fff', 'stroke="#c3ced8" stroke-width="5"') + el(0, 0, 22, 22, '#e4eaf0') + el(-8, 0, 4.5, 4.5, INK) + el(8, 0, 4.5, 4.5, INK);
const fork = ln('M0 0H-52', '#9aa7b4', 8) + ln('M0-11H26M0 0H26M0 11H26M0-11V11', '#9aa7b4', 5);
const pills = (z = 1) => at(0, 0, z, rc(-24, -44, 48, 60, 9, '#ff9a3c') + rc(-24, -30, 48, 28, 0, '#fff') + rc(-6, -27, 12, 22, 2, '#e8504a') + rc(-11, -22, 22, 12, 2, '#e8504a') + rc(-28, -60, 56, 18, 6, '#fff', 'stroke="#d5dee6" stroke-width="3"'));
const pill = (x, y, c) => rc(x - 13, y - 7, 26, 14, 7, c) + rc(x, y - 7, 13, 14, 5, '#fff', 'opacity=".75"');
const PILLS = [[0, 0, '#ff5a4f'], [32, 8, '#1cb0f6'], [-30, 10, '#ffc12e']].map(a => pill(...a)).join('');
const bottle = (z = 1, c = '#3aa0e8') => at(0, 0, z, rc(-13, -104, 26, 22, 5, '#e8504a') + p('M-16-82H16Q36-70 36-46V28Q36 40 24 40H-24Q-36 40-36 28V-46Q-36-70-16-82Z', c) + rc(-28, -42, 56, 58, 6, '#fff') + p('M0-36L22 8H-22Z', '#ffc12e', 'stroke="#d98a00" stroke-width="4" stroke-linejoin="round"') + rc(-3, -20, 6, 14, 3, INK) + el(0, 1, 3, 3, INK));
const shards = z => at(0, 0, z, el(0, 4, 92, 14, '#1c2b3a', 'opacity=".12"') + [[-70, 0, 18], [-34, -6, 26], [6, 2, 20], [44, -6, 28], [78, 2, 15]].map(([x, y, s], i) => p(`M${x} ${y - s * 1.5}L${x + s * .8} ${y}L${x - s * .6} ${y + 5}Z`, i % 2 ? '#bfe3f5' : '#dff3fc', 'stroke="#8fbdd4" stroke-width="4" stroke-linejoin="round"')).join(''));
const puddle = (x, y, z = 1) => at(x, y, z, p('M-150 0Q-160-26-90-24-40-44 20-26 100-36 130-12 190 0 130 18 60 34-10 22-100 34-150 0Z', '#7cc8f2') + p('M-90-8Q-40-20 10-12', 'none', 'stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".75"'));
const bucket = rc(-44, -84, 88, 84, 12, '#4aa8f0') + rc(-50, -92, 100, 16, 8, '#2f86cc') + ln('M-44-88Q0-168 44-88', '#8fa3ad', 7);
const wetSign = at(0, 0, 1, sh(50, 8) + p('M-14-150H14L46 0H-46Z', '#ffd23f', 'stroke="#d9a200" stroke-width="5" stroke-linejoin="round"') + p('M0-122L20-84H-20Z', '#fff') + ln('M0-108V-98M0-90V-90', INK, 5) + ln('M-20-46q10-10 20 0t20 0M-24-24q12-10 24 0t24 0', '#2f86cc', 6));
const block = (c, z = 1) => at(0, 0, z, rc(-34, -68, 68, 68, 10, c) + rc(-24, -58, 48, 48, 7, mix(c, .25)));
const toyCar = K.rc ? sh(62, 7) + rc(-60, -48, 120, 34, 12, '#ff5a4f') + p('M-34-46L-20-74H22L36-46Z', '#ff8a80') + el(-32, -12, 15, 15, INK) + el(32, -12, 15, 15, INK) + el(-32, -12, 6, 6, '#fff') + el(32, -12, 6, 6, '#fff') : '';
const teddy = (z = 1) => at(0, 0, z, el(-24, -74, 14, 14, '#c98d5a') + el(24, -74, 14, 14, '#c98d5a') + el(0, -22, 34, 32, '#c98d5a') + el(0, -20, 20, 20, '#ecc9a0') + el(-30, -28, 13, 17, '#b87d4c') + el(30, -28, 13, 17, '#b87d4c') + el(0, -56, 30, 27, '#c98d5a') + el(0, -48, 14, 11, '#ecc9a0') + el(-10, -60, 3.6, 4.4, '#2c2320') + el(10, -60, 3.6, 4.4, '#2c2320') + el(0, -52, 5, 4, '#2c2320'));
const candy = z => at(0, 0, z, p('M-24 0L-54-20V20ZM24 0L54-20V20Z', '#ff8fb0') + el(0, 0, 28, 28, '#ff5f8f') + ln('M-14-18Q0 0-14 18M8-24Q22 0 8 24', '#fff', 7));
const phone = (z = 1) => at(0, 0, z, rc(-15, -28, 30, 56, 7, INK) + rc(-11, -21, 22, 38, 3, '#8fd8ff'));
const clock = (S, x, y, r = 62) => at(x, y, 1, el(0, 0, r, r, '#fff', 'stroke="#5b8bd0" stroke-width="10"') + ln('M0 0V-26', INK, 8) + S.g(S.spin(6), ln('M0 0V-40', '#e8504a', 6)) + el(0, 0, 7, 7, INK));
const ring = (z = 1) => at(0, 0, z, el(0, 0, 62, 30, 'none', 'stroke="#fff" stroke-width="30"') + el(0, 0, 62, 30, 'none', 'stroke="#ff5a4f" stroke-width="30" stroke-dasharray="38 36"'));
const hat = z => at(0, 0, z, el(0, 0, 66, 15, '#ffd84f') + p('M-42-2Q-42-46 0-46T42-2Z', '#ffd84f') + p('M-43-6Q0 6 43-6V-18Q0-6-43-18Z', '#ff7b6e'));
const num = (t, c, x, y, z = 1) => at(x, y, z, rc(-86, -46, 172, 92, 26, c) + `<text x="0" y="24" font-family="Arial,sans-serif" font-weight="700" font-size="68" text-anchor="middle" fill="#fff">${t}</text>`);
/* ---------- places ---------- */
const cab = (x, w, n, c = '#7fb7a6') => rc(x, 520, w, 190, 6, c) + Array.from({ length: n }, (_, i) => { const u = w / n; return rc(x + i * u + 10, 540, u - 20, 150, 10, mix(c, .2)) + rc(x + i * u + u - 36, 556, 10, 40, 5, '#fff'); }).join('') + rc(x - 8, 498, w + 16, 26, 8, '#f6efe4');
const wallC = (x, w, n) => rc(x, 70, w, 170, 10, '#8fc4b4') + Array.from({ length: n }, (_, i) => { const u = w / n; return rc(x + i * u + 10, 82, u - 20, 146, 8, '#a9d6c8') + rc(x + i * u + u - 34, 180, 8, 34, 4, '#fff'); }).join('');
const stove = (S, x) => rc(x, 520, 220, 190, 6, '#e9eef2') + rc(x + 24, 580, 172, 104, 12, '#4a5668') + rc(x + 34, 590, 152, 84, 8, '#6d7a8d') + [40, 85, 135, 180].map(a => el(x + a, 550, 11, 11, INK)).join('') + rc(x - 6, 498, 232, 26, 8, '#59657a') + S.g(S.spin(.3, 'opacity:.75', 'opacity:1', 'alternate'), [-34, -12, 12, 34].map(a => p(`M${x + 110 + a - 9} 498Q${x + 110 + a} 474 ${x + 110 + a + 9} 498Z`, '#2f9cf0')).join(''));
const kitchen = (S, o = {}) => room({ wall: '#fff0d6', floor: '#d5dbe0', win: 0 }) + wallC(900, 280, 2) + (o.stove === 0 ? '' : stove(S, 700)) + cab(920, 280, 2) + (o.left === 0 ? '' : win(90, 90));
const home = (o = {}) => room({ wall: '#fff0d6', rug: '#9fd6c9', win: 60, ...o });
const SEA = '#5ec3ee', pool = (b = '') => rc(0, 0, 1200, 330, 0, '#c8ecff') + el(1090, 80, 44, 44, '#ffd84f') + [130, 330, 540].map((x, i) => tree(x, 330, [1.1, .9, 1.2][i], i % 2 ? '#79cb62' : undefined)).join('') + rc(0, 316, 1200, 22, 0, '#e9d9bf') + rc(0, 336, 1200, 200, 0, SEA) + ln('M60 390q30-16 60 0t60 0M320 450q30-16 60 0t60 0M700 380q30-16 60 0t60 0M960 460q30-16 60 0t60 0', '#a9e2fa', 8) + b + rc(0, 520, 1200, 26, 0, '#fff') + rc(0, 546, 1200, 204, 0, '#f0dfc3') + ln('M0 646H1200M200 546V646M560 546V646M920 546V646M380 646V750M740 646V750M1080 646V750', '#dcc7a5', 4);
const gchair = (S, wave) => at(1040, 536, 1, ln('M-60 0L-44-190M60 0L44-190M-54-70H54M-50-130H50', '#fff', 14) + rc(-64, -204, 128, 20, 8, '#ff5a4f') + `<g transform="translate(0 -204) scale(.92)">${sitF(S, 'driver', { w: GUARD, mood: 'happy', noShadow: 1, ...(wave ? { L: [-50, -50, -46, -6] } : {}) })}</g>`);
const beach = rc(0, 0, 1200, 340, 0, '#bfe8ff') + rc(0, 330, 1200, 110, 0, SEA) + ln('M80 370q30-14 60 0t60 0M460 400q30-14 60 0t60 0M860 368q30-14 60 0t60 0', '#a9e2fa', 8) + p('M0 440Q300 410 620 436T1200 430V750H0Z', '#f7dfae') + [[120, 700], [420, 730], [980, 720], [700, 700]].map(a => el(a[0], a[1], 26, 6, '#ecca8c')).join('');
const shop = (o = {}) => room({ wall: '#e7f1f7', floor: '#dfe3e6', win: 0 }) + [[60, 300], [420, 340], [840, 320]].map(([x, w], i) => rc(x, 120, w, 380, 10, '#b7c6d2') + [0, 1, 2].map(r => rc(x + 14, 140 + r * 120, w - 28, 96, 6, '#dce6ec') + Array.from({ length: Math.floor((w - 40) / 52) }, (_, n) => rc(x + 24 + n * 52, 166 + r * 120 + (n % 2 ? 10 : 0), 40, 70 - (n % 2 ? 10 : 0), 7, ['#ff8a4c', '#ffc12e', '#35b77c', '#1cb0f6', '#9b6bec', '#ff8fb0'][(n + r * 2 + i) % 6])).join('')).join('')).join('');
const D = (key, who, o) => {
  sc(key, o.T || 3, o.t || 1, S => o.bg(S) + o.bad(S));
  once(key + '-hit', 5, S => o.bg(S, 'hit') + o.hit(S));
  once(key + '-stop', 5, S => o.bg(S, 'stop') + o.stop(S));
  if (o.ask) sc(key + '-ask', 3, 1, S => o.bg(S, 'ask') + o.ask(S));
  sc(key + '-ok', o.To || 3, o.to ?? 1, S => o.bg(S, 'ok') + o.ok(S));
};
/* a little cloud: what somebody thinks of */
const cloud = (S, x, y, b, d = 1) => S.g(S.spin(1.6, 'transform:translateY(-5px)', 'transform:none', 'alternate'), `<g transform="translate(${x} ${y})">${el(d * 74, 106, 9, 9, '#fff')}${el(d * 56, 82, 14, 14, '#fff')}${el(0, 0, 122, 80, '#fff')}${b}</g>`);
const headOf = (w, z, mood = 'calm') => at(0, 0, z, K.headF(w, mood)), GRAN = { ...WHO.mom, s: '#f3c49b', h: '#dfe2e8', t: '#26a69a', b: '#51466e', hair: 'bun' };
/* the child stands and thinks what to do */
const think = (S, k, x, look = .8, y = 712, z = 1.5, w) => F(S, k, { mood: 'calm', look, w, L: [-16, 78], R: [14, 26, 22, -12] }, x, z, y) + S.g(S.spin(1.1, 'opacity:.45', 'opacity:1', 'alternate'), at(x + (look > 0 ? -110 : 110), y - 440 * z / 1.5, 1, q()));
/* sitting on the floor after a fall */
const down = (S, k, x, a, y = 712, z = 1.55, w) => seen(S, a, 99, at(x, y, z, hurt(S, k, { w })));

/* ---------- the kitchen ---------- */
const POT = S => at(810, 498, 1, pot) + steam(S, 810, 392);
D('hot', 'adam', {
  bg: S => kitchen(S) + POT(S),
  bad: S => Z(S, 'adam', { near: [76, -4, 40, 28], mood: 'happy' }, 594),
  hit: S => seen(S, -1, 1.1, Z(S, 'adam', { near: [76, -4, 40, 28], mood: 'happy' }, 594)) + boom(S, 1, 706, 450, .8) + sore(S, 'adam', 470, 1.11, 594),
  stop: S => hop(S, 1.2, 594, 540, Z(S, 'adam', { near: [66, -4, 36, 28], mood: 'calm' }, 0, 0, 1.5, 0), Z(S, 'adam', { mood: 'wow' }, 0, 0, 1.5, 0)) + adult(S, 'mom', -160, 270, 0),
  ok: S => Z(S, 'adam', { mood: 'happy' }, 300) + Z(S, 'mom', { near: [66, 24, 38, 44], mood: 'happy' }, 600, 0, BIG) + rc(676, 418, 52, 44, 18, '#ff9a3c') + rc(684, 452, 40, 12, 5, '#fff')
});
const TBL = (b = '') => p('M150 540H1050L1090 750H110Z', '#e0b07a') + rc(130, 520, 940, 28, 12, '#c98d5a') + b, cuc = (x, n) => rc(x, 494, 130, 32, 16, '#4aa345') + Array.from({ length: n }, (_, i) => el(x + 168 + i * 34, 512, 15, 15, '#cdeeb4', 'stroke="#4aa345" stroke-width="5"')).join(''), BRD = rc(420, 508, 380, 22, 8, '#f3dcb8'), knife = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">${p('M0-10H92Q98 6 70 12H0Z', '#d5dee6', 'stroke="#9aa7b4" stroke-width="3"')}${rc(-56, -11, 58, 20, 8, INK)}</g>`;
const cutter = (S, k, x, o) => at(x, 650, 1.6, front(S, k, { sit: 1, noShadow: 1, ...o }));
D('knife', 'tal', {
  bg: S => room({ wall: '#fff0d6', win: 60 }) + wallC(860, 280, 2),
  bad: S => cutter(S, 'tal', 600, { mood: 'happy', R: [30, 58], L: [-24, 62] }) + TBL(BRD + cuc(470, 1)) + S.mv([[0, 0, 0], [.5, 0, 16], [1, 0, 0], [1.5, 0, 16], [2, 0, 0], [2.5, 0, 16], [3, 0, 0]], knife(692, 474, 158) + el(706, 474, 19, 19, WHO.tal.s)),
  hit: S => seen(S, -1, 1.1, cutter(S, 'tal', 600, { mood: 'happy', R: [30, 58], L: [-24, 62] })) + seen(S, 1.12, 99, cutter(S, 'tal', 600, { mood: 'sad', L: [-34, 6, -40, 40], R: [30, 62] }) + drops2(S, 576, 326)) + TBL(BRD + cuc(470, 1)) + S.mv([[0, 692, 474], [.5, 692, 490], [1, 660, 484], [1.6, 760, 516], [5, 760, 516]], knife(0, 0, 158)) + boom(S, 1, 560, 480, .7) + pain(S, 502, 404, 1.2, .9),
  stop: S => seen(S, -1, 1.2, cutter(S, 'tal', 600, { mood: 'happy', R: [30, 58], L: [-24, 62] })) + seen(S, 1.22, 99, cutter(S, 'tal', 600, { mood: 'wow', look: .8, L: [-20, 66], R: [20, 66] })) + adult(S, 'dad', 1360, 940, 1) + TBL(BRD + cuc(470, 1) + knife(740, 506, 180)),
  ok: S => cutter(S, 'tal', 440, { mood: 'happy', look: .7, L: [-10, 60], R: [30, 56] }) + at(760, 700, 1.5, front(S, 'dad', { sit: 1, noShadow: 1, mood: 'happy', look: -.6, L: [-26, 80], R: [18, 82] })) + TBL(rc(560, 508, 360, 22, 8, '#f3dcb8') + cuc(600, 1) + `<g transform="translate(400 520)">${p('M-80-46H80Q74 8 0 8T-80-46Z', '#1cb0f6')}${el(-30, -48, 20, 16, '#ff5a4f')}${el(6, -52, 20, 16, '#8fd070')}${el(38, -48, 20, 16, '#ff9a3c')}</g>`) + S.mv([[0, 0, 0], [.75, 0, 16], [1.5, 0, 0], [2.25, 0, 16], [3, 0, 0]], knife(806, 474, 158) + el(822, 474, 20, 20, WHO.dad.s))
});
D('tea', 'maya', {
  bg: S => home({ win: 860, rug: '#d7c4f7' }) + at(720, 706, 1.25, table(430, 170, '#c98d5a')) + rc(446, 488, 548, 18, 6, '#ff8a80') + p('M446 500H994V536Q960 556 926 536 890 556 856 536 820 556 786 536 750 556 716 536 680 556 646 536 610 556 576 536 540 556 506 536 476 556 446 536Z', '#ff8a80'),
  ask: S => at(590, 488, 1.1, cup()) + steam(S, 590, 412, .8) + think(S, 'maya', 300),
  bad: S => at(590, 488, 1.1, cup()) + steam(S, 590, 412, .8, '#fff') + Z(S, 'maya', { near: [76, -14, 42, 26], mood: 'happy' }, 420),
  hit: S => seen(S, -1, 1.1, Z(S, 'maya', { near: [76, -14, 42, 26], mood: 'happy' }, 420)) + fly(S, [[0, 590, 488], [.95, 590, 488], [1.2, 532, 452, -94], [5, 532, 452, -94]], at(0, 0, 1.1, cup())) + S.vis(1.2, 99, p('M456 474Q436 484 436 540V690', 'none', 'stroke="#a05a2c" stroke-width="18" stroke-linecap="round"') + at(436, 700, 1, el(0, 0, 80, 13, '#a05a2c'))) + boom(S, 1, 520, 470, .75) + sore(S, 'maya', 270, 1.11, 420) + S.vis(1.2, 4, steam(S, 500, 440, .7)),
  stop: S => at(590, 488, 1.1, cup()) + steam(S, 590, 412, .8) + hop(S, 1.2, 420, 370, Z(S, 'maya', { near: [66, -10, 40, 26], mood: 'calm' }, 0, 0, 1.5, 0), Z(S, 'maya', { mood: 'wow' }, 0, 0, 1.5, 0)) + adult(S, 'mom', 1380, 900, 1),
  ok: S => at(830, 488, 1.1, cup()) + steam(S, 830, 412, .55) + F(S, 'maya', { mood: 'happy', look: .5 }, 300) + clock(S, 520, 200, 74) + Z(S, 'mom', { mood: 'happy', near: [56, 20, 36, 38] }, 1050, 1, BIG)
});
const curtain = c => p('M120 60H250Q256 240 226 420H130Q104 240 120 60Z', c) + ln('M160 70Q168 240 158 416M206 70Q212 240 196 416', mix(c, -.14), 6), CURT = rc(50, 44, 440, 14, 7, '#a86f45') + rc(230, 90, 200, 230, 12, '#fff') + rc(242, 102, 176, 206, 8, '#bfe8ff') + at(20, 0, 1, curtain('#9b8bf0')) + at(560, 0, 1, `<g transform="scale(-1 1)">${curtain('#9b8bf0')}</g>`);
const match = (S, x, y) => ln(`M${x} ${y}L${x - 26} ${y - 52}`, '#d9a86c', 7) + flame(S, x - 27, y - 48, .42), mbox = z => at(0, 0, z, rc(-38, -24, 76, 48, 6, '#ffc12e') + rc(-38, 8, 76, 12, 0, '#8a4b24') + flame({ g: (a, b) => b, spin: () => '' }, 0, 6, .24));
D('fire', 'omer', {
  bg: () => room({ wall: '#fff0d6', rug: '#9fd6c9', win: 0 }) + CURT,
  ask: S => think(S, 'omer', 420, .8) + at(700, 690, 1.3, `<g transform="rotate(-6)">${rc(-44, -26, 88, 52, 6, '#ffb52e') + rc(-44, -8, 88, 16, 0, '#e8504a')}</g>` + ln('M62 6L98-6M66 22L104 18', '#e3bd84', 7) + el(100, -7, 7, 6, '#d8452f') + el(106, 18, 7, 6, '#d8452f')),
  bad: S => Z(S, 'omer', { near: [62, -10, 40, 24], mood: 'happy' }, 610, 1) + match(S, 512, 452),
  hit: S => seen(S, -1, 1.3, match(S, 512, 452)) + S.mv([[0, 610, 712], [1.3, 610, 712], [1.42, 650, 694], [1.6, 700, 712], [2.3, 860, 712], [5, 860, 712]], seen(S, -1, 1.3, Z(S, 'omer', { near: [62, -10, 40, 24], mood: 'happy' }, 0, 1, 1.5, 0)) + seen(S, 1.31, 99, Z(S, 'omer', { near: [30, 34, 40, 34], mood: 'wow', walk: [[1.6, 2.3]] }, 0, 1, 1.5, 0))) + S.vis(.8, 99, flame(S, 380, 420, 1.1)) + S.vis(1.4, 99, flame(S, 420, 360, 1.7) + flame(S, 350, 300, 1.3)) + S.vis(2, 99, flame(S, 160, 420, 1.6) + flame(S, 400, 220, 1.4)) + S.vis(1.8, 99, smoke(S, [[180, 80, 110], [380, 60, 130], [600, 80, 120]])) + S.vis(2.6, 99, smoke(S, [[800, 70, 130], [1020, 90, 120], [560, 150, 90], [260, 170, 90]])),
  stop: S => seen(S, -1, 1.2, match(S, 512, 452)) + S.vis(1.25, 2.1, steam(S, 486, 392, .7, '#b7c0c9'), .3) + hop(S, 1.2, 610, 640, Z(S, 'omer', { near: [62, -10, 40, 24], mood: 'happy' }, 0, 1, 1.5, 0), Z(S, 'omer', { mood: 'wow' }, 0, 0, 1.5, 0)) + adult(S, 'dad', 1360, 980, 1),
  ok: S => Z(S, 'omer', { near: [62, -8, 40, 24], mood: 'happy' }, 520) + Z(S, 'dad', { near: [66, 36, 44, 44], mood: 'happy' }, 820, 1, BIG) + S.mv([[0, 0, 0, 1, 0], [.15, 0, 0, 1, 1], [.8, 0, 0, 1, 1], [1.7, 70, -4, 1, 1], [2.8, 70, -4, 1, 1], [2.99, 70, -4, 1, 0], [3, 70, -4, 1, 0]], at(640, 452, 1.1, mbox(1)))
});
/* ---------- at home ---------- */
const LAMP = on => at(960, 700, 1, sh(60) + (on ? p('M-60-330L-150 0H150L60-330Z', '#fff3b0', 'opacity=".6"') : '') + rc(-7, -330, 14, 330, 5, '#8d9aa8') + rc(-50, -12, 100, 14, 7, '#8d9aa8') + p('M-46-430H46L78-320H-78Z', on ? '#ffd84f' : '#c3ccd4'));
D('plug', 'noa', {
  bg: (S, m) => home({ rug: '#ffc7a8' }) + LAMP(m == 'ok') + at(760, 470, 1.05, socket),
  bad: S => Z(S, 'noa', { near: [66, -6, 42, 26], mood: 'happy' }, 560) + S.mv([[0, 0, 0], [1.5, 20, 0], [3, 0, 0]], at(704, 462, 1, fork)),
  hit: S => seen(S, -1, 1.04, Z(S, 'noa', { near: [70, -6, 42, 26], mood: 'happy' }, 560)) + fly(S, [[0, 718, 464], [1, 718, 464], [1.35, 670, 690, -8], [1.45, 670, 684, 4], [1.55, 670, 690], [5, 670, 690]], fork) + S.vis(.95, 1.8, zap(690, 400, 1.1) + zap(780, 380, .9) + zap(640, 440, .7)) + boom(S, 1, 726, 464, .9) + seen(S, 1.05, 99, S.mv([[0, 560, 690], [1.05, 560, 690], [1.35, 400, 704], [5, 400, 704]], at(0, 0, 1.55, sitF(S, 'noa', { mood: 'sad', noShadow: 1, L: [-6, 62], R: [34, 0, 40, 36] })) + drops2(S, -23, -273))) + pain(S, 494, 520, 1.36, .9),
  stop: S => hop(S, 1.2, 540, 520, Z(S, 'noa', { near: [62, -6, 42, 26], mood: 'calm' }, 0, 0, 1.5, 0), Z(S, 'noa', { mood: 'wow' }, 0, 0, 1.5, 0)) + fly(S, [[0, 676, 462], [1.2, 676, 462], [1.52, 690, 690, 10], [1.62, 692, 684, -4], [1.72, 692, 690], [5, 692, 690]], fork) + adult(S, 'dad', -160, 250, 0),
  ok: S => F(S, 'noa', { mood: 'happy', look: .7 }, 280) + Z(S, 'dad', { near: [70, 54, 44, 50], mood: 'happy' }, 640, 0, BIG) + rc(724, 456, 42, 30, 9, INK) + p('M770 484Q800 700 956 694', 'none', `stroke="${INK}" stroke-width="7"`)
});
const hotFace = x => at(x, 712, 1.5, el(-26, -202, 14, 10, '#ff5a4f', 'opacity=".5"') + el(26, -202, 14, 10, '#ff5a4f', 'opacity=".5"'));
D('pills', 'tal', {
  bg: () => home({ win: 860, wall: '#dff1ea', rug: '#ffe0a8' }) + at(720, 706, 1.2, table(330, 150, '#c98d5a')),
  bad: S => at(720, 510, 1.2, pills()) + at(820, 508, 1, PILLS) + F(S, 'tal', { mood: 'happy', L: [-10, 74], R: [-8, -12, 44, 30], look: .4 }, 400) + S.mv([[0, 0, 0], [1.5, -4, -8], [3, 0, 0]], pill(430, 452, '#ff5a4f')),
  hit: S => at(720, 510, 1.2, pills()) + at(820, 508, 1, PILLS) + seen(S, -1, 1.3, F(S, 'tal', { mood: 'happy', L: [-10, 74], R: [-8, -12, 44, 30] }, 400)) + seen(S, 1.32, 99, F(S, 'tal', { mood: 'sad', L: bellyL, R: bellyR }, 400) + drops2(S, 376, 408)) + pain(S, 400, 560, 1.5, 1.15) + S.mv([[0, 1360, 712, BIG], [2.4, 1360, 712, BIG], [3.6, 960, 712, BIG], [5, 960, 712, BIG]], `<g transform="scale(-1 1)">${side(S, 'doc', { mood: 'calm', walk: [[2.4, 3.6]], near: [62, 30, 40, 36], blink: blk(S) })}</g>`) + S.vis(3.6, 99, at(960, 200, 1, rc(-54, -54, 108, 108, 24, '#fff') + rc(-11, -34, 22, 68, 5, '#e8504a') + rc(-34, -11, 68, 22, 5, '#e8504a'))),
  stop: S => at(720, 510, 1.2, pills()) + at(820, 508, 1, PILLS) + hop(S, 1.2, 400, 390, F(S, 'tal', { mood: 'happy', L: [-10, 74], R: [10, 10, 44, 30] }, 0, 1.5, 0), F(S, 'tal', { mood: 'wow', look: .8 }, 0, 1.5, 0)) + S.mv([[0, 456, 488], [1.2, 456, 488], [1.42, 560, 440], [1.62, 646, 512], [5, 646, 512]], pill(0, 0, '#ff5a4f')) + adult(S, 'mom', 1380, 970, 1),
  ok: S => at(720, 510, 1.2, pills()) + F(S, 'tal', { mood: 'open', look: .7, L: bellyL }, 400) + hotFace(400) + Z(S, 'mom', { near: [74, -10, 48, 16], mood: 'calm' }, 640, 1, BIG) + cloud(S, 220, 170, at(0, 0, 1, `<g transform="rotate(38)">${rc(-10, -54, 20, 92, 10, '#eef3f6', 'stroke="#9fb0be" stroke-width="4"')}${rc(-4, -26, 8, 62, 4, '#e8504a')}${el(0, 44, 15, 15, '#e8504a')}</g>`)) + at(500, 400, 1, el(0, 0, 24, 13, '#c9d3dc', 'stroke="#9fb0be" stroke-width="4"') + el(0, -3, 16, 7, '#ff8fb0') + ln('M22 0H52', '#c9d3dc', 8))
});
const SINK = (o = {}) => room({ wall: '#dff3f4', floor: '#c9d8dc', win: 0 }) + rc(700, 180, 420, 22, 6, '#c98d5a') + (o.up ? at(790, 142, 1, bottle(.95)) + at(900, 142, 1, bottle(.95, '#35b77c')) : '') + cab(700, 420, 3, '#8fb6d8') + at(980, 498, 1, ln('M0 0V-74Q0-100-34-100T-66-74', '#9aa7b4', 15));
D('clean', 'adam', {
  bg: (S, m) => SINK({ up: m == 'ok' }) + (m == 'ok' ? '' : at(1040, 458, 1, bottle(.95, '#35b77c'))),
  bad: S => Z(S, 'adam', { near: [52, -14, 44, 28], mood: 'happy' }, 480) + S.mv([[0, 0, 0], [1.5, -6, -10], [3, 0, 0]], `<g transform="translate(576 418) rotate(-46)">${bottle(.85)}</g>`),
  hit: S => hop(S, 1.2, 480, 440, Z(S, 'adam', { near: [52, -14, 44, 28], mood: 'happy' }, 0, 0, 1.5, 0), F(S, 'adam', { mood: 'sad', L: [14, 6, -30, 34], R: bellyR }, 0, 1.5, 0) + drops2(S, -24, -304), 712, 6) + fly(S, [[0, 576, 418, -46], [1.2, 576, 418, -46], [1.55, 616, 696, 80], [1.66, 620, 688, 96], [1.78, 620, 700, 90], [5, 620, 700, 90]], bottle(.85)) + pain(S, 440, 470, 1.4, 1) + pain(S, 440, 566, 1.8, .9),
  stop: S => hop(S, 1.55, 520, 510, Z(S, 'adam', { near: [58, 4, 44, 28], mood: 'calm' }, 0, 0, 1.5, 0), Z(S, 'adam', { mood: 'wow' }, 0, 0, 1.5, 0), 712, 6) + S.mv([[0, 620, 474, .85], [1.25, 620, 474, .85], [1.45, 690, 440, .9], [1.65, 760, 458, .95], [5, 760, 458, .95]], bottle(1)) + adult(S, 'mom', -160, 260, 0),
  ok: S => F(S, 'adam', { mood: 'happy', R: [-14, 18, 44, 46] }, 440) + at(458, 496, 1.35, glass()) + joy(S, -1, [[260, 200, '#ffc12e'], [600, 170, '#35b77c']])
});
const broom = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">${ln('M0 0V-330', '#c98d5a', 13)}${p('M-40-6H40L56 60H-56Z', '#ffc12e')}${rc(-42, -20, 84, 20, 8, '#e8504a')}</g>`;
D('glass', 'maya', {
  bg: () => home({ wall: '#e4e9ff', win: 860, rug: '#c9d9f7' }) + at(640, 690, 1.15, shards(1.2)),
  ask: S => think(S, 'maya', 380),
  bad: S => Z(S, 'maya', { near: [58, 84, 40, 50], mood: 'calm' }, 440) + S.g(S.spin(.8, 'opacity:.2', 'opacity:1', 'alternate'), star(700, 610, 20, '#fff') + star(600, 640, 14, '#fff')),
  hit: S => seen(S, -1, 1, Z(S, 'maya', { near: [58, 84, 40, 50], mood: 'calm' }, 440)) + boom(S, 1, 540, 610, .7) + sore(S, 'maya', 350, 1.01, 440),
  stop: S => hop(S, 1.2, 440, 390, Z(S, 'maya', { near: [50, 70, 36, 46], mood: 'calm' }, 0, 0, 1.5, 0), Z(S, 'maya', { mood: 'wow' }, 0, 0, 1.5, 0)) + adult(S, 'dad', 1380, 940, 1),
  ok: S => F(S, 'maya', { mood: 'happy', look: .7 }, 240) + S.g('', S.g(S.a([[0, 'transform:rotate(-3deg)'], [.75, 'transform:rotate(9deg)'], [1.5, 'transform:rotate(-3deg)'], [2.25, 'transform:rotate(9deg)'], [3, 'transform:rotate(-3deg)']], 'ease-in-out'), broom(-46, 214, 13)), 'translate(846 436)') + Z(S, 'dad', { near: [60, 20, 40, 34], far: [44, 60, 30, 50], mood: 'happy' }, 930, 1, BIG)
});
const MOP = at(1010, 700, 1.05, sh(56) + bucket) + `<g transform="translate(1050 690) rotate(8)">${ln('M0 0V-360', '#c98d5a', 12)}${p('M-34-4H34L46 26H-46Z', '#dfe8ee')}</g>`;
D('wet', 'omer', {
  T: 2.2, t: 1.55,
  bg: () => home({ wall: '#dff1ea', rug: 0, floor: '#d9dfe3', win: 60 }) + MOP + puddle(700, 690, 1.35),
  bad: S => goes(S, 2.2, -120, 470, 1.9, side(S, 'omer', { run: 1, walk: [[0, 2.2]], mood: 'happy' }) + RUN),
  hit: S => seen(S, -1, 1.55, S.mv([[0, 120, 712, 1.5], [1, 620, 712, 1.5], [1.6, 720, 690, 1.5]], S.g(S.a([[0, 'transform:none'], [1, 'transform:none'], [1.55, 'transform:rotate(-70deg)']]), side(S, 'omer', { run: 1, walk: [[0, 1]], mood: 'wow' })))) + boom(S, 1.5, 700, 610, 1) + down(S, 'omer', 700, 1.58),
  stop: S => S.mv([[0, 120, 712, 1.5], [1.2, 400, 712, 1.5], [5, 400, 712, 1.5]], side(S, 'omer', { walk: [[0, 1.2]], mood: 'wow' })) + adult(S, 'mom', 1390, 930, 1),
  To: 5, to: 2.3, ok: S => S.mv([[0, -110, 606, 1.2], [5, 1310, 606, 1.2]], side(S, 'omer', { walk: [[0, 5]], mood: 'happy' })) + at(560, 730, 1.1, wetSign)
});
D('toys', 'noa', {
  T: 2.2, t: 1.6,
  bg: (S, m) => home({ win: 860 }) + (m == 'ok' ? '' : `<g transform="translate(620 704)">${block('#ff5a4f')}</g><g transform="translate(700 716) rotate(12)">${block('#1cb0f6', .9)}</g>` + at(820, 706, 1.1, toyCar) + at(930, 700, 1, block('#ffc12e'))),
  bad: S => goes(S, 2.2, -120, 430, 1.9, side(S, 'noa', { run: 1, walk: [[0, 2.2]], mood: 'happy' }) + RUN),
  hit: S => seen(S, -1, 1.55, S.mv([[0, 120, 712, 1.5], [1, 520, 712, 1.5], [1.6, 640, 700, 1.5]], S.g(S.a([[0, 'transform:none'], [1, 'transform:none'], [1.55, 'transform:rotate(62deg)']]), side(S, 'noa', { run: 1, walk: [[0, 1]], mood: 'wow' })))) + boom(S, 1.5, 560, 610, 1) + down(S, 'noa', 480, 1.58),
  stop: S => S.mv([[0, 120, 712, 1.5], [1.2, 400, 712, 1.5], [5, 400, 712, 1.5]], side(S, 'noa', { walk: [[0, 1.2]], mood: 'wow' })) + adult(S, 'dad', 1390, 1040, 1),
  To: 4, to: 1, ok: S => at(780, 706, 1.25, boxB('#9b6bec') + `<g transform="translate(-60 -150)">${block('#1cb0f6')}</g><g transform="translate(60 -150) rotate(10)">${block('#ffc12e')}</g>`) + S.mv([[0, 520, 500, 1, 0], [.2, 520, 500, 1, 1], [.6, 520, 500, 1, 1], [1, 580, 400, 1, 1], [1.6, 740, 350, 1, 1], [1.9, 780, 390, 1, 1], [2.3, 780, 600, 1, 1], [3.8, 780, 600, 1, 1], [3.81, 780, 600, 1, 0], [4, 780, 600, 1, 0]], block('#ff5a4f')) + at(780, 706, 1.25, boxF('#9b6bec')) + Z(S, 'noa', { near: [62, -6, 40, 24], mood: 'happy' }, 430) + joy(S, -1, [[640, 160, '#ffc12e'], [980, 250, '#ff5a4f']])
});
const SHELF = (o = {}) => rc(600, 130, 380, 580, 12, '#a86f45') + [0, 1, 2, 3].map(r => rc(620, 150 + r * 138, 340, 118, 6, '#8d5f3a') + (r ? ['#e8504a', '#1cb0f6', '#ffc12e', '#35b77c', '#9b6bec', '#ff8fb0'].map((c, i) => (r + i) % 4 ? rc(634 + i * 52, 166 + r * 138, 38, 102, 4, c) : '').join('') : '')).join('') + (o.toy === 0 ? '' : at(790, 266, 1.1, teddy()));
D('climb', 'tal', {
  bg: (S, m) => home({ win: 120, rug: '#ffc7a8' }) + SHELF({ toy: m == 'ok' ? 0 : 1 }),
  ask: S => think(S, 'tal', 520),
  bad: S => S.mv([[0, 790, 596], [1.5, 790, 582], [3, 790, 596]], at(0, 0, 1.35, front(S, 'tal', { back: 1, noShadow: 1, L: [-20, -66, -40, -20], R: [20, -52, 40, -16] }))),
  hit: S => seen(S, -1, 1.5, S.mv([[0, 790, 590], [.8, 790, 584], [1.5, 520, 690]], S.g(S.a([[0, 'transform:none'], [.8, 'transform:none'], [1.5, 'transform:rotate(-60deg)']]), at(0, 0, 1.35, front(S, 'tal', { back: 1, noShadow: 1, L: [-20, -66, -40, -20], R: [20, -52, 40, -16] }))))) + boom(S, 1.45, 440, 610, 1) + down(S, 'tal', 400, 1.52) + S.mv([[0, 700, 300, 1, 0], [.9, 700, 300, 1, 1], [1.7, 640, 690, 1, 1], [5, 640, 690, 1, 1]], `<g transform="rotate(70)">${rc(-20, -50, 40, 100, 4, '#1cb0f6')}</g>`),
  stop: S => S.mv([[0, 790, 596], [1.2, 790, 596], [1.9, 700, 712], [5, 700, 712]], at(0, 0, 1.4, seen(S, -1, 1.6, front(S, 'tal', { back: 1, noShadow: 1, L: [-20, -66, -40, -20], R: [20, -52, 40, -16] })) + seen(S, 1.62, 99, front(S, 'tal', { mood: 'wow', look: -.8 })))) + adult(S, 'dad', -160, 300, 0),
  ok: S => Z(S, 'dad', { near: [58, 14, 40, 34], mood: 'happy' }, 640, 1, BIG) + Z(S, 'tal', { near: [58, -14, 40, 20], mood: 'happy' }, 330) + S.mv([[0, 0, 0], [1.5, -10, 0], [3, 0, 0]], at(490, 474, 1.05, teddy())) + joy(S, -1, [[330, 180, '#ffc12e'], [500, 130, '#ff8fb0']])
});
const WINO = (S, open) => rc(520, 60, 420, 330, 14, '#fff') + rc(538, 78, 384, 294, 4, '#bfe8ff') + el(860, 130, 30, 30, '#ffd84f') + [[560, 250, 70, '#ffd9a0'], [650, 220, 80, '#f7b7a3'], [750, 260, 70, '#cfe0a8'], [840, 235, 82, '#a9d4ef']].map(([x, y, w, c]) => rc(x, y, w, 372 - y, 3, c) + [0, 1].map(i => rc(x + 12 + i * 32, y + 18, 18, 20, 2, '#fff')).join('')).join('') + (open ? p('M538 78L470 40V410L538 372Z', '#dff3ff', 'stroke="#fff" stroke-width="12" stroke-linejoin="round"') + p('M922 78L990 40V410L922 372Z', '#dff3ff', 'stroke="#fff" stroke-width="12" stroke-linejoin="round"') : ln('M730 78V372', '#fff', 12) + [600, 665, 795, 860].map(x => ln(`M${x} 84V368`, '#8d9aa8', 8)).join('')) + rc(500, 380, 460, 24, 6, '#fff');
D('window', 'adam', {
  bg: (S, m) => room({ wall: '#ffe9c9', rug: '#9fd6c9', win: 0 }) + WINO(S, m != 'ok') + at(180, 700, 1.1, sofa('#8fb6ff')),
  bad: S => at(730, 700, 1.25, chair('#ff9a5c')) + S.mv([[0, 730, 566], [1.5, 736, 560], [3, 730, 566]], at(0, 0, 1.25, front(S, 'adam', { back: 1, noShadow: 1, L: [-40, 20], R: [40, 20] }))),
  hit: S => fly(S, [[0, 730, 700], [.85, 730, 700], [1.35, 850, 668, 92], [1.46, 856, 652, 78], [1.6, 860, 660, 84], [5, 860, 660, 84]], at(0, 0, 1.25, chair('#ff9a5c').replace(/^<ellipse[^>]*>/, ''))) + seen(S, -1, 1.4, S.mv([[0, 730, 566], [.8, 730, 566], [1.4, 600, 700]], S.g(S.a([[0, 'transform:none'], [.8, 'transform:none'], [1.4, 'transform:rotate(-50deg)']]), at(0, 0, 1.25, front(S, 'adam', { back: 1, noShadow: 1, L: [-40, 20], R: [40, 20] }))))) + boom(S, 1.35, 560, 610, 1) + down(S, 'adam', 540, 1.42),
  stop: S => at(730, 700, 1.25, chair('#ff9a5c')) + S.mv([[0, 730, 566], [1.2, 730, 566], [1.9, 600, 712], [5, 600, 712]], at(0, 0, 1.4, seen(S, -1, 1.6, front(S, 'adam', { back: 1, noShadow: 1, L: [-40, 20], R: [40, 20] })) + seen(S, 1.62, 99, front(S, 'adam', { mood: 'wow', look: .8 })))) + adult(S, 'dad', 1380, 1040, 1),
  ok: S => F(S, 'adam', { back: 1, R: [44, -46, 44, -4] }, 730) + S.g(S.spin(1.4, 'transform:translateX(14px)', 'transform:none', 'alternate'), at(660, 160, .7, ln('M-20 0Q-10-16 0 0 10-16 20 0', INK, 7)))
});
/* half a house: inside on the left, the street on the right */
const DOOR = (S, o = {}) => rc(0, 0, 800, 750, 0, '#fff0d6') + Array.from({ length: 7 }, (_, i) => rc(i * 110 + 30, 0, 34, 480, 0, '#fff6e6')).join('') + rc(0, 486, 800, 264, 0, '#d9a878') + rc(0, 470, 800, 18, 0, '#fff') + rc(52, 116, 236, 384, 8, '#e2b98a') + rc(66, 130, 208, 356, 0, '#dff3f4') + rc(66, 440, 208, 46, 0, '#c9d8dc') + rc(176, 160, 88, 60, 6, '#a9d5c8') + rc(800, 0, 400, 520, 0, '#c8ecff') + rc(800, 520, 400, 230, 0, '#cfd6da') + tree(1130, 520, 1.3) + rc(786, 0, 34, 230, 0, '#e2705a') + rc(786, 700, 34, 50, 0, '#e2705a') + (o.open == 2 ? '' : o.open ? p('M790 230L660 262V728L790 704Z', '#b9683f') + el(682, 500, 11, 11, '#ffd84f') : rc(790, 230, 26, 474, 4, '#b9683f') + rc(776, 480, 16, 36, 6, '#ffd84f'));
/* mom in the kitchen with her back to us, busy with a pot: she does not see. */
const BUSY = S => at(214, 482, 1, rc(-46, -128, 96, 128, 6, '#f4f7f9', 'stroke="#c3d0d8" stroke-width="4"') + rc(-34, -96, 72, 56, 6, '#5d6b7a')) + at(218, 354, .42, pot) + at(150, 484, .92, br(S, {}, front(S, 'mom', { back: 1, R: [30, -30, 44, 6] })));
const man = (S, x, o = {}, flip = 1) => Z(S, 'driver', { w: MAN, mood: 'calm', ...o }, x, flip, BIG);
D('door', 'maya', {
  bg: (S, m) => m == 'ok' ? DOOR(S) : '',
  ask: S => DOOR(S) + BUSY(S) + man(S, 970, { near: [62, -30, 50, 0] }) + S.g(S.spin(.35, 'opacity:.25', 'opacity:1', 'alternate'), ln('M850 330l-20-20M850 372h-28M850 414l-20 18', '#ff8a4c', 8)) + think(S, 'maya', 540),
  bad: S => DOOR(S) + BUSY(S) + man(S, 970, { near: [62, -30, 50, 0] }) + S.g(S.spin(.35, 'opacity:.25', 'opacity:1', 'alternate'), ln('M850 330l-20-20M850 372h-28M850 414l-20 18', '#ff8a4c', 8)) + Z(S, 'maya', { near: [74, -16, 48, 20], mood: 'happy' }, 660) + cloud(S, 520, 160, at(-42, 8, .82, headOf({ ...WHO.driver, ...MAN }, 1)) + at(62, 2, .78, q('#e08a00'))),
  hit: S => DOOR(S, { open: 2 }) + BUSY(S) + seen(S, -1, .3, rc(790, 230, 26, 474, 4, '#b9683f') + rc(776, 480, 16, 36, 6, '#ffd84f')) + at(790, 0, 1, S.g(S.a([[0, 'transform:scaleX(.02);opacity:0'], [.29, 'transform:scaleX(.06);opacity:0'], [.3, 'transform:scaleX(.06);opacity:1'], [.95, 'transform:none;opacity:1'], [5, 'transform:none;opacity:1']], 'ease-out'), p('M0 230L-130 262V728L0 704Z', '#b9683f') + el(-108, 500, 11, 11, '#ffd84f'))) + S.mv([[0, 990, 712, BIG], [.8, 990, 712, BIG], [2.4, 660, 712, BIG], [5, 660, 712, BIG]], `<g transform="scale(-1 1)">${side(S, 'driver', { w: MAN, mood: 'calm', walk: [[.8, 2.4]], blink: blk(S) })}</g>`) + S.mv([[0, 560, 712, 1.5], [1, 560, 712, 1.5], [2.2, 390, 712, 1.5], [5, 390, 712, 1.5]], side(S, 'maya', { mood: 'wow', near: [26, 30, 40, 34], walk: [[1, 2.2]], blink: blk(S) })) + S.vis(2.4, 99, at(450, 190, 1.2, q('#e08a00'))),
  stop: S => DOOR(S) + man(S, 990) + Z(S, 'maya', { mood: 'wow' }, 620) + adult(S, 'mom', -160, 330, 0),
  ok: S => man(S, 970) + Z(S, 'mom', { near: [70, 14, 46, 30], mood: 'calm' }, 650, 0, BIG) + F(S, 'maya', { mood: 'happy', look: .6 }, 390) + say(520, 150, 180, 130, at(0, 4, .8, q()), 1)
});
/* the same act, and here it is all right: grandma is at the door, and mom says yes */
const yes = z => at(0, 0, z, el(0, 0, 34, 34, '#58cc02') + ln('M-15 1L-4 13 16-11', '#fff', 9));
sc('gran-ok', 3, 1, S => DOOR(S, { open: 2 }) + at(790, 0, 1, p('M0 230L-130 262V728L0 704Z', '#b9683f') + el(-108, 500, 11, 11, '#ffd84f')) + Z(S, 'mom', { w: GRAN, mood: 'happy', near: [66, -44, 54, -6] }, 990, 1, BIG) + F(S, 'mom', { mood: 'happy', look: .6, R: [44, -20, 50, 12] }, 220, BIG) + F(S, 'maya', { mood: 'happy', look: .7, R: [46, 0, 62, 10] }, 520) + say(330, 104, 170, 116, yes(1), -1));
/* ---------- outside ---------- */
sc('treat-ok', 3, 1, S => park() + F(S, 'mom', { mood: 'happy', look: .5, R: [40, -6, 48, 22] }, 250, BIG) + Z(S, 'noa', { near: [66, -14, 44, 22], mood: 'happy' }, 560) + Z(S, 'mom', { w: GRAN, mood: 'happy', near: [70, 20, 46, 34] }, 820, 1, BIG) + at(700, 428, .8, candy(1)) + say(380, 104, 170, 116, yes(1), -1));
/* mom is on the phone and looks the other way */
const MOMB = S => Z(S, 'mom', { mood: 'calm', near: [14, -30, 40, 10], hold: `<g transform="translate(6 -262) rotate(8) scale(.8)">${phone(1)}</g>` }, 170, 1, 1.12, 640);
D('candy', 'noa', {
  T: 4.2, t: 3,
  bg: (S, m) => park() + (m == 'ok' || m == 'stop' || m == 'hit' ? '' : MOMB(S)),
  ask: S => man(S, 800, { near: [70, 20, 46, 34], mood: 'happy' }) + at(686, 420, 1, candy(.8)) + think(S, 'noa', 420),
  bad: S => man(S, 760, { near: [70, 20, 46, 34], mood: 'happy' }) + at(646, 420, 1, candy(.8)) + S.g(S.spin(1.1, 'opacity:.45', 'opacity:1', 'alternate'), at(760, 190, 1, q('#e08a00'))) + goes(S, 4.2, 300, 470, 1.6, side(S, 'noa', { near: [58, -20, 40, 20], mood: 'happy', walk: [[0, 1.6]], blink: blk(S) })),
  hit: S => S.mv([[0, 760, 712, BIG], [.4, 760, 712, BIG], [2.4, 1400, 712, BIG]], side(S, 'driver', { w: MAN, mood: 'calm', walk: [[.4, 2.4]] })) + S.mv([[0, 560, 712, 1.5], [.4, 560, 712, 1.5], [2.4, 1240, 712, 1.5], [2.9, 1420, 712, 1.5]], side(S, 'noa', { mood: 'calm', walk: [[.4, 2.9]] })) + seen(S, -1, 2.2, MOMB(S)) + seen(S, 2.21, 99, S.mv([[0, 170, 640, 1.12], [2.2, 170, 640, 1.12], [3.4, 420, 712, BIG], [5, 420, 712, BIG]], side(S, 'mom', { mood: 'sad', walk: [[2.2, 3.4]], near: LOOK }))) + S.vis(3.4, 99, at(300, 200, 1.1, q('#e08a00')) + at(540, 170, 1.1, q('#e08a00'))),
  stop: S => man(S, 860) + Z(S, 'noa', { mood: 'wow' }, 560) + adult(S, 'mom', 120, 290, 0),
  To: 4, ok: S => man(S, 940, { near: [70, 20, 46, 34] }) + at(826, 420, 1, candy(.8)) + at(330, 712, 1.42, pair(S, 'mom', 'noa', { mood: 'happy', look: .5 }, { mood: 'happy', R: [46, -40, 46, 0] })) + S.g(S.spin(1.4, 'transform:translateY(-8px)', 'transform:none', 'alternate'), stopS(610, 260, .8))
});
/* he does not see mom, and thinks of her */
const NOMOM = at(-42, 8, .82, headOf(WHO.mom, 1)) + at(62, 2, .78, q('#e08a00'));
D('lost', 'omer', {
  t: 1.7,
  bg: () => shop(),
  ask: S => F(S, 'omer', { mood: 'sad', look: -.8, L: [-16, 78], R: [14, 26, 22, -12] }, 600) + cloud(S, 470, 180, NOMOM),
  T: 4.6, bad: S => goes(S, 4.6, 150, 1010, 4.2, side(S, 'omer', { run: 1, walk: [[0, 4.2]], mood: 'sad' }) + ln('M-130-128H-84M-150-88H-90M-130-48H-84', '#8fa3b3', 7) + `<g transform="translate(-96 -352) scale(.72)">${el(74, 106, 9, 9, '#fff')}${el(56, 82, 14, 14, '#fff')}${el(0, 0, 122, 80, '#fff')}${NOMOM}</g>`),
  hit: S => S.mv([[0, 300, 712, 1.5], [1.8, 900, 712, 1.5], [2.4, 940, 712, 1.5], [5, 940, 712, 1.5]], seen(S, -1, 1.9, side(S, 'omer', { run: 1, walk: [[0, 1.9]], mood: 'sad' })) + seen(S, 1.92, 99, front(S, 'omer', { mood: 'sad', L: [-10, 70], R: [10, 70] }))) + S.vis(2, 99, drops2(S, 916, 408)) + S.mv([[0, -160, 712, BIG], [2.2, -160, 712, BIG], [3.4, 260, 712, BIG], [5, 260, 712, BIG]], seen(S, -1, 3.4, side(S, 'mom', { mood: 'sad', walk: [[2.2, 3.4]] })) + seen(S, 3.42, 99, `<g transform="scale(-1 1)">${side(S, 'mom', { mood: 'sad', near: LOOK })}</g>`)) + S.vis(3.5, 99, at(400, 200, 1.1, q('#e08a00'))),
  stop: S => seen(S, -1, 1.2, Z(S, 'omer', { mood: 'sad', walk: [[0, 1.2]] }, 600)) + seen(S, 1.22, 99, Z(S, 'omer', { mood: 'calm' }, 600)) + adult(S, 'driver', 1390, 950, 1, SHOP),
  ok: S => Z(S, 'driver', { w: SHOP, mood: 'happy', near: [-2, -28, 48, 12], hold: `<g transform="translate(-7 -264) rotate(10) scale(.9)">${phone(1)}</g>` + el(-3, -244, 13, 10, WHO.driver.s) }, 800, 1, BIG) + Z(S, 'omer', { mood: 'sad', near: [54, -10, 40, 24] }, 440) + cloud(S, 270, 170, NOMOM) + say(920, 130, 210, 140, headOf(WHO.mom, .9).replace(/^/, '<g transform="translate(-44 22)">') + '</g>' + at(54, 2, 1.3, phone(1)), -1)
});
D('poolrun', 'tal', {
  T: 2.2, t: 1.55,
  bg: S => pool() + gchair(S) + puddle(720, 690, 1.1),
  ask: S => think(S, 'tal', 330, .8, 716, 1.45, { b: '#1c89c4', sh: '#f7ceaa' }),
  bad: S => goes(S, 2.2, -120, 480, 1.9, side(S, 'tal', { run: 1, walk: [[0, 2.2]], mood: 'happy', w: { b: '#1c89c4', sh: '#f7ceaa' } }) + RUN, 716, 1.45),
  hit: S => seen(S, -1, 1.55, S.mv([[0, 160, 716, 1.45], [1, 620, 716, 1.45], [1.6, 720, 690, 1.45]], S.g(S.a([[0, 'transform:none'], [1, 'transform:none'], [1.55, 'transform:rotate(-70deg)']]), side(S, 'tal', { run: 1, walk: [[0, 1]], mood: 'wow', w: { b: '#1c89c4', sh: '#f7ceaa' } })))) + boom(S, 1.5, 700, 610, 1) + down(S, 'tal', 700, 1.58, 712, 1.55, { b: '#1c89c4', sh: '#f7ceaa' }),
  stop: S => S.mv([[0, 160, 716, 1.45], [1.2, 520, 716, 1.45], [5, 520, 716, 1.45]], side(S, 'tal', { walk: [[0, 1.2]], mood: 'wow', w: { b: '#1c89c4', sh: '#f7ceaa' } })) + adult(S, 'dad', -180, 210, 0),
  To: 7, to: 2.9, ok: S => S.mv([[0, -230, 634, 1.24], [7, 1430, 634, 1.24]], K.pairS(S, 'dad', 'tal', { mood: 'happy', walk: [[0, 7]] }, { mood: 'happy', walk: [[0, 7]], w: { b: '#1c89c4', sh: '#f7ceaa' } }))
});
/* somebody in the water: only what is above it */
const inW = (S, k, o, x, z = 1.4, y = 470) => { const up = S.spin(1, 'transform:translateY(-9px)', 'transform:none', 'alternate'); const h = z * (WHO[k].big ? 160 : 118); return `<g>${S.g(up, at(x, y + h, z, front(S, k, { sit: 1, noShadow: 1, ...o })))}${p(`M${x - 130} ${y}q32-16 65 0t65 0 65 0 65 0V${y + 60}H${x - 130}Z`, SEA)}${ln(`M${x - 130} ${y}q32-16 65 0t65 0 65 0 65 0`, '#fff', 7)}</g>`; };
const poolB = b => pool(b) ;
const SWIM = { b: '#ff5f8f', sh: '#fad7bb' }, UP = { L: [-48, -44, -44, -4], R: [48, -44, 44, -4], w: SWIM };
D('poolin', 'maya', {
  bg: () => '',
  ask: S => pool(gchair(S)) + think(S, 'maya', 440, .8, 650, 1.35, SWIM),
  bad: S => pool(gchair(S)) + F(S, 'maya', { mood: 'happy', ...UP }, 440, 1.35, 650) + ln('M560 500Q650 410 710 430M710 430l-28-16M710 430l-10 30', '#fff', 12),
  hit: S => pool(gchair(S) + S.vis(.9, 99, inW(S, 'maya', { mood: 'wow', L: [-46, -56, -44, -8], R: [46, -56, 44, -8] }, 620))) + seen(S, -1, .9, S.mv([[0, 440, 650, 1.35], [.45, 540, 470, 1.3], [.9, 620, 560, 1.2]], front(S, 'maya', { mood: 'happy', noShadow: 1, ...UP }))) + S.vis(.85, 1.5, [[-60, 0], [-20, -30], [20, -34], [60, -4]].map(a => el(620 + a[0] * 1.4, 430 + a[1] * 1.6, 16, 22, '#d6f2ff')).join('')) + S.mv([[0, 1000, 400, 1, 0], [2.2, 1000, 400, 1, 0], [2.3, 960, 380, 1, 1], [3.2, 740, 478, 1.1, 1], [5, 740, 478, 1.1, 1]], ring()),
  stop: S => pool(gchair(S, 1)) + seen(S, -1, 1.2, F(S, 'maya', { mood: 'happy', ...UP }, 440, 1.35, 650)) + seen(S, 1.22, 99, F(S, 'maya', { mood: 'wow', look: -.8, w: SWIM }, 440, 1.35, 650)) + adult(S, 'dad', -180, 190, 0),
  ok: S => pool(gchair(S, 1) + inW(S, 'maya', { mood: 'happy', L: [-46, 36, -40, 16], R: [46, 36, 40, 16] }, 460, 1.35) + at(460, 474, 1.35, ring()) + inW(S, 'dad', { mood: 'happy', L: [-60, 30, -50, 20] }, 680, 1.3)) + joy(S, -1, [[260, 210, '#ffc12e'], [860, 200, '#ff8fb0']])
});
const CASTLE = `<g transform="translate(600 704)">${p('M-90 0L-70-70H-40V-92H-10V-70H20V-92H50V-70H76L92 0Z', '#eec27d')}${rc(-14, -40, 28, 40, 12, '#c9974f')}</g>`;
const UMB = at(890, 700, 1, sh(150, 14) + ln('M0 0V-420', '#fff', 14) + p('M-230-400Q0-600 230-400Z', '#ff5a4f') + p('M-120-400Q-100-520 0-500 100-520 120-400Z', '#fff') + p('M-46-400Q-40-500 0-500 40-500 46-400Z', '#ff5a4f')), SUN = (S, z = 1) => at(1000, 130, z, S.g(S.spin(14), [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<g transform="rotate(${a})">${p('M-15-84H15L0-124Z', '#ffc12e')}</g>`).join('')) + el(0, 0, 72, 72, '#ffd84f'));
D('sun', 'adam', {
  bg: S => beach + SUN(S, .9) + CASTLE,
  bad: S => at(0, 0, 1, UMB) + F(S, 'adam', { mood: 'happy', L: [-20, 66], R: [44, -30, 42, 6] }, 420),
  hit: S => at(0, 0, 1, UMB) + seen(S, -1, 1.3, F(S, 'adam', { mood: 'happy', L: [-20, 66], R: [44, -30, 42, 6] }, 420)) + seen(S, 1.32, 99, F(S, 'adam', { mood: 'sad', L: [-10, 74], R: [-14, -48, 44, 0] }, 420)) + S.vis(1.4, 99, `<g transform="translate(420 712) scale(1.5)">${el(-26, -202, 14, 10, '#ff5a4f', 'opacity=".6"')}${el(26, -202, 14, 10, '#ff5a4f', 'opacity=".6"')}</g>` + S.g('', S.g(S.spin(2.4), [0, 120, 240].map(a => `<g transform="rotate(${a}) translate(84 0)">${star(0, 0, 20)}</g>`).join('')), 'translate(420 270) scale(1 .4)')) + S.vis(2, 99, [0, 1].map(i => p(`M${330 + i * 176} 330q14 20 0 30-14-10 0-30Z`, '#4cb6f5')).join('')),
  stop: S => at(0, 0, 1, UMB) + F(S, 'adam', { mood: 'calm', look: -.7 }, 420) + S.mv([[0, -160, 712, BIG], [1.3, 160, 712, BIG], [5, 160, 712, BIG]], side(S, 'mom', { mood: 'happy', walk: [[0, 1.3]], near: [70, -40, 48, 0], blink: blk(S) })) + S.mv([[0, -56, 340, 1.05], [1.3, 264, 340, 1.05], [1.6, 264, 340, 1.05], [1.9, 350, 270, 1.05], [2.3, 420, 332, 1.05], [5, 420, 332, 1.05]], hat(1)),
  ok: S => at(0, 0, 1, UMB) + F(S, 'adam', { mood: 'happy', R: [-14, 18, 44, 46] }, 760, 1.35) + at(760, 368, .98, hat(1)) + at(778, 520, 1.2, glass()) + `<g transform="translate(1010 704)">${rc(-24, -76, 48, 76, 9, '#fff')}${rc(-24, -56, 48, 30, 0, '#ff9a3c')}${rc(-12, -94, 24, 20, 5, '#ff9a3c')}${el(0, -41, 10, 10, '#ffd84f')}</g>`
});
const BOWL = p('M-50-40H50L64 0H-64Z', '#1cb0f6') + el(0, -42, 50, 13, '#8a5a38') + rc(-20, -26, 40, 12, 6, '#fff', 'opacity=".8"');
D('dog', 'noa', {
  bg: () => park(),
  ask: S => at(620, 706, 1.05, BOWL) + at(850, 706, 1.45, dog(S, {}), 1) + think(S, 'noa', 340),
  bad: S => at(620, 706, 1.05, BOWL) + at(850, 706, 1.45, dog(S, {}), 1) + Z(S, 'noa', { near: [72, 66, 44, 46], mood: 'happy' }, 450),
  hit: S => at(620, 706, 1.05, BOWL) + at(850, 706, 1.45, dog(S, {}), 1) + S.vis(.7, 99, at(636, 430, 1, S.g(S.spin(.3, 'transform:scale(1.1)', 'transform:scale(.94)', 'alternate'), ln('M0 0L-46-34M-10 34H-66M0 66L-46 98', '#e8504a', 13)))) + seen(S, -1, 1, Z(S, 'noa', { near: [72, 66, 44, 46], mood: 'happy' }, 450)) + boom(S, .95, 556, 580, .7) + sore(S, 'noa', 280, 1.01, 450),
  stop: S => at(620, 706, 1.05, BOWL) + at(850, 706, 1.45, dog(S, {}), 1) + hop(S, 1.2, 480, 440, Z(S, 'noa', { near: [66, 60, 44, 46], mood: 'calm' }, 0, 0, 1.5, 0), Z(S, 'noa', { mood: 'wow' }, 0, 0, 1.5, 0)) + adult(S, 'dad', -180, 165, 0),
  ok: S => at(640, 706, 1.4, dog(S, { mood: 'happy' }), 1) + ln('M590 560Q760 470 880 476', '#e8504a', 8) + Z(S, 'teacher', { near: [40, 46, 30, 44], mood: 'happy' }, 930, 1, BIG) + Z(S, 'noa', { near: [58, 40, 40, 38], mood: 'happy' }, 400) + say(420, 160, 230, 140, `<g transform="translate(-46 44) scale(.5)">${dog({ g: (a, b, t) => t ? `<g transform="${t}">${b}</g>` : b, spin: () => '', gait: () => '' }, {})}</g><g transform="translate(66 4) scale(.8)">${q()}</g>`, 1)
});
const FRAME = ln('M560 706L640 150M1080 706L1000 150M620 150H1020', '#e8504a', 20), SW = (S, k, a) => S.g('', S.g(a, ln('M-44 0V360M44 0V360', '#8d9aa8', 7) + rc(-66, 352, 132, 18, 8, '#4a5668') + `<g transform="translate(0 452) scale(1.15)">${front(S, k, { sit: 1, noShadow: 1, mood: 'happy', L: [-10, -26, -30, 14], R: [10, -26, 30, 14] })}${ln('M-17-90L-24-34M17-90L24-34', WHO[k].b, 27)}${rc(-42, -40, 34, 22, 9, WHO[k].sh)}${rc(8, -40, 34, 22, 9, WHO[k].sh)}</g>`), 'translate(820 154)');
D('swing', 'omer', {
  T: 4.8, t: 3.3,
  bg: () => park({ trees: 0 }),
  ask: S => FRAME + SW(S, 'maya', S.a([[0, 'transform:rotate(22deg)'], [1.5, 'transform:rotate(-20deg)'], [3, 'transform:rotate(22deg)']], 'ease-in-out')) + think(S, 'omer', 260, .8, 720),
  bad: S => FRAME + SW(S, 'maya', S.a([[0, 'transform:rotate(22deg)'], [1.2, 'transform:rotate(-20deg)'], [2.4, 'transform:rotate(22deg)'], [3.6, 'transform:rotate(-20deg)'], [4.8, 'transform:rotate(22deg)']], 'ease-in-out')) + goes(S, 4.8, -120, 470, 3.2, side(S, 'omer', { walk: [[0, 3.2]], mood: 'calm', blink: blk(S) }), 720),
  hit: S => FRAME + SW(S, 'maya', S.a([[0, 'transform:rotate(-24deg)'], [1.1, 'transform:rotate(24deg)'], [2, 'transform:rotate(-6deg)'], [2.8, 'transform:none'], [5, 'transform:none']], 'ease-in-out')) + seen(S, -1, 1.15, S.mv([[0, 260, 720, 1.5], [1.1, 560, 720, 1.5]], side(S, 'omer', { walk: [[0, 1.1]], mood: 'calm' }))) + boom(S, 1.1, 560, 520, 1.05) + down(S, 'omer', 340, 1.2),
  stop: S => FRAME + SW(S, 'maya', S.a([[0, 'transform:rotate(22deg)'], [1.2, 'transform:rotate(-20deg)'], [2.4, 'transform:rotate(14deg)'], [3.6, 'transform:rotate(-8deg)'], [5, 'transform:none']], 'ease-in-out')) + S.mv([[0, 300, 720, 1.5], [1.2, 430, 720, 1.5], [5, 430, 720, 1.5]], side(S, 'omer', { walk: [[0, 1.2]], mood: 'wow' })) + adult(S, 'teacher', -180, 170, 0),
  ok: S => FRAME + SW(S, 'maya', S.a([[0, 'transform:rotate(16deg)'], [1.5, 'transform:rotate(-14deg)'], [3, 'transform:rotate(16deg)']], 'ease-in-out')) + F(S, 'omer', { mood: 'happy', look: .8, R: [42, -40, 42, 0] }, 230)
});
/* ---------- fire at home ---------- */
const BED = rc(560, 430, 30, 270, 8, '#a86f45') + rc(1110, 380, 34, 320, 8, '#a86f45') + rc(570, 520, 560, 70, 14, '#c98d5a') + rc(580, 470, 540, 70, 24, '#8fb6ff') + rc(970, 440, 150, 62, 26, '#fff'), FIRES = S => flame(S, 120, 700, 2.2) + flame(S, 220, 704, 1.6) + flame(S, 50, 704, 1.5), SMK = [[120, 120, 130], [340, 80, 140], [580, 100, 130], [820, 80, 140], [1060, 110, 130]];
const under = (S, m) => at(800, 742, 1.0, `<g transform="translate(0 -52) rotate(-90)">${K.headF(WHO.maya, m)}</g>` + `<g transform="translate(110 -38)">${rc(-60, -34, 180, 64, 28, WHO.maya.t)}${rc(100, -26, 90, 52, 22, WHO.maya.b)}</g>`);
const HELM = z => at(0, 0, z, p('M-54 0Q-54-62 0-62T54 0Z', '#e8504a') + rc(-66, -10, 132, 18, 9, '#c43c37') + rc(-14, -44, 28, 28, 6, '#ffd84f'));
D('hide', 'maya', {
  bg: S => room({ wall: '#f2dcc6', win: 0 }),
  ask: S => rc(590, 590, 520, 116, 0, '#7c5236') + BED + FIRES(S) + smoke(S, SMK) + think(S, 'maya', 460, -.8, 716, 1.42),
  bad: S => FIRES(S) + smoke(S, SMK) + rc(590, 590, 520, 116, 0, '#7c5236') + under(S, 'sad') + BED,
  hit: S => rc(590, 590, 520, 116, 0, '#7c5236') + under(S, 'sad') + BED + FIRES(S) + smoke(S, SMK) + S.vis(1, 99, smoke(S, [[240, 260, 120], [520, 240, 130], [820, 260, 130], [1080, 280, 120]])) + S.mv([[0, -180, 712, BIG], [1.4, -180, 712, BIG], [2.8, 400, 712, BIG], [5, 400, 712, BIG]], side(S, 'driver', { blink: blk(S), w: FIRE, mood: 'calm', walk: [[1.4, 2.8]], near: LOOK, hold: at(2, -290, .84, HELM(1)) })) + S.vis(2.8, 99, at(560, 210, 1.2, q('#e08a00'))),
  stop: S => rc(590, 590, 520, 116, 0, '#7c5236') + seen(S, -1, 1.6, under(S, 'sad')) + BED + FIRES(S) + smoke(S, SMK) + seen(S, 1.61, 99, S.mv([[0, 700, 716], [1.6, 700, 716], [2.1, 530, 716], [5, 530, 716]], F(S, 'maya', { mood: 'calm', look: -.8 }, 0, 1.42, 0))) + S.mv([[0, -160, 712, BIG], [1.3, 340, 712, BIG], [5, 340, 712, BIG]], side(S, 'dad', { mood: 'calm', walk: [[0, 1.3]], near: [74, 40, 46, 46] })),
  To: 4, to: 1, ok: S => rc(0, 0, 1200, 500, 0, '#c8ecff') + p('M0 500H1200V750H0Z', '#8fd070') + rc(40, 150, 360, 380, 8, '#ffd9a0') + p('M10 160L220 40 430 160Z', '#e2705a') + rc(90, 210, 90, 90, 8, '#ffb52e', 'stroke="#fff" stroke-width="8"') + flame(S, 135, 300, .8) + rc(260, 330, 100, 200, 6, '#a8683f') + el(346, 430, 6, 6, '#ffd84f') + smoke(S, [[150, 130, 70], [220, 60, 80], [320, 30, 70]]) + at(860, 712, 1.45, pair(S, 'dad', 'maya', { mood: 'calm', L: [-34, -58, -66, -6] }, { mood: 'calm' })) + at(712, 326, 1, phone(1.1)) + num('102', '#e8504a', 590, 250, 1)
});

/* ---------- step after step ---------- */
const step = (n, f, T = 4, t = 1) => sc(n, T, t, f);
step('f1', S => home({ wall: '#f2dcc6', win: 860, rug: 0 }) + flame(S, 130, 700, 1.7) + flame(S, 200, 704, 1.2) + smoke(S, [[140, 330, 90], [220, 200, 110], [380, 120, 100]]) + F(S, 'maya', { mood: 'open', L: [-46, -52, -46, -8], R: [46, -52, 46, -8] }, 520) + Z(S, 'dad', { mood: 'wow', near: [50, 10, 40, 36] }, 940, 1, BIG) + at(700, 300, 1, ln('M0 0Q18-24 0-48M26 12Q56-24 26-60', '#ff8a4c', 11)));
step('f2', S => room({ wall: '#f2dcc6', win: 0 }) + rc(960, 150, 190, 340, 6, '#a8683f') + el(980, 330, 8, 8, '#ffd84f') + smoke(S, [[100, 100, 140], [330, 90, 150], [580, 90, 150], [820, 80, 140], [1080, 90, 130], [220, 220, 120], [500, 230, 120], [760, 220, 110]]) + S.mv([[0, 270, 712, 1, 0], [.25, 291, 712, 1, 1], [3.7, 584, 712, 1, 1], [3.95, 605, 712, 1, 0], [4, 605, 712, 1, 0]], [['maya', 190, 0], ['dad', -90, 1]].map(([k, x, b]) => { const w = WHO[k], z = b ? 1.35 : 1.25; return at(x, 0, z, sh(90) + ln('M-58-66L-62-12M-58-66L-20-14', w.b, 30) + S.g(S.gait([[0, 4]], 12, .4, b ? 1 : -1), ln('M0 0L6 80', w.s, 20), '').replace(/^/, '<g transform="translate(46 -92)">') + '</g>' + rc(-80, -112, 140, 60, 28, w.t) + `<g transform="translate(86 -112) scale(${b ? .85 : .9})">${K.headS(w, 'calm')}</g>`); }).join('')) + S.g(S.spin(.8, 'transform:translateX(16px)', 'transform:none', 'alternate'), ln('M980 590H1060M1030 562L1062 590 1030 618', '#46a302', 13)));
step('f3', S => rc(0, 0, 1200, 500, 0, '#c8ecff') + p('M0 500H1200V750H0Z', '#8fd070') + rc(0, 60, 620, 480, 0, '#ffd9a0') + rc(80, 160, 130, 130, 8, '#cfd6da', 'stroke="#fff" stroke-width="10"') + smoke(S, [[150, 220, 44]]) + rc(330, 190, 210, 350, 6, '#8a5432') + S.g('', S.g(S.a([[0, 'transform:scaleX(.5)'], [1, 'transform:scaleX(1)'], [3.6, 'transform:scaleX(1)'], [4, 'transform:scaleX(.5)']]), rc(0, -350, 210, 350, 6, '#b9683f') + el(186, -170, 11, 11, '#ffd84f')), 'translate(330 540)') + Z(S, 'dad', { mood: 'calm', near: [70, 30, 46, 40] }, 660, 1, BIG) + S.mv([[0, 790, 0, 1, 0], [.25, 822, 0, 1, 1], [4, 1310, 0, 1, 1]], Z(S, 'maya', { mood: 'calm', walk: [[0, 4]] }, 0, 0, 1.45)));
step('f4', S => rc(0, 0, 1200, 500, 0, '#c8ecff') + tree(130, 520, 1.5) + p('M0 500H1200V750H0Z', '#8fd070') + F(S, 'dad', { mood: 'calm', L: [-10, -58, -50, -8] }, 560, BIG) + at(500, 312, 1, phone(1.2)) + F(S, 'maya', { mood: 'calm', look: -.6 }, 360, 1.4) + num('102', '#e8504a', 860, 230, 1.5) + S.mv([[0, 1500, 700, 1, 1], [1.6, 960, 700, 1, 1], [5.7, 960, 700, 1, 1], [5.95, 960, 700, 1, 0], [6, 960, 700, 1, 0]], at(0, 0, .82, `<g transform="scale(-1 1)">${el(0, 0, 230, 15, '#1c2b3a', 'opacity=".2"')}${rc(-220, -190, 440, 160, 20, '#e8504a')}${rc(120, -170, 80, 70, 8, '#cdeeff')}${rc(-200, -96, 400, 16, 0, '#fff')}${ln('M-200-212H90M-200-232H90M-180-232V-212M-130-232V-212M-80-232V-212M-30-232V-212M20-232V-212M70-232V-212', '#dfe7ee', 9)}${S.g(S.spin(.4, 'opacity:.3', 'opacity:1', 'alternate'), rc(140, -212, 44, 24, 8, '#1cb0f6'))}${K.wheel(S, -130, 36, 1)}${K.wheel(S, 130, 36, 1)}</g>`)), 6, 3);
step('f5', S => rc(0, 0, 1200, 500, 0, '#c8ecff') + tree(1090, 520, 1.6) + p('M0 500H1200V750H0Z', '#8fd070') + at(430, 712, 1.42, pair(S, 'mom', 'maya', { mood: 'happy' }, { mood: 'happy' })) + F(S, 'dad', { mood: 'happy' }, 720, BIG) + S.g(S.spin(1.2, 'transform:translateY(-10px)', 'transform:none', 'alternate'), at(560, 170, 1.2, heart('#ff5f8f'))));
step('b1', S => kitchen(S) + POT(S) + F(S, 'adam', { mood: 'sad', L: [2, 62], R: [30, 4, 40, 40], look: -.4 }, 480) + pain(S, 564, 480, -1, .9) + Z(S, 'mom', { mood: 'calm', near: [56, 20, 38, 40] }, 200, 0, BIG));
step('b2', S => SINK() + rc(840, 484, 200, 30, 12, '#dfe8ee') + S.g(S.spin(.4, 'opacity:.75', 'opacity:1', 'alternate'), ln('M914 428V486', '#6cc7f7', 17)) + Z(S, 'adam', { mood: 'calm', near: [92, -10, 56, 14] }, 770) + el(908, 458, 14, 12, WHO.adam.s) + Z(S, 'mom', { mood: 'happy', near: [62, 30, 40, 40] }, 560, 0, BIG) + clock(S, 330, 210, 84));
step('b3', S => home({ wall: '#dff1ea' }) + at(480, 690, 1.4, sofa('#8fb6ff')) + at(470, 700, 1.5, sitF(S, 'adam', { mood: 'calm', look: .6, noShadow: 1, R: [52, 14, 44, 20] })) + Z(S, 'mom', { mood: 'happy', near: [70, 50, 44, 46] }, 760, 1, BIG) + `<g transform="translate(588 484) rotate(12)">${rc(-26, -18, 52, 36, 10, '#fff', 'stroke="#c3d2de" stroke-width="4"')}</g>` + S.g(S.spin(1.2, 'transform:scale(1.1)', 'transform:none', 'alternate'), at(1000, 200, 1, rc(-60, -60, 120, 120, 26, '#fff') + rc(-12, -38, 24, 76, 5, '#e8504a') + rc(-38, -12, 76, 24, 5, '#e8504a')), ''));
step('l1', S => shop() + F(S, 'omer', { mood: 'sad', L: [-14, 72], R: [14, 72] }, 600) + S.g(S.spin(1.2, 'transform:translateY(-8px)', 'transform:none', 'alternate'), stopS(880, 300, 1.1)));
step('l2', S => shop() + goes(S, 5, -120, 560, 3, side(S, 'omer', { mood: 'calm', walk: [[0, 3]], blink: blk(S) })) + F(S, 'driver', { w: SHOP, mood: 'happy', L: [-50, -52, -50, -8] }, 880, BIG) + rc(895, 460, 38, 24, 5, '#fff') + ln('M901 472H925', '#2473c8', 5), 5, 3.6);
step('l3', S => shop() + Z(S, 'driver', { w: SHOP, mood: 'happy', near: [-2, -28, 48, 12], hold: `<g transform="translate(-7 -264) rotate(10) scale(.9)">${phone(1)}</g>` + el(-3, -244, 13, 10, WHO.driver.s) }, 800, 1, BIG) + Z(S, 'omer', { mood: 'calm', near: [54, -10, 40, 24] }, 470) + say(400, 160, 270, 150, at(-62, 18, .8, K.headF(WHO.omer, 'happy')) + at(62, 0, 1, phone(1.4)), 1));
step('l4', S => shop() + at(560, 712, 1.45, pair(S, 'mom', 'omer', { mood: 'happy', look: .5 }, { mood: 'happy', look: -.5 })) + F(S, 'driver', { w: SHOP, mood: 'happy' }, 950, BIG) + S.g(S.spin(1.2, 'transform:translateY(-10px)', 'transform:none', 'alternate'), at(570, 170, 1.3, heart('#ff5f8f'))));

/* one home that stands still, for looking for what is dangerous. The places are in b-sf-home (m/safe.js) */
sc('home', 6, 0, S => { S.a = () => ''; S.spin = () => ''; return room({ wall: '#fff0d6', win: 0 }) + at(-60, -10, .8, WINO(S, 1)) + at(520, 620, .85, chair('#ff9a5c')) + rc(900, 330, 300, 200, 0, '#fff0d6') + at(300, 100, .85, stove(S, 700) + cab(920, 200, 1)) + at(988, 523, .85, pot) + steam(S, 988, 430, .8) + at(700, 380, .8, socket) + at(664, 380, .8, fork) + at(175, 600, .85, table(330, 190)) + at(130, 436, .8, pills()) + at(230, 434, .8, PILLS) + puddle(640, 690, .8) + `<g transform="translate(330 726) scale(.8)">${block('#1cb0f6')}</g><g transform="translate(270 738) scale(.8)">${block('#ff5a4f')}</g>` + at(420, 738, .8, toyCar) + at(805, 738, .95, shards(.85)); });
/* the helpers, for the other topics (not a scene) */
Object.defineProperty(out, 'kit', { value: { own, bellyL, bellyR, bucket, F, Z, BIG, blk, br, pair, boom, pain, seen, hop, fly, goes, RUN, LOOK, sore, stopS, adult, steam, bottle, puddle, teddy, candy, phone, clock, teddyZ: teddy, toyCar, block, cab, wallC, kitchen, home, shop, SHOP, MAN, think, down } });
module.exports = out;
