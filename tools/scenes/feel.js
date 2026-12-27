/* feelings and friends (m/feel.js). Every situation is one place and the same children, drawn four times:
     feel-<key>       what the child does, not as it should be
     feel-<key>-hit   how the friend feels because of it
     feel-<key>-stop  the gentler ending: an adult stops it in time
     feel-<key>-ok    the right way, in the same place
     feel-<key>-ask   (some of them) before anything was done: what shall we do?
   Then the faces (f-), what makes us feel (w-, and w-..-ask from behind, so that the face does not tell), steps (a calm down, m make up, j join a game, c comfort) and one big yard.
   Calm on purpose: nobody is frightening, and a blow is only a star */
const K = require('./kit.js'), { Sc, el, rc, p, ln, front, side, mix, WHO, star, ball, tree } = K;
const { at, INK, room, classR, park, sh, table, chair, sofa, balloon, book, q, heart, say, joy, dog, sitF, drops2, wave, boxB, boxF, easel } = require('./lang.js').kit;
const out = {}, sc = (n, T, t0, f) => { const S = new Sc(T, t0); out['feel-' + n] = S.svg(f(S)); }, once = (n, T, f) => { const S = new Sc(T, 0, 1); out['feel-' + n] = S.svg(f(S)); };
/* ---------- people: they blink and breathe (as in safe.js) ---------- */
const own = (S, n, sec, k) => { S.own = S.own || {}; if (!S.own[n]) { const id = S.own[n] = 'a' + S.n++; S.css.push(`@keyframes ${id}{${k}}.${id}{animation:${id} ${sec}s ease-in-out infinite;transform-box:${n[0] == 'b' ? 'fill-box;transform-origin:center' : 'view-box'}}`); } return S.own[n]; };
const blk = S => { S.bk = (S.bk || 0) + 1; const i = S.bk % 3, t = [27, 68, 45][i]; return own(S, 'b' + i, [3.7, 4.6, 5.3][i], `0%,100%,${t}%,${t + 3}%{transform:none}${t + 1.5}%{transform:scaleY(.08)}`); };
const br = (S, o, b) => o.walk ? b : `<g class="${own(S, 'r', 3.2, '0%,100%{transform:none}50%{transform:scaleY(1.011)}')}">${b}</g>`;
const Y0 = 712, BIG = 1.42;
/* a child who looks at us, a child from the side, a child who sits. All stand on the floor at x */
const F = (S, k, o, x, z = 1.5, y = Y0) => at(x, y, z, br(S, o, front(S, k, { blink: o.back ? '' : blk(S), ...o })));
const Z = (S, k, o, x, flip, z = 1.5, y = Y0) => at(x, y, z, br(S, o, side(S, k, { blink: blk(S), ...o })), flip);
const N = (S, k, o, x, z = 1.5, y = Y0) => at(x, y, z, sh(60) + br(S, o, sitF(S, k, { blink: blk(S), ...o })));
/* on the floor, legs forward */
const G0 = (S, k, o, x, z = 1.5, y = Y0) => { const w = WHO[k]; return at(x, y, z, el(0, 0, 78, 13, '#1c2b3a', 'opacity=".16"') + `<g transform="translate(0 62)">${br(S, o, front(S, k, { sit: 1, noShadow: 1, blink: blk(S), L: [-12, 62, -26, 30], R: [12, 62, 26, 30], ...o }))}</g>` + ln('M-17-28Q-34-18-40-14M17-28Q34-18 40-14', w.b, 30) + p('M-62-2v-16q0-15 16-15t16 15v16q0 5-5 5h-22q-5 0-5-5ZM30-2v-16q0-15 16-15t16 15v16q0 5-5 5h-22q-5 0-5-5Z', w.sh, `stroke="${mix(w.sh, -.25)}" stroke-width="2"`)); };
const seen = (S, a, b, body) => S.vis(a < 0 ? a : a - .01, b, body, .01), turn = (S, t, A, B) => seen(S, -1, t, A) + seen(S, t + .01, 99, B);
/* the same child changes the pose with a small jump. A and B are drawn at 0,0 */
const hop = (S, t, x0, x1, A, B, h = 16, y = Y0) => S.mv([[0, x0, y], [t, x0, y], [t + .13, (x0 + x1) / 2, y - h], [t + .3, x1, y], [5, x1, y]], turn(S, t, A, B));
const A0 = (S, k, o, z = 1.5) => at(0, 0, z, br(S, o, front(S, k, { blink: blk(S), ...o }))), B0 = (S, k, o, flip, z = 1.5) => at(0, 0, z, br(S, o, side(S, k, { blink: blk(S), ...o })), flip);
const fly = (S, k, body, ease = 'ease-in') => S.g(S.a(k.map(([t, x, y, a = 0]) => [t, `transform:translate(${x}px,${y}px) rotate(${a}deg)`]), ease), body);
/* walks in from x0 to x1 (flip when it is to the left), then stands */
const come = (S, k, x0, x1, a, b, o = {}, stand = o, z = 1.5, y = Y0) => { const f = x1 < x0 ? -1 : 1; return S.mv([[0, x0, y, z], [a, x0, y, z], [b, x1, y, z], [S.T, x1, y, z]], `<g transform="scale(${f} 1)">${turn(S, b, side(S, k, { ...o, walk: [[a, b]], blink: blk(S) }), br(S, {}, side(S, k, { ...stand, blink: blk(S) })))}</g>`); };
/* tears of a child who stands at x and looks at us */
const tears = (S, x, z = 1.5, y = Y0) => drops2(S, x - 23, y - 203 * z);
const blowStar = (S, x, y, a = 0, z = 1) => S.vis(a, 99, at(x, y, z, S.g(S.spin(.7, 'transform:scale(1.18)', 'transform:none', 'alternate'), p('M0-30L8-10 28-16 14 2 26 20 6 14-4 32-10 12-30 14-16 0-26-18-8-12Z', '#ff6b5e'))));
const stopS = (x, y, z = 1) => at(x, y, z, p('M-32-76H32L76-32V32L32 76H-32L-76 32V-32Z', '#fff') + p('M-32-76H32L76-32V32L32 76H-32L-76 32V-32Z', '#e23b32', 'transform="scale(.88)"') + p('M-26 34V-14q0-9 8-9t8 9v-20q0-9 8-9t8 9v18-22q0-9 8-9t8 9v26l0-10q0-9 8-9t8 9v30q0 30-32 30-22 0-32-18Z', '#fff', 'transform="translate(-2 6)"'));
const adult = (S, who, from, to, flip, w) => S.mv([[0, from, Y0, BIG], [1.3, to, Y0, BIG], [5, to, Y0, BIG]], `<g transform="scale(${flip ? -1 : 1} 1)">${side(S, who, { mood: 'calm', walk: [[0, 1.3]], near: [84, -16, 46, 16], w, blink: blk(S) })}</g>`) + (x => S.mv([[0, x, 170, .2, 0], [1.2, x, 170, .2, 0], [1.4, x, 170, 1.1, 1], [1.56, x, 170, .95, 1], [5, x, 170, .95, 1]], stopS(0, 0)))(to + (flip ? -150 : 150));
/* ---------- things ---------- */
const beat = (S, x, y, b, z = 1, sec = 1) => at(x, y, z, S.g(S.spin(sec, 'transform:scale(1.14)', 'transform:none', 'alternate'), b)), sway = (S, sec, a, b, body) => S.g(S.spin(sec, 'transform:' + a, 'transform:' + b, 'alternate'), body);
const love = (S, x, y, z = 1, c = '#ff5f8f') => beat(S, x, y, heart(c), z);
const block = c => rc(-34, -68, 68, 68, 10, c) + rc(-24, -58, 48, 48, 7, mix(c, .25));
const COL = ['#ff5a4f', '#ffc12e', '#1cb0f6', '#35b77c', '#9b6bec'], tower = (n, x = 0, y = 0) => Array.from({ length: n }, (_, i) => `<g transform="translate(${x + (i % 2 ? 5 : -5)} ${y - i * 68})">${block(COL[i])}</g>`).join('');
const truck = sh(74, 8) + rc(-70, -50, 88, 34, 8, '#ffc12e') + p('M20-70H46L70-42V-16H20Z', '#ff5a4f') + p('M28-62H43L58-42H28Z', '#cdeeff') + [-42, 40].map(x => el(x, -14, 17, 17, INK) + el(x, -14, 7, 7, '#fff')).join('');
const cake = z => at(0, 0, z, rc(-60, -56, 120, 56, 12, '#ffd9a0') + p('M-60-40Q-46-24-30-40-14-24 0-40 14-24 30-40 46-24 60-40V-58Q60-68 48-68H-48Q-60-68-60-58Z', '#ff8fb0') + rc(-5, -96, 10, 30, 3, '#1cb0f6') + p('M0-122Q14-104 0-96-14-104 0-122Z', '#ffb52e'));
const gift = (z = 1, c = '#9b6bec') => at(0, 0, z, rc(-46, -72, 92, 72, 8, c) + rc(-52, -86, 104, 24, 7, mix(c, .18)) + rc(-9, -86, 18, 86, 0, '#ffd84f') + p('M0-86C-44-88-44-126-18-120-6-116 0-100 0-86 0-100 6-116 18-120 44-126 44-88 0-86Z', '#ffd84f'));
const paper = (b, z = 1) => at(0, 0, z, rc(-62, -46, 124, 92, 6, '#fff', 'stroke="#d5dee6" stroke-width="4"') + b), HOUSE = rc(-26, -6, 52, 38, 3, '#ffc12e') + p('M-36-4L0-34 36-4Z', '#ff5a4f') + rc(-7, 8, 14, 24, 2, '#8a4b24') + el(44, -30, 9, 9, '#ffb52e');
const pencil = (c, r) => `<g transform="rotate(${r})">${rc(-32, -6, 52, 12, 2, c)}${p('M20-6L38 0 20 6Z', '#ffe0b8')}${p('M31-2.500L38 0 31 2.500Z', INK)}${rc(-40, -6, 10, 12, 3, '#ff8fb0')}</g>`;
const PENS = [[-90, 4, 14, 0], [-34, 16, -22, 1], [22, 0, 40, 2], [78, 14, -8, 3], [120, 2, 62, 4]], pens = PENS.map(([x, y, r, c]) => `<g transform="translate(${x} ${y})">${pencil(COL[c], r)}</g>`).join('');
const pcup = rc(-26, -60, 52, 60, 8, '#4aa8f0') + rc(-30, -64, 60, 12, 5, '#2f86cc');
const plaster = (x, y) => `<g transform="translate(${x} ${y}) rotate(-20)">${rc(-20, -8, 40, 16, 8, '#ffd9b0', 'stroke="#e0a878" stroke-width="3"')}</g>`;
/* sits after a fall, with a plaster on the knee */
const fell = (S, k, x) => G0(S, k, { mood: 'sad' }, x) + drops2(S, x - 23, 501) + plaster(x + 36, 674);
/* a bubble with crossed marks: words that hurt */
const badW = (x, y, d) => say(x, y, 230, 140, ln('M-74-8L-52-34-34-2-12-34 6-2 26-34 44-4 70-28', '#e23b32', 12) + ln('M-60 34H-20M6 34H56', '#e23b32', 12), d);
const talk = (x, y, d, b, w = 200, h = 150) => say(x, y, w, h, b, d);
const LOL = S => S.g(S.spin(.3, 'transform:rotate(7deg)', 'transform:rotate(-7deg)', 'alternate'), el(0, 0, 54, 54, '#ffcf3a') + ln('M-32-10L-16-18-32-26M32-10L16-18 32-26', INK, 6) + p('M-32 4H32Q30 40 0 40-30 40-32 4Z', '#8a2f3a') + p('M-28 4H28V14H-28Z', '#fff'));
const LINES = ln('M-62-22H62M-62 10H26', '#2473c8', 13);
/* the slide of the yard: the ladder on the left, down to the right */
const SLIDE = ln('M330 700V330M430 700V330M330 400H430M330 470H430M330 540H430M330 610H430M330 680H430', '#8d9aa8', 13) + rc(312, 316, 150, 20, 8, '#ff8a4c') + p('M450 318L500 318 780 660 850 672V700H770L450 352Z', '#ffc12e') + ln('M450 318H500L780 660 850 672', '#e8a01e', 9);
const RUG = c => home({ rug: c }), home = (o = {}) => room({ wall: '#fff0d6', rug: '#9fd6c9', win: 60, ...o }), CLS = (b = '') => classR('') + b;
const Q = (S, x, y) => beat(S, x, y, el(0, 0, 58, 66, '#fff') + q(), 1, 1.1);
const think = (S, k, x, look = .8) => F(S, k, { mood: 'calm', look, L: [-16, 78], R: [14, 26, 22, -12] }, x) + Q(S, x + (look > 0 ? 130 : -130), 240);
const steam = (S, x, y) => [-1, 1].map(s => at(x + s * 88, y, 1, sway(S, .5, `translate(${s * 12}px,-10px)`, 'none', ln(`M0 0q${s * 14}-12 ${s * 30}-6M${s * 2}-26q${s * 14}-14 ${s * 28}-12`, '#ff8a6b', 9)))).join('');
const red = (x, y, z = 1.5) => at(x, y, z, el(-24, -202, 15, 10, '#ff4b3e', 'opacity=".5"') + el(24, -202, 15, 10, '#ff4b3e', 'opacity=".5"'));
const D = (key, o) => {
  const bg = m => S => o.bg(S, m) ;
  sc(key, o.T || 3, o.t ?? 1, S => bg('')(S) + o.bad(S));
  once(key + '-hit', 5, S => bg('hit')(S) + o.hit(S));
  once(key + '-stop', 5, S => bg('stop')(S) + o.stop(S));
  if (o.ask) sc(key + '-ask', 3, 1, S => bg('ask')(S) + o.ask(S));
  (o.once ? (n, T, t, f) => once(n, 5, f) : sc)(key + '-ok', o.To || 3, o.to ?? 1, S => bg('ok')(S) + o.ok(S));
};
const UP = { L: [-46, -48, -44, -6], R: [46, -48, 44, -6] }, OPEN = { L: [-46, 40, -34, 26], R: [46, 40, 34, 26] }, FIST = { L: [-32, 56, -40, 30], R: [32, 56, 40, 30] }, SHY = { L: [22, 58, -16, 40], R: [-22, 58, 16, 40] };

