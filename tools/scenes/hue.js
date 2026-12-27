/* colours and shapes (m/hue.js). Three families:
   1. situations, one place and one child: hue-<key> what the child does (it will not work), hue-<key>-hit what comes out of it, hue-<key>-ok the way that works, hue-<key>-ask before anything was done
   2. things that turn into something: m-<two colours> (-ask, -go: they are mixed), c-<thing> (-x: in a funny colour, -go: the colour goes back), b-<thing> (-ask: the shapes alone, -go: they build it, 1..n: step by step)
   3. cards and big pictures: s-<shape> with its sides and corners, r1..r6 the rainbow, d1..d5 light to dark, town and kids to look in */
const K = require('./kit.js'), { Sc, el, rc, p, ln, front, side, mix, WHO, star, tree } = K;
const { at, INK, room, park, sh, table, q, say, sitF, drops2, apple } = require('./lang.js').kit;
const out = {}, sc = (n, T, t0, f) => { const S = new Sc(T, t0); out['hue-' + n] = S.svg(f(S)); }, once = (n, T, f) => { const S = new Sc(T, 0, 1); out['hue-' + n] = S.svg(f(S)); };
const C = { r: '#ee4438', o: '#ff9a3c', y: '#ffd23f', g: '#3fb55d', b: '#2f8fe8', p: '#9455d8', k: '#ff8fc0', n: '#9a6a44', w: '#ffffff', a: '#9aa7b4', u: '#c9b98f' };
/* ---------- people: they blink and breathe, and never turn into two see-through figures (the rules of safe.js) ---------- */
const own = (S, n, sec, k) => { S.own = S.own || {}; if (!S.own[n]) { const id = S.own[n] = 'a' + S.n++; S.css.push(`@keyframes ${id}{${k}}.${id}{animation:${id} ${sec}s ease-in-out infinite;transform-box:${n[0] == 'b' ? 'fill-box;transform-origin:center' : 'view-box'}}`); } return S.own[n]; };
const blk = S => { S.bk = (S.bk || 0) + 1; const i = S.bk % 3, t = [30, 62][i % 2] + i * 9; return own(S, 'b' + i, [3.7, 4.6, 5.3][i], `${t - 3}%{transform:none}${t - 1.4}%{transform:scaleY(.08)}${t}%{transform:none}0%,100%{transform:none}`); };
const br = (S, b) => `<g class="${own(S, 'r', 3.2, '0%,100%{transform:none}50%{transform:scaleY(1.011)}')}">${b}</g>`;
const F = (S, k, o, x, z = 1.5, y = 712) => at(x, y, z, br(S, front(S, k, { blink: blk(S), ...o }))), Z = (S, k, o, x, flip, z = 1.5, y = 712) => at(x, y, z, (o.walk ? (a, b) => b : br)(S, side(S, k, { blink: blk(S), ...o })), flip);
/* sitting behind a table: only the upper part is seen */
const T0 = (S, k, o, x = 600, z = 1.6) => at(x, 650, z, br(S, front(S, k, { sit: 1, noShadow: 1, blink: blk(S), ...o })));
const seen = (S, a, b, body) => S.vis(a < 0 ? a : a - .01, b, body, .01);
/* the same child does something else from second t on, with a small jump */
const hop = (S, t, x0, x1, A, B, y = 712, h = 16) => S.mv([[0, x0, y], [t, x0, y], [t + .13, (x0 + x1) / 2, y - h], [t + .3, x1, y], [5, x1, y]], seen(S, -1, t, A) + seen(S, t + .01, 99, B));
const Z0 = (S, k, o, flip) => Z(S, k, o, 0, flip, 1.5, 0), F0 = (S, k, o) => F(S, k, o, 0, 1.5, 0);
/* a thing that goes from place to place: [second, x, y, turn, size] */
const fly = (S, k, body, ease = 'ease-in-out') => S.g(S.a(k.map(([t, x, y, a = 0, s = 1]) => [t, `transform:translate(${x}px,${y}px) rotate(${a}deg) scale(${s})`]), ease), body);
const sway = (S, sec, a, b, body) => S.g(S.spin(sec, a, b, 'alternate'), body);
const steam = (S, x, y, z = 1) => at(x, y, z, [-26, 0, 26].map((a, i) => S.g('', sway(S, 1.1 + i * .2, 'transform:translateY(-16px);opacity:.45', 'transform:none;opacity:.95', ln('M0 0Q-12-16 0-32T0-64', '#fff', 9)), `translate(${a} ${i % 2 ? -10 : 0})`)).join(''));
/* it worked: a few stars that twinkle around a place */
const tw = (S, l, a = -1) => (a < 0 ? (f => f) : (f => S.vis(a, 99, f)))(l.map(([x, y, r = 22], i) => at(x, y, 1, S.g(S.spin(.8 + i * .17, 'transform:scale(1.15)', 'transform:scale(.7)', 'alternate'), star(0, 0, r, ['#ffc12e', '#ff8fb0', '#5cc8ff', '#8fd070'][i % 4])))).join(''));
/* what the child has in mind: small circles and a cloud */
const wish = (x, y, b, d = 1) => at(x, y, 1, el(d * 96, 92, 11, 9, '#fff') + el(d * 74, 74, 17, 14, '#fff') + [[-58, 6, 50], [-22, -34, 54], [30, -34, 54], [62, 6, 48], [24, 34, 50], [-28, 34, 50], [0, 0, 60]].map(c => el(c[0], c[1], c[2], c[2] * .9, '#fff')).join('') + b);
const no = (x, y, z = 1) => at(x, y, z, el(0, 0, 32, 32, '#ff8a4c') + ln('M-12-12L12 12M12-12L-12 12', '#fff', 9)), yes = (x, y, z = 1) => at(x, y, z, el(0, 0, 32, 32, '#58cc02') + ln('M-14 1L-4 12 15-10', '#fff', 9));
/* ---------- shapes, all around 0,0 ---------- */
const E = 'stroke-linejoin="round" ', edge = (c, w = 7) => `${E}stroke="${mix(c, -.18)}" stroke-width="${w}"`;
const PT = { triangle: r => [[0, -r * .95], [r, r * .78], [-r, r * .78]], square: r => [[-r * .86, -r * .86], [r * .86, -r * .86], [r * .86, r * .86], [-r * .86, r * .86]], rect: r => [[-r * 1.3, -r * .72], [r * 1.3, -r * .72], [r * 1.3, r * .72], [-r * 1.3, r * .72]], rhombus: r => [[0, -r * 1.1], [r * .8, 0], [0, r * 1.1], [-r * .8, 0]], hexagon: r => [0, 1, 2, 3, 4, 5].map(i => [r * Math.sin(i * Math.PI / 3), -r * Math.cos(i * Math.PI / 3)]) };
const path = l => 'M' + l.map(a => a.map(K.f1).join(' ')).join('L') + 'Z';
const HEART = r => `M0 ${r * .95}C${-r * 1.7} ${-r * .1} ${-r * 1.1} ${-r * 1.25} ${-r * .42} ${-r * .98}C${-r * .15} ${-r * .88} 0 ${-r * .66} 0 ${-r * .5}C0 ${-r * .66} ${r * .15} ${-r * .88} ${r * .42} ${-r * .98}C${r * 1.1} ${-r * 1.25} ${r * 1.7} ${-r * .1} 0 ${r * .95}Z`.replace(/-?\d+\.\d+/g, v => K.f1(v));
const shp = (k, r, c, w = 7) => k == 'circle' ? el(0, 0, r, r, c, edge(c, w)) : k == 'oval' ? el(0, 0, r * 1.25, r * .8, c, edge(c, w)) : k == 'heart' ? p(HEART(r), c, edge(c, w)) : k == 'star' ? star(0, 0, r * 1.1, c).replace('/>', edge(c, w) + '/>') : p(path(PT[k](r)), c, edge(c, w));
/* ---------- things ---------- */
const cube = (c, a = 100) => rc(-a / 2, -a, a, a, a * .13, c) + rc(-a / 2 + a * .13, -a * .87, a * .74, a * .74, a * .08, mix(c, .25));
const teddy = (z = 1) => at(0, 0, z, el(-24, -74, 14, 14, '#c98d5a') + el(24, -74, 14, 14, '#c98d5a') + el(0, -22, 34, 32, '#c98d5a') + el(0, -20, 20, 20, '#ecc9a0') + el(-30, -28, 13, 17, '#b87d4c') + el(30, -28, 13, 17, '#b87d4c') + el(0, -56, 30, 27, '#c98d5a') + el(0, -48, 14, 11, '#ecc9a0') + el(-10, -60, 3.6, 4.4, '#2c2320') + el(10, -60, 3.6, 4.4, '#2c2320') + el(0, -52, 5, 4, '#2c2320'));
const jar = (c, z = 1) => at(0, 0, z, rc(-40, -84, 80, 84, 14, '#eef6fb', 'stroke="#b9cedb" stroke-width="5"') + rc(-33, -62, 66, 55, 9, c) + rc(-46, -96, 92, 18, 8, '#dbe8f0'));
const bowlB = el(0, -62, 150, 30, '#dfe9f0'), bowlF = p('M-150-62A150 30 0 0 0 150-62Q140 34 0 34T-150-62Z', '#f7fbfd', 'stroke="#c5d5df" stroke-width="5"') + ln('M-118-20Q-90 14-50 20', '#fff', 8), paint = c => el(0, -58, 134, 24, c);
const TBL = (b = '', c = '#e0b07a') => p('M150 540H1050L1090 750H110Z', c) + rc(130, 520, 940, 28, 12, mix(c, -.12)) + b;
const blob = (c, z = 1) => at(0, 0, z, p('M-52 4Q-60-34-24-42-10-60 14-46 50-48 50-14 64 10 38 30 20 50-8 38-46 42-52 4Z', c, edge(c, 5)) + el(-20, -18, 12, 8, '#fff', 'opacity=".55"'));
const easel = (x, b) => at(x - 770, 0, 1, ln('M660 710L740 210M880 710L800 210M770 600V730', '#a86f45', 18) + rc(622, 232, 296, 330, 10, '#fff', 'stroke="#d5dee6" stroke-width="6"') + rc(604, 560, 332, 20, 8, '#c98d5a') + b);
/* a brush: its tip is on 0,0, and it goes up and to the left (to the hand) */
const brush = (c, a = 0) => `<g transform="rotate(${a})">${ln('M-26-20L-92-72', '#e08a3a', 12)}${ln('M-24-18L-38-29', '#b9c4ce', 16)}${p('M4 4Q-4-26-22-32L-36-16Q-24 2 4 4Z', c)}</g>`;
const pen = (c, open) => rc(-96, -20, 120, 40, 12, c) + rc(24, -14, 22, 28, 4, mix(c, -.2)) + (open ? p('M46-9L68-4V4L46 9Z', mix(c, -.35)) : '') + rc(-80, -10, 70, 20, 6, '#fff', 'opacity=".85"'), cap = c => rc(-34, -21, 68, 42, 13, mix(c, -.14)) + ln('M-20-12H16', mix(c, .3), 6);
const crayon = c => `<g transform="rotate(-24)">${rc(-40, -13, 74, 26, 5, c)}${rc(-26, -13, 44, 26, 0, mix(c, .3))}${p('M34-11L58-3V3L34 11Z', mix(c, -.15))}</g>`;
const berry = (c, z = 1) => at(0, 0, z, p('M0 40Q-38 14-34-14-30-34 0-32 30-34 34-14 38 14 0 40Z', c, edge(c, 4)) + [[-14, -10], [12, -12], [0, 6], [-10, 18], [12, 14]].map(a => el(a[0], a[1], 3, 4.4, mix(c, .55))).join('') + p('M-26-32Q-10-24 0-34 10-24 26-32 16-46 4-42V-54H-4V-42Q-16-46-26-32Z', '#4aa345'));
const home = (o = {}) => room({ wall: '#fff0d6', rug: '#9fd6c9', win: 60, ...o }), cls = (o = {}) => room({ wall: '#e2eefb', floor: '#dcc6a4', win: 0, ...o });
const pic = (x, y, b, w = 170, h = 130) => rc(x, y, w, h, 8, '#fff', 'stroke="#c98d5a" stroke-width="9"') + at(x + w / 2, y + h / 2, 1, b);
/* a classroom wall with pictures of shapes, so the place looks like an art room */
const art = (o = {}) => cls(o) + (o.pics === 0 ? '' : pic(70, 90, at(-34, 6, 1, shp('circle', 30, C.y, 4)) + at(36, 8, 1, shp('triangle', 32, C.r, 4))) + pic(280, 90, at(-34, 4, 1, shp('square', 32, C.b, 4)) + at(38, 4, 1, shp('star', 32, C.o, 4)))) + (o.pots === 0 ? '' : '');
const D = (key, o) => {
  sc(key, o.T || 3, o.t || 1, S => o.bg(S, '') + o.bad(S));
  once(key + '-hit', 5, S => o.bg(S, 'hit') + o.hit(S));
  if (o.ask) sc(key + '-ask', 3, 1, S => o.bg(S, 'ask') + o.ask(S));
  sc(key + '-ok', o.To || 3, o.to ?? 1, S => o.bg(S, 'ok') + o.ok(S));
};
const think = (S, k, x, look = .8, w) => F(S, k, { mood: 'calm', look, w, L: [-16, 78], R: [14, 26, 22, -12] }, x) + sway(S, 1.1, 'opacity:.45', 'opacity:1', at(x + (look > 0 ? -120 : 120), 270, 1, q()));
module.exports = out;