const SOFA = () => home({ win: 0, rug: '#d7c4f7' }) + rc(110, 90, 200, 170, 12, '#c98d5a') + rc(124, 104, 172, 142, 6, '#fff') + at(210, 180, .95, HOUSE) + at(860, 706, 1.05, sofa('#8fb6ff'));
/* walks past, right to left, and does not stop */
const past = (S, k, y = 730) => S.mv([[0, 1330, y, 1.5], [S.T, -130, y, 1.5]], `<g transform="scale(-1 1)">${side(S, k, { mood: 'calm', walk: [[0, S.T]], blink: blk(S) })}</g>`);
/* ---------- playing together ---------- */
/* a truck: snatching, or asking */
D('grab', {
  bg: () => RUG('#ffd9a0'),
  ask: S => G0(S, 'noa', { mood: 'happy', look: -.5 }, 820) + at(640, 716, 1.35, truck) + think(S, 'omer', 330),
  bad: S => Z(S, 'omer', { mood: 'angry', near: [70, 8, 44, 30], far: [66, 0, 40, 22] }, 420) + Z(S, 'noa', { mood: 'wow', near: [70, 8, 44, 30] }, 820, 1) + S.mv([[0, 612, 470], [.75, 598, 466], [1.5, 612, 470], [2.25, 598, 466], [3, 612, 470]], at(0, 0, 1.3, truck.replace(/^<ellipse[^>]*>/, ''))),
  hit: S => S.mv([[0, 420, Y0], [.3, 420, Y0], [1.2, 240, Y0], [5, 240, Y0]], turn(S, .3, B0(S, 'omer', { mood: 'angry', near: [70, 8, 44, 30] }), `<g transform="scale(-1 1)">${at(0, 0, 1.5, side(S, 'omer', { mood: 'calm', near: [52, 56, 36, 40], walk: [[.3, 1.2]], blink: blk(S) }))}</g>`)) + S.mv([[0, 612, 470], [.45, 420, 560], [1.2, 150, 566], [5, 150, 566]], at(0, 0, 1.3, truck.replace(/^<ellipse[^>]*>/, ''))) + hop(S, .5, 820, 830, B0(S, 'noa', { mood: 'wow', near: [70, 8, 44, 30] }, 1), A0(S, 'noa', { mood: 'sad', ...SHY })) + S.vis(.9, 99, tears(S, 830)),
  stop: S => turn(S, 1.2, Z(S, 'omer', { mood: 'angry', near: [62, 14, 40, 30] }, 400), Z(S, 'omer', { mood: 'calm' }, 400)) + Z(S, 'noa', { mood: 'calm', near: [56, 10, 40, 30] }, 780, 1) + at(600, 480, 1.3, truck.replace(/^<ellipse[^>]*>/, '')) + adult(S, 'teacher', 1390, 1020, 1),
  To: 4, ok: S => G0(S, 'omer', { mood: 'happy', look: .6 }, 330) + G0(S, 'noa', { mood: 'happy', look: -.6 }, 870) + S.mv([[0, 500, 726, 1.35], [1.8, 700, 726, 1.35], [2, 700, 726, 1.35], [3.8, 500, 726, 1.35], [4, 500, 726, 1.35]], truck) + love(S, 600, 220, 1.2) + joy(S, -1, [[430, 170, '#ffc12e'], [770, 170, '#35b77c']])
});
/* the line for the slide */
D('line', {
  bg: () => park({ trees: 0 }) + SLIDE,
  ask: S => Z(S, 'tal', { mood: 'happy', near: [30, -30, 34, 8] }, 276, 0, 1.4) + Z(S, 'adam', { mood: 'calm', near: [22, 26, 28, -12] }, 110, 0, 1.4) + Q(S, 190, 180),
  bad: S => Z(S, 'adam', { mood: 'angry', near: [72, -6, 46, 24], far: [68, 4, 44, 28] }, 110, 0, 1.4) + S.mv([[0, 262, Y0, 1.4], [.4, 276, Y0, 1.4], [.8, 262, Y0, 1.4], [1.9, 262, Y0, 1.4], [2.3, 276, Y0, 1.4], [3, 262, Y0, 1.4]], side(S, 'tal', { mood: 'wow', near: [30, -30, 34, 8], blink: blk(S) })),
  hit: S => S.mv([[0, 110, Y0, 1.4], [.6, 150, Y0, 1.4], [5, 150, Y0, 1.4]], side(S, 'adam', { mood: 'calm', walk: [[0, .6]], near: [40, 30, 34, 34], blink: blk(S) })) + turn(S, .7, S.mv([[0, 262, Y0, 1.4], [.7, 560, Y0 - 20, 1.4]], S.g(S.a([[0, 'transform:none'], [.3, 'transform:none'], [.7, 'transform:rotate(46deg)']]), side(S, 'tal', { mood: 'wow' }))), fell(S, 'tal', 960)) + blowStar(S, 1080, 560, .8),
  stop: S => Z(S, 'tal', { mood: 'calm', near: [30, -30, 34, 8] }, 276, 0, 1.4) + turn(S, 1.2, Z(S, 'adam', { mood: 'angry', near: [62, 0, 44, 24] }, 110, 0, 1.4), Z(S, 'adam', { mood: 'calm' }, 110, 0, 1.4)) + adult(S, 'teacher', 1390, 960, 1),
  once: 1, ok: S => S.mv([[0, 110, Y0, 1.4], [2, 110, Y0, 1.4], [2.6, 262, Y0, 1.4], [5, 262, Y0, 1.4]], side(S, 'adam', { mood: 'happy', near: [30, -10, 34, 20], walk: [[2, 2.6]], blink: blk(S) })) + turn(S, 1.9, S.mv([[0, 500, 402, 1.4], [.5, 500, 402, 1.4], [1.7, 785, 722, 1.4], [5, 785, 722, 1.4]], front(S, 'tal', { sit: 1, noShadow: 1, mood: 'happy', ...UP }) + [-14, 14].map(x => ln(`M${x}-74L${x + 44}-40`, WHO.tal.b, 28) + `<g transform="translate(${x + 54} -30) rotate(-36)">${p('M-15 8v-9q0-13 15-13t15 13v9q0 3-4 3h-22q-4 0-4-3Z', WHO.tal.sh)}</g>`).join('')), S.mv([[0, 860, Y0, 1.4], [1.9, 860, Y0, 1.4], [2.05, 900, Y0 - 26, 1.4], [2.25, 940, Y0, 1.4], [5, 940, Y0, 1.4]], br(S, {}, front(S, 'tal', { mood: 'happy', ...UP, blink: blk(S) })))) + S.vis(2, 99, joy(S, -1, [[800, 210, '#ff5a4f'], [1080, 330, '#35b77c']]))
});
/* a friend's tower */
D('tower', {
  bg: () => home({ rug: '#c9d9f7', win: 860 }),
  ask: S => tower(4, 640, 706) + G0(S, 'maya', { mood: 'happy', look: -.5 }, 880) + think(S, 'tal', 330),
  bad: S => S.g('', S.g(S.a([[0, 'transform:none'], [.8, 'transform:rotate(5deg)'], [1.5, 'transform:none'], [2.3, 'transform:rotate(5deg)'], [3, 'transform:none']], 'ease-in-out'), tower(4)), 'translate(640 706)') + Z(S, 'tal', { mood: 'angry', near: [78, -16, 48, 20], far: [74, 14, 44, 30] }, 470) + F(S, 'maya', { mood: 'wow', look: -.7, L: [-30, 30, -40, 20] }, 920),
  hit: S => [0, 1, 2, 3].map(i => fly(S, i ? [[0, 640 + (i % 2 ? 5 : -5), 706 - i * 68], [.3 + i * .05, 640 + (i % 2 ? 5 : -5), 706 - i * 68], [.75 + i * .1, 640 + [0, 90, -60, 190][i], [0, 706, 716, 712][i], [0, 90, 180, 95][i] ? [0, 8, -10, 14][i] : 0], [5, 640 + [0, 90, -60, 190][i], [0, 706, 716, 712][i], [0, 8, -10, 14][i]]] : [[0, 635, 706], [5, 635, 706]], block(COL[i]))).join('') + hop(S, .8, 470, 390, B0(S, 'tal', { mood: 'angry', near: [78, -16, 48, 20] }), A0(S, 'tal', { mood: 'calm', look: .6 })) + turn(S, .9, F(S, 'maya', { mood: 'wow', look: -.7, L: [-30, 30, -40, 20] }, 980), F(S, 'maya', { mood: 'sad', look: -.4, ...SHY }, 980)) + S.vis(1.2, 99, tears(S, 980)),
  stop: S => tower(4, 640, 706) + turn(S, 1.2, Z(S, 'tal', { mood: 'angry', near: [66, -10, 44, 22] }, 460), Z(S, 'tal', { mood: 'calm' }, 460)) + F(S, 'maya', { mood: 'calm', look: -.6 }, 900) + adult(S, 'teacher', -170, 180, 0),
  To: 4, to: 1, ok: S => tower(4, 640, 706) + S.mv([[0, 640, 392], [1.2, 640, 434], [2.8, 640, 434], [4, 640, 392]], block(COL[4])) + Z(S, 'tal', { mood: 'happy', near: [58, -24, 40, 14] }, 440) + F(S, 'maya', { mood: 'happy', ...UP }, 890) + joy(S, -1, [[320, 170, '#ffc12e'], [760, 180, '#ff5a4f']])
});
/* somebody stands alone */
D('alone', {
  bg: () => park(),
  ask: S => F(S, 'noa', { mood: 'sad', ...SHY }, 1000, 1.35) + think(S, 'omer', 420),
  bad: S => F(S, 'noa', { mood: 'sad', ...SHY }, 1000, 1.35) + Z(S, 'omer', { mood: 'happy', near: [56, 4, 40, 28] }, 220, 0, 1.45) + Z(S, 'maya', { mood: 'happy', near: [56, 4, 40, 28] }, 700, 1, 1.45) + S.mv([[0, 330, 470], [.75, 460, 360], [1.5, 590, 470], [2.25, 460, 360], [3, 330, 470]], ball(38)),
  hit: S => S.mv([[0, 1000, Y0, 1.35], [5, 1000, Y0, 1.35]], br(S, {}, front(S, 'noa', { mood: 'sad', blink: blk(S), ...SHY }))) + tears(S, 1000, 1.35) + Z(S, 'omer', { mood: 'happy', near: [56, 4, 40, 28] }, 200, 0, 1.45) + Z(S, 'maya', { mood: 'happy', near: [56, 4, 40, 28] }, 640, 1, 1.45) + S.mv([[0, 310, 470], [.75, 420, 360], [1.5, 530, 470], [2.25, 420, 360], [3, 310, 470], [3.75, 420, 360], [4.5, 530, 470], [5, 530, 470]], ball(38)) + S.vis(1, 99, at(860, 200, 1, sway(S, 1.4, 'translateY(-10px)', 'none', el(0, 0, 100, 62, '#fff') + el(-70, 84, 18, 12, '#fff', 'transform="translate(150 -4)"') + `<g transform="translate(0 6) scale(.55)">${heart('#c3ccd4')}${ln('M4-24L-10-4 10 6-2 28', '#fff', 8)}</g>`))),
  stop: S => F(S, 'noa', { mood: 'calm', look: -.5 }, 1040, 1.35) + Z(S, 'omer', { mood: 'calm' }, 420, 0, 1.45) + F(S, 'maya', { mood: 'calm', look: .5 }, 660, 1.45) + at(540, 690, 1, ball(38)) + adult(S, 'teacher', -170, 180, 0),
  To: 3, ok: S => F(S, 'noa', { mood: 'happy', L: [-46, 4, -40, 30] }, 960, 1.45) + F(S, 'omer', { mood: 'happy', R: [46, 4, 40, 30] }, 260, 1.45) + F(S, 'maya', { mood: 'happy', ...UP }, 610, 1.45) + S.mv([[0, 390, 480], [.75, 610, 220], [1.5, 830, 480], [2.25, 610, 220], [3, 390, 480]], ball(38)) + joy(S, -1, [[180, 260, '#ffc12e'], [1080, 200, '#ff5a4f']])
});
/* losing a game */
const TABLE = at(600, 712, 1.3, table(420, 170, '#c98d5a')), BOARD = rc(-120, -14, 240, 14, 5, '#fff', 'stroke="#d5dee6" stroke-width="4"') + ['#ff5a4f', '#ffc12e', '#1cb0f6', '#35b77c', '#9b6bec', '#ff8fb0'].map((c, i) => rc(-108 + i * 37, -20, 30, 8, 3, c)).join(''), DIE = rc(-20, -40, 40, 40, 9, '#fff', 'stroke="#c3ccd4" stroke-width="4"') + el(-9, -29, 4, 4, INK) + el(9, -11, 4, 4, INK) + el(0, -20, 4, 4, INK), CUPW = p('M-34-90H34V-60Q34-30 0-26-34-30-34-60Z', '#ffc12e') + ln('M-34-80Q-58-78-50-56-44-44-30-46M34-80Q58-78 50-56 44-44 30-46', '#ffc12e', 9) + rc(-6, -28, 12, 18, 0, '#e8a01e') + rc(-26, -12, 52, 12, 4, '#e8a01e') + star(0, -62, 16, '#fff');
D('lose', {
  bg: S => home({ win: 60, rug: 0, wall: '#e4e9ff' }),
  ask: S => F(S, 'maya', { mood: 'happy', ...UP }, 880) + TABLE + at(560, 490, 1.2, BOARD) + F(S, 'adam', { mood: 'sad' }, 220),
  bad: S => F(S, 'maya', { mood: 'wow', look: -.6 }, 960) + F(S, 'adam', { mood: 'angry', L: [-40, 30, -44, 20], R: [48, -30, 46, 0] }, 260) + red(260, Y0) + steam(S, 260, 380) + TABLE + S.mv([[0, 0, 0], [.7, 0, -16], [1.4, 0, 0], [2.1, 0, -16], [3, 0, 0]], `<g transform="translate(560 470) rotate(-10) scale(1.2)">${BOARD}</g>`) + S.mv([[0, 0, 0], [.7, 0, -40], [1.4, 0, 0], [2.1, 0, -40], [3, 0, 0]], at(720, 460, 1, DIE)),
  hit: S => TABLE + fly(S, [[0, 560, 490], [.2, 560, 490], [.55, 480, 380, -60], [1.1, 420, 700, -170], [1.25, 415, 690, -176], [1.4, 415, 700, -180], [5, 415, 700, -180]], at(0, 0, 1.2, BOARD)) + fly(S, [[0, 720, 490], [.25, 720, 490], [.6, 800, 380, 90], [1.15, 850, 706, 180], [5, 850, 706, 180]], `<g transform="translate(0 0)">${DIE.replace(/-40/g, '-20')}</g>`) + turn(S, .9, F(S, 'adam', { mood: 'angry', L: [-40, 30, -44, 20], R: [48, -30, 46, 0] }, 220), F(S, 'adam', { mood: 'sad', ...FIST }, 220)) + S.mv([[0, 960, Y0, 1.5], [1.6, 960, Y0, 1.5], [3, 1090, Y0, 1.5], [5, 1090, Y0, 1.5]], turn(S, 1.5, front(S, 'maya', { mood: 'wow', look: -.6, blink: blk(S) }), side(S, 'maya', { mood: 'sad', walk: [[1.6, 3]], blink: blk(S) }))),
  stop: S => F(S, 'maya', { mood: 'calm', look: -.5 }, 620, 1.5, 690) + TABLE.replace('translate(600 712)', 'translate(600 726)') + at(600, 504, 1.2, BOARD) + turn(S, 1.2, F(S, 'adam', { mood: 'angry', R: [48, -30, 46, 0] }, 260), F(S, 'adam', { mood: 'calm', look: .5 }, 260)) + adult(S, 'dad', 1390, 1050, 1),
  To: 3, ok: S => TABLE + at(600, 490, 1.2, BOARD) + Z(S, 'adam', { mood: 'happy', near: [74, -30, 50, 10] }, 440 - 60) + Z(S, 'maya', { mood: 'happy', near: [74, -30, 50, 10] }, 820, 1) + beat(S, 600, 420, star(0, 0, 24, '#ffc12e'), 1, .5) + beat(S, 600, 190, CUPW, 1.2) + joy(S, -1, [[400, 250, '#ffc12e'], [800, 250, '#ff8fb0']])
});
/* ---------- the body ---------- */
/* angry and hitting, or angry and saying so */
D('hit', {
  bg: () => park(),
  ask: S => F(S, 'maya', { mood: 'calm', look: -.6 }, 860) + F(S, 'omer', { mood: 'angry', ...FIST }, 420) + red(420, Y0) + steam(S, 420, 400) + Q(S, 640, 200),
  bad: S => S.g('', S.g(S.a([[0, 'transform:none'], [.7, 'transform:translateX(26px)'], [1.5, 'transform:none'], [2.2, 'transform:translateX(26px)'], [3, 'transform:none']], 'ease-in-out'), Z(S, 'omer', { mood: 'angry', near: [70, -58, 52, -6], far: [30, 40, 20, 40] }, 520))) + Z(S, 'maya', { mood: 'wow', near: [28, 10, 40, 34] }, 780, 1),
  hit: S => hop(S, .7, 520, 400, B0(S, 'omer', { mood: 'angry', near: [70, -58, 52, -6] }), A0(S, 'omer', { mood: 'sad', look: .6 }), 8) + hop(S, .5, 780, 880, B0(S, 'maya', { mood: 'wow', near: [28, 10, 40, 34] }, 1), A0(S, 'maya', { mood: 'sad', R: [-26, 34, 20, 40], L: [-14, 72] })) + blowStar(S, 830, 500, .75) + S.vis(.9, 99, tears(S, 880)),
  stop: S => turn(S, 1.2, Z(S, 'omer', { mood: 'angry', near: [70, -58, 52, -6] }, 560), Z(S, 'omer', { mood: 'calm' }, 560)) + Z(S, 'maya', { mood: 'calm' }, 900, 1) + adult(S, 'teacher', -170, 230, 0),
  ok: S => F(S, 'omer', { mood: 'angry', look: .5, L: [-14, 76], R: [-10, 30, 40, 40] }, 400) + F(S, 'maya', { mood: 'calm', look: -.6 }, 900) + talk(590, 170, -1, at(0, 4, .92, K.headF(WHO.omer, 'angry')), 190, 170)
});
/* a hug that was not asked for */
D('hug', {
  bg: () => CLS(),
  ask: S => F(S, 'adam', { mood: 'calm', look: -.5 }, 850) + think(S, 'noa', 360),
  bad: S => F(S, 'adam', { mood: 'sad', look: .7, L: [-10, 74], R: [30, 60, 34, 34] }, 640) + Z(S, 'noa', { mood: 'happy', near: [84, 8, 46, 14] }, 505) + S.g(S.spin(.5, 'transform:translateX(8px)', 'transform:none', 'alternate'), ln('M760 330l30-14M766 380h34M756 430l28 16', '#ff8a4c', 9)),
  hit: S => S.mv([[0, 640, Y0, 1.5], [.5, 640, Y0, 1.5], [1.7, 930, Y0, 1.5], [5, 930, Y0, 1.5]], seen(S, -1, .5, front(S, 'adam', { mood: 'sad', look: .7, L: [-10, 74], R: [30, 60, 34, 34] })) + seen(S, .51, 1.7, side(S, 'adam', { mood: 'sad', walk: [[.5, 1.7]] })) + seen(S, 1.71, 99, front(S, 'adam', { mood: 'sad', blink: blk(S), ...SHY }))) + hop(S, .7, 505, 400, B0(S, 'noa', { mood: 'happy', near: [78, 8, 46, 14] }), A0(S, 'noa', { mood: 'calm', look: .7 }), 8) + S.vis(2, 99, talk(700, 170, 1, ln('M-34-34L34 34M34-34L-34 34', '#e23b32', 15), 170, 140)),
  stop: S => F(S, 'adam', { mood: 'calm', look: -.5 }, 700) + turn(S, 1.2, Z(S, 'noa', { mood: 'happy', near: [66, 0, 42, 16] }, 520), Z(S, 'noa', { mood: 'calm' }, 480)) + adult(S, 'teacher', 1390, 1040, 1),
  To: 3, ok: S => Z(S, 'noa', { mood: 'happy', near: [70, -44, 50, 2] }, 465) + Z(S, 'adam', { mood: 'happy', near: [70, -44, 50, 2] }, 735, 1) + beat(S, 600, 400, star(0, 0, 34, '#ffc12e'), 1, .5) + talk(300, 150, 1, q(), 150, 130) + love(S, 900, 170, 1.1)
});
/* ---------- somebody feels bad ---------- */
D('sad', {
  bg: () => SOFA(),
  ask: S => N(S, 'tal', { mood: 'sad', ...SHY }, 860, 1.4, 700) + drops2(S, 837, 453) + think(S, 'noa', 360),
  T: 5, t: 3.2, bad: S => N(S, 'tal', { mood: 'sad', ...SHY }, 860, 1.4, 700) + drops2(S, 837, 453) + past(S, 'noa'),
  hit: S => N(S, 'tal', { mood: 'sad', L: [-10, 40, -34, 34], R: [10, 40, 34, 34] }, 860, 1.4, 700) + drops2(S, 837, 453) + S.mv([[0, 400, 730, 1.5], [1.8, -160, 730, 1.5], [5, -160, 730, 1.5]], `<g transform="scale(-1 1)">${side(S, 'noa', { mood: 'calm', walk: [[0, 1.8]] })}</g>`) + S.vis(1.8, 99, `<g transform="translate(600 240)">${sway(S, 1.4, 'translateY(-8px)', 'none', `<g transform="scale(1.5)">${heart('#b9c4cf')}${ln('M4-28L-12-6 10 6-2 32', '#fff0d6', 7)}</g>`)}</g>`),
  stop: S => N(S, 'tal', { mood: 'sad', ...SHY }, 860, 1.4, 700) + F(S, 'noa', { mood: 'calm', look: .7 }, 560, 1.5, 724) + adult(S, 'mom', -170, 230, 0),
  ok: S => N(S, 'tal', { mood: 'calm', look: -.6, ...SHY }, 960, 1.4, 700) + N(S, 'noa', { mood: 'calm', look: .8, R: [46, 24, 40, 14] }, 770, 1.4, 700) + love(S, 860, 190, 1.2) + talk(560, 230, 1, LINES, 200, 130)
});
D('laugh', {
  bg: () => park(),
  ask: S => fell(S, 'maya', 850) + think(S, 'adam', 380),
  bad: S => fell(S, 'maya', 850) + Z(S, 'adam', { mood: 'happy', near: [80, -10, 46, 6], far: [20, 30, 30, 40] }, 430) + talk(560, 190, -1, LOL(S), 180, 160),
  hit: S => fell(S, 'maya', 850) + S.vis(-1, 1.6, talk(560, 190, -1, LOL(S), 180, 160), .01) + turn(S, 1.6, Z(S, 'adam', { mood: 'happy', near: [80, -10, 46, 6] }, 430), F(S, 'adam', { mood: 'calm', look: .6 }, 400)) + S.vis(1, 99, `<g transform="translate(850 210)">${sway(S, 1.4, 'translateY(-8px)', 'none', `<g transform="scale(1.4)">${heart('#8fa3b3')}${ln('M4-28L-12-6 10 6-2 32', '#c8ecff', 7)}</g>`)}</g>`),
  stop: S => fell(S, 'maya', 680) + turn(S, 1.2, Z(S, 'adam', { mood: 'happy', near: [70, -6, 44, 10] }, 350), Z(S, 'adam', { mood: 'calm' }, 350)) + adult(S, 'teacher', 1390, 1000, 1),
  ok: S => Z(S, 'adam', { mood: 'calm', near: [74, 44, 46, 34] }, 484) + Z(S, 'maya', { mood: 'happy', near: [74, 44, 46, 34] }, 716, 1) + plaster(728, 640) + love(S, 600, 250, 1.2)
});
/* the pencils fell */
D('help', {
  bg: () => CLS(at(1040, 712, 1.1, table(260, 180))),
  ask: S => at(620, 698, 1.15, pens) + F(S, 'omer', { mood: 'sad', look: -.5, ...OPEN }, 850) + think(S, 'maya', 320),
  T: 5, t: 3.3, bad: S => at(720, 700, 1.1, pens) + F(S, 'omer', { mood: 'sad', look: -.6, ...OPEN }, 900, 1.45, 690) + past(S, 'maya'),
  hit: S => at(620, 698, 1.15, pens) + turn(S, 1.2, F(S, 'omer', { mood: 'wow', look: -.6, ...OPEN }, 860), F(S, 'omer', { mood: 'sad', look: -.3, ...SHY }, 860)) + S.vis(1.5, 99, tears(S, 860)) + S.mv([[0, 330, 730, 1.5], [1.6, -160, 730, 1.5], [5, -160, 730, 1.5]], `<g transform="scale(-1 1)">${side(S, 'maya', { mood: 'calm', walk: [[0, 1.6]] })}</g>`),
  stop: S => at(670, 698, 1.05, pens) + F(S, 'omer', { mood: 'calm', look: -.5 }, 910) + F(S, 'maya', { mood: 'calm', look: .5 }, 420) + adult(S, 'teacher', -170, 170, 0),
  To: 4, ok: S => at(600, 716, 1.2, pcup) + [0, 1, 2].map(i => `<g transform="translate(${584 + i * 16} 634) rotate(-90)">${pencil(COL[i], 0)}</g>`).join('') + at(600, 716, 1.2, pcup) + Z(S, 'maya', { mood: 'happy', near: [54, 62, 40, 42] }, 410) + Z(S, 'omer', { mood: 'happy', near: [54, 62, 40, 42] }, 790, 1) + S.mv([[0, 0, 0], [2, 0, -14], [4, 0, 0]], `<g transform="translate(500 576)">${pencil(COL[3], -60)}</g><g transform="translate(700 576)">${pencil(COL[4], -120)}</g>`) + love(S, 600, 230, 1.1)
});
/* ---------- words ---------- */
D('word', {
  bg: () => park(),
  ask: S => F(S, 'noa', { mood: 'calm', look: -.6 }, 860) + think(S, 'tal', 340),
  bad: S => Z(S, 'tal', { mood: 'angry', near: [70, -14, 44, 12] }, 380) + F(S, 'noa', { mood: 'wow', look: -.6 }, 860) + sway(S, .4, 'translateX(6px)', 'none', badW(590, 170, -1)),
  hit: S => turn(S, 1.4, Z(S, 'tal', { mood: 'angry', near: [70, -14, 44, 12] }, 380), F(S, 'tal', { mood: 'calm', look: .6 }, 380)) + S.vis(-1, 1.4, badW(590, 170, -1), .01) + turn(S, .8, F(S, 'noa', { mood: 'wow', look: -.6 }, 860), F(S, 'noa', { mood: 'sad', ...SHY }, 860)) + S.vis(1.1, 99, tears(S, 860)) + S.vis(1.5, 99, at(860, 190, 1.4, heart('#8fa3b3') + ln('M4-28L-12-6 10 6-2 32', '#c8ecff', 7))),
  stop: S => turn(S, 1.2, Z(S, 'tal', { mood: 'angry', near: [60, -6, 40, 16] }, 520), Z(S, 'tal', { mood: 'calm' }, 520)) + F(S, 'noa', { mood: 'calm', look: -.5 }, 880) + adult(S, 'teacher', -170, 200, 0),
  ok: S => Z(S, 'tal', { mood: 'happy', near: [50, 10, 40, 30] }, 380) + F(S, 'noa', { mood: 'happy', look: -.4 }, 860) + talk(590, 170, -1, beat(S, 0, 4, heart('#ff5f8f'), 1.15), 200, 160) + joy(S, -1, [[980, 200, '#ffc12e'], [820, 130, '#ff8a4c']])
});
/* a drawing got torn: walking away, or sorry */
D('sorry', {
  bg: () => CLS(at(620, 712, 1.3, table(340, 170))),
  ask: S => TORN(620, 482) + Q(S, 380, 210) + F(S, 'maya', { mood: 'sad', look: -.5 }, 980) + F(S, 'adam', { mood: 'wow', look: .6 }, 250),
  bad: S => TORN(620, 482) + F(S, 'maya', { mood: 'sad', look: -.6 }, 980) + Z(S, 'adam', { mood: 'calm' }, 230, 1),
  hit: S => TORN(620, 482) + turn(S, .8, F(S, 'maya', { mood: 'sad', look: -.6 }, 980), F(S, 'maya', { mood: 'angry', look: -.6, ...FIST }, 980)) + S.vis(.9, 99, red(980, Y0)) + S.vis(1, 99, steam(S, 980, 390)) + S.mv([[0, 230, Y0, 1.5], [1.2, -160, Y0, 1.5], [5, -160, Y0, 1.5]], `<g transform="scale(-1 1)">${side(S, 'adam', { mood: 'calm', walk: [[0, 1.2]] })}</g>`),
  stop: S => TORN(620, 482) + F(S, 'maya', { mood: 'sad', look: -.5 }, 1000) + Z(S, 'adam', { mood: 'calm' }, 400, 0, 1.4, 724) + adult(S, 'teacher', -170, 150, 0),
  To: 4, ok: S => at(620, 446, 1.15, paper(HOUSE)) + `<g transform="translate(620 446)">${rc(-10, -58, 20, 116, 4, '#bfe3ff', 'opacity=".85"')}</g>` + Z(S, 'adam', { mood: 'calm', near: [70, 14, 46, 30] }, 370) + Z(S, 'maya', { mood: 'happy', near: [70, 14, 46, 30] }, 870, 1) + love(S, 620, 200, 1.1)
});
/* talking and nobody listens */
D('listen', {
  bg: () => RUG('#9fd6c9'),
  ask: S => G0(S, 'maya', { mood: 'happy', look: -.6, R: [44, 20, 40, 10] }, 840) + talk(700, 220, 1, LINES, 200, 140) + G0(S, 'omer', { mood: 'calm', look: .4 }, 360) + Q(S, 360, 250),
  bad: S => G0(S, 'maya', { mood: 'calm', look: -.6, R: [44, 20, 40, 10] }, 840) + talk(720, 200, 1, LINES, 180, 130) + G0(S, 'omer', { mood: 'open', look: -.9, L: [-46, 10, -40, 10] }, 330) + sway(S, .45, 'translateX(-8px)', 'none', talk(400, 180, -1, ln('M-60-26H60M-60 2H60M-60 30H30', '#ff8a4c', 12), 200, 150)),
  hit: S => seen(S, -1, 1, G0(S, 'maya', { mood: 'calm', look: -.6, R: [44, 20, 40, 10] }, 840) + talk(720, 200, 1, LINES, 180, 130)) + seen(S, 1.01, 99, G0(S, 'maya', { mood: 'sad', look: .4 }, 840)) + S.vis(1.4, 99, drops2(S, 818, 500)) + turn(S, 2.4, G0(S, 'omer', { mood: 'open', look: -.9, L: [-46, 10, -40, 10] }, 330), G0(S, 'omer', { mood: 'calm', look: .7 }, 330)) + S.vis(-1, 2.4, talk(400, 180, -1, ln('M-60-26H60M-60 2H60M-60 30H30', '#ff8a4c', 12), 200, 150), .01),
  stop: S => G0(S, 'maya', { mood: 'calm', look: -.4 }, 700) + turn(S, 1.2, G0(S, 'omer', { mood: 'open', look: -.6 }, 330), G0(S, 'omer', { mood: 'calm', look: .6 }, 330)) + adult(S, 'mom', 1390, 1040, 1),
  ok: S => G0(S, 'maya', { mood: 'happy', look: -.6, R: [44, 20, 40, 10] }, 840) + talk(700, 200, 1, LINES, 200, 140) + G0(S, 'omer', { mood: 'happy', look: .8 }, 380) + beat(S, 380, 250, at(0, 0, 1, el(0, 0, 66, 66, '#fff') + p('M-4-46Q34-46 34-12 34 6 20 18 10 26 6 38 0 50-14 46-28 42-28 28V-16Q-28-46-4-46Z', '#f3c49b') + ln('M-10 4Q-14-28 2-28 16-26 14-10 12 2 0 8M-8 26Q-2 20-6 12', '#d08a5c', 7)), 1, .9)
});
/* a new child in the class */
D('newkid', {
  bg: () => CLS(),
  ask: S => F(S, 'tal', { mood: 'sad', bag: '#ff7b6e', ...SHY }, 900) + think(S, 'noa', 360),
  bad: S => F(S, 'tal', { mood: 'sad', bag: '#ff7b6e', ...SHY }, 960) + Z(S, 'noa', { mood: 'happy', near: [40, 20, 34, 34] }, 250, 0, 1.45) + Z(S, 'omer', { mood: 'happy', near: [40, 20, 34, 34] }, 530, 1, 1.45) + sway(S, .8, 'translateY(-6px)', 'none', talk(390, 170, -1, LINES, 190, 130)),
  hit: S => S.mv([[0, 960, Y0, 1.5], [1, 960, Y0, 1.5], [2, 1070, Y0, 1.5], [5, 1070, Y0, 1.5]], seen(S, -1, 1, front(S, 'tal', { mood: 'sad', bag: '#ff7b6e', ...SHY })) + seen(S, 1.01, 2, side(S, 'tal', { mood: 'sad', bag: '#ff7b6e', walk: [[1, 2]] })) + seen(S, 2.01, 99, front(S, 'tal', { mood: 'sad', bag: '#ff7b6e', blink: blk(S), ...SHY }))) + S.vis(2.3, 99, tears(S, 1070)) + Z(S, 'noa', { mood: 'happy', near: [40, 20, 34, 34] }, 250, 0, 1.45) + Z(S, 'omer', { mood: 'happy', near: [40, 20, 34, 34] }, 530, 1, 1.45),
  stop: S => F(S, 'tal', { mood: 'calm', bag: '#ff7b6e', look: -.5 }, 980) + F(S, 'noa', { mood: 'calm', look: .6 }, 460, 1.45) + F(S, 'omer', { mood: 'calm', look: .6 }, 690, 1.45) + adult(S, 'teacher', -170, 180, 0),
  ok: S => Z(S, 'noa', { mood: 'happy', near: [66, -56, 54, -6] }, 380) + F(S, 'tal', { mood: 'happy', bag: '#ff7b6e', look: -.4, R: [44, -46, 44, -4] }, 860) + talk(590, 160, -1, wave(S).replace(/#f3c49b/g, WHO.noa.s), 180, 150) + joy(S, -1, [[1010, 200, '#ffc12e'], [260, 170, '#ff5a4f']])
});
/* ---------- big feelings ---------- */
/* very angry at home: throwing, or squeezing a pillow */
const lampT = rc(-8, -120, 16, 120, 4, '#8d9aa8') + rc(-34, -10, 68, 12, 5, '#8d9aa8') + p('M-30-176H30L52-104H-52Z', '#ffd84f'), PIL = p('M-62-40Q0-52 62-40 72 0 62 40 0 52-62 40-72 0-62-40Z', '#7fd3c6') + ln('M-40-22Q0-30 40-22', '#b4ebe2', 7);
D('throw', {
  bg: () => home({ win: 860, rug: '#ffc7a8' }) + at(780, 712, 1.15, table(300, 160)),
  ask: S => at(780, 530, 1.1, lampT) + F(S, 'maya', { mood: 'angry', ...FIST }, 360) + red(360, Y0) + steam(S, 360, 390) + Q(S, 560, 200),
  bad: S => at(780, 530, 1.1, lampT) + F(S, 'maya', { mood: 'angry', L: [-34, 54, -40, 30], R: [74, -50, 58, 0] }, 340) + red(340, Y0) + steam(S, 340, 390) + S.mv([[0, 0, 0], [1.5, 10, -10], [3, 0, 0]], at(456, 406, .85, block('#1cb0f6').replace(/-68/g, '-34').replace(/-58/g, '-24'))),
  hit: S => turn(S, .5, F(S, 'maya', { mood: 'angry', L: [-34, 54, -40, 30], R: [74, -50, 58, 0] }, 340), F(S, 'maya', { mood: 'wow', look: .7 }, 340)) + fly(S, [[0, 456, 406], [.3, 456, 406], [.8, 740, 410, 200], [1.3, 640, 700, 330], [1.4, 630, 692, 350], [1.5, 626, 700, 360], [5, 626, 700, 360]], at(0, 0, .85, block('#1cb0f6').replace(/-68/g, '-34').replace(/-58/g, '-24'))) + fly(S, [[0, 780, 530], [.8, 780, 530], [1.4, 960, 690, 92], [1.5, 964, 680, 84], [1.6, 966, 690, 90], [5, 966, 690, 90]], at(0, 0, 1.1, lampT)) + S.vis(1.5, 99, p('M1080 716l26-40 18 44ZM1010 728l20-30 24 34Z', '#ffe58a', 'stroke="#e0b83a" stroke-width="4" stroke-linejoin="round"')),
  stop: S => at(780, 530, 1.1, lampT) + turn(S, 1.2, F(S, 'maya', { mood: 'angry', L: [-34, 54, -40, 30], R: [74, -50, 58, 0] }, 560) + at(674, 406, .85, block('#1cb0f6').replace(/-68/g, '-34').replace(/-58/g, '-24')), F(S, 'maya', { mood: 'calm', look: -.7, L: [-14, 66], R: [20, 60] }, 560) + at(594, 566, .85, block('#1cb0f6').replace(/-68/g, '-34').replace(/-58/g, '-24'))) + adult(S, 'dad', -170, 220, 0),
  ok: S => at(780, 530, 1.1, lampT) + F(S, 'maya', { mood: 'calm', L: [18, 50, -34, 44], R: [-18, 50, 34, 44], hold: '' }, 360) + `<g transform="translate(360 556)">${S.g(S.a([[0, 'transform:none'], [.75, 'transform:scale(.86,1.05)'], [1.5, 'transform:none'], [2.25, 'transform:scale(.86,1.05)'], [3, 'transform:none']], 'ease-in-out'), PIL)}</g>` + [-1, 1].map(s => el(360 + s * 44, 556, 18, 18, WHO.maya.s)).join('') + beat(S, 560, 230, at(0, 0, 1, ln('M-50-14Q-30-34-8-16T36-20M-40 14Q-20-4 2 12T48 8', '#4cb6f5', 11)), 1, 1.4)
});
/* afraid of the thunder: hiding and telling nobody, or telling */
const NIGHTW = on => rc(860, 80, 230, 200, 14, '#fff') + rc(873, 93, 204, 174, 8, '#3d4d7d') + el(930, 130, 40, 20, '#8f9cc0') + el(980, 124, 46, 26, '#7e8bb2') + el(1024, 134, 36, 18, '#8f9cc0') + ln('M910 180l-8 26M950 200l-8 26M1040 190l-8 26M1010 224l-7 22M920 236l-6 18', '#a9c8f0', 5);
const BED = rc(560, 520, 34, 190, 10, '#a86f45') + rc(1090, 440, 34, 270, 10, '#a86f45') + rc(580, 600, 520, 76, 14, '#c98d5a') + rc(580, 550, 520, 62, 24, '#8fb6ff') + rc(960, 510, 130, 56, 24, '#fff');
const bolt = S => S.g(S.a([[0, 'opacity:0'], [.55, 'opacity:0'], [.6, 'opacity:1'], [1.4, 'opacity:1'], [1.5, 'opacity:0'], [S.T, 'opacity:0']]), p('M990 146L962 196H984L970 246 1014 184H990L1004 146Z', '#ffd84f'));
D('scared', {
  bg: S => room({ wall: '#cfd6ee', floor: '#b99a80', win: 0, rug: '#a9b7e0' }) + NIGHTW() + bolt(S) + BED,
  ask: S => F(S, 'adam', { mood: 'wow', L: [-20, 20, -40, 30], R: [20, 20, 40, 30] }, 330) + Q(S, 520, 200),
  bad: S => `<g transform="translate(330 712)">${sway(S, .12, 'translateX(3px)', 'translateX(-3px)', at(0, 0, 1.5, `<g transform="translate(0 62)">${front(S, 'adam', { sit: 1, noShadow: 1, mood: 'wow', L: [-10, 44, -30, 30], R: [10, 44, 30, 30] })}</g>` + p('M-86 0Q-92-84-58-112-30-128-4-96 0-90 4-96 30-128 58-112 92-84 86 0Z', '#8fb6ff') + ln('M-40-90Q-50-50-46-8M40-90Q50-50 46-8', '#6f9bf0', 5)))}</g>`,
  hit: S => at(330, 712, 1.5, `<g transform="translate(0 62)">${front(S, 'adam', { sit: 1, noShadow: 1, mood: 'sad', blink: blk(S), L: [-10, 44, -30, 30], R: [10, 44, 30, 30] })}</g>` + p('M-86 0Q-92-84-58-112-30-128-4-96 0-90 4-96 30-128 58-112 92-84 86 0Z', '#8fb6ff') + ln('M-40-90Q-50-50-46-8M40-90Q50-50 46-8', '#6f9bf0', 5)) + drops2(S, 307, 500) + S.vis(1, 99, at(520, 260, 1, sway(S, 1.4, 'translateY(-8px)', 'none', el(0, 0, 92, 62, '#fff') + el(-84, 74, 14, 10, '#fff') + `<g transform="scale(.8) translate(0 -2)">${q('#5b6d94', 14)}</g>`))),
  stop: S => F(S, 'adam', { mood: 'sad', look: -.6, ...SHY }, 560) + S.mv([[0, -170, Y0, BIG], [1.3, 260, Y0, BIG], [5, 260, Y0, BIG]], side(S, 'dad', { mood: 'calm', walk: [[0, 1.3]], near: [78, 26, 44, 34], blink: blk(S) })) + S.vis(1.5, 99, love(S, 420, 190, 1.2)),
  ok: S => at(330, 712, 1.42, K.pair(S, 'dad', 'adam', { mood: 'happy', look: .5, blink: blk(S) }, { mood: 'calm', look: -.5, blink: blk(S) })) + talk(610, 200, -1, p('M10-46L-26 6H-4L-14 50 32-12H8L22-46Z', '#ffc12e'), 160, 150)
});
/* somebody else's birthday present */
D('envy', {
  bg: () => home({ win: 0, rug: '#ffe0a8', wall: '#ffe6ec' }) + [[180, '#ff5a4f'], [1040, '#1cb0f6']].map(([x, c]) => `<g transform="translate(${x} 420)">${balloon(c, 120)}</g>`).join('') + ln('M0 60Q300 130 600 70T1200 60', '#fff', 6) + Array.from({ length: 10 }, (_, i) => p(`M${60 + i * 118} ${82 + (i % 5 == 2 ? 14 : 4)}h44l-22 44Z`, COL[i % 5])).join(''),
  ask: S => F(S, 'maya', { mood: 'happy', look: -.4, L: [14, 40, -30, 34], R: [-14, 40, 30, 34] }, 820) + at(820, 580, .95, gift()) + F(S, 'omer', { mood: 'sad', look: .6 }, 380) + Q(S, 600, 230),
  bad: S => Z(S, 'omer', { mood: 'angry', near: [70, 10, 44, 30], far: [66, 2, 40, 24] }, 440) + Z(S, 'maya', { mood: 'wow', near: [70, 10, 44, 30] }, 800, 1) + S.mv([[0, 616, 510], [.75, 602, 506], [1.5, 616, 510], [2.25, 602, 506], [3, 616, 510]], gift(.95)),
  hit: S => hop(S, .5, 440, 330, B0(S, 'omer', { mood: 'angry', near: [70, 10, 44, 30] }), A0(S, 'omer', { mood: 'calm', look: .6, L: [14, 40, -30, 34], R: [-14, 40, 30, 34] }), 6) + fly(S, [[0, 616, 510], [.5, 580, 510], [.63, 380, 540], [.8, 330, 580], [5, 330, 580]], gift(.95), 'linear') + hop(S, .7, 800, 830, B0(S, 'maya', { mood: 'wow', near: [70, 10, 44, 30] }, 1), A0(S, 'maya', { mood: 'sad', ...SHY }), 6) + S.vis(1, 99, tears(S, 830)),
  stop: S => turn(S, 1.2, Z(S, 'omer', { mood: 'angry', near: [62, 8, 40, 28] }, 400), Z(S, 'omer', { mood: 'calm' }, 400)) + F(S, 'maya', { mood: 'calm', look: -.5, L: [14, 40, -30, 34], R: [-14, 40, 30, 34] }, 660) + at(660, 580, .95, gift()) + adult(S, 'mom', 1390, 1030, 1),
  ok: S => F(S, 'maya', { mood: 'happy', look: -.5, L: [14, 40, -30, 34], R: [-14, 40, 30, 34] }, 820) + at(820, 580, .95, gift()) + Z(S, 'omer', { mood: 'happy', near: [50, 10, 40, 30] }, 400) + talk(600, 230, -1, at(0, 44, .8, cake(1)), 170, 150) + joy(S, -1, [[330, 250, '#ffc12e'], [860, 250, '#ff5f8f']])
});
/* shouting for a cookie, or asking quietly */
const JAR = p('M-40-86H40Q56-70 56-46V-10Q56 0 46 0H-46Q-56 0-56-10V-46Q-56-70-40-86Z', '#e6f6ff', 'stroke="#a9cfe4" stroke-width="5"') + rc(-46, -104, 92, 22, 8, '#ff8a4c') + [[-26, -18], [8, -14], [30, -30], [-8, -40], [-32, -48], [20, -58]].map(([x, y]) => el(x, y, 17, 15, '#d99a5b') + el(x - 4, y - 3, 3, 3, '#7a4b2b') + el(x + 6, y + 4, 3, 3, '#7a4b2b')).join('');
const cookie = z => at(0, 0, z, el(0, 0, 28, 28, '#d99a5b') + [[-10, -8], [8, -12], [12, 6], [-6, 10], [0, -1]].map(([x, y]) => el(x, y, 4.500, 4.500, '#7a4b2b')).join(''));
D('shout', {
  bg: () => home({ win: 60, rug: 0, floor: '#d5dbe0' }) + at(600, 712, 1.25, table(300, 170)),
  ask: S => at(600, 498, 1.05, JAR) + F(S, 'mom', { mood: 'happy', look: -.5 }, 930, BIG) + think(S, 'noa', 300),
  bad: S => at(600, 498, 1.05, JAR) + F(S, 'mom', { mood: 'sad', L: [-14, -30, -46, -2], R: [14, -30, 46, -2] }, 940, BIG) + F(S, 'noa', { mood: 'open', look: .6, ...FIST }, 300) + sway(S, .3, 'scale(1.03)', 'none', ln('M420 330L500 296M430 380H516M420 430L500 466', '#ff5a4f', 14)),
  hit: S => at(600, 498, 1.05, JAR) + turn(S, 1.5, F(S, 'mom', { mood: 'sad', L: [-14, -30, -46, -2], R: [14, -30, 46, -2] }, 940, BIG), F(S, 'mom', { mood: 'sad', look: -.4 }, 940, BIG)) + turn(S, 1.6, F(S, 'noa', { mood: 'open', look: .6, ...FIST }, 300), F(S, 'noa', { mood: 'sad', ...SHY }, 300)) + S.vis(-1, 1.5, ln('M420 330L500 296M430 380H516M420 430L500 466', '#ff5a4f', 14), .01) + S.vis(1.9, 99, at(600, 200, 1, sway(S, 1.4, 'translateY(-8px)', 'none', cookie(1.3) + ln('M-46-46L46 46', '#e23b32', 13)))),
  stop: S => at(600, 498, 1.05, JAR) + turn(S, 1.2, F(S, 'noa', { mood: 'open', look: .6, ...FIST }, 300), F(S, 'noa', { mood: 'calm', look: .7 }, 300)) + adult(S, 'mom', 1390, 940, 1),
  ok: S => at(600, 498, 1.05, JAR) + Z(S, 'mom', { mood: 'happy', near: [70, 0, 46, 24] }, 860, 1, BIG) + S.mv([[0, 0, 0], [1.5, -10, 0], [3, 0, 0]], at(752, 420, 1, cookie(.9))) + F(S, 'noa', { mood: 'happy', look: .7 }, 300) + talk(470, 190, -1, at(0, 0, 1, cookie(1.2)), 170, 130)
});
function TORN(x, y) { return `<g transform="translate(${x} ${y - 34})"><g transform="translate(-34 0) rotate(-7)">${p('M-54-44H6L-8-20 10 0-6 22 8 46H-54Z', '#fff', 'stroke="#d5dee6" stroke-width="4"')}${rc(-34, -4, 26, 34, 2, '#ffc12e')}${p('M-44-4L-8-32V-4Z', '#ff5a4f')}</g><g transform="translate(44 4) rotate(9)">${p('M-46-44H46V46H-44L-58 22-42 0-60-20Z', '#fff', 'stroke="#d5dee6" stroke-width="4"')}${rc(-34, -4, 22, 34, 2, '#ffc12e')}${p('M-34-32L-2-4H-34Z', '#ff5a4f')}${el(26, -26, 8, 8, '#ffb52e')}</g></g>`; }

/* ---------- the faces, big. One feeling in each, and everything in the picture says the same ---------- */
const RAY = (c1, c2) => rc(0, 0, 1200, 750, 0, c1) + Array.from({ length: 12 }, (_, i) => `<path d="M600 430L${Math.round(600 + 1000 * Math.cos(i * Math.PI / 6 - .13))} ${Math.round(430 + 1000 * Math.sin(i * Math.PI / 6 - .13))}L${Math.round(600 + 1000 * Math.cos(i * Math.PI / 6 + .13))} ${Math.round(430 + 1000 * Math.sin(i * Math.PI / 6 + .13))}Z" fill="${c2}"/>`).join('');
const face = (n, k, bg, o, more, T = 3, t = 1) => sc('f-' + n, T, t, S => bg + F(S, k, { noShadow: 1, ...o }, 600, 3.1, 1060) + more(S));
face('happy', 'noa', RAY('#ffe08a', '#ffeaae'), { mood: 'happy', ...UP }, S => joy(S, -1, [[210, 180, '#ff8a4c'], [990, 180, '#35b77c'], [170, 440, '#1cb0f6'], [1030, 440, '#ff5f8f']]));
face('sad', 'tal', rc(0, 0, 1200, 750, 0, '#b9d3ea') + el(600, 90, 330, 90, '#9fb9d2') + el(420, 120, 170, 74, '#9fb9d2') + el(790, 120, 170, 74, '#9fb9d2'), { mood: 'sad' }, S => at(0, 0, 1, `<g transform="translate(600 435) scale(2)"><g transform="translate(-23 0)">${drops2(S, 0, 0)}</g></g>`) + ln('M330 230l-14 44M400 280l-14 44M810 270l-14 44M880 230l-14 44M340 350l-14 44M860 350l-14 44', '#7fa6cc', 9));
face('angry', 'omer', RAY('#ffb199', '#ffc4b0'), { mood: 'angry', ...FIST }, S => `<g transform="translate(600 1060) scale(3.1)">${el(-26, -202, 14, 9, '#ff4b3e', 'opacity=".55"')}${el(26, -202, 14, 9, '#ff4b3e', 'opacity=".55"')}</g>` + [-1, 1].map(s => `<g transform="translate(${600 + s * 180} 330) scale(1.9)">${sway(S, .45, `translate(${s * 10}px,-8px)`, 'none', ln(`M0 0q${s * 16}-14 ${s * 34}-6M${s * 2}-30q${s * 16}-16 ${s * 32}-12M${s * 2} 28q${s * 16}-10 ${s * 32}-2`, '#e8504a', 9))}</g>`).join(''));
face('scared', 'maya', rc(0, 0, 1200, 750, 0, '#8d97c4') + rc(0, 0, 1200, 750, 0, '#7580b3', 'opacity=".4"'), { mood: 'wow', L: [-20, 14, -40, 30], R: [20, 14, 40, 30] }, S => p('M210 90L150 220H202L170 340 280 190H226L262 90Z', '#ffd84f') + p('M1010 90L950 220H1002L970 340 1080 190H1026L1062 90Z', '#ffd84f') + sway(S, .16, 'translateX(5px)', 'translateX(-5px)', ln('M392 410q-14 16 0 32t0 32M352 410q-14 16 0 32t0 32M838 410q14 16 0 32t0 32M878 410q14 16 0 32t0 32', '#fff', 9)));
face('surprised', 'adam', RAY('#c9b6ff', '#d9cbff'), { mood: 'open', ...OPEN }, S => [[230, 260], [970, 260]].map(([x, y]) => beat(S, x, y, rc(-16, -90, 32, 110, 16, '#ff5a4f') + el(0, 54, 19, 19, '#ff5a4f'), 1.1, .6)).join('') + at(0, 0, 1, ln('M600 84V34M450 118L414 74M750 118L786 74', '#fff', 14)));
face('tired', 'tal', rc(0, 0, 1200, 750, 0, '#4a5788') + el(1070, 150, 56, 56, '#fff3c4') + el(1046, 134, 50, 50, '#4a5788') + [[120, 90], [260, 180], [440, 70], [800, 90], [180, 380], [1090, 380]].map(a => el(a[0], a[1], 5, 5, '#fff')).join(''), { mood: 'rest', L: [-12, 78], R: [12, 78] }, S => [0, 1, 2].map(i => beat(S, 770 + i * 74, 290 - i * 70, ln('M-16-18H16L-16 18H16', '#cfd8ff', 9), .9 + i * .4, 1 + i * .2)).join(''));
face('calm', 'maya', rc(0, 0, 1200, 750, 0, '#cdeee0') + el(600, 430, 520, 400, '#dff6ec') + el(600, 430, 380, 300, '#ecfbf4'), { mood: 'rest', ...SHY }, S => at(250, 300, 1.2, sway(S, 1.8, 'translateX(16px)', 'none', ln('M-60-14Q-36-38-10-18T44-22M-48 20Q-24-2 2 16T58 10', '#7cc9b0', 12))) + at(950, 300, 1.2, sway(S, 1.8, 'translateX(16px)', 'none', ln('M-60-14Q-36-38-10-18T44-22M-48 20Q-24-2 2 16T58 10', '#7cc9b0', 12))), 4);
face('proud', 'omer', RAY('#ffd9a0', '#ffe6bf'), { mood: 'happy', L: [-26, 50, -56, 34], R: [26, 50, 56, 34], hold: '' }, S => `<g transform="translate(600 600) scale(1.6)">${p('M-30-60L-8-8H8L30-60Z', '#2f97dd')}${el(0, 14, 30, 30, '#ffc12e', 'stroke="#e8a01e" stroke-width="5"')}${star(0, 14, 17, '#fff')}</g>` + joy(S, -1, [[230, 200, '#ff8a4c'], [970, 200, '#ff5f8f']]));
face('shy', 'noa', rc(0, 0, 1200, 750, 0, '#ffdbe6') + el(600, 430, 460, 370, '#ffe8ef'), { mood: 'calm', look: -.9, L: [30, 60, -10, 40], R: [-30, 60, 10, 40] }, S => `<g transform="translate(600 1060) scale(3.1)">${el(-32, -200, 15, 10, '#ff5f7e', 'opacity=".5"')}${el(18, -200, 15, 10, '#ff5f7e', 'opacity=".5"')}</g>`);
face('love', 'adam', rc(0, 0, 1200, 750, 0, '#ffd3de') + el(600, 430, 480, 380, '#ffe3ea'), { mood: 'happy', L: [24, 34, -30, 40], R: [-24, 34, 30, 40] }, S => love(S, 230, 240, 1.8) + love(S, 970, 240, 1.8, '#ff7b9f') + `<g transform="translate(600 640) scale(1.1)">${beat(S, 0, 0, heart('#ff5f8f'), 1.3)}</g>`);

/* ---------- what makes us feel. The same picture twice: from behind (what does the child feel?) and then the face ---------- */
const W = (key, k, bg, o, x, more = () => '', T = 3, t = 1, z = 1.5) => { sc('w-' + key + '-ask', T, t, S => bg(S) + F(S, k, { back: 1 }, x, z) + more(S, 1)); sc('w-' + key, T, t, S => bg(S) + F(S, k, o, x, z) + more(S, 0)); };
W('balloon', 'noa', () => park(), { mood: 'sad', R: [40, -40, 44, 0] }, 420, (S, a) => S.mv([[0, 690, 340, 1.1], [1.5, 730, 290, 1.1], [3, 690, 340, 1.1]], balloon('#ff5a4f', 90)) + (a ? '' : tears(S, 420)), 3, 2);
W('gift', 'adam', () => home({ rug: '#ffe0a8', wall: '#ffe6ec', win: 0 }) + ln('M0 60Q300 130 600 70T1200 60', '#fff', 6) + Array.from({ length: 10 }, (_, i) => p(`M${60 + i * 118} ${82 + (i % 5 == 2 ? 14 : 4)}h44l-22 44Z`, COL[i % 5])).join(''), { mood: 'happy', ...UP }, 380, S => at(760, 706, 2.1, gift(1)) + joy(S, -1, [[620, 240, '#ffc12e'], [960, 260, '#ff5f8f']]));
W('storm', 'maya', S => room({ wall: '#cfd6ee', floor: '#b99a80', win: 0, rug: '#a9b7e0' }) + NIGHTW() + bolt(S), { mood: 'wow', L: [-20, 14, -40, 30], R: [20, 14, 40, 30] }, 440);
W('fall', 'tal', () => RUG('#c9d9f7'), { mood: 'angry', ...FIST }, 380, (S, a) => [[620, 706, 0, 0], [720, 712, 12, 1], [820, 706, -8, 2], [930, 714, 20, 3]].map(([x, y, r, c]) => `<g transform="translate(${x} ${y}) rotate(${r})">${block(COL[c])}</g>`).join('') + (a ? '' : red(380, Y0) + steam(S, 380, 400)));
W('medal', 'omer', () => park(), { mood: 'happy', L: [-46, -48, -44, -6], R: [46, -48, 44, -6] }, 420, S => at(780, 700, 1.9, CUPW) + joy(S, -1, [[640, 260, '#ff8a4c'], [930, 280, '#ffc12e']]));
W('bed', 'adam', () => room({ wall: '#8f9cc8', floor: '#a88a74', win: 0 }) + rc(130, 90, 200, 180, 14, '#fff') + rc(143, 103, 174, 154, 8, '#33406e') + el(260, 160, 28, 28, '#fff3c4') + el(248, 152, 25, 25, '#33406e') + BED, { mood: 'rest' }, 400, S => [0, 1, 2].map(i => beat(S, 500 + i * 60, 300 - i * 60, ln('M-16-18H16L-16 18H16', '#fff', 9), .8 + i * .3, 1 + i * .2)).join(''));
W('box', 'noa', () => RUG('#d7c4f7'), { mood: 'open', ...OPEN }, 370, S => at(780, 712, 1.35, boxB('#ff8a4c')) + S.mv([[0, 780, 500], [.7, 780, 430], [1.4, 780, 500], [2.2, 780, 430], [3, 780, 500]], at(0, 0, 1.5, el(-24, -74, 14, 14, '#c98d5a') + el(24, -74, 14, 14, '#c98d5a') + el(0, -56, 32, 30, '#c98d5a') + el(0, -48, 15, 12, '#ecc9a0') + el(-10, -62, 4, 5, INK) + el(10, -62, 4, 5, INK) + el(0, -53, 5, 4, INK) + rc(-26, -34, 52, 60, 20, '#c98d5a'))) + at(780, 712, 1.35, boxF('#ff8a4c')));
W('ice', 'maya', () => park(), { mood: 'sad', ...OPEN }, 420, (S, a) => at(740, 712, 1.4, el(0, 0, 80, 14, '#ffb3cb') + el(-6, -18, 34, 26, '#ff8fb0') + `<g transform="translate(14 -34) rotate(158)">${p('M-22 0H22L0 66Z', '#e0a860')}</g>`) + (a ? '' : tears(S, 420)));

/* ---------- steps ---------- */
const air = (S, x, y) => at(x, y, 1, S.g(S.a([[0, 'transform:scale(.74)'], [S.T / 2, 'transform:scale(1.08)'], [S.T, 'transform:scale(.74)']], 'ease-in-out'), el(0, 0, 330, 330, '#fff', 'opacity=".45"') + el(0, 0, 250, 250, '#fff', 'opacity=".55"')));
const QU = (o = {}) => home({ win: 40, rug: '#c7b8ee', wall: '#e3dcf7', ...o });
sc('a1', 3, 1, S => QU() + F(S, 'omer', { mood: 'angry', ...FIST }, 500, 1.7) + red(500, Y0, 1.7) + steam(S, 500, 350) + at(860, 460, 1.1, sway(S, .8, 'translateY(-6px)', 'none', el(0, 60, 40, 40, '#ff5a4f') + rc(-18, -120, 36, 170, 18, '#fff', 'stroke="#ff5a4f" stroke-width="9"') + rc(-8, -80, 16, 130, 8, '#ff5a4f'))));
sc('a2', 3, 1, S => QU() + F(S, 'omer', { mood: 'calm', R: [40, -20, 46, 14], L: [-14, 78] }, 500, 1.7) + beat(S, 800, 300, stopS(0, 0, 1.4), 1, 1.2));
sc('a3', 5, 1.2, S => QU() + air(S, 600, 420) + F(S, 'omer', { mood: 'rest', ...SHY }, 600, 1.7) + [[220, 1], [980, -1]].map(([x, d]) => at(x, 380, 1.2, sway(S, 1.25, `translateX(${d * 24}px)`, 'none', ln('M-60-14Q-36-38-10-18T44-22M-48 20Q-24-2 2 16T58 10', '#4cb6f5', 12)))).join(''));
sc('a4', 3, 1, S => QU() + F(S, 'omer', { mood: 'calm', look: .6, R: [-10, 30, 40, 40], L: [-14, 76] }, 360) + F(S, 'mom', { mood: 'calm', look: -.6 }, 890, BIG) + talk(590, 170, -1, at(0, 4, .92, K.headF(WHO.omer, 'angry')), 190, 170));
sc('a5', 3, 1, S => QU() + F(S, 'omer', { mood: 'happy' }, 500, 1.7) + love(S, 780, 260, 1.4) + joy(S, -1, [[960, 420, '#ffc12e'], [300, 400, '#35b77c']]));
sc('m1', 3, 1, S => CLS(at(620, 712, 1.3, table(340, 170))) + TORN(620, 482) + F(S, 'adam', { mood: 'wow', look: .6, R: [40, -20, 46, 14] }, 260) + F(S, 'maya', { mood: 'sad', look: -.5 }, 980) + at(330, 130, .8, stopS(0, 0)));
sc('m2', 3, 1, S => CLS(at(620, 712, 1.3, table(340, 170))) + TORN(620, 482) + Z(S, 'adam', { mood: 'calm' }, 340) + F(S, 'maya', { mood: 'sad', ...SHY }, 930) + tears(S, 930) + talk(500, 170, -1, at(0, 4, .92, K.headF(WHO.maya, 'sad')), 190, 170));
sc('m3', 3, 1, S => CLS(at(620, 712, 1.3, table(340, 170))) + TORN(620, 482) + Z(S, 'adam', { mood: 'calm', near: [30, 30, 40, 40] }, 340) + F(S, 'maya', { mood: 'calm', look: -.6 }, 930) + talk(520, 170, -1, beat(S, 0, 4, heart('#ff5f8f'), 1.15), 190, 160));
sc('m4', 4, 1, S => CLS(at(620, 712, 1.3, table(340, 170))) + at(620, 446, 1.15, paper(HOUSE)) + `<g transform="translate(620 446)">${rc(-10, -58, 20, 116, 4, '#bfe3ff', 'opacity=".85"')}</g>` + Z(S, 'adam', { mood: 'happy', near: [70, 14, 46, 30] }, 370) + Z(S, 'maya', { mood: 'happy', near: [70, 14, 46, 30] }, 870, 1) + joy(S, -1, [[300, 200, '#ffc12e'], [930, 200, '#ff5a4f']]));
const PLAY = S => Z(S, 'omer', { mood: 'happy', near: [56, 4, 40, 28] }, 640, 0, 1.4) + Z(S, 'maya', { mood: 'happy', near: [56, 4, 40, 28] }, 1080, 1, 1.4) + S.mv([[0, 750, 480], [.75, 860, 370], [1.5, 970, 480], [2.25, 860, 370], [3, 750, 480], [4.5, 750, 480]].filter(k => k[0] <= S.T), ball(36));
once('j1', 3, S => park() + come(S, 'noa', -120, 260, 0, 1.6, { mood: 'calm' }, { mood: 'happy' }, 1.4) + PLAY(S));
sc('j2', 3, 1, S => park() + Z(S, 'noa', { mood: 'happy', near: [60, -60, 54, -8] }, 260, 0, 1.4) + F(S, 'omer', { mood: 'happy', look: -.6, L: [-14, 74], R: [10, 50, 34, 40] }, 700, 1.4) + at(760, 530, 1, ball(36)) + Z(S, 'maya', { mood: 'happy' }, 1040, 1, 1.4) + talk(420, 160, -1, wave(S), 170, 150));
sc('j3', 3, 1, S => park() + Z(S, 'noa', { mood: 'calm', near: [50, 6, 40, 28] }, 260, 0, 1.4) + F(S, 'omer', { mood: 'happy', look: -.6, L: [-14, 74], R: [10, 50, 34, 40] }, 700, 1.4) + at(760, 530, 1, ball(36)) + Z(S, 'maya', { mood: 'happy' }, 1040, 1, 1.4) + talk(430, 160, -1, at(-44, 0, 1, ball(34)) + at(44, 0, .9, q()), 230, 150));
sc('j4', 3, 1, S => park() + F(S, 'noa', { mood: 'happy', R: [46, 4, 40, 30] }, 250, 1.4) + F(S, 'omer', { mood: 'happy', ...UP }, 600, 1.4) + F(S, 'maya', { mood: 'happy', L: [-46, 4, -40, 30] }, 950, 1.4) + S.mv([[0, 370, 480], [.75, 600, 210], [1.5, 830, 480], [2.25, 600, 210], [3, 370, 480]], ball(38)) + joy(S, -1, [[150, 230, '#ffc12e'], [1070, 230, '#ff5a4f']]));
const SADT = S => N(S, 'tal', { mood: 'sad', ...SHY }, 960, 1.4, 700) + drops2(S, 937, 453);
sc('c1', 3, 1, S => SOFA() + SADT(S) + Z(S, 'noa', { mood: 'calm' }, 380) + talk(530, 180, -1, at(0, 4, .85, K.headF(WHO.tal, 'sad')), 180, 160));
sc('c2', 3, 1, S => SOFA() + SADT(S) + Z(S, 'noa', { mood: 'calm', near: [40, 20, 36, 36] }, 480) + talk(640, 170, -1, at(0, 0, .9, q()), 150, 140));
sc('c3', 3, 1, S => SOFA() + N(S, 'tal', { mood: 'calm', look: -.6, ...SHY }, 960, 1.4, 700) + N(S, 'noa', { mood: 'calm', look: .8, R: [46, 24, 40, 14] }, 770, 1.4, 700) + love(S, 865, 190, 1.2));

/* ---------- one yard that stands still, for looking for who feels what. The places are in b-fe-yard (m/feel.js) ---------- */
sc('yard', 6, 0, S => { S.a = () => ''; S.spin = () => ''; const b = (k, o, x, z = .5, y = 440) => at(x, y, z, F(S, k, o, 0, 1.5, 0)); return park({ trees: 0 }) + at(1100, 430, 1, tree(0, 0)) + at(-70, 122, .44, SLIDE) + b('omer', { mood: 'happy', ...UP }, 400) + b('tal', { mood: 'angry', ...FIST }, 660) + at(660, 440, .5, red(0, 0) + steam(S, 0, -312)) + at(760, 440, .5, block('#ff5a4f')) + at(806, 444, .5, `<g transform="rotate(14)">${block('#1cb0f6')}</g>`) + b('maya', { mood: 'sad', ...SHY }, 950) + at(950, 440, .5, tears(S, 0, 1.5, 0)) + b('noa', { mood: 'rest', ...SHY }, 150, .74, 716) + at(262, 430, 1, ln('M-16-18H16L-16 18H16', '#5b6df0', 9)) + at(300, 380, 1.3, ln('M-16-18H16L-16 18H16', '#5b6df0', 9)) + at(430, 716, .74, Z(S, 'adam', { mood: 'happy', near: [74, 44, 46, 34] }, 0, 0, 1.5, 0) + Z(S, 'tg', { mood: 'calm', near: [74, 44, 46, 34] }, 330, 1, 1.5, 0)) + b('tb', { mood: 'wow', L: [-20, 14, -40, 30], R: [20, 14, 40, 30] }, 900, .74, 716) + at(1080, 722, .62, dog(S, { mood: 'calm' }), 1); });
module.exports = out;