/* ---------- shapes that work, and shapes that do not ---------- */
/* a cart: the wheels turn (roll = class that turns them) */
const cart = (S, sq, roll = '') => sh(130) + ln('M110-78L228-160', '#8d5b3a', 13) + p('M-124-150H124L104-54H-104Z', '#38a9ea', edge('#38a9ea')) + rc(-130, -160, 260, 22, 10, '#2f8fcf') + [-68, 68].map(x => S.g('', S.g(roll, (sq ? rc(-33, -33, 66, 66, 8, C.o, edge(C.o, 6)) : el(0, 0, 36, 36, C.o, edge(C.o, 6))) + ln('M0-14V14M-14 0H14', '#fff', 6) + el(0, 0, 6, 6, '#fff')), `translate(${x} -36)`)).join('');
const PULL = [-46, 48, -34, 20], path0 = p('M0 640Q600 610 1200 640V750H0Z', '#f1ddb4');
D('wheel', {
  bg: () => park() + path0,
  bad: S => fly(S, [[0, 0, 0], [.7, 10, 0], [1.5, 0, 0], [2.2, 10, 0], [3, 0, 0]], Z(S, 'maya', { near: PULL, mood: 'calm' }, 800)) + S.mv([[0, 500, 712], [.7, 508, 712], [1.5, 500, 712], [2.2, 508, 712], [3, 500, 712]], sway(S, .7, 'transform:rotate(-3deg)', 'transform:none', at(0, -150, .95, teddy()) + cart(S, 1))),
  hit: S => { const k = [[0, 0]]; for (let i = 0; i < 3; i++) k.push([.35 + i * .55, 45 + i * 45, -22], [.6 + i * .55, 60 + i * 45, 0]); const go = l => [[0, ...l(0, 0)], ...k.slice(1).map(([t, x, y]) => [t, ...l(x, y)]), [5, ...l(150, 0)]];
    return S.mv(go(x => [800 + x, 712]), seen(S, -1, 1.75, Z0(S, 'maya', { near: PULL, mood: 'calm' })) + seen(S, 1.76, 99, Z0(S, 'maya', { near: PULL, mood: 'sad' }))) + S.mv(go((x, y) => [500 + x, 712 + y]), cart(S, 1, S.a([[0, 'transform:none'], [.1, 'transform:none'], [1.7, 'transform:rotate(270deg)'], [5, 'transform:rotate(270deg)']]))) + fly(S, [[0, 500, 562], [.35, 545, 540, -8], [.6, 560, 562, 6], [.9, 590, 500, -30], [1.2, 480, 470, -120], [1.55, 330, 706, -262], [1.65, 326, 694, -276], [1.75, 322, 706, -270], [5, 322, 706, -270]], teddy(.95), 'linear') + S.vis(1.7, 99, no(500, 300, 1.3)); },
  ok: S => S.mv([[0, -520, 0, 1, 1], [3.4, 760, 0, 1, 1], [3.45, 760, 0, 1, 0], [3.5, -520, 0, 1, 0]], at(0, 0, 1, Z(S, 'maya', { near: PULL, mood: 'happy', walk: [[0, 3.4]] }, 640) + at(340, 712, 1, at(0, -150, .95, teddy()) + cart(S, 0, S.spin(1.1))))), To: 3.5, to: 1.55
});
const sorter = (b = '') => at(780, 712, 1, table(400, 172, '#c98d5a')) + rc(690, 262, 184, 282, 18, '#f2c98f', 'stroke="#c98d5a" stroke-width="8"') + el(782, 338, 48, 48, '#7a5232') + rc(738, 424, 88, 88, 8, '#7a5232') + b, BLK = c => rc(-40, -40, 80, 80, 8, c, edge(c, 6)) + rc(-24, -24, 48, 48, 5, mix(c, .22));
D('hole', {
  bg: () => home({ win: 0, rug: '#ffd6b8' }) + pic(120, 110, at(0, 0, 1, shp('circle', 40, C.b, 5))) + pic(960, 110, at(0, 0, 1, shp('triangle', 42, C.g, 5))) + sorter(),
  ask: S => at(630, 700, 1.05, BLK(C.r)) + think(S, 'adam', 430),
  bad: S => Z(S, 'adam', { near: [70, -66, 52, -4], mood: 'calm' }, 600) + S.mv([[0, 742, 344], [.35, 760, 340], [.7, 742, 344], [1.05, 760, 340], [1.4, 742, 344], [3, 742, 344]], BLK(C.r)),
  hit: S => seen(S, -1, 1.3, Z(S, 'adam', { near: [70, -66, 52, -4], mood: 'calm' }, 600)) + hop(S, 1.3, 600, 570, '', Z0(S, 'adam', { mood: 'sad' })) + fly(S, [[0, 742, 344], [.3, 760, 340], [.55, 742, 344], [.85, 762, 340], [1.1, 742, 344], [1.3, 764, 338], [1.42, 700, 380, -40], [1.75, 640, 668, -160], [1.86, 634, 650, -176], [2, 628, 668, -180], [5, 628, 668, -180]], BLK(C.r)) + S.vis(1.6, 99, no(900, 250, 1.2)),
  ok: S => Z(S, 'adam', { near: [78, -2, 44, 30], mood: 'happy' }, 610) + S.mv([[0, 730, 468, 1, 0], [.15, 730, 468, 1, 1], [.5, 730, 468, 1, 1], [.95, 782, 468, 1, 1], [5.7, 782, 468, 1, 1], [5.88, 782, 468, 1, 0], [6, 730, 468, 1, 0]], BLK(C.r)) + tw(S, [[900, 440], [930, 330, 16], [660, 250, 18]]), To: 6, to: 2
});
D('tower', {
  bg: (S, m) => home({ win: 880, rug: '#d7c4f7' }) + (m == 'ok' ? at(1010, 700, 1, sh(50, 8) + at(0, -50, 1, K.ball(50))) : at(1110, 706, 1, sh(56, 8) + cube(C.o))),
  bad: S => Z(S, 'tal', { near: [76, -34, 48, 18], mood: 'happy' }, 600) + at(770, 706, 1, sh(60, 9) + at(0, -50, 1, K.ball(50))) + at(770, 606, 1, sway(S, .8, 'transform:rotate(3deg)', 'transform:rotate(-3deg)', cube(C.g) + at(0, -100, 1, cube(C.y)))),
  hit: S => hop(S, 1, 600, 560, Z0(S, 'tal', { near: [76, -34, 48, 18], mood: 'happy' }), Z0(S, 'tal', { mood: 'wow' })) + fly(S, [[0, 770, 656], [.7, 770, 656], [1.7, 990, 656, 252], [5, 990, 656, 252]], K.ball(50)) + fly(S, [[0, 770, 556], [.4, 770, 556, 4], [.75, 772, 556, -4], [1.25, 730, 656, -90], [5, 730, 656, -90]], at(0, 50, 1, cube(C.g))) + fly(S, [[0, 770, 456], [.4, 776, 456, 5], [.75, 764, 456, -6], [1.2, 850, 560, 70], [1.5, 880, 656, 90], [1.6, 884, 644, 84], [1.7, 886, 656, 90], [5, 886, 656, 90]], at(0, 50, 1, cube(C.y))) + S.vis(1.7, 99, no(790, 420, 1.2)),
  ok: S => Z(S, 'tal', { near: [72, -50, 48, 6], mood: 'happy' }, 610) + at(770, 706, 1, sh(66, 9) + cube(C.b) + at(0, -100, 1, cube(C.g))) + S.mv([[0, 770, 440, 1, 0], [.2, 770, 440, 1, 1], [.8, 770, 506, 1, 1], [5.7, 770, 506, 1, 1], [5.88, 770, 506, 1, 0], [6, 770, 440, 1, 0]], cube(C.y)) + tw(S, [[880, 420], [900, 560, 16], [690, 340, 18]]), To: 6, to: 2
});
const TIN = rc(-104, -112, 208, 112, 14, '#ef6f8f') + rc(-104, -78, 208, 30, 0, '#ffd6e0') + el(0, -112, 104, 27, '#b9506b') + [[-54, -114], [0, -120], [52, -114], [-26, -106], [28, -106]].map(a => el(a[0], a[1], 32, 14, '#d99a55', 'stroke="#b87838" stroke-width="3"') + el(a[0] - 8, a[1] - 3, 4, 3, '#6b4226') + el(a[0] + 10, a[1] + 2, 4, 3, '#6b4226')).join('');
const lidS = p('M-92 14L-56-22H122L92 14Z', '#5cb8e8', edge('#5cb8e8', 5)) + p('M-92 14H92V28H-92Z', '#3f98c8') + el(16, -6, 16, 8, '#fff'), lidR = p('M-110 0V16A110 28 0 0 0 110 16V0Z', '#c9506f') + el(0, 0, 110, 28, '#ef6f8f', edge('#ef6f8f', 4)) + el(0, -6, 18, 9, '#fff');
D('lid', {
  bg: () => home({ win: 0, wall: '#e9f5e6', rug: '#ffd9e4' }) + pic(110, 110, apple(1.6)) + at(800, 712, 1, table(420, 180, '#c98d5a')) + at(800, 532, 1, TIN),
  ask: S => at(520, 704, 1, at(0, 0, .9, lidS)) + at(300, 706, 1, at(0, 0, .9, lidR)) + think(S, 'noa', 410, .6),
  bad: S => Z(S, 'noa', { near: [74, -44, 50, 10], mood: 'calm' }, 590) + S.mv([[0, 792, 384], [1.5, 792, 400], [3, 792, 384]], lidS),
  hit: S => hop(S, 1.5, 590, 560, Z0(S, 'noa', { near: [74, -44, 50, 10], mood: 'calm' }), Z0(S, 'noa', { mood: 'sad' })) + fly(S, [[0, 792, 386], [.5, 792, 402], [.7, 792, 402, 7], [.9, 792, 402, -7], [1.1, 794, 402, 8], [1.4, 860, 420, 30], [1.9, 1060, 690, 176], [2, 1064, 680, 182], [2.1, 1066, 690, 180], [5, 1066, 690, 180]], lidS) + S.vis(1.9, 99, no(800, 330, 1.2)),
  ok: S => Z(S, 'noa', { near: [72, -30, 50, 14], mood: 'happy' }, 590) + S.mv([[0, 800, 352, 1, 0], [.2, 800, 352, 1, 1], [.5, 800, 352, 1, 1], [1.1, 800, 412, 1, 1], [5.7, 800, 412, 1, 1], [5.88, 800, 412, 1, 0], [6, 800, 352, 1, 0]], lidR) + tw(S, [[960, 390], [930, 310, 16], [990, 480, 18]]), To: 6, to: 2
});
/* bowling, and the child sits in a wheelchair and sends the ball down a ramp */
const RAMP = p('M330 440H372L640 690V712H330Z', '#e2b27a', edge('#c98d5a', 6)) + ln('M372 440L640 690', '#a86f45', 12), pin = rc(-20, -110, 40, 110, 20, '#fff', 'stroke="#c9d3dc" stroke-width="4"') + el(0, -118, 17, 18, '#fff', 'stroke="#c9d3dc" stroke-width="4"') + rc(-15, -98, 30, 11, 3, '#ee4438'), PIN = [[880, 690], [960, 676], [1040, 690]];
const rider = (S, mood, R) => at(230, 706, 1.36, K.wchair(S, 'adam', { mood, look: .8, blink: blk(S) }));
const pinsUp = PIN.map(a => at(a[0], a[1], 1, sh(24, 5) + pin)).join('');
D('bowl', {
  bg: () => cls({ win: 80, floor: '#e8c795', wall: '#e6e4fb' }) + rc(640, 640, 560, 72, 0, '#f3dcb2') + ln('M640 640H1200M640 712H1200', '#d9b57f', 5) + RAMP,
  bad: S => rider(S, 'happy') + pinsUp + `<g transform="translate(392 404) rotate(43)">${sway(S, .5, 'transform:translateX(5px)', 'transform:none', BLK(C.r))}</g>`,
  hit: S => pinsUp + seen(S, -1, 1.5, rider(S, 'happy')) + seen(S, 1.51, 99, rider(S, 'sad')) + S.mv([[0, 0, 0], [.4, 0, 0], [1, 92, 86], [1.25, 104, 97], [5, 104, 97]], `<g transform="translate(392 404) rotate(43)">${BLK(C.r)}</g>`) + S.vis(1.5, 99, no(620, 470, 1.2)),
  ok: S => rider(S, 'happy') + S.mv([[0, 400, 396, 1, 0], [.2, 400, 396, 1, 1], [.4, 400, 396, 1, 1], [1.2, 660, 652, 1, 1], [2, 1000, 660, 1, 1], [2.5, 1180, 660, 1, 1], [2.9, 1300, 660, 1, 1], [6, 1300, 660, 1, 0]], S.g(S.a([[0, 'transform:none'], [.4, 'transform:none'], [2.9, 'transform:rotate(1100deg)'], [6, 'transform:rotate(1100deg)']]), K.ball(46))) + PIN.map(([x, y], i) => S.mv([[0, 0, 0, 1, 1], [5.7, 0, 0, 1, 1], [5.88, 0, 0, 1, 0], [6, 0, 0, 1, 0]], fly(S, [[0, x, y], [1.8 + i * .16, x, y], [2.15 + i * .16, x + 46, y - 26, 96], [2.3 + i * .16, x + 60, y - 14, 92], [6, x + 60, y - 14, 92]], pin))).join('') + S.vis(2.3, 5.6, tw(S, [[900, 430], [1010, 380], [1110, 450]])), To: 6, to: 1.05
});
/* a picture in four pieces */
const PZ = (w = 220, h = 165) => rc(-w, -h, 2 * w, 2 * h, 0, '#bfe8ff') + p(`M${-w} 60H${w}V${h}H${-w}Z`, '#8fd070') + at(-60, 20, 1, rc(-60, -30, 120, 110, 4, '#ffd9a0') + p('M-80-28L0-104 80-28Z', C.r) + rc(-18, 20, 36, 60, 3, '#a8683f')) + el(130, -90, 40, 40, '#ffd84f') + [0, 45, 90, 135, 180, 225, 270, 315].map(a => ln(`M${130 + 52 * Math.cos(a * Math.PI / 180) | 0} ${-90 + 52 * Math.sin(a * Math.PI / 180) | 0}L${130 + 68 * Math.cos(a * Math.PI / 180) | 0} ${-90 + 68 * Math.sin(a * Math.PI / 180) | 0}`, '#ffc12e', 8)).join('');
/* the missing piece: top right, with a round knob to the left. 0,0 is the middle of the picture */
const PC = 'M0-165H220V0H0V-58A28 28 0 1 1 0-108Z', PCX = 'M0-165H220V0H140A28 28 0 1 0 84 0H0Z', PZB = at(800, 420, 1, `<defs><clipPath id="pc"><path d="${PC}"/></clipPath></defs>` + rc(-236, -181, 472, 362, 14, '#a86f45') + PZ() + p(PC, '#7a5232') + ln('M0 0V165M-220 0H0', '#fff', 5) + ln('M0-165V-108A28 28 0 1 0 0-58V0H220', '#fff', 5));
const right = `<g clip-path="url(#pc)">${PZ()}</g>` + p(PC, 'none', 'stroke="#fff" stroke-width="5"'), wrong = p(PCX, '#5cb8e8', 'stroke="#fff" stroke-width="5"') + at(110, -104, .8, el(0, 0, 58, 34, C.o) + p('M46 0L86-28V28Z', C.o) + el(-26, -8, 7, 7, INK));
const legs = ln('M650 590L620 712M950 590L980 712', '#8d5b3a', 18);
D('piece', {
  bg: () => home({ win: 60, rug: '#ffe0a8' }) + legs + PZB,
  bad: S => S.mv([[0, 770, 420], [.4, 786, 420], [.8, 770, 420], [1.2, 786, 420], [1.6, 770, 420], [3, 770, 420]], `<g transform="rotate(-5)">${wrong}</g>`) + Z(S, 'omer', { near: [84, -100, 64, -20], mood: 'calm' }, 640),
  hit: S => fly(S, [[0, 770, 420, -5], [.35, 786, 420, -5], [.6, 770, 420, -5], [.95, 790, 420, -5], [1.2, 770, 420, -5], [1.45, 782, 428, 12], [5, 782, 428, 12]], wrong) + hop(S, 1.4, 640, 540, Z0(S, 'omer', { near: [84, -100, 64, -20], mood: 'calm' }), Z0(S, 'omer', { mood: 'sad' })) + S.vis(1.5, 99, no(1010, 230, 1.25)),
  ok: S => S.mv([[0, 750, 400, 1, 0], [.2, 750, 400, 1, 1], [.5, 750, 400, 1, 1], [1, 800, 420, 1, 1], [5.7, 800, 420, 1, 1], [5.88, 800, 420, 1, 0], [6, 750, 400, 1, 0]], right) + Z(S, 'omer', { near: [84, -96, 64, -18], mood: 'happy' }, 600) + tw(S, [[1080, 250], [1100, 470, 18], [520, 210, 18]]), To: 6, to: 2
});
/* ---------- colours that work, and colours that do not ---------- */
const frog = (z = 1) => at(0, 0, z, el(0, 8, 42, 32, C.g) + el(-22, -24, 15, 15, C.g) + el(22, -24, 15, 15, C.g) + el(-22, -25, 8, 8, '#fff') + el(22, -25, 8, 8, '#fff') + el(-21, -24, 4, 4, INK) + el(21, -24, 4, 4, INK) + ln('M-20 12Q0 28 20 12', '#1f6d38', 5));
const JL = c => at(462, 392, 1, `<g transform="rotate(62)">${jar(c, .9)}</g>`), JR = c => at(738, 392, 1, `<g transform="rotate(-62)">${jar(c, .9)}</g>`);
const pour = (cl, cr) => ln('M536 384Q560 400 562 500', cl, 17) + ln('M664 384Q640 400 638 500', cr, 17), swirl = (S, a, b) => at(600, 480, 1, el(0, 0, 134, 24, b) + `<g transform="scale(1 .18)">${S.g(S.spin(1.1), p('M0-128A128 128 0 0 1 0 128 64 64 0 0 1 0 0 64 64 0 0 0 0-128Z', a) + ln('M-90-20A90 90 0 0 1-10-90', a, 26))}</g>`);
const bw = b => at(600, 538, 1, bowlB) + b + at(600, 538, 1, bowlF), APR = (c = '#fff3d6') => p('M-24-168H24L30-118 40-66H-40L-30-118Z', c, 'stroke="#e3cfa0" stroke-width="3"');
const HL = { L: [-56, 4, -46, 34], R: [56, 4, 46, 34] };
const WISH = at(0, 0, 1, frog());
D('mix', {
  bg: () => art() + wish(900, 190, WISH, -1),
  ask: S => T0(S, 'maya', { mood: 'calm', look: .6, L: [-34, 70], R: [34, 70], hold: APR() }) + TBL() + [[250, C.r], [350, C.y], [450, C.b]].map(a => at(a[0], 540, 1, jar(a[1]))).join('') + bw('') + sway(S, 1.1, 'opacity:.45', 'opacity:1', at(600, 452, .8, q())),
  bad: S => T0(S, 'maya', { mood: 'happy', ...HL, hold: APR() }) + TBL() + pour(C.r, C.b) + JL(C.r) + JR(C.b) + bw(swirl(S, C.r, C.b)),
  hit: S => seen(S, -1, 1.7, T0(S, 'maya', { mood: 'happy', ...HL, hold: APR() })) + seen(S, 1.71, 99, T0(S, 'maya', { mood: 'wow', ...HL, hold: APR() })) + TBL() + S.vis(-1, 1.2, pour(C.r, C.b)) + JL(C.r) + JR(C.b) + bw(swirl(S, C.r, C.b) + S.vis(1.4, 99, at(600, 538, 1, paint(C.p)), .5)) + S.vis(1.9, 99, at(600, 640, 1, blob(C.p)) + no(980, 270)),
  ok: S => T0(S, 'maya', { mood: 'happy', ...HL, hold: APR() }) + TBL() + S.mv([[0, 0, 0, 1, 1], [1.2, 0, 0, 1, 1], [1.5, 0, 0, 1, 0], [4.9, 0, 0, 1, 0], [5, 0, 0, 1, 1]], pour(C.y, C.b)) + JL(C.y) + JR(C.b) + bw(swirl(S, C.y, C.b) + S.mv([[0, 0, 0, 1, 0], [1.3, 0, 0, 1, 0], [2, 0, 0, 1, 1], [4.8, 0, 0, 1, 1], [5, 0, 0, 1, 0]], at(600, 538, 1, paint(C.g)))) + S.mv([[0, 0, 0, 1, 0], [1.9, 0, 0, 1, 0], [2.2, 0, 0, 1, 1], [4.8, 0, 0, 1, 1], [5, 0, 0, 1, 0]], at(600, 640, 1, blob(C.g)) + yes(980, 270)), To: 5, to: 3
});
const sunP = c => at(770, 370, 1, el(0, 0, 52, 52, c) + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<g transform="rotate(${a})">${ln('M72 0H96', c, 13)}</g>`).join('')) + ln('M650 520Q700 500 770 520T900 512', '#5cb8e8', 14);
const BT = at(600, 712, 1, table(230, 150, '#c98d5a')), pot = c => rc(-38, -54, 76, 54, 9, '#fff', 'stroke="#c3d2de" stroke-width="5"') + el(0, -54, 38, 11, c, 'stroke="#c3d2de" stroke-width="5"'), water = (c, z = 1) => p('M-32-76H32L25 0H-25Z', '#e6f6ff', 'stroke="#a9cfe4" stroke-width="5" stroke-linejoin="round"') + p('M-28-54H28L23-5H-23Z', c);
const mud = '#8f9a3a';
D('brush', {
  bg: (S, m) => art({ pics: 0 }) + pic(90, 90, at(0, 0, 1, shp('heart', 40, C.k, 5))) + (m == 'hit' ? '' : BT),
  bad: S => easel(950, sunP(C.y)) + at(660, 562, 1, water('#bfe6fa')) + at(552, 562, 1, pot(C.y)) + S.mv([[0, 0, 0], [.75, 0, -22], [1.5, 0, 0], [2.25, 0, -22], [3, 0, 0]], at(552, 508, 1, brush(C.b, -18))) + at(552, 562, 1, p('M-38-54A38 11 0 0 0 38-54V-14Q38 0 24 0H-24Q-38 0-38-14Z', '#fff', 'stroke="#c3d2de" stroke-width="5"')) + Z(S, 'noa', { near: [58, 4, 42, 34], mood: 'happy' }, 375),
  /* she takes the brush from the pot to the paper: walks behind the little table */
  hit: S => easel(950, sunP(C.y) + S.vis(1.9, 99, sunP(mud), .4)) + S.mv([[0, 375, 712], [.7, 375, 712], [1.6, 750, 712], [5, 750, 712]], seen(S, -1, 1.7, Z0(S, 'noa', { near: [58, 4, 42, 34], mood: 'happy', walk: [[.7, 1.6]] })) + seen(S, 1.71, 99, Z0(S, 'noa', { near: [66, -26, 46, 16], mood: 'sad' }))) + BT + at(660, 562, 1, water('#bfe6fa')) + at(552, 562, 1, pot(C.y)) + S.vis(.35, 99, at(552, 562, 1, pot(mud)), .3) + S.mv([[0, 552, 508], [.35, 552, 520], [.7, 552, 494], [1.6, 927, 494], [1.72, 938, 460], [1.9, 952, 430], [2.15, 930, 470], [2.35, 938, 460], [5, 938, 460]], seen(S, -1, .35, brush(C.b, -18)) + seen(S, .36, 99, brush(mud, -18))) + S.vis(2.2, 99, no(1130, 250, 1.2)),
  ok: S => easel(950, sunP(C.y)) + at(552, 562, 1, pot(C.y)) + S.mv([[0, 660, 536], [.4, 646, 540], [.8, 674, 540], [1.2, 646, 540], [1.6, 674, 540], [2, 660, 536], [3, 660, 536]], brush(C.b)) + at(660, 562, 1, `<g opacity=".72">${water('#8cc4ee')}</g>`) + Z(S, 'noa', { near: [62, 0, 42, 32], mood: 'happy' }, 480) + tw(S, [[1130, 270], [760, 440, 16]])
});
const PAP = (b, x = 600) => at(x, 512, 1, p('M-190 0L-160-34H160L190 0Z', '#fff', 'stroke="#d5dee6" stroke-width="4"') + b);
D('cap', {
  bg: () => art(),
  bad: S => T0(S, 'adam', { mood: 'happy', look: -.9, L: [-50, 20, -44, 34], R: [30, 66] }) + at(440, 420, 1, sway(S, .8, 'transform:translateY(-16px)', 'transform:none', K.ball(38))) + TBL(at(700, 498, 1, pen(C.b, 1)) + at(880, 500, 1, cap(C.b))),
  hit: S => T0(S, 'adam', { mood: 'sad', R: [52, 60, 44, 40], L: [-34, 64] }) + TBL(PAP(ln('M-90-14Q-40-26 10-16', '#cfe0ee', 7, 'stroke-dasharray="3 16"')) + at(930, 500, 1, cap(C.b))) + S.mv([[0, 540, 482], [.5, 610, 476], [1, 540, 484], [1.5, 610, 478], [2, 640, 480], [5, 640, 480]], `<g transform="rotate(148) translate(-68 0)">${pen(mix(C.b, .35), 1)}</g>`) + S.vis(1.2, 99, no(820, 300, 1.2)),
  ok: S => T0(S, 'adam', { mood: 'happy', L: [-26, 64], R: [54, 58, 48, 40] }) + TBL(at(560, 498, 1, pen(C.b, 1))) + S.mv([[0, 760, 498, 1], [.3, 760, 498, 1], [.9, 626, 498, 1], [1.05, 622, 498, 1.06], [1.2, 626, 498, 1], [5.5, 626, 498, 1], [6, 760, 498, 1]], cap(C.b)) + tw(S, [[480, 440, 16], [720, 420, 18]]), To: 6, to: 2
});
const flw = at(770, 400, 1, [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a})">${el(0, -48, 30, 32, C.r)}</g>`).join('') + el(0, 0, 28, 28, C.y)) + ln('M770 476V548', C.g, 12), SHIRT = { t: '#ffffff' };
/* an apron from the side, and stains, drawn over the body */
const aprS = p('M8-168Q28-160 30-138L30-74Q24-62-8-62L-14-150Z', '#ff9a3c', 'stroke="#d97a20" stroke-width="3"') + ln('M8-170Q-6-186-10-168M-12-112L-28-116', '#d97a20', 5), stain = [[8, -132, 11, C.r], [18, -106, 9, C.b], [-6, -96, 10, C.y], [14, -84, 7, C.r]];
const SPL = S => stain.map((a, i) => S.mv([[0, 0, 0, 1, 0], [.5 + i * .35, 0, 0, 1, 0], [.56 + i * .35, 0, 0, 1, 1], [5, 0, 0, 1, 1]], p(`M${a[0] - a[2]} ${a[1]}q0 ${-a[2]} ${a[2]} ${-a[2]}t${a[2]} ${a[2]}q2 ${a[2] * .7} ${-a[2] * .5} ${a[2] * .6} 0 ${a[2] * 1.5} ${-a[2] * .5} ${a[2] * 1.4} ${-a[2] * .4} ${-a[2] * .7} ${-a[2] * .4} ${-a[2] * 1.2} ${-a[2] * .6} ${-a[2] * .1} ${-a[2] * .6} ${-a[2] * .8}Z`, a[3]))).join('');
const dab = (S, c, x, y) => S.mv([[0, x, y], [.5, x + 14, y - 26], [1, x + 26, y + 8], [1.5, x + 8, y + 22], [2, x, y], [2.5, x + 14, y - 20], [3, x, y]], brush(c));
D('apron', {
  bg: (S, m) => art() + easel(770, flw) + (m == 'ok' ? '' : ln('M1040 240V262', INK, 8) + at(1040, 420, 1.5, p('M-24-100H24L30-50 40 2H-40L-30-50Z', '#ff9a3c', 'stroke="#d97a20" stroke-width="3"') + ln('M-24-100Q0-130 24-100', '#d97a20', 5))),
  bad: S => Z(S, 'tal', { near: [92, -28, 58, 8], mood: 'happy', w: SHIRT }, 490) + dab(S, C.r, 720, 440) + S.vis(.3, 1.4, at(700, 520, 1, el(0, 0, 7, 10, C.r))),
  hit: S => at(490, 712, 1.5, br(S, seen(S, -1, 1.7, side(S, 'tal', { near: [92, -28, 58, 8], mood: 'happy', w: SHIRT, blink: blk(S) })) + seen(S, 1.71, 99, side(S, 'tal', { near: [34, 52, 34, 34], mood: 'sad', w: SHIRT, blink: blk(S) })) + SPL(S))) + S.vis(-1, 1.7, dab(S, C.r, 720, 440), .05) + S.vis(1.9, 99, no(360, 300, 1.2)),
  ok: S => at(490, 712, 1.5, br(S, side(S, 'tal', { near: [92, -28, 58, 8], mood: 'happy', w: SHIRT, blink: blk(S) }).replace(/(<g transform="translate\(0 -160\)">(?!.*<g transform="translate\(0 -160\)">))/s, aprS + '$1'))) + dab(S, C.r, 720, 440) + tw(S, [[960, 250], [1000, 420, 18], [560, 220, 18]])
});
const scr = 'M640 330Q700 250 740 340T830 330Q860 260 900 350T980 330', scr2 = 'M650 440Q720 380 770 450T900 440';
D('wall', {
  bg: () => room({ wall: '#fff0d6', rug: '#d7c4f7', win: 60 }),
  bad: S => ln('M640 330Q700 250 740 340T772 372', C.p, 13) + Z(S, 'maya', { near: [88, -60, 60, 4], mood: 'happy' }, 640) + S.mv([[0, 772, 372], [.5, 790, 350], [1, 776, 384], [1.5, 796, 362], [3, 772, 372]], `<g transform="translate(0 10) rotate(120)">${at(-58, 0, 1, crayon(C.p))}</g>`),
  hit: S => ln('M640 330Q700 250 740 340T772 372', C.p, 13) + S.vis(.5, 99, ln(scr, C.p, 13)) + S.vis(1, 99, ln(scr2, C.p, 13)) + hop(S, 1.4, 640, 560, Z0(S, 'maya', { near: [88, -60, 60, 4], mood: 'happy' }), Z0(S, 'maya', { mood: 'sad' })) + S.mv([[0, 1360, 712, 1.42], [.9, 1360, 712, 1.42], [2, 990, 712, 1.42], [5, 990, 712, 1.42]], `<g transform="scale(-1 1)">${side(S, 'mom', { mood: 'sad', walk: [[.9, 2]], near: [54, 30, 38, 40], blink: blk(S) })}</g>`) + S.mv([[0, 1360, 0], [.9, 1360, 0], [2, 990, 0], [5, 990, 0]], at(-78, 520, 1, rc(-40, 0, 80, 74, 10, '#4aa8f0') + rc(-46, -8, 92, 15, 7, '#2f86cc') + rc(-22, -26, 44, 24, 6, '#ffd84f'))),
  ok: S => rc(690, 220, 330, 250, 6, '#fff', 'stroke="#d5dee6" stroke-width="5"') + rc(820, 206, 70, 24, 3, '#ffe39a') + rc(820, 460, 70, 24, 3, '#ffe39a') + at(890, 320, 1, shp('heart', 58, C.p, 6)) + ln('M740 420Q772 380 790 400', C.g, 12) + Z(S, 'maya', { near: [90, -46, 60, 8], mood: 'happy' }, 630) + S.mv([[0, 780, 404], [.5, 800, 392], [1, 784, 412], [1.5, 806, 398], [3, 780, 404]], `<g transform="rotate(120)">${at(-58, 0, 1, crayon(C.g))}</g>`) + tw(S, [[1080, 250], [1090, 430, 18]])
});
const plant = at(860, 720, 1, sh(190, 14) + rc(-190, -70, 380, 70, 16, '#a86f45') + rc(-176, -84, 352, 26, 12, '#6b4226') + [[-110, -170], [-40, -230], [50, -220], [120, -160], [0, -140]].map(a => ln(`M0-80Q${a[0] * .6} ${a[1] * .5} ${a[0]} ${a[1]}`, '#4d9a3c', 9) + el(a[0], a[1], 50, 34, '#5fbf57') + el(a[0] - 26, a[1] + 14, 34, 24, '#4fae49')).join('')), BER = (l) => l.map(([x, y, c]) => at(x, y, .92, berry(c))).join(''), GR = '#b9d86a';
D('ripe', {
  bg: (S, m) => park({ trees: 0 }) + tree(110, 470, 1.4) + plant + BER([[760, 560, C.r], [930, 505, C.r], [830, 490, GR], [990, 590, m == 'ok' ? C.r : GR], [880, 610, C.r]]),
  ask: S => think(S, 'omer', 480),
  bad: S => Z(S, 'omer', { near: [44, -24, 50, 22], mood: 'happy' }, 500) + S.mv([[0, 0, 0], [1.5, -6, -6], [3, 0, 0]], at(576, 424, .95, berry(GR))),
  hit: S => hop(S, 1, 500, 480, Z0(S, 'omer', { near: [44, -24, 50, 22], mood: 'happy' }), F0(S, 'omer', { mood: 'sad', L: [-46, 14, -46, 44], R: [46, 14, 46, 44] })) + fly(S, [[0, 576, 424], [.6, 566, 418], [.95, 566, 418], [1.4, 620, 690, 80], [1.5, 626, 680, 96], [1.6, 630, 690, 90], [5, 630, 690, 90]], at(0, 0, .95, berry(GR))) + S.vis(1.2, 99, sway(S, .3, 'transform:translateX(5px)', 'transform:translateX(-5px)', ln('M360 330l22 14-22 14 22 14M590 330l-22 14 22 14-22 14', '#ff8a4c', 9)) + wish(300, 180, at(0, 4, 1, `<g transform="rotate(-8)">${p('M-40-14Q0-50 40-14Q48 34 0 40-48 34-40-14Z', '#ffe45c', edge('#ffe45c', 5))}</g>` + ln('M-16 6q16-12 32 0', '#c79a00', 5)))),
  ok: S => Z(S, 'omer', { near: [44, -24, 50, 22], mood: 'happy' }, 500) + S.mv([[0, 0, 0], [1.5, -6, -6], [3, 0, 0]], at(576, 424, .95, berry(C.r))) + tw(S, [[400, 260], [640, 300, 18], [360, 400, 16]])
});
const cab = rc(760, 520, 400, 190, 6, '#8fb6d8') + [0, 1].map(i => rc(774 + i * 194, 540, 180, 150, 10, '#b9d2e8') + rc(920 + i * 60 - i * 26, 566, 10, 40, 5, '#fff')).join('') + rc(752, 498, 416, 26, 8, '#f6efe4');
/* one handle for the two waters: left is hot, right is cold */
const tapB = a => rc(790, 250, 220, 96, 22, '#fff', 'stroke="#c3d2de" stroke-width="5"') + p('M838 274q24 34 0 46-24-12 0-46Z', C.r) + p('M962 274q24 34 0 46-24-12 0-46Z', C.b) + ln('M900 498V400M900 420H1000Q1024 420 1024 446', '#9aa7b4', 24) + `<g transform="translate(900 396) rotate(${a})">${ln('M0 0V-62', '#6f7d8c', 20)}${el(0, -66, 16, 16, '#5b6877')}</g>` + rc(960, 484, 160, 22, 10, '#dfe8ee');
const flow = (S, c) => S.g(S.spin(.4, 'opacity:.7', 'opacity:1', 'alternate'), ln('M1024 452V488', c, 18));
D('tap', {
  bg: () => room({ wall: '#dff3f4', floor: '#c9d8dc', win: 80 }) + cab,
  ask: S => tapB(0) + think(S, 'noa', 560),
  bad: S => tapB(-34) + flow(S, '#ffb3a8') + steam(S, 1024, 410, .8) + Z(S, 'noa', { near: [66, -64, 48, 0], mood: 'calm' }, 756),
  hit: S => tapB(-34) + flow(S, '#ffb3a8') + steam(S, 1000, 410, 1) + S.vis(.5, 99, steam(S, 1080, 380, 1.2)) + hop(S, 1, 756, 640, Z0(S, 'noa', { near: [66, -64, 48, 0], mood: 'calm' }), F0(S, 'noa', { mood: 'sad', L: [2, 62], R: [30, 4, 40, 40] }) + drops2(S, -24, -304)) + S.vis(1.35, 99, at(724, 478, 1, S.g(S.spin(.7, 'transform:scale(1.18)', 'transform:none', 'alternate'), p('M0-30L8-10 28-16 14 2 26 20 6 14-4 32-10 12-30 14-16 0-26-18-8-12Z', '#ff6b5e')))),
  ok: S => tapB(34) + flow(S, '#6cc7f7') + Z(S, 'noa', { near: [92, -64, 66, 0], mood: 'happy' }, 780) + tw(S, [[1110, 400, 18], [1130, 290, 20], [640, 270, 18]])
});
const binC = (c, b) => sh(96, 10) + p('M-86-200H86L70 0H-70Z', c) + rc(-98, -226, 196, 34, 14, mix(c, -.16)) + rc(-54, -214, 108, 12, 6, '#2f3542') + el(0, -104, 48, 48, '#fff') + at(0, -104, 1, b), btl = at(0, 0, 1, rc(-7, -34, 14, 12, 3, C.r) + p('M-8-24H8Q18-16 18-4V26Q18 32 12 32H-12Q-18 32-18 26V-4Q-18-16-8-24Z', '#8fd3f5') + rc(-18, 0, 36, 14, 0, '#fff')), sheet = z => at(0, 0, z, `<g transform="rotate(-8)">${rc(-24, -30, 48, 60, 4, '#fff', 'stroke="#9db4c6" stroke-width="4"')}${ln('M-13-14H13M-13 0H13M-13 14H5', '#7fa6c4', 5)}</g>`), jr = at(0, 0, 1, rc(-20, -20, 40, 48, 9, '#cfe9d6', 'stroke="#7fb492" stroke-width="4"') + rc(-23, -30, 46, 12, 4, '#7fb492')), nb = z => at(0, 0, z, rc(-40, -48, 80, 96, 8, '#35b77c') + rc(-40, -48, 16, 96, 6, '#26915f') + rc(-10, -26, 38, 22, 4, '#fff'));
D('bins', {
  bg: () => park({ trees: 0 }) + tree(1120, 460, 1.3) + path0 + at(350, 700, 1, binC(C.o, btl)) + at(850, 700, 1, binC(C.b, sheet(.95))) + at(1080, 700, 1, binC(C.p, jr)),
  ask: S => at(600, 0, 1, F(S, 'omer', { mood: 'calm', L: [-14, 78], R: [26, 24, 34, 40] }, 0) + at(66, 500, 1.2, sheet(1))) + sway(S, 1.1, 'opacity:.45', 'opacity:1', at(480, 270, 1, q())),
  bad: S => Z(S, 'omer', { near: [72, -20, 48, 24], mood: 'happy' }, 560, 1) + S.mv([[0, 424, 424], [1.5, 416, 416], [3, 424, 424]], sheet(1.2)),
  hit: S => fly(S, [[0, 424, 424], [.5, 380, 410], [.9, 352, 470, 10], [1.1, 352, 520, 10], [5, 352, 520, 10]], S.vis(-1, .95, sheet(1.2), .12)) + hop(S, 1.5, 560, 600, Z0(S, 'omer', { near: [72, -20, 48, 24], mood: 'happy' }, 1), Z0(S, 'omer', { mood: 'sad' }, 1)) + S.vis(1.5, 99, wish(800, 190, at(0, 0, .8, nb(1)) + no(44, 40, .9), -1)),
  ok: S => S.mv([[0, 736, 424, 1, 0], [.15, 736, 424, 1, 1], [.6, 736, 424, 1, 1], [1, 846, 408, 1, 1], [1.3, 850, 480, .9, 1], [1.4, 850, 490, .8, 0], [6, 850, 490, .8, 0]], sheet(1.2)) + Z(S, 'omer', { near: [72, -20, 48, 24], mood: 'happy' }, 600) + S.mv([[0, 0, 0, 1, 0], [1.4, 0, 0, 1, 0], [1.7, 0, 0, 1, 1], [5.7, 0, 0, 1, 1], [6, 0, 0, 1, 0]], wish(850, 190, at(0, 0, .8, nb(1)), -1) + tw(S, [[1000, 190, 18], [700, 130, 18]])), To: 6, to: 2.6
});
const seaP = c => at(770, 0, 1, (c ? p('M-140 448Q-105 426-70 448T0 448 70 448 140 448V550H-140Z', c) : p('M-140 448Q-105 426-70 448T0 448 70 448 140 448V550H-140Z', '#fff', 'stroke="#b7c3cf" stroke-width="5" stroke-dasharray="14 12"')) + p('M-70 404H70L46 446H-46Z', C.n) + ln('M0 404V286', C.n, 9) + p('M8 292L76 388H8Z', C.y) + el(-90, 290, 24, 24, C.o));
D('give', {
  bg: () => art({ pics: 0 }) + pic(60, 80, at(0, 0, 1, shp('star', 42, C.y, 5))) + say(960, 150, 170, 130, at(-4, 4, 1.35, crayon(C.b)), 1),
  bad: S => easel(730, seaP()) + Z(S, 'maya', { near: [40, 30, 34, 40], mood: 'calm' }, 1050, 1) + Z(S, 'tal', { near: [66, -4, 44, 30], mood: 'happy' }, 380) + S.mv([[0, 496, 462], [1.5, 510, 456], [3, 496, 462]], at(0, 0, 1.3, crayon(C.r))),
  hit: S => easel(730, seaP() + S.vis(1.2, 99, seaP(C.r), .5)) + seen(S, -1, 1.5, Z(S, 'maya', { near: [40, 30, 34, 40], mood: 'calm' }, 1050, 1)) + seen(S, 1.51, 99, Z(S, 'maya', { near: [40, 30, 34, 40], mood: 'sad' }, 1050, 1)) + seen(S, -1, 1.7, Z(S, 'tal', { near: [66, -4, 44, 30], mood: 'happy' }, 380)) + seen(S, 1.71, 99, Z(S, 'tal', { near: [66, -4, 44, 30], mood: 'wow' }, 380)) + S.mv([[0, 496, 462], [.4, 496, 462], [.8, 640, 480], [1.2, 780, 500], [1.6, 640, 510], [2, 790, 520], [2.4, 700, 560], [5, 700, 560]], at(0, 0, 1.3, crayon(C.r))) + S.vis(2, 99, no(600, 250, 1.2)),
  ok: S => easel(730, seaP(C.b)) + Z(S, 'maya', { near: [40, 30, 34, 40], mood: 'happy' }, 1050, 1) + Z(S, 'tal', { near: [66, -4, 44, 30], mood: 'happy' }, 380) + S.mv([[0, 496, 462], [1.5, 510, 456], [3, 496, 462]], at(0, 0, 1.3, crayon(C.b))) + tw(S, [[600, 240, 18], [560, 340, 16], [900, 300, 16]])
});
/* the row goes from right to left, like Hebrew */
const bead = (x, c, y = 440) => at(x, y, 1, el(0, 0, 50, 50, c, edge(c, 6)) + el(-16, -18, 12, 9, '#fff', 'opacity=".6"')), STR = ln('M390 440H1120', '#8d9aa8', 9) + el(1128, 440, 13, 13, '#5f6c7a'), ROW = [[1040, C.r], [930, C.y], [820, C.r], [710, C.y], [600, C.r]].map(a => bead(a[0], a[1])).join('');
D('next', {
  bg: () => home({ win: 0, wall: '#ffe9ef', rug: '#cfe7ff' }) + STR + ROW + at(840, 712, 1, table(420, 130, '#c98d5a')) + [[740, C.r], [840, C.y], [940, C.r]].map(a => at(a[0], 554, .62, bead(0, a[1], 0))).join(''),
  ask: S => el(490, 440, 50, 50, 'none', 'stroke="#8d9aa8" stroke-width="6" stroke-dasharray="14 12"') + think(S, 'noa', 290),
  bad: S => Z(S, 'noa', { near: [74, -18, 48, 24], mood: 'happy' }, 300) + S.mv([[0, 462, 440], [.75, 476, 440], [1.5, 462, 440], [2.25, 476, 440], [3, 462, 440]], bead(0, C.r, 0)),
  hit: S => hop(S, 1.2, 300, 280, Z0(S, 'noa', { near: [74, -18, 48, 24], mood: 'happy' }), Z0(S, 'noa', { mood: 'wow' })) + S.mv([[0, 462, 440], [.3, 462, 440], [.8, 496, 440], [5, 496, 440]], bead(0, C.r, 0)) + S.vis(1.2, 99, sway(S, .7, 'opacity:.5', 'opacity:1', rc(432, 372, 232, 136, 64, 'none', 'stroke="#ff8a4c" stroke-width="10"')) + no(548, 310, 1.1)),
  ok: S => S.mv([[0, 440, 440, 1, 0], [.15, 440, 440, 1, 1], [.4, 440, 440, 1, 1], [.9, 490, 440, 1, 1], [5.7, 490, 440, 1, 1], [5.88, 490, 440, 1, 0], [6, 440, 440, 1, 0]], bead(0, C.y, 0)) + Z(S, 'noa', { near: [74, -18, 48, 24], mood: 'happy' }, 300) + tw(S, [[490, 320, 20], [640, 330, 16], [800, 320, 18]]), To: 6, to: 2
});

/* ---------- two colours become one ---------- */
const MIX = { yb: ['y', 'b', '#3fb55d'], ry: ['r', 'y', '#ff9a3c'], rb: ['r', 'b', '#9455d8'], rw: ['r', 'w', '#ff9db0'], bw: ['b', 'w', '#9ccdf7'] };
for (const k in MIX) {
  const [a, b, m] = MIX[k], A = C[a], B = C[b], bg = room({ wall: '#fdeefb', floor: '#fdeefb', win: 0 }) + p('M0 560H1200V750H0Z', '#e8bf8d') + rc(0, 548, 1200, 24, 0, '#d1a06a'), bz = b => at(-300, -286, 1.5, b);
  const J1 = at(230, 690, 1.7, sh(50, 8) + jar(A)), J2 = at(970, 690, 1.7, sh(50, 8) + jar(B)), B0 = at(600, 690, 1.5, bowlB), B1 = at(600, 690, 1.5, bowlF), IN = at(600, 690, 1.5, paint(m)), sw = S => at(600, 603, 1.5, at(-600, -480, 1, swirl(S, A, B)));
  sc('m-' + k + '-ask', 3, 1, S => bg + J1 + J2 + ln('M385 600H425M405 580V620M775 600H815M795 580V620', INK, 0) + B0 + B1 + sway(S, 1.1, 'opacity:.5;transform:translateY(-8px)', 'opacity:1', at(600, 440, 1.6, q())));
  once('m-' + k + '-go', 5, S => bg + [230, 970].map(x => at(x, 690, 1.7, sh(50, 8))).join('') + B0 + S.vis(.75, 99, sw(S), .2) + S.vis(1.7, 99, IN, .6) + S.vis(.55, 1.5, ln('M478 420Q526 430 530 600', A, 24) + ln('M722 420Q674 430 670 600', B, 24), .12) + B1 +
    [[230, 380, 62, J1, A], [970, 820, -62, J2, B]].map(([x, x2, r, , c]) => fly(S, [[0, x, 690], [.5, x2, 440, r], [1.5, x2, 440, r], [1.95, x, 690], [5, x, 690]], at(0, 0, 1.7, jar(c)))).join('') + S.mv([[0, 600, 330, .2, 0], [2, 600, 330, .2, 0], [2.25, 600, 330, 2.1, 1], [2.4, 600, 330, 1.85, 1], [5, 600, 330, 1.85, 1]], blob(m)) + tw(S, [[420, 250, 26], [790, 260, 26], [600, 170, 22]], 2.3));
}
/* ---------- real, or funny: a thing in its own colour and in another ---------- */
const sky = rc(0, 0, 1200, 750, 0, '#c8ecff'), sky2 = rc(0, 0, 1200, 750, 0, '#a9dcff'), grass = p('M0 560Q300 520 640 552T1200 540V750H0Z', '#8fd070'), tblB = rc(0, 0, 1200, 750, 0, '#fff0d6') + p('M0 520H1200V750H0Z', '#e0b07a') + rc(0, 508, 1200, 24, 0, '#c98d5a'), plate = at(600, 590, 1, el(0, 16, 330, 60, '#1c2b3a', 'opacity=".14"') + el(0, 0, 320, 62, '#fff', 'stroke="#d5dee6" stroke-width="6"') + el(0, -4, 220, 36, '#eef3f7'));
const cloudy = [[230, 130, 1.4], [980, 110, 1.1]].map(([x, y, z]) => at(x, y, z, el(0, 0, 56, 30, '#fff') + el(-42, 10, 34, 22, '#fff') + el(44, 10, 40, 22, '#fff'))).join('');
const FUN = {
  banana: [tblB + plate, C.b, '#ffd93b', c => at(600, 440, 1, p('M-250-90Q-190 110 40 120 220 110 262-60L228-84Q160 20 30 20-120 10-206-130Z', c, edge(c, 8)) + p('M262-60L228-84 238-124 262-120Z', mix(c, -.45)) + ln('M-196-60Q-120 60 40 70 160 60 214-30', mix(c, -.12), 8))],
  sun: [sky + grass, C.g, '#ffcf33', (c, S) => at(600, 330, 1, S.g(S.spin(24), [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `<g transform="rotate(${a})">${p('M168-20L238 0 168 20Z', c)}</g>`).join('')) + el(0, 0, 148, 148, c, edge(c, 8)) + el(-46, -10, 12, 16, INK) + el(46, -10, 12, 16, INK) + ln('M-46 42Q0 84 46 42', INK, 11))],
  berry: [tblB + plate, C.b, '#ee4438', c => at(600, 430, 4, berry(c))],
  elephant: [sky + grass, C.k, '#a3b0bd', (c, S) => at(560, 690, 1, el(20, 4, 300, 22, '#1c2b3a', 'opacity=".16"') + rc(-150, -150, 84, 150, 26, mix(c, -.14)) + rc(110, -150, 84, 150, 26, mix(c, -.14)) + el(20, -230, 230, 160, c) + rc(-90, -160, 88, 160, 26, c) + rc(50, -160, 88, 160, 26, c) + [-90, 50].map(x => ln(`M${x + 18}-10H${x + 26}M${x + 42}-10H${x + 50}M${x + 64}-10H${x + 70}`, '#fff', 9)).join('') + ln('M-206-270Q-250-220-236-170', c, 14) + S.g('', S.g(S.spin(1.4, 'transform:rotate(-5deg)', 'transform:rotate(3deg)', 'alternate'), ln('M70-10Q130 60 116 150 108 200 160 206', c, 56) + ln('M100 60H132M106 104H138', mix(c, -.12), 6)), 'translate(230 -310)') + el(250, -330, 112, 106, c) + el(176, -330, 72, 96, mix(c, -.12)) + el(176, -330, 46, 66, mix(c, .25)) + el(284, -350, 9, 12, '#2c2320') + el(287, -354, 3, 4, '#fff'))],
  leaf: [sky + grass, C.p, '#4fb548', c => at(600, 700, 1, sh(120, 14) + rc(-34, -250, 68, 256, 14, '#9a6a44') + el(0, -400, 210, 170, c) + el(-150, -320, 120, 104, c) + el(150, -320, 120, 104, mix(c, -.07)) + [[-60, -470], [40, -420], [-130, -340], [120, -340], [0, -330]].map(a => el(a[0], a[1], 40, 26, mix(c, .22), 'opacity=".7"')).join(''))],
  cucumber: [tblB + plate, C.r, '#5aac4c', c => at(600, 460, 1, `<g transform="rotate(-6)">${rc(-300, -62, 600, 124, 62, c, edge(c, 8))}${ln('M-230-24H210M-240 14H230', mix(c, .25), 9)}${el(-302, 0, 12, 14, '#8a7a3a')}</g>`)],
  snow: [sky2 + p('M0 540Q300 500 640 532T1200 520V750H0Z', '#eef6fb'), C.o, '#ffffff', c => at(600, 700, 1, sh(170, 16) + el(0, -130, 150, 138, c, 'stroke="#c9dbe6" stroke-width="6"') + el(0, -330, 104, 98, c, 'stroke="#c9dbe6" stroke-width="6"') + ln('M-130-190L-220-260M130-190L220-260', '#8d5b3a', 14) + el(-36, -350, 9, 11, INK) + el(36, -350, 9, 11, INK) + p('M-6-326L78-310-6-300Z', '#ff8a2b', 'stroke="#d96a10" stroke-width="4" stroke-linejoin="round"') + ln('M-34-284Q0-262 34-284', INK, 8) + el(0, -170, 10, 10, INK) + el(0, -120, 10, 10, INK) + rc(-80, -440, 160, 22, 8, INK) + rc(-54, -520, 108, 90, 10, INK) + rc(-54, -456, 108, 18, 0, C.r))],
  sea: [sky + el(1040, 110, 56, 56, '#ffd84f') + cloudy, C.r, '#2f9fe0', (c, S) => p('M0 400H1200V750H0Z', c) + [440, 520, 610].map((y, i) => sway(S, 2 + i * .4, 'transform:translateX(26px)', 'transform:translateX(-14px)', ln([-40, 200, 440, 680, 920, 1160].map(x => `M${x + i * 60} ${y}q40-24 80 0t80 0`).join(''), mix(c, .4), 10))).join('') + sway(S, 1.8, 'transform:translateY(-10px)', 'transform:none', at(600, 470, 1.5, p('M-90-40H90L62 14H-62Z', '#a8683f') + ln('M0-40V-180', '#7a4b3a', 9) + p('M10-176L92-56H10Z', '#fff') + p('M-10-160L-66-56H-10Z', '#ffd23f'))) + p('M0 660Q300 630 600 664T1200 650V750H0Z', '#f7dfae')]
};
for (const k in FUN) {
  const [bg, odd, real, f] = FUN[k];
  sc('c-' + k, 3, 1, S => bg + sway(S, 1.6, 'transform:translateY(-4px)', 'transform:none', f(real, S)));
  sc('c-' + k + '-x', 3, 1, S => bg + sway(S, 1.6, 'transform:translateY(-4px)', 'transform:none', f(odd, S)));
  once('c-' + k + '-go', 5, S => bg + f(real, S) + S.mv([[0, 0, 0, 1, 1], [.7, 0, 0, 1, 1], [1.6, 0, 0, 1, 0], [5, 0, 0, 1, 0]], f(odd, S)) + S.mv([[0, 1400, 300], [.3, 1400, 300], [.7, 900, 300], [1, 700, 480], [1.3, 500, 300], [1.6, 340, 480], [2.1, -260, 300], [5, -260, 300]], at(0, 0, 2.2, brush(real == '#ffffff' ? '#e6eef4' : real))) + tw(S, [[200, 260, 30], [1000, 250, 30], [240, 560, 22], [980, 520, 24]], 1.8));
}
/* ---------- shapes that build something. part: [shape or drawing, colour, size, x, y in the picture, x, y, turn when alone, turn in the picture] ---------- */
const R2 = (w, h, c) => rc(-w / 2, -h / 2, w, h, 6, c, edge(c)), TR = (w, h, c) => p(`M0 ${-h / 2}L${w / 2} ${h / 2}H${-w / 2}Z`, c, edge(c)), O = (r, c) => el(0, 0, r, r, c, edge(c));
const BLD = {
  house: [[R2(300, 300, '#ffc774'), 600, 520, 256, 500], [TR(400, 180, C.r), 600, 278, 590, 230], [R2(86, 170, C.n), 650, 582, 960, 500, 16], [O(44, '#7cc8f2'), 530, 480, 590, 560]],
  snow: [[O(140, '#fff'), 600, 560, 250, 480], [O(100, '#fff'), 600, 350, 610, 300], [O(72, '#fff'), 600, 200, 900, 560], [TR(40, 90, C.o), 646, 204, 980, 220, 20, 90], ''],
  fish: [[el(0, 0, 210, 130, C.o, edge(C.o)), 560, 400, 304, 480], [TR(190, 170, C.r), 800, 400, 660, 220, 0, -90], [TR(110, 90, C.y), 570, 270, 960, 260], [O(26, INK), 440, 370, 900, 540]],
  boat: [[p('M-230-60H230L150 60H-150Z', C.n, edge(C.n)), 600, 580, 324, 560], [R2(20, 320, '#7a4b3a'), 590, 370, 660, 320, 40], [TR(230, 250, C.y), 720, 360, 900, 520], [O(60, C.o), 260, 190, 240, 220]],
  train: [[R2(320, 150, C.b), 500, 500, 290, 280], [R2(190, 250, C.r), 760, 450, 960, 300], [O(56, INK) + O(24, '#fff'), 420, 610, 300, 570], [O(56, INK) + O(24, '#fff'), 760, 610, 560, 570], [R2(60, 110, C.y), 410, 370, 860, 580, 30]],
  ice: [[TR(200, 320, '#e8a85c'), 600, 530, 260, 440, 0, 180], [O(105, C.k), 600, 330, 640, 280], [O(85, '#8a5432'), 600, 200, 940, 460], [O(28, C.r), 600, 98, 640, 560]],
  rocket: [[R2(170, 300, '#e6edf3'), 600, 420, 270, 440], [TR(170, 150, C.r), 600, 196, 610, 240], [TR(110, 150, C.o), 488, 520, 560, 560, 30], [TR(110, 150, C.o), 712, 520, 780, 560, -30], [O(46, C.b), 600, 380, 980, 300]],
  cat: [[O(180, C.o), 600, 440, 280, 460], [TR(120, 130, C.o), 480, 280, 620, 220, 0, -20], [TR(120, 130, C.o), 720, 280, 800, 220, 0, 20], [O(20, INK), 535, 410, 660, 520], [O(20, INK), 665, 410, 780, 520], [TR(48, 38, C.k), 600, 470, 980, 420, 0, 180]],
  flower: [[R2(24, 280, C.g), 600, 580, 250, 420, 24], ...[0, 72, 144, 216, 288].map((a, i) => [O(62, C.k), 600 + 88 * Math.sin(a * Math.PI / 180) | 0, 300 - 88 * Math.cos(a * Math.PI / 180) | 0, 500 + (i % 3) * 170, i < 3 ? 220 : 400]), [O(56, C.y), 600, 300, 560, 590], [el(0, 0, 76, 34, C.g, edge(C.g)), 684, 600, 860, 590, -24]]
};
/* the small lines that finish it, once every part is in place */
const FIN = {
  snow: el(-22 + 600, 184, 7, 9, INK) + el(622, 184, 7, 9, INK) + ln('M572 236Q600 254 628 236', INK, 7) + el(600, 330, 9, 9, INK) + el(600, 380, 9, 9, INK), fish: ln('M400 430Q430 456 466 444', mix(C.o, -.4), 8), boat: ln('M180 666q40-24 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0', '#2f8fe8', 13), train: ln('M260 672H960', '#8d9aa8', 12) + el(410, 270, 26, 20, '#fff') + el(450, 226, 36, 26, '#fff'),
  house: '', ice: ln('M530 455L620 636M670 455L580 636', '#c98a3e', 6), rocket: p('M550 580Q600 720 650 580Z', C.y, edge(C.o, 8)), cat: ln('M600 492V516M600 516Q570 540 548 520M600 516Q630 540 652 520M500 470H400M500 496L410 520M700 470H800M700 496L790 520', INK, 7), flower: ''
};
const GRP = { train: [0, 1, 3, 4], flower: [0, 5, 6, 7], rocket: [0, 1, 3, 4], cat: [0, 2, 4, 5] }; /* the last part of every step, where a step brings more than one */
const BGB = { house: sky + grass, snow: sky2 + p('M0 600Q300 560 640 592T1200 580V750H0Z', '#eef6fb'), fish: rc(0, 0, 1200, 750, 0, '#9fdcf7') + p('M0 680Q300 650 640 676T1200 664V750H0Z', '#f7dfae') + ln('M130 690Q110 620 140 560M170 690Q190 640 164 600', '#5fbf57', 14), boat: sky + p('M0 610H1200V750H0Z', '#7cc8f2'), train: sky + grass, ice: rc(0, 0, 1200, 750, 0, '#fdeefb'), rocket: rc(0, 0, 1200, 750, 0, '#33407a') + [[120, 120], [260, 300], [180, 560], [980, 140], [1080, 380], [940, 600], [380, 90], [820, 80]].map(a => star(a[0], a[1], 14, '#ffe08a')).join(''), cat: rc(0, 0, 1200, 750, 0, '#e2eefb'), flower: sky + grass };
const desk = rc(0, 0, 1200, 750, 0, '#f3e3cb') + rc(60, 50, 1080, 650, 26, '#e9f2fa', 'stroke="#e0cba8" stroke-width="8"');
for (const k in BLD) {
  const P = BLD[k].filter(Boolean), bg = BGB[k], end = GRP[k] || P.map((_, i) => i), set = a => `<g transform="translate(${a[1]} ${a[2]}) rotate(${a[6] || 0})">${a[0]}</g>`, body = P.map(set).join('');
  sc('b-' + k + '-ask', 3, 1, S => desk + P.map((a, i) => `<g transform="translate(${a[3]} ${a[4]}) rotate(${a[5] || 0})">${sway(S, 1.2 + i * .13, 'transform:translateY(-7px)', 'transform:none', a[0])}</g>`).join(''));
  once('b-' + k + '-go', 5, S => desk + S.vis(1.3, 99, bg, .35) + P.map((a, i) => fly(S, [[0, a[3], a[4], a[5] || 0], [.25 + i * .12, a[3], a[4], a[5] || 0], [.95 + i * .16, a[1], a[2], a[6] || 0], [5, a[1], a[2], a[6] || 0]], a[0])).join('') + S.vis(2, 99, FIN[k] || '', .3) + tw(S, [[180, 200, 28], [1020, 200, 28], [160, 480, 22], [1040, 480, 24]], 2.1));
  end.forEach((e, i) => sc('b-' + k + (i + 1), 3.4, 1.7, S => { const b0 = i ? end[i - 1] + 1 : 0; return bg + P.slice(0, b0).map(set).join('') + S.mv([[0, 0, -46, 1, 0], [.3, 0, -46, 1, 1], [.75, 0, 0, 1, 1], [.85, 0, -8, 1, 1], [.95, 0, 0, 1, 1], [3.2, 0, 0, 1, 1], [3.38, 0, 0, 1, 0], [3.4, 0, -46, 1, 0]], P.slice(b0, e + 1).map(set).join('')) + (i == end.length - 1 ? S.mv([[0, 0, 0, 1, 0], [1, 0, 0, 1, 0], [1.2, 0, 0, 1, 1], [3.2, 0, 0, 1, 1], [3.38, 0, 0, 1, 0]], FIN[k] || '') : ''); }));
}
/* ---------- the shapes themselves. Every side lights up and gets its number, and a ball runs around a shape with no corners ---------- */
const SH = { circle: C.r, square: C.b, triangle: C.g, rect: C.o, star: C.y, heart: C.k, oval: C.p, rhombus: '#26b3b3', hexagon: '#8a6be8' }, num = (n, x, y) => at(x, y, 1, el(0, 0, 34, 34, INK) + `<text y="15" font-family="Arial,sans-serif" font-weight="700" font-size="42" text-anchor="middle" fill="#fff">${n}</text>`);
for (const k in SH) {
  const c = SH[k], P = PT[k] && PT[k](k == 'rect' ? 200 : 235), n = P ? P.length : 0, T = n ? 1.2 + n * .6 + 2 : 4;
  sc('s-' + k, T, n ? T - 1 : 1, S => rc(0, 0, 1200, 750, 0, mix(c, .78)) + el(600, 660, 250, 22, '#1c2b3a', 'opacity=".12"') + at(600, 375, 1, shp(k, k == 'rect' ? 200 : k == 'oval' ? 220 : 235, c, 12) + (n ? P.map((a, i) => { const b = P[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], cy = k == 'triangle' ? 50 : 0, d = Math.hypot(m[0], m[1] - cy), t = .6 + i * .6; return S.mv([[0, 0, 0, 1, 0], [t, 0, 0, 1, 0], [t + .2, 0, 0, 1, 1], [T - .3, 0, 0, 1, 1], [T - .02, 0, 0, 1, 0], [T, 0, 0, 1, 0]], ln(`M${a.map(K.f1).join(' ')}L${b.map(K.f1).join(' ')}`, INK, 16) + num(i + 1, m[0] + m[0] / d * 58, m[1] + (m[1] - cy) / d * 58)); }).join('') : k == 'circle' ? S.g(S.spin(4), el(235, 0, 26, 26, '#fff', `stroke="${INK}" stroke-width="7"`)) : sway(S, 1, 'transform:scale(1.03)', 'transform:none', shp(k, k == 'oval' ? 220 : 235, c, 12)))));
  /* the same card without numbers, for games that ask for the name or for the number of sides */
  if (n) sc('s-' + k + '0', 4, 1, S => rc(0, 0, 1200, 750, 0, mix(c, .78)) + el(600, 660, 250, 22, '#1c2b3a', 'opacity=".12"') + at(600, 375, 1, sway(S, 1, 'transform:scale(1.03)', 'transform:none', shp(k, k == 'rect' ? 200 : 235, c, 12))));
}
/* ---------- the rainbow, one colour after the other, and one colour from light to dark ---------- */
const BOW = [C.r, C.o, C.y, C.g, C.b, C.p];
BOW.forEach((_, i) => sc('r' + (i + 1), 3.4, 2, S => sky + cloudy + p('M0 640Q300 600 640 630T1200 620V750H0Z', '#8fd070') + BOW.slice(0, i + 1).map((c, j) => { const r = 440 - j * 50, d = `M${600 - r} 660A${r} ${r} 0 0 1 ${600 + r} 660`, L = Math.PI * r | 0; return j < i ? ln(d, c, 52).replace(/round"/, 'butt"') : `<g>${ln(d, c, 52, `stroke-dasharray="${L} ${L + 60}" class="${S.a([[0, `stroke-dashoffset:${L};opacity:1`], [.2, `stroke-dashoffset:${L};opacity:1`], [1.4, 'stroke-dashoffset:0;opacity:1'], [3.1, 'stroke-dashoffset:0;opacity:1'], [3.35, 'stroke-dashoffset:0;opacity:0'], [3.4, `stroke-dashoffset:${L};opacity:0`]], 'ease-in-out')}"`).replace(/round"/, 'butt"')}</g>`; }).join('') + [[170, 690], [1030, 690]].map(a => at(a[0], a[1], 1.5, el(0, 0, 90, 44, '#fff') + el(-60, 14, 50, 32, '#fff') + el(62, 14, 56, 32, '#fff'))).join('')));
['#d6ebff', '#9ccdf7', '#4fa3ee', '#1f6fc4', '#123f7d'].forEach((c, i) => sc('d' + (i + 1), 3, 1, S => rc(0, 0, 1200, 750, 0, '#fff7e6') + el(600, 640, 210, 24, '#1c2b3a', 'opacity=".12"') + sway(S, 1.4, 'transform:translateY(-8px)', 'transform:none', at(600, 390, 1, p('M0-270Q190-30 190 80A190 180 0 0 1-190 80Q-190-30 0-270Z', c, edge(c, 9)) + p('M-120 80Q-116 160-40 190', 'none', 'stroke="#fff" stroke-width="20" stroke-linecap="round" opacity=".6"')))));
/* ---------- big pictures that stand still, to look for shapes and colours in. The places are in b-hue-town and b-hue-kids (m/hue.js) ---------- */
const still = f => S => { S.a = () => ''; S.spin = () => ''; return f(S); };
sc('town', 6, 0, still(S => sky + at(330, 150, 1, el(0, 0, 60, 32, '#fff') + el(-46, 10, 36, 24, '#fff') + el(48, 10, 42, 24, '#fff')) + el(1080, 110, 60, 60, '#ffd84f', edge('#ffd84f', 7)) + grass + p('M0 650H1200V750H0Z', '#c9d0d8') + ln('M60 700H200M300 700H440M780 700H900M1020 700H1160', '#fff', 11) +
  rc(90, 330, 260, 300, 6, '#ffd9a0') + p('M60 336L220 190 380 336Z', C.r, edge(C.r)) + rc(180, 490, 84, 140, 4, C.n, edge(C.n)) + el(248, 566, 6, 6, C.y) + rc(120, 370, 74, 74, 4, '#7cc8f2', edge('#7cc8f2')) + rc(250, 370, 74, 74, 4, '#7cc8f2', edge('#7cc8f2')) +
  rc(470, 220, 190, 410, 6, '#cfd8f5') + el(565, 310, 62, 62, '#fff', `stroke="${INK}" stroke-width="10"`) + ln('M565 310V268M565 310L592 326', INK, 9) + rc(520, 430, 90, 60, 4, '#8fd070', edge('#8fd070')) + rc(520, 530, 90, 100, 4, C.p, edge(C.p)) +
  at(800, 640, 1, rc(-13, -120, 26, 122, 6, C.n) + p('M0-330L92-190H-92Z', C.g, edge(C.g)) + p('M0-250L110-100H-110Z', C.g, edge(C.g)) + star(0, -334, 34, C.y).replace('/>', edge(C.y, 5) + '/>')) +
  at(960, 250, 1, ln('M0 92q22 22 0 44t0 44', '#8d9aa8', 4) + p(path(PT.rhombus(84)), C.o, edge(C.o)) + ln('M0-88V88M-64 0H64', mix(C.o, -.2), 5)) + `<g transform="translate(1020 712)">${front(S, 'tal', { L: [-14, 72], R: [40, -30, 44, 6], mood: 'happy' })}</g>` + at(690, 716, .62, K.car(S, C.r, { turn: 0 })) + at(1118, 400, 1, ln('M0 54Q-6 90-31 122', '#8d9aa8', 4) + shp('heart', 56, C.k, 6))));
sc('kids', 6, 0, still(S => room({ wall: '#fff0d6', win: 0, rug: '#d9ecff' }) + pic(70, 80, at(0, 0, 1, shp('star', 42, C.y, 5))) + pic(950, 80, at(0, 0, 1, shp('heart', 38, C.k, 5))) + rc(330, 120, 540, 22, 6, '#c98d5a') + [[390, C.g], [500, C.r], [720, C.b], [820, C.y]].map(a => at(a[0], 120, .8, jar(a[1]))).join('') + at(610, 118, .8, teddy()) +
  [['adam', 130, C.r, 'happy'], ['noa', 350, C.b, 'happy'], ['omer', 590, C.y, 'happy'], ['maya', 830, C.g, 'happy'], ['tal', 1060, C.p, 'happy']].map(([k, x, t, mood], i) => at(x, 690, 1.35, front(S, k, { mood, w: { t }, ...(i == 1 ? { R: [44, -50, 46, -8] } : i == 3 ? { L: [-44, -50, -46, -8] } : {}) }))).join('') + at(240, 726, 1, at(0, -34, 1, el(0, 0, 34, 34, C.r, edge(C.r, 5)))) + at(945, 726, 1, at(0, -34, 1, el(0, 0, 34, 34, C.b, edge(C.b, 5)))) + at(470, 730, .7, cube(C.g)) + at(715, 730, .7, cube(C.o))));
