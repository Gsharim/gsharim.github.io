/* phone, screens and the internet (m/net.js). Every situation is one place and the same child, drawn again and again:
     net-<key>       what the child does, not as it should be
     net-<key>-hit   what comes out of it
     net-<key>-stop  the gentler ending: an adult reminds in time
     net-<key>-ok    the right way, in the same place
     net-<key>-ask   before anything was done: what shall we do?
   What is on the small screen is drawn again, big, beside the child (BP), without any letters.
   Then the steps (t the time is over, c a call, h something that is not nice, s a photo, g to the charger), things (d-), signs on the screen (i-), messages (s-), what to do instead (a-) and pictures that stand still (living, desk, chat).
   Calm on purpose: nobody bad is ever shown, only a grey face that we do not know. An adult is never angry */
const K = require('./kit.js'), { Sc, el, rc, p, ln, front, side, mix, WHO, star, ball, tree } = K;
const { at, INK, win, room, park, sh, table, chair, glass, apple, book, q, heart, say, joy, sitF, drops2, zzz, balloon, easel } = require('./lang.js').kit;
const { bed, teddy } = require('./tale.js').kit;
const out = {}, sc = (n, T, t0, f) => { const S = new Sc(T, t0); out['net-' + n] = S.svg(f(S)); }, once = (n, T, f) => { const S = new Sc(T, 0, 1); out['net-' + n] = S.svg(f(S)); };
/* ---------- people: they blink and breathe (the same helpers as in school.js) ---------- */
const own = (S, n, sec, k) => { S.own = S.own || {}; if (!S.own[n]) { const id = S.own[n] = 'a' + S.n++; S.css.push(`@keyframes ${id}{${k}}.${id}{animation:${id} ${sec}s ease-in-out infinite;transform-box:${n[0] == 'b' ? 'fill-box;transform-origin:center' : 'view-box'}}`); } return S.own[n]; };
const blk = S => { S.bk = (S.bk || 0) + 1; const i = S.bk % 3, t = [27, 68, 45][i]; return own(S, 'b' + i, [3.7, 4.6, 5.3][i], `0%,100%,${t}%,${t + 3}%{transform:none}${t + 1.5}%{transform:scaleY(.08)}`); };
const br = (S, o, b) => o.walk ? b : `<g class="${own(S, 'r', 3.2, '0%,100%{transform:none}50%{transform:scaleY(1.011)}')}">${b}</g>`;
const Y0 = 712, BIG = 1.42;
WHO.gran = { s: '#f3c49b', h: '#cfd5dc', t: '#9b6bec', b: '#51466e', sh: '#6b4a3a', hair: 'bun', big: 1 };
const F = (S, k, o, x, z = 1.5, y = Y0) => at(x, y, z, br(S, o, front(S, k, { blink: o.back ? '' : blk(S), ...o })));
const Z = (S, k, o, x, flip, z = 1.5, y = Y0) => at(x, y, z, br(S, o, side(S, k, { blink: blk(S), ...o })), flip);
const N = (S, k, o, x, z = 1.5, y = 704) => at(x, y, z, br(S, o, sitF(S, k, { blink: blk(S), ...o })));
const G0 = (S, k, o, x, z = 1.5, y = Y0) => { const w = WHO[k]; return at(x, y, z, el(0, 0, 78, 13, '#1c2b3a', 'opacity=".16"') + `<g transform="translate(0 62)">${br(S, o, front(S, k, { sit: 1, noShadow: 1, blink: blk(S), L: [-12, 62, -26, 30], R: [12, 62, 26, 30], ...o }))}</g>` + ln('M-17-28Q-34-18-40-14M17-28Q34-18 40-14', w.b, 30) + p('M-62-2v-16q0-15 16-15t16 15v16q0 5-5 5h-22q-5 0-5-5ZM30-2v-16q0-15 16-15t16 15v16q0 5-5 5h-22q-5 0-5-5Z', w.sh, `stroke="${mix(w.sh, -.25)}" stroke-width="2"`)); };
const sitS = (S, k, o = {}) => { const w = WHO[k], hp = 70, H = 88, top = -hp - H, a = h => K.arm(0, 0, h[2] ?? h[0] * .45 - 6, h[3] ?? h[1] * .7 + 10, h[0], h[1], w, 24), leg = (c, d) => ln(`M-6 ${-hp}L${46 + d} ${-hp - 2}L${48 + d} -16`, c, 28) + `<g transform="translate(${48 + d} 0)">${p('M-13 0v-9q0-11 13-11 8 0 14 6l12 4q7 2 7 10Z', w.sh, `stroke="${mix(w.sh, -.25)}" stroke-width="2"`)}</g>`;
  return `<g><g transform="translate(0 ${top + 20})">${a(o.far || [40, 50])}</g>${leg(mix(w.b, -.16), 8)}${leg(w.b, -4)}${rc(-10, top - 12, 22, 24, 6, mix(w.s, -.12))}${p(`M-29 ${top + 24}Q-28 ${top} -4 ${top}H6Q29 ${top} 29 ${top + 26}L27 ${-hp + 12}Q26 ${-hp + 16} 20 ${-hp + 16}H-22Q-28 ${-hp + 16} -28 ${-hp + 10}Z`, w.t)}<g transform="translate(2 ${top - 34})">${K.headS(w, o.mood || 'happy', { blink: o.blink })}</g><g transform="translate(0 ${top + 20})">${a(o.near || [44, 46])}</g>${o.hold || ''}</g>`; };
const chS = (c = '#4aa8f0') => ln('M-30-60L-40-2M30-60L38-2', '#8d9aa8', 9) + ln('M-34-58L-46-146', '#8d9aa8', 9) + rc(-58, -158, 20, 62, 9, c) + rc(-44, -66, 92, 15, 7, c);
const seen = (S, a, b, body) => S.vis(a < 0 ? a : a - .01, b, body, .01), turn = (S, t, A, B) => seen(S, -1, t, A) + seen(S, t + .01, 99, B);
/* walks from x0 to x1 between the seconds a and b, then stands */
const come = (S, k, x0, x1, a, b, o = {}, stand = o, z = 1.5, y = Y0) => { const f = x1 < x0 ? -1 : 1; return S.mv([[0, x0, y, z], [a, x0, y, z], [b, x1, y, z], [S.T, x1, y, z]], `<g transform="scale(${f} 1)">${turn(S, b, side(S, k, { ...o, walk: [[a, b]], blink: blk(S) }), br(S, {}, side(S, k, { ...stand, blink: blk(S) })))}</g>`); };
const tears = (S, x, z = 1.5, y = Y0) => drops2(S, x - 23, y - 203 * z);
const spinB = (S, b, z = 1.18, sec = .7) => S.g(S.spin(sec, `transform:scale(${z})`, 'transform:none', 'alternate'), b), beat = (S, x, y, b, z = 1, sec = 1) => at(x, y, z, spinB(S, b, 1.12, sec));
const sway = (S, sec, a, b, body) => S.g(S.spin(sec, 'transform:' + a, 'transform:' + b, 'alternate'), body);
const pop = (S, x, y, b, t = 1.2, z = 1) => S.mv([[0, x, y, .2, 0], [t, x, y, .2, 0], [t + .2, x, y, 1.1 * z, 1], [t + .36, x, y, z, 1], [Math.max(S.T, t + .4), x, y, z, 1]], b);
/* an adult comes and reminds: what is needed stands in a bubble */
const adult = (S, who, from, to, flip, icon, o = {}) => S.mv([[0, from, Y0, BIG], [1.3, to, Y0, BIG], [5, to, Y0, BIG]], `<g transform="scale(${flip ? -1 : 1} 1)">${turn(S, 1.3, side(S, who, { mood: 'calm', walk: [[0, 1.3]], blink: blk(S) }), br(S, {}, side(S, who, { mood: 'happy', near: [70, 14, 44, 34], blink: blk(S) })))}</g>`) + pop(S, to + (o.dx ?? (flip ? -110 : 110)), o.y ?? 130, say(0, 0, 190, 158, icon, flip ? 1 : -1));
const love = (S, x, y, z = 1, c = '#ff5f8f') => beat(S, x, y, heart(c), z);
const cloudB = (x, y, d, b, z = 1) => at(x, y, z, el(0, 0, 112, 74, '#fff') + el(d * 82, 88, 18, 13, '#fff') + el(d * 112, 116, 10, 8, '#fff') + b);
const Q = (S, x, y, z = 1) => beat(S, x, y, el(0, 0, 58, 66, '#fff') + q(), z, 1.1), qs = (S, l) => l.map(([x, y, z, a]) => S.vis(a, 99, at(x, y, z, q('#e08a00')))).join('');
const NOISE = d => ln(`M${d * 6}-44L${d * 66}-78M${d * 10} 0H${d * 84}M${d * 6} 44L${d * 66} 78`, '#ff5a4f', 14);
const XX = (z = 1, c = '#e23b32') => at(0, 0, z, ln('M-40-40L40 40M40-40L-40 40', '#fff', 20) + ln('M-40-40L40 40M40-40L-40 40', c, 12)), OKV = (z = 1) => at(0, 0, z, el(0, 0, 34, 34, '#35b77c') + ln('M-15 1L-4 13 17-12', '#fff', 9));
const D = (key, o) => {
  sc(key, o.T || 3, o.t ?? 1, S => o.bg(S, '') + o.bad(S));
  once(key + '-hit', 5, S => o.bg(S, 'hit') + o.hit(S));
  once(key + '-stop', 5, S => o.bg(S, 'stop') + o.stop(S));
  sc(key + '-ask', 3, 1, S => o.bg(S, 'ask') + o.ask(S));
  sc(key + '-ok', o.To || 3, o.to ?? 1, S => o.bg(S, 'ok') + o.ok(S));
};
const SHY = { L: [22, 58, -16, 40], R: [-22, 58, 16, 40] }, OPEN = { L: [-46, 40, -34, 26], R: [46, 40, 34, 26] }, UP = { L: [-46, -48, -44, -6], R: [46, -48, 44, -6] };
/* both hands hold a thing in front of the body */
const HD = { L: [16, 34, -26, 36], R: [-16, 34, 26, 36] }, HT = { L: [-22, 38, -38, 30], R: [22, 38, 38, 30] };

/* ---------- things ---------- */
const COL = ['#ff5a4f', '#ffc12e', '#1cb0f6', '#35b77c', '#9b6bec', '#ff8a4c'];
/* the back of a phone and of a tablet: that is what we see when a child looks at the screen */
const phB = (c = '#4a5f8f', z = 1) => at(0, 0, z, rc(-17, -32, 34, 64, 8, c) + rc(-11, -26, 12, 20, 5, mix(c, -.35)) + el(-5, -20, 3.4, 3.4, '#cfe6f5') + el(-5, -12, 3.4, 3.4, '#cfe6f5'));
const tbB = (c = '#ff8a4c', z = 1) => at(0, 0, z, rc(-62, -44, 124, 88, 14, c) + rc(-62, -44, 124, 88, 14, 'none', `stroke="${mix(c, -.2)}" stroke-width="4"`) + el(-46, -30, 5, 5, mix(c, -.45)) + star(0, 0, 18, mix(c, .55)));
/* their front */
const phF = (z = 1, b = '', c = '#8fd8ff') => at(0, 0, z, rc(-17, -32, 34, 64, 8, INK) + rc(-13, -25, 26, 50, 3, c) + b);
const tbF = (z = 1, b, on = 1, c = '#ff8a4c') => at(0, 0, z, rc(-68, -50, 136, 100, 17, c) + rc(-56, -38, 112, 76, 6, on ? '#8fe0ff' : '#46536b') + (on ? b ?? (p('M-56 22Q-22-6 10 18T56 12V32Q56 38 50 38H-50Q-56 38-56 32Z', '#8fd070') + el(28, -16, 10, 10, '#ffc12e')) : ''));
const crack = z => at(0, 0, z, ln('M-8-6L-34-26M-8-6L-26 20M-8-6L20-28M-8-6L14 24M20-28L40-18M14 24L38 30M-34-26L-46-10', '#fff', 4));
const lap = (z = 1, b, on = 1) => at(0, 0, z, rc(-104, -148, 208, 136, 12, '#8d9aa8') + rc(-94, -138, 188, 116, 6, on ? '#bfe8ff' : '#2b3340') + (on ? b ?? (p('M-94-50Q-40-90 10-56T94-64V-28Q94-22 88-22H-88Q-94-22-94-28Z', '#8fd070') + el(50, -106, 15, 15, '#ffc12e')) : '') + p('M-104-12H104L126 8H-126Z', '#c3ced8') + rc(-126, 6, 252, 9, 4, '#9aa7b4') + ln('M-78-4H78', '#8d9aa8', 5, 'stroke-dasharray="9 6"'));
const PHONES = (c = '#ff5f8f') => ln('M-50 0Q-52-60 0-60T50 0', INK, 9) + el(-50, 8, 14, 21, c) + el(50, 8, 14, 21, c), headP = (x, z = 1.5, y = 704, c) => at(x, y - 188 * z, z, PHONES(c));
const plug = (z = 1) => at(0, 0, z, rc(-15, -22, 30, 30, 6, '#fff', 'stroke="#aab7c3" stroke-width="4"') + ln('M-7-24V-36M7-24V-36', '#8d9aa8', 6) + ln('M0 10V30', '#aab7c3', 7));
const arm1 = (c = '#7c8cf0') => sh(150, 14) + [-100, 78].map(x => rc(x, -24, 22, 26, 5, '#6b4a3a')).join('') + rc(-112, -236, 224, 190, 40, c) + rc(-92, -122, 184, 98, 24, mix(c, .16)), arm2 = (c = '#7c8cf0') => rc(-140, -168, 54, 148, 27, mix(c, -.1)) + rc(86, -168, 54, 148, 27, mix(c, -.1));
/* a child in an armchair */
const seat = (S, k, o, x = 300, c, more = '') => at(x, 704, 1.45, arm1(c)) + N(S, k, { mood: 'happy', noShadow: 1, ...HD, ...o }, x) + more + at(x, 704, 1.45, arm2(c));
/* the timer that says how long: a red slice that shrinks. on = it rings */
const timer = (S, x, y, z = 1, part = 0, on = 1) => { const T = rc(-70, -84, 140, 150, 28, '#fff', 'stroke="#c3ced8" stroke-width="6"') + el(0, -12, 54, 54, '#f3f7fa', 'stroke="#d5dee6" stroke-width="4"') + (part ? p(`M0-12V-62A50 50 0 ${part > .5 ? 1 : 0} 1 ${(50 * Math.sin(part * 2 * Math.PI)).toFixed(1)} ${(-12 - 50 * Math.cos(part * 2 * Math.PI)).toFixed(1)}Z`, '#ff5a4f') : '') + ln(`M0-12L${(40 * Math.sin(part * 2 * Math.PI)).toFixed(1)} ${(-12 - 40 * Math.cos(part * 2 * Math.PI)).toFixed(1)}`, INK, 7) + el(0, -12, 8, 8, INK) + el(-44, -88, 14, 9, '#ffc12e') + el(44, -88, 14, 9, '#ffc12e'); return at(x, y, z, on ? S.g(S.spin(.14, 'transform:rotate(3.500deg)', 'transform:rotate(-3.500deg)', 'alternate'), T) + S.g(S.spin(.4, 'opacity:.2', 'opacity:1', 'alternate'), ln('M-92-60L-116-78M-96-14H-124M92-60L116-78M96-14H124', '#ff8a4c', 10)) : T); };
const hour = (z = 1, k = .5) => at(0, 0, z, p('M-30-50H30Q30-16 6 0 30 16 30 50H-30Q-30 16-6 0-30-16-30-50Z', '#eaf6fd', 'stroke="#a9cfe4" stroke-width="5" stroke-linejoin="round"') + (k ? p('M-20-30H20Q16-12 0-3-16-12-20-30Z', '#ffc12e') : '') + p(`M-25 48Q-20 ${k ? 26 : 12} 0 ${k ? 22 : 8} 20 ${k ? 26 : 12} 25 48Z`, '#ffc12e') + rc(-40, -60, 80, 13, 5, '#a8683f') + rc(-40, 47, 80, 13, 5, '#a8683f'));
const block = c => rc(-34, -68, 68, 68, 10, c) + rc(-24, -58, 48, 48, 7, mix(c, .25)), tower = n => [[0, 0], [70, 0], [-70, 0], [35, -70], [-35, -70], [0, -140], [0, -210]].slice(0, n).map(([x, y], i) => `<g transform="translate(${x} ${y})">${block(COL[i % 6])}</g>`).join('');
const camI = (z = 1, c = '#5a6b85') => at(0, 0, z, p('M-20-30L-12-42H12L20-30Z', c) + rc(-46, -30, 92, 62, 12, c) + el(0, 1, 23, 23, '#fff') + el(0, 1, 15, 15, '#6cc7f7') + el(-5, -4, 4.5, 4.5, '#fff') + el(34, -18, 5, 5, '#ffc12e'));
const callI = (c = '#fff', z = 1) => at(0, 0, z, p('M-34-26Q-24-40-14-28L-5-14Q-2-8-8-3L-13 1Q-8 14 4 20L9 14Q14 9 20 13L33 22Q42 30 30 38 18 46 0 38-32 20-38-6-39-18-34-26Z', c));
const houseI = (z = 1) => at(0, 0, z, rc(-28, -8, 56, 46, 4, '#ffd9a0') + p('M-40-6L0-42 40-6Z', '#e2705a') + rc(-9, 12, 18, 26, 3, '#a8683f') + rc(14, 4, 11, 11, 2, '#6cc7f7')), lockI = (z = 1, c = '#ffc12e') => at(0, 0, z, ln('M-17-6V-20Q-17-38 0-38T17-20V-6', '#8d9aa8', 9) + rc(-29, -8, 58, 46, 9, c) + el(0, 10, 7, 7, INK) + rc(-3, 12, 6, 15, 3, INK)), keyI = (z = 1) => at(0, 0, z, el(-24, 0, 20, 20, 'none', 'stroke="#ffb01f" stroke-width="11"') + ln('M-4 0H44M30 0V16M44 0V18', '#ffb01f', 11));
const gift = (z = 1) => at(0, 0, z, rc(-42, -26, 84, 64, 7, '#9b6bec') + rc(-48, -40, 96, 24, 7, '#b08cf5') + rc(-8, -40, 16, 78, 0, '#ffc12e') + p('M0-40Q-36-74-40-48-36-36 0-40ZM0-40Q36-74 40-48 36-36 0-40Z', '#ffc12e')), trash = (z = 1, c = '#8d9aa8') => at(0, 0, z, p('M-28-20H28L22 38Q21 44 15 44H-15Q-21 44-22 38Z', c) + rc(-36, -32, 72, 11, 5, c) + rc(-12, -42, 24, 12, 5, c) + ln('M-10-8L-8 30M10-8L8 30', '#fff', 6));
const shush = (z = 1) => at(0, 0, z, el(0, 0, 42, 42, '#ffd84f') + el(-14, -10, 5, 7, INK) + el(14, -10, 5, 7, INK) + ln('M-10 14H10', '#a2543c', 6) + ln('M0 34V4', '#e2a56f', 14) + el(4, 38, 17, 12, '#e2a56f')), smile = (z = 1, m = 'M-18 8Q0 28 18 8', c = '#ffd84f') => at(0, 0, z, el(0, 0, 42, 42, c) + el(-14, -8, 5, 7, INK) + el(14, -8, 5, 7, INK) + ln(m, INK, 6)), frown = z => smile(z, 'M-16 22Q0 6 16 22'), rude = (z = 1) => at(0, 0, z, el(0, 0, 42, 42, '#ff9a7a') + el(-14, -4, 5, 6, INK) + el(14, -4, 5, 6, INK) + ln('M-26-20L-8-12M26-20L8-12M-14 22Q0 12 14 22', INK, 6)), laugh = (z = 1) => at(0, 0, z, el(0, 0, 42, 42, '#ffd84f') + ln('M-24-10q8-9 16 0M8-10q8-9 16 0', INK, 5) + p('M-24 4H24Q20 30 0 30T-24 4Z', '#8a2c30') + p('M-24 4H24L22 12H-22Z', '#fff'));
const flower = (z = 1, c = '#ff8fb0') => at(0, 0, z, ln('M0 0V44', '#4d9a3c', 8) + [0, 72, 144, 216, 288].map(a => el(20 * Math.sin(a * Math.PI / 180), -8 - 20 * Math.cos(a * Math.PI / 180), 13, 13, c)).join('') + el(0, -8, 11, 11, '#ffd84f')), cone = (z = 1, c = '#ff8fb0') => at(0, 0, z, p('M-24 0H24L0 62Z', '#e0a35c') + ln('M-12 4L6 40M12 4L-6 40', '#c4843f', 3) + el(0, -14, 29, 27, c) + el(-9, -24, 8, 6, '#fff', 'opacity=".6"'));
/* a face in a round frame: somebody we know, or a grey one that we do not */
const face = (k, z = 1, m = 'happy', bg = '#dff3ff') => at(0, 0, z, el(0, 0, 40, 40, bg) + `<g transform="translate(0 6) scale(.52)">${K.headF(WHO[k], m)}</g>`), unk = (z = 1) => at(0, 0, z, el(0, 0, 40, 40, '#c9d2da') + el(0, -9, 14, 15, '#fff') + p('M-26 30Q-24 9 0 9T26 30Q14 40 0 40T-26 30Z', '#fff') + at(27, 25, .4, el(0, 0, 44, 44, '#ff9a3c') + at(0, 1, .58, q('#fff', 19))));
const pic = (k, m = 'happy', z = 1, bg = '#ffe3b8', more = '') => at(0, 0, z, rc(-44, -44, 88, 88, 9, '#fff', 'stroke="#d5dee6" stroke-width="3"') + rc(-37, -37, 74, 74, 5, bg) + `<g transform="translate(0 4) scale(.62)">${K.headF(WHO[k], m)}${more}</g>`);
/* chocolate round the mouth */
const SAUCE = el(-16, 24, 8, 6, '#7a4a2a') + el(17, 28, 9, 6, '#7a4a2a') + el(1, 37, 7, 4, '#7a4a2a');
/* the big phone: what is on the small screen. The screen is -104..104 by -184..184 */
const BP = (x, y, z, b, c = '#eaf4fb') => at(x, y, z, rc(-122, -210, 244, 420, 36, '#1c2b3a', 'opacity=".12" transform="translate(6 10)"') + rc(-120, -210, 240, 420, 34, INK) + rc(-104, -186, 208, 372, 18, c) + rc(-26, -202, 52, 8, 4, '#5f6c7a') + b);
const BT = (x, y, z, b, c = '#eaf4fb') => at(x, y, z, rc(-236, -166, 472, 332, 32, INK) + rc(-214, -144, 428, 288, 14, c) + b);
/* the top of a chat, a message that came (white, on the right) and one that we sent (green, on the left) */
const hdr = (f, c = '#1cb0f6') => p('M-104-168Q-104-186-86-186H86Q104-186 104-168V-108H-104Z', c) + at(62, -147, .82, f) + ln('M-60-156H16M-60-138H-20', '#fff', 9, 'opacity=".9"');
const inn = (y, b, w = 118, h = 84) => at(94 - w / 2, y, 1, p(`M${w / 2 - 18} ${-h / 2}H${w / 2 + 10}L${w / 2 - 4} ${-h / 2 + 22}Z`, '#fff') + rc(-w / 2, -h / 2, w, h, 18, '#fff') + b), outg = (y, b, w = 118, h = 84) => at(-94 + w / 2, y, 1, p(`M${-w / 2 + 18} ${-h / 2}H${-w / 2 - 10}L${-w / 2 + 4} ${-h / 2 + 22}Z`, '#bdeea6') + rc(-w / 2, -h / 2, w, h, 18, '#bdeea6') + b);
/* the light that goes from the small screen to the big one */
const beam = (x, y, X, z) => p(`M${x} ${y - 14}L${X - 118 * z} ${375 - 190 * z}V${375 + 190 * z}L${x} ${y + 14}Z`, '#fff', 'opacity=".42"');
const PX = 760, PZ = 1.42;
/* a child in an armchair with a phone, and what is on it */
const chat = (S, k, o, scr, c, pc = '#4a5f8f') => beam(312, 500, PX, PZ) + seat(S, k, o, 270, c, at(270, 524, 1.5, phB(pc))) + BP(PX, 375, PZ, scr);
/* the same when an adult is on the way: the phone is smaller, to make room */
const chatS = (S, k, m1, o, scr, who, icon, c, pc = '#4a5f8f') => beam(262, 500, 590, 1.12) + turn(S, 1.4, seat(S, k, { mood: m1 }, 220, c, at(220, 524, 1.5, phB(pc))), seat(S, k, { mood: 'calm', look: .8, ...o }, 220, c, at(220, 524, 1.5, phB(pc)))) + BP(590, 400, 1.12, scr) + adult(S, who, 1390, 1010, 1, icon, { dx: -110, y: 130 });
/* the right way for most of them: show it to an adult */
const showIt = (S, k, who, icon, o = {}) => (o.back ?? at(170, 704, 1.3, arm1(o.c) + arm2(o.c))) + Z(S, k, { mood: o.mood || 'calm', near: [70, 0, 46, 24], far: [64, 12, 44, 32] }, 430) + at(538, 512, 1.4, `<g transform="rotate(10)">${phB(o.pc)}</g>`) + Z(S, who, { mood: o.am || 'happy', near: [64, 58, 40, 50] }, 760, 1, BIG) + say(520, 160, 220, 164, icon, -1) + (o.more || '');
const LK = { near: [70, 0, 46, 24] };

/* ---------- places ---------- */
const shelf = (x, y, w, b = '') => rc(x, y, w, 18, 6, '#c98d5a') + rc(x + 20, y + 18, 12, 20, 3, '#b07a4a') + rc(x + w - 32, y + 18, 12, 20, 3, '#b07a4a') + b;
const plant = (x, y, z = 1) => at(x, y, z, ln('M0-40Q-10-90-34-104M0-40Q4-100 0-124M0-40Q14-84 36-98', '#4aa345', 9) + el(-36, -106, 20, 12, '#5fbf57') + el(0, -128, 13, 20, '#79cb62') + el(38, -100, 20, 12, '#5fbf57') + p('M-32-44H32L24 0H-24Z', '#e8845a') + rc(-36, -52, 72, 14, 6, '#d9744a'));
const frame = (x, y, b, w = 120, h = 96) => rc(x - w / 2, y - h / 2, w, h, 8, '#fff', 'stroke="#c98d5a" stroke-width="10"') + at(x, y, 1, b);
const R1 = (o = {}) => room({ wall: '#fff0d6', win: 0, rug: '#9fd6c9', ...o }), R2 = (o = {}) => room({ wall: '#e4e9ff', win: 0, rug: '#ffd9a0', ...o }), R3 = (o = {}) => room({ wall: '#ffe6ee', win: 0, rug: '#c9d9f7', ...o }), R4 = (o = {}) => room({ wall: '#e0f4e8', win: 0, rug: '#ffc7a8', ...o }), RN = () => room({ wall: '#46568a', floor: '#3a4470', win: 0 }) + rc(820, 70, 250, 200, 14, '#7f8dc0') + rc(834, 84, 222, 172, 8, '#25355f') + el(1000, 140, 30, 30, '#fff3c4') + el(988, 132, 27, 27, '#25355f') + [[870, 120], [910, 190], [1030, 220], [890, 230]].map(a => el(a[0], a[1], 4, 4, '#fff')).join('') + ln('M945 84V256M834 170H1056', '#7f8dc0', 9);
const LAMP = (x, y = 712, z = 1) => at(x, y, z, sh(50, 8) + rc(-5, -330, 10, 330, 4, '#8d9aa8') + rc(-44, -10, 88, 12, 6, '#8d9aa8') + p('M-40-400H40L66-310H-66Z', '#ffd98a')), DOOR = (x, open) => rc(x, 96, 236, 398, 12, '#fff') + (open ? rc(x + 16, 112, 204, 382, 4, '#c8ecff') + rc(x + 16, 340, 204, 154, 0, '#8fd070') + tree(x + 150, 420, .8) + p(`M${x + 16} 112L${x - 44} 92V528L${x + 16} 494Z`, '#c98d5a') + el(x - 30, 320, 8, 8, '#ffd84f') : rc(x + 16, 112, 204, 382, 4, '#c98d5a') + rc(x + 40, 140, 156, 140, 8, mix('#c98d5a', .2)) + rc(x + 40, 310, 156, 150, 8, mix('#c98d5a', .2)) + el(x + 200, 300, 9, 9, '#ffd84f'));

/* ================= the time is over ================= */
const TBL = (x, w = 220, y = 716, h = 128, c = '#c98d5a') => at(x, y, 1.3, table(w, h, c)), MT = { L: [-20, 30, -38, 26], R: [20, 30, 38, 26] };
const mom0 = (S, o, x = 850) => Z(S, 'mom', { mood: 'calm', ...o }, x, 1, BIG);
D('over', {
  bg: (S, m) => R1() + shelf(500, 330, 190) + timer(S, 595, 256, 1, m == 'stop' ? .12 : 0, m == 'hit' ? 0 : 1) + plant(1110, 500, 1),
  ask: S => seat(S, 'omer', { mood: 'calm', look: .7, ...HT }, 270, '#7c8cf0', at(270, 536, 1.35, tbB())) + mom0(S, { near: [78, 30, 48, 40] }) + Q(S, 420, 190),
  bad: S => sway(S, .4, 'translateX(4px)', 'translateX(-4px)', seat(S, 'omer', { mood: 'open', L: [10, 30, -40, 30], R: [-10, 30, 40, 30] }, 270, '#7c8cf0', at(270, 526, 1.25, `<g transform="rotate(-8)">${tbB()}</g>`))) + at(390, 390, .85, sway(S, .3, 'scale(1.06)', 'none', NOISE(1))) + mom0(S, { near: [78, 30, 48, 40] }),
  hit: S => turn(S, 1, seat(S, 'omer', { mood: 'open', L: [10, 30, -40, 30], R: [-10, 30, 40, 30] }, 270, '#7c8cf0', at(270, 526, 1.25, tbB())), seat(S, 'omer', { mood: 'sad', ...SHY }, 270, '#7c8cf0')) + S.vis(1.3, 99, drops2(S, 247, 422)) + mom0(S, { mood: 'calm', near: [40, 60, 30, 50] }) + S.vis(1.6, 99, cloudB(990, 130, -1, at(0, 6, 1.1, book('#e8504a')) + XX(.9))),
  stop: S => turn(S, 1.4, seat(S, 'omer', { mood: 'happy', ...HT }, 270, '#7c8cf0', at(270, 536, 1.35, tbB())), seat(S, 'omer', { mood: 'calm', look: .8, ...HT }, 270, '#7c8cf0', at(270, 536, 1.35, tbB()))) + adult(S, 'mom', 1390, 860, 1, at(-40, 2, .55, timer(S, 0, 0, 1, .12, 0)) + at(46, 6, .85, ball(38)), { dx: 90, y: 130 }),
  To: 5, to: 3, ok: S => at(170, 704, 1.3, arm1() + arm2()) + Z(S, 'omer', { mood: 'happy', near: [74, 6, 46, 28], far: [68, 18, 44, 36] }, 430) + mom0(S, { mood: 'happy', near: [78, 44, 48, 46], far: [70, 54, 44, 50] }, 860) + S.mv([[0, 560, 510], [1.4, 560, 510], [2.6, 740, 512], [4.6, 740, 512], [5, 740, 512]], tbF(1.15, '', 0), 'ease-in-out') + at(1060, 690, 1.1, ball(38)) + love(S, 650, 400, .8)
});
/* taking it from somebody who plays */
D('grab', {
  bg: () => R2() + frame(560, 170, flower(.8)) + plant(1110, 500, 1),
  ask: S => seat(S, 'maya', HT, 330, '#35b77c', at(330, 536, 1.35, tbB('#1cb0f6'))) + Z(S, 'adam', { mood: 'calm', near: [30, 50, 26, 40] }, 740, 1) + Q(S, 560, 330),
  bad: S => { const m = (d, b) => S.mv([[0, 0, 0], [.5, d, 0], [1, 0, 0], [1.5, d, 0], [2, 0, 0], [2.5, d, 0], [3, 0, 0]], b, 'ease-in-out'); return seat(S, 'maya', { mood: 'wow', look: .8, L: [70, 26, 10, 44], R: [58, 14, 44, 30] }, 330, '#35b77c') + m(14, Z(S, 'adam', { mood: 'angry', near: [80, -2, 50, 22], far: [74, 14, 46, 32] }, 620, 1)) + m(12, at(456, 492, 1.3, `<g transform="rotate(-6)">${tbB('#1cb0f6')}</g>`)) + ln('M456 380V340M400 392L376 362M512 392L536 362', '#ff5a4f', 11); },
  hit: S => turn(S, .8, seat(S, 'maya', { mood: 'wow', look: .8, L: [70, 26, 10, 44], R: [58, 14, 44, 30] }, 330, '#35b77c') + Z(S, 'adam', { mood: 'angry', near: [80, -2, 50, 22] }, 620, 1), seat(S, 'maya', { mood: 'sad', look: .6 }, 330, '#35b77c') + F(S, 'adam', { mood: 'sad', look: -.5, ...OPEN }, 800)) + S.mv([[0, 456, 492], [.8, 456, 492], [1.25, 560, 690], [5, 560, 690]], turn(S, .8, at(0, 0, 1.3, tbB('#1cb0f6')), `<g transform="rotate(4)">${tbF(1.2, undefined, 0, '#1cb0f6')}${S.vis(1.25, 99, crack(1.2))}</g>`), 'ease-in') + S.vis(1.25, 2.6, ln('M450 640L420 616M560 600V566M672 640L704 616', '#ff8a4c', 11)) + S.vis(1.5, 99, drops2(S, 307, 422)),
  stop: S => seat(S, 'maya', HT, 230, '#35b77c', at(230, 536, 1.35, tbB('#1cb0f6'))) + turn(S, 1.3, Z(S, 'adam', { mood: 'angry', near: [70, 0, 46, 24] }, 560, 1), Z(S, 'adam', { mood: 'calm' }, 560, 0)) + adult(S, 'dad', 1390, 960, 1, hour(1.05)),
  To: 5, ok: S => seat(S, 'maya', HT, 270, '#35b77c', at(270, 536, 1.35, tbB('#1cb0f6'))) + TBL(560, 130, 716, 120) + at(560, 500, 1, hour(1)) + F(S, 'adam', { mood: 'happy', look: -.5, L: [-14, 74], R: [14, 74] }, 800) + say(960, 150, 200, 140, at(-40, 0, .8, tbF(.8, undefined, 1, '#1cb0f6')) + at(56, 2, .7, q()), 1)
});
/* a friend came to play */
D('friend', {
  bg: (S, m) => R3() + DOOR(900, m == 'hit') + frame(740, 180, star(0, 0, 32)),
  ask: S => seat(S, 'noa', { look: .6 }, 250, '#ff9a5c', at(250, 524, 1.5, phB())) + F(S, 'tal', { mood: 'happy', look: -.6, ...HD, hold: at(0, -92, .9, `<g transform="translate(0 30)">${block('#ff5a4f')}</g>`) }, 640) + Q(S, 440, 200),
  bad: S => seat(S, 'noa', {}, 250, '#ff9a5c', at(250, 524, 1.5, phB())) + at(640, 736, .9, tower(3)) + G0(S, 'tal', { mood: 'sad', look: -.8 }, 820) + S.vis(-1, 99, cloudB(640, 330, 1, DOTS0(S), .8)),
  hit: S => turn(S, 1.6, seat(S, 'noa', {}, 250, '#ff9a5c', at(250, 524, 1.5, phB())), seat(S, 'noa', { mood: 'sad', look: .8 }, 250, '#ff9a5c', at(250, 524, 1.5, phB()))) + at(560, 736, .9, tower(3)) + S.mv([[0, 700, 716, 1.5, 1], [1.5, 1010, 560, 1.2, 1], [1.8, 1018, 556, 1.2, 0], [5, 1018, 556, 1.2, 0]], side(S, 'tal', { mood: 'sad', walk: [[0, 1.8]] })) + S.vis(2.2, 99, cloudB(480, 170, -1, face('tal', 1.1, 'sad') + at(66, -34, .5, q('#e08a00')))),
  stop: S => turn(S, 1.4, seat(S, 'noa', {}, 230, '#ff9a5c', at(230, 524, 1.5, phB())), seat(S, 'noa', { mood: 'calm', look: .8 }, 230, '#ff9a5c', at(230, 524, 1.5, phB()))) + at(480, 740, .8, tower(3)) + G0(S, 'tal', { mood: 'calm', look: -.6 }, 660, 1.45) + adult(S, 'mom', 1390, 1010, 1, at(-36, 0, 1.2, phB()) + at(40, 0, .7, XX(.8, '#ff8a4c'))),
  ok: S => shelf(60, 330, 220, at(150, 312, 1, `<g transform="rotate(90)">${phB()}</g>`)) + G0(S, 'noa', { mood: 'happy', look: .6, R: [48, 6, 44, 26] }, 390) + at(620, 730, 1.02, tower(6)) + G0(S, 'tal', { mood: 'happy', look: -.6, L: [-48, 6, -44, 26] }, 850) + love(S, 620, 400, 1)
});
function DOTS0(S) { return sway(S, .5, 'translateY(-4px)', 'none', [-40, 0, 40].map(x => el(x, 0, 12, 12, '#8d9aa8')).join('')); }
/* somebody speaks to me */
const ICE = z => at(0, 0, z, cone(1, '#ffb0c8'));
D('look', {
  bg: () => R4() + frame(1060, 170, cone(.7)) + plant(1110, 500, 1),
  ask: S => seat(S, 'maya', {}, 280, '#9b8bf0', at(280, 524, 1.5, phB('#ffc12e'))) + Z(S, 'dad', { mood: 'open', near: [80, -10, 50, 20] }, 800, 1, BIG) + at(690, 350, .95, ICE(1)) + Q(S, 470, 230),
  bad: S => seat(S, 'maya', {}, 280, '#9b8bf0', at(280, 524, 1.5, phB('#ffc12e'))) + Z(S, 'dad', { mood: 'open', near: [80, -10, 50, 20] }, 800, 1, BIG) + at(690, 350, .95, ICE(1)) + say(560, 150, 180, 140, sway(S, .5, 'scale(1.08)', 'none', cone(.9)), 1),
  hit: S => turn(S, 2, seat(S, 'maya', {}, 280, '#9b8bf0', at(280, 524, 1.5, phB('#ffc12e'))), seat(S, 'maya', { mood: 'sad', look: .8 }, 280, '#9b8bf0', at(280, 524, 1.5, phB('#ffc12e')))) + Z(S, 'dad', { mood: 'wow', near: [80, -10, 50, 20] }, 800, 1, BIG) + at(690, 350, .95, p('M-24 0H24L0 62Z', '#e0a35c') + ln('M-12 4L6 40M12 4L-6 40', '#c4843f', 3) + S.mv([[0, 0, -14, 1], [.6, 0, -14, 1], [2, 0, -2, .7], [5, 0, -2, .7]], el(0, 0, 29, 24, '#ffb0c8'))) + S.vis(1, 99, ln('M676 356V392M702 356V376', '#ffb0c8', 11)) + S.mv([[0, 684, 400, 1, 0], [1, 684, 400, 1, 0], [1.05, 684, 400, 1, 1], [1.8, 684, 700, 1, 1], [1.82, 684, 700, 1, 0], [5, 684, 700, 1, 0]], el(0, 0, 8, 13, '#ffb0c8'), 'ease-in') + S.vis(1.8, 99, el(684, 716, 62, 13, '#ffb0c8') + el(740, 724, 20, 6, '#ffb0c8')),
  stop: S => turn(S, 1.5, seat(S, 'maya', {}, 280, '#9b8bf0', at(280, 524, 1.5, phB('#ffc12e'))), seat(S, 'maya', { mood: 'happy', look: .8 }, 280, '#9b8bf0', at(280, 524, 1.5, phB('#ffc12e')))) + S.mv([[0, 1390, Y0, BIG], [1.2, 760, Y0, BIG], [5, 760, Y0, BIG]], `<g transform="scale(-1 1)">${turn(S, 1.2, side(S, 'dad', { mood: 'happy', walk: [[0, 1.2]], near: [60, 0, 44, 24], tool: `<g transform="translate(2 -50) scale(.7)">${ICE(1)}</g>` }), br(S, {}, side(S, 'dad', { mood: 'happy', near: [60, 0, 44, 24], far: [90, -30, 56, 6], tool: `<g transform="translate(2 -50) scale(.7)">${ICE(1)}</g>`, blink: blk(S) })))}</g>`) + pop(S, 520, 180, say(0, 0, 180, 150, WAVE(S), 1), 1.4),
  ok: S => TBL(130, 110, 720, 110) + at(130, 574, 1.1, `<g transform="rotate(90)">${phB('#ffc12e')}</g>`) + F(S, 'maya', { mood: 'happy', look: .6, R: [44, 14, 42, 34], hold: at(66, -196, .62, ICE(1)) }, 420) + F(S, 'dad', { mood: 'happy', look: -.6, L: [-44, 20, -44, 40], hold: at(-72, -247, .62, ICE(1)) }, 780, BIG) + love(S, 600, 220, 1)
});
function WAVE(S) { return sway(S, .4, 'rotate(14deg)', 'rotate(-10deg)', at(0, 10, 1, ln('M-22-6L-28-44M-7-12L-9-56M9-12L11-54M23-6L30-40M26 24L48 2', '#e2ab7f', 15) + rc(-31, -14, 62, 56, 22, '#e2ab7f'))); }
/* loud, beside a baby who sleeps */
const crib = (S, m) => at(860, 712, 1.25, sh(180) + rc(-160, -190, 18, 192, 6, '#e0b07a') + rc(142, -190, 18, 192, 6, '#e0b07a') + rc(-150, -96, 300, 34, 10, '#fff') + `<g transform="translate(-86 -128) scale(.82)">${m == 'cry' ? '' : ''}${el(-41, 6, 9, 10, '#eebb98')}${el(41, 6, 9, 10, '#eebb98')}${el(0, 0, 42, 40, '#f8d3b4')}${ln('M-4-38Q6-54 14-40', '#8a5a34', 6)}${el(-24, 14, 9, 7, '#f0806a', 'opacity=".35"')}${el(24, 14, 9, 7, '#f0806a', 'opacity=".35"')}${m == 'cry' ? ln('M-24-6q8-8 16 0M8-6q8-8 16 0', '#2c2320', 4) + el(0, 19, 13, 12, '#8a2c30') + el(0, 26, 7, 4, '#ef8079') : ln('M-24 0q8 6 16 0M8 0q8 6 16 0', '#2c2320', 4) + ln('M-7 19Q0 24 7 19', '#a2543c', 4)}</g>` + p('M-52-134Q40-168 142-128V-66H-60Z', '#ffd23f') + [[-10, -116], [50, -128], [100, -104], [30, -92]].map(a => star(a[0], a[1], 11, '#fff')).join('') + rc(-160, -88, 320, 14, 6, '#e0b07a') + [-120, -80, -40, 0, 40, 80, 120].map(x => rc(x - 5, -82, 10, 56, 4, '#e0b07a')).join('') + rc(-160, -34, 320, 16, 6, '#e0b07a'));
const zz = (S, x, y) => [0, 1, 2].map(i => at(x + i * 40, y - i * 44, .6 + i * .22, S.g(S.spin(.9 + i * .25, 'opacity:.25', 'opacity:1', 'alternate'), ln('M-16-18H16L-16 18H16', '#6f7ff0', 9)))).join('');
D('loud', {
  bg: () => R2({ rug: '#cfe3ff' }) + frame(560, 160, star(0, 0, 30)),
  ask: S => seat(S, 'adam', { mood: 'calm', look: .5, ...HT }, 260, '#4aa8f0', at(260, 536, 1.35, tbB())) + crib(S) + zz(S, 790, 440) + Q(S, 430, 220),
  T: 2.4, bad: S => seat(S, 'adam', { mood: 'happy', ...HT }, 260, '#4aa8f0', at(260, 536, 1.35, tbB())) + at(400, 500, 1, sway(S, .3, 'scale(1.08)', 'none', NOISE(1))) + crib(S) + zz(S, 790, 440),
  hit: S => turn(S, 1.4, seat(S, 'adam', { mood: 'happy', ...HT }, 260, '#4aa8f0', at(260, 536, 1.35, tbB())), seat(S, 'adam', { mood: 'wow', look: .8, ...HT }, 260, '#4aa8f0', at(260, 536, 1.35, tbB()))) + seen(S, -1, 1.4, at(400, 500, 1, sway(S, .3, 'scale(1.08)', 'none', NOISE(1)))) + turn(S, 1, crib(S), crib(S, 'cry')) + seen(S, -1, 1, zz(S, 790, 440)) + S.vis(1.1, 99, drops2(S, 738, 560) + at(700, 500, .7, sway(S, .3, 'scale(1.08)', 'none', NOISE(-1)))),
  stop: S => turn(S, 1.4, seat(S, 'adam', { mood: 'happy', ...HT }, 260, '#4aa8f0', at(260, 536, 1.35, tbB())), seat(S, 'adam', { mood: 'calm', look: .8, ...HT }, 260, '#4aa8f0', at(260, 536, 1.35, tbB()))) + `<g transform="translate(80 0)">${crib(S)}</g>` + adult(S, 'mom', 1390, 640, 1, at(0, 14, 1.05, PHONES()), { dx: -90, y: 130 }),
  ok: S => seat(S, 'adam', { mood: 'happy', ...HT }, 260, '#4aa8f0', at(260, 536, 1.35, tbB())) + headP(260, 1.5, 704) + crib(S) + zz(S, 790, 440) + at(420, 330, .9, sway(S, .5, 'translateY(-10px)', 'none', el(-10, 26, 15, 12, '#9b6bec') + ln('M3 24V-34Q24-24 24-4', '#9b6bec', 8))) + love(S, 600, 330, .8)
});
/* a drink beside the computer */
const JUICE = (z = 1) => at(0, 0, z, p('M-22-66H22L17 0H-17Z', '#fff', 'stroke="#c9b8a0" stroke-width="4" stroke-linejoin="round"') + p('M-19-48H19L15-3H-15Z', '#ff9a3c') + ln('M4-50L16-92', '#ff5a4f', 6)), DK = (x = 700) => at(x, 716, 1.3, table(440, 150, '#e0b07a')), DY = 521, kidC = (S, o, x = 300) => at(x, 712, 1.5, chS('#ff8fb0') + br(S, {}, sitS(S, 'tal', { near: [92, 18, 54, 30], far: [84, 12, 52, 28], blink: blk(S), ...o })));
D('drink', {
  bg: () => R4({ rug: '' }) + shelf(880, 220, 240, [0, 1, 2, 3].map(i => rc(900 + i * 30, 150 + i % 2 * 10, 24, 70 - i % 2 * 10, 3, COL[i])).join('')) + frame(480, 160, star(0, 0, 32)),
  ask: S => kidC(S, { mood: 'happy', near: [70, -14, 44, 20], hold: at(84, -146, .75, JUICE()) }) + DK() + at(690, DY, 1.15, lap()) + Q(S, 480, 330),
  bad: S => kidC(S, { mood: 'happy' }) + DK() + at(690, DY, 1.15, lap()) + at(530, DY, 1, sway(S, .5, 'rotate(5deg)', 'rotate(-4deg)', JUICE(1.1))) + ln('M490 430q-14 16-10 34M572 430q14 16 10 34', '#ff8a4c', 9),
  hit: S => turn(S, 1, kidC(S, { mood: 'happy' }), kidC(S, { mood: 'wow', near: [50, -20, 44, 14], far: [56, -30, 44, 6] })) + DK() + turn(S, 1.7, at(690, DY, 1.15, lap()), at(690, DY, 1.15, lap(1, '', 0))) + S.vis(1, 99, at(0, 0, 1, p('M560 520Q600 506 660 516 760 508 810 520 780 534 690 530 610 536 560 520Z', '#ff9a3c'))) + `<g transform="translate(530 ${DY - 4})">${S.g(S.a([[0, 'transform:none'], [.5, 'transform:none'], [.95, 'transform:rotate(86deg)'], [5, 'transform:rotate(86deg)']], 'ease-in'), JUICE(1.1))}</g>` + S.mv([[0, 640, 540, 1, 0], [1.3, 640, 540, 1, 0], [1.35, 640, 540, 1, 1], [2, 640, 706, 1, 1], [2.02, 640, 706, 1, 0], [5, 640, 706, 1, 0]], el(0, 0, 8, 13, '#ff9a3c'), 'ease-in') + S.vis(2, 99, el(640, 722, 74, 12, '#ff9a3c')) + S.vis(2.2, 99, at(690, 440, 1, XX(.6))),
  stop: S => kidC(S, { mood: 'calm', near: [70, -14, 44, 20], hold: at(84, -146, .75, JUICE()) }, 230) + DK(620) + at(640, DY, 1.05, lap()) + adult(S, 'dad', 1390, 1030, 1, at(-34, 30, .48, lap()) + at(62, 36, .72, JUICE()), { dx: -70, y: 120 }),
  ok: S => at(110, 716, 1, table(150, 170, '#c98d5a')) + at(110, 546, 1.05, JUICE()) + kidC(S, { mood: 'happy' }, 360) + DK(740) + at(665, DY, 1.15, lap()) + S.vis(-1, 99, at(1030, 420, 1, spinB(S, OKV(1.2), 1.08)))
});
/* the tablet stays on the floor */
D('floor', {
  bg: (S, m) => R1({ rug: '#ffd0de' }) + shelf(800, 330, 300, (m == 'ok' ? '' : plant(850, 330, .7)) + (m == 'ok' ? '' : at(1040, 300, .9, plug()))) + DOOR(120),
  ask: S => Z(S, 'noa', { mood: 'calm', near: [54, 34, 36, 40], far: [50, 40, 34, 44], hold: at(62, -106, .9, tbB('#35b77c')) }, 480) + Q(S, 660, 250),
  T: 3, bad: S => at(640, 700, 1, `<g transform="rotate(4) skewX(-18) scale(1.25 .72)">${tbF(1, undefined, 1, '#35b77c')}</g>`) + S.mv([[0, 540, 706, 1.5, 0], [.12, 530, 704, 1.5, 1], [2.7, 280, 600, 1.28, 1], [3, 260, 594, 1.26, 0]], `<g transform="scale(-1 1)">${side(S, 'noa', { mood: 'happy', walk: [[0, 3]] })}</g>`),
  hit: S => at(640, 700, 1, `<g transform="rotate(4) skewX(-18) scale(1.25 .72)">${turn(S, 1.4, tbF(1, undefined, 1, '#35b77c'), tbF(1, undefined, 0, '#35b77c') + crack(1.1))}</g>`) + S.mv([[0, 1330, 706, 1.5], [1.4, 700, 706, 1.5], [1.8, 830, 712, 1.5], [5, 830, 712, 1.5]], turn(S, 1.4, `<g transform="scale(-1 1)">${side(S, 'adam', { mood: 'calm', walk: [[0, 1.4]] })}</g>`, br(S, {}, front(S, 'adam', { mood: 'wow', look: -.7, ...OPEN, blink: blk(S) })))) + S.vis(1.42, 2.8, ln('M560 640L530 612M640 620V584M720 640L748 612', '#ff8a4c', 11)) + come(S, 'noa', -160, 330, 1.7, 2.9, { mood: 'calm' }, { mood: 'sad', ...{ near: [30, 50, 26, 40] } }, 1.4, 690),
  stop: S => at(620, 700, 1, `<g transform="rotate(4) skewX(-18) scale(1.25 .72)">${tbF(1, undefined, 1, '#35b77c')}</g>`) + turn(S, 1.4, Z(S, 'noa', { mood: 'happy' }, 430, 1), F(S, 'noa', { mood: 'calm', look: .7 }, 430)) + adult(S, 'mom', 1390, 960, 1, at(0, 26, .9, rc(-86, 14, 172, 16, 6, '#c98d5a') + at(0, -34, .9, tbF(1, undefined, 1, '#35b77c')))),
  ok: S => at(980, 282, 1.05, tbF(1, undefined, 1, '#35b77c')) + ln('M1052 282Q1100 290 1100 380T1130 470', '#8d9aa8', 7) + rc(1112, 436, 40, 48, 8, '#fff', 'stroke="#c3ced8" stroke-width="4"') + rc(1121, 452, 18, 22, 5, '#8d9aa8') + Z(S, 'noa', { mood: 'happy', near: [74, -78, 60, -10], far: [66, -70, 54, -6] }, 830) + at(560, 700, 1, ball(38)) + S.vis(-1, 99, at(980, 170, 1, S.g(S.spin(1, 'opacity:.3', 'opacity:1', 'alternate'), rc(-44, -22, 80, 44, 9, '#fff', 'stroke="#35b77c" stroke-width="7"') + rc(-36, -14, 46, 28, 4, '#35b77c') + rc(38, -9, 9, 18, 4, '#35b77c'))))
});

/* somebody uses mum's phone without asking */
const GAL = (S, k) => hdr(at(0, 0, .5, camI(1.2, '#fff')), '#ff8fb0') + [['noa', -52, -52], ['adam', 52, -52], ['tal', -52, 46], ['dad', 52, 46]].map(([w, x, y], i) => k && i < k ? rc(x - 44, y - 44, 88, 88, 9, 'none', 'stroke="#c3ced8" stroke-width="5" stroke-dasharray="10 9"') : at(x, y, 1, pic(w, 'happy', 1, ['#ffe3b8', '#cfeedd', '#dcd3fb', '#ffd5e1'][i]))).join('') + at(0, 142, .95, trash(1, '#e8504a'));
const PINK = '#ff5f8f';
D('moms', {
  bg: () => R2(),
  ask: S => chat(S, 'maya', { mood: 'calm' }, GAL(S), '#35b77c', PINK) + Q(S, 440, 170),
  T: 4, t: 1.9, bad: S => chat(S, 'maya', { mood: 'happy' }, hdr(at(0, 0, .5, camI(1.2, '#fff')), '#ff8fb0') + [['noa', -52, -52], ['adam', 52, -52], ['tal', -52, 46], ['dad', 52, 46]].map(([w, x, y], i) => { const f = at(0, 0, 1, pic(w, 'happy', 1, ['#ffe3b8', '#cfeedd', '#dcd3fb', '#ffd5e1'][i])), t = 1 + i * .7; return i > 1 ? at(x, y, 1, f) : S.mv([[0, x, y, 1, 1], [t, x, y, 1, 1], [t + .6, 0, 128, .25, 1], [t + .65, 0, 128, .25, 0], [3.9, x, y, 1, 0], [4, x, y, 1, 1]], f, 'ease-in'); }).join('') + at(0, 142, .95, trash(1, '#e8504a')), '#35b77c', PINK),
  hit: S => beam(312, 500, PX, PZ) + turn(S, 1.6, seat(S, 'maya', { mood: 'happy' }, 270, '#35b77c', at(270, 524, 1.5, phB(PINK))), seat(S, 'maya', { mood: 'sad', look: .6 }, 270, '#35b77c', at(270, 524, 1.5, phB(PINK)))) + BP(640, 375, 1.25, GAL(S, 4)) + S.mv([[0, 1390, Y0, BIG], [1.3, 1010, Y0, BIG], [5, 1010, Y0, BIG]], turn(S, 1.3, `<g transform="scale(-1 1)">${side(S, 'mom', { mood: 'calm', walk: [[0, 1.3]] })}</g>`, br(S, {}, front(S, 'mom', { mood: 'sad', look: -.7, ...OPEN, blink: blk(S) })))) + S.vis(2, 99, cloudB(1010, 130, 0, at(0, 0, .95, pic('noa', 'happy', .9)) + at(66, -20, .6, q('#e08a00')))),
  stop: S => chatS(S, 'maya', 'happy', {}, GAL(S), 'mom', at(-36, 0, 1.2, phB(PINK)) + at(40, 4, .8, q()), '#35b77c', PINK),
  ok: S => TBL(560, 120, 720, 120) + at(560, 556, 1.1, `<g transform="rotate(90)">${phB(PINK)}</g>`) + Z(S, 'maya', { mood: 'happy', near: [70, 16, 46, 32] }, 360) + mom0(S, { mood: 'happy', near: [82, 50, 50, 46] }, 790) + say(470, 170, 230, 150, at(-46, 0, 1.25, phB(PINK)) + at(48, 4, .85, q()), -1) + at(980, 180, 1, spinB(S, OKV(1.4), 1.08))
});
/* ================= somebody that I do not know ================= */
const GR = '#8d9aa8', hello = sm => at(0, 0, .72, smile()), fing = (S, x, y) => at(x, y, 1, sway(S, .5, 'translateY(-10px)', 'none', p('M-13 6Q-13-34 0-34T13 6V40Q40 34 42 60L36 104H-26L-46 62Q-44 44-26 54Z', '#f3c49b', 'stroke="#d9a07a" stroke-width="4" stroke-linejoin="round"')));
/* what the unknown one writes: [picture, the answer of the child (the wrong thing)] */
const from = (S, ic, w = 130, h = 92) => hdr(unk(), GR) + inn(-50, ic, w, h);
/* on: a loop of 4 seconds in which the answer goes out */
const goes = (S, y, b, w, h) => S.mv([[0, 0, 60, 1, 0], [.8, 0, 60, 1, 0], [1.1, 0, 0, 1, 1], [3.8, 0, 0, 1, 1], [4, 0, 0, 1, 0]], outg(y, b, w, h));
const more = (S, l) => l.map(([y, b, a, w, h]) => S.vis(a, 99, inn(y, b, w, h))).join('');
const qq = z => at(0, 0, z, q('#e08a00')), noNo = b => b + at(54, -34, .4, XX());
D('msg', {
  bg: () => R1({ rug: '#c9d9f7' }),
  ask: S => chat(S, 'omer', { mood: 'calm' }, from(S, hello()), '#ff9a5c') + Q(S, 440, 170),
  T: 4, t: 2, bad: S => chat(S, 'omer', { mood: 'happy' }, from(S, hello()) + goes(S, 56, hello()), '#ff9a5c'),
  hit: S => beam(312, 500, PX, PZ) + turn(S, 1.8, seat(S, 'omer', { mood: 'happy' }, 270, '#ff9a5c', at(270, 524, 1.5, phB())), seat(S, 'omer', { mood: 'wow' }, 270, '#ff9a5c', at(270, 524, 1.5, phB()))) + BP(PX, 375, PZ, hdr(unk(), GR) + outg(-66, hello(), 104, 74) + more(S, [[8, at(-20, 0, .62, houseI()) + at(28, 0, .5, qq(1)), .9, 118, 66], [78, at(-20, 0, .5, camI()) + at(28, 0, .5, qq(1)), 1.5, 118, 66], [148, at(-20, 0, .62, gift()) + at(28, 0, .5, qq(1)), 2.1, 118, 66]])) + S.vis(2.4, 99, cloudB(440, 170, -1, frown(1))),
  stop: S => chatS(S, 'omer', 'calm', {}, from(S, hello()), 'mom', unk(1.3) , '#ff9a5c'),
  ok: S => showIt(S, 'omer', 'mom', unk(1.35), { c: '#ff9a5c' })
});
D('addr', {
  bg: () => R3({ rug: '#ffe08a' }),
  ask: S => chat(S, 'noa', { mood: 'calm' }, from(S, at(-24, 0, .8, houseI()) + at(36, 0, .62, qq(1))), '#1cb0f6') + Q(S, 440, 170),
  T: 4, t: 2, bad: S => chat(S, 'noa', { mood: 'happy' }, from(S, at(-24, 0, .8, houseI()) + at(36, 0, .62, qq(1))) + goes(S, 62, at(0, 0, .85, houseI())), '#1cb0f6'),
  hit: S => beam(312, 500, PX, PZ) + turn(S, 1.6, seat(S, 'noa', { mood: 'happy' }, 270, '#1cb0f6', at(270, 524, 1.5, phB())), seat(S, 'noa', { mood: 'sad' }, 270, '#1cb0f6', at(270, 524, 1.5, phB()))) + BP(PX, 375, PZ, hdr(unk(), GR) + outg(-56, at(0, 0, .8, houseI())) + S.vis(1, 99, at(0, 76, 1, el(0, 0, 90, 62, '#fff') + at(-44, 0, .9, unk()) + at(34, 0, .95, houseI()) + ln('M-6 40H62', '#e23b32', 0)))) + S.vis(2, 99, cloudB(440, 170, -1, frown(1))),
  stop: S => chatS(S, 'noa', 'calm', {}, from(S, at(-24, 0, .8, houseI()) + at(36, 0, .62, qq(1))), 'dad', at(-42, 4, .95, houseI()) + at(44, 0, .95, lockI()), '#1cb0f6'),
  ok: S => showIt(S, 'noa', 'dad', at(-50, 0, .95, unk()) + at(44, 0, 1, houseI()), { c: '#1cb0f6' })
});
D('pic', {
  bg: () => R4({ rug: '#ffd0de' }),
  ask: S => chat(S, 'maya', { mood: 'calm' }, from(S, at(-24, 0, .68, camI()) + at(38, 0, .62, qq(1))), '#ff8a4c', '#ffc12e') + Q(S, 440, 170),
  T: 4, t: 2, bad: S => chat(S, 'maya', { mood: 'happy' }, from(S, at(-24, 0, .68, camI()) + at(38, 0, .62, qq(1))) + goes(S, 72, pic('maya', 'happy', 1.1), 118, 116), '#ff8a4c', '#ffc12e'),
  hit: S => beam(312, 500, PX - 60, 1.25) + turn(S, 1.6, seat(S, 'maya', { mood: 'happy' }, 270, '#ff8a4c', at(270, 524, 1.5, phB('#ffc12e'))), seat(S, 'maya', { mood: 'sad', look: .6 }, 270, '#ff8a4c', at(270, 524, 1.5, phB('#ffc12e')))) + BP(PX - 100, 375, 1.25, hdr(unk(), GR) + outg(-20, pic('maya', 'happy', 1.15), 118, 118)) + [[930, 190, 1], [1080, 300, 1.4], [930, 430, 1.8], [1080, 560, 2.2]].map(([x, y, t]) => S.mv([[0, 700, 350, .3, 0], [t - .4, 700, 350, .3, 0], [t - .35, 700, 350, .3, 1], [t, x, y, 1, 1], [5, x, y, 1, 1]], phF(1.7, at(0, 0, .28, pic('maya')), '#c9d2da'))).join('') + S.vis(2.5, 99, cloudB(380, 170, -1, frown(1))),
  stop: S => chatS(S, 'maya', 'calm', {}, from(S, at(-24, 0, .68, camI()) + at(38, 0, .62, qq(1))), 'mom', at(-34, 0, .9, camI()) + at(56, 0, .5, XX()), '#ff8a4c', '#ffc12e'),
  ok: S => showIt(S, 'maya', 'mom', at(-50, 0, .95, unk()) + at(44, 0, .85, camI()), { c: '#ff8a4c', pc: '#ffc12e' })
});
/* somebody asks for a secret */
D('secret', {
  bg: () => R2({ rug: '#c7e9d8' }),
  ask: S => chat(S, 'adam', { mood: 'calm' }, from(S, at(0, 0, .85, shush())), '#ffc12e') + Q(S, 440, 170),
  bad: S => seat(S, 'adam', { mood: 'sad', ...SHY }, 270, '#ffc12e') + Z(S, 'dad', { mood: 'calm', near: [60, 40, 38, 44] }, 830, 1, BIG) + say(690, 170, 180, 140, q(), 1) + cloudB(440, 170, -1, at(-44, 0, .85, unk()) + at(46, 0, .85, shush())),
  hit: S => seat(S, 'adam', { mood: 'sad', ...SHY }, 270, '#ffc12e') + S.vis(1, 99, drops2(S, 247, 422)) + S.vis(.3, 99, cloudB(440, 170, -1, at(-44, 0, .85, unk()) + at(46, 0, .85, shush()))) + S.vis(1.6, 99, at(270, 560, 1, sway(S, .5, 'scale(1.1)', 'none', ln('M-16-10q8-10 16 0t16 0M-16 8q8-10 16 0t16 0', '#fff', 7)))) + at(860, 712, 1.3, sh(60, 8)) + S.vis(-1, 99, at(860, 716, 1.35, teddy(1.3))),
  stop: S => turn(S, 1.4, seat(S, 'adam', { mood: 'sad', ...SHY }, 270, '#ffc12e'), seat(S, 'adam', { mood: 'calm', look: .8, ...SHY }, 270, '#ffc12e')) + adult(S, 'dad', 1390, 720, 1, at(-40, 2, .8, face('adam')) + at(44, 2, .8, heart('#ff5f8f'))),
  ok: S => showIt(S, 'adam', 'dad', at(-50, 0, .9, unk()) + at(46, 0, .9, shush()), { c: '#ffc12e', more: love(S, 1000, 230, 1) })
});
/* wants to meet */
D('meet', {
  bg: (S, m) => R4({ wall: '#fff0d6', rug: m == 'ok' ? '#9fd6c9' : '' }) + DOOR(m == 'ok' ? 920 : 820, m != 'ok' && m != 'ask' && m != 'stop'),
  ask: S => chat(S, 'tal', { mood: 'calm' }, from(S, at(-26, 4, .5, tree(0, 60, 1)) + at(38, 0, .62, qq(1))), '#35b77c') + Q(S, 440, 170),
  T: 4, t: 1.7, bad: S => BP(200, 330, 1.05, hdr(unk(), GR) + inn(-50, at(-26, 4, .5, tree(0, 60, 1)) + at(38, 0, .62, qq(1)), 130, 92) + outg(56, at(0, 0, .7, OKV(1.2)))) + S.mv([[0, 420, 716, 1.5, 0], [.12, 430, 716, 1.5, 1], [2.9, 860, 610, 1.28, 1], [3.8, 960, 520, 1.1, 1], [4, 970, 516, 1.1, 0]], side(S, 'tal', { mood: 'happy', walk: [[0, 4]] })),
  hit: S => come(S, 'mom', 160, 560, 0, 1.4, { mood: 'calm' }, { mood: 'wow', near: [50, 10, 40, 30] }, BIG) + come(S, 'dad', -160, 270, 0, 1.6, { mood: 'calm' }, { mood: 'wow', near: [80, -10, 50, 20] }, BIG) + S.vis(2.2, 99, cloudB(480, 140, 1, at(-24, 0, 1.1, face('tal', 1, 'calm')) + at(56, 0, .8, q('#e08a00')))),
  stop: S => turn(S, 1.4, Z(S, 'tal', { mood: 'happy' }, 640), Z(S, 'tal', { mood: 'calm' }, 640, 1)) + adult(S, 'dad', -170, 260, 0, at(-46, 0, .85, unk()) + at(46, 0, .8, q()), { dx: 110 }),
  ok: S => showIt(S, 'tal', 'dad', at(-50, 0, .95, unk()) + at(46, 6, .5, tree(0, 60, 1)), { c: '#35b77c' })
});
/* the password */
const PASS = (S, n = 4) => at(0, -84, 1.35, lockI()) + rc(-88, -4, 176, 56, 16, '#fff', 'stroke="#c3ced8" stroke-width="4"') + [-60, -20, 20, 60].map((x, i) => i < n ? el(x, 24, 10, 10, INK) : ln(`M${x - 9} 36H${x + 9}`, '#c3ced8', 5)).join('') + [0, 1, 2, 3, 4, 5].map(i => rc(-84 + i % 3 * 60, 74 + (i / 3 | 0) * 50, 48, 38, 9, ['#cfe6f5', '#ffe3b8'][i % 2])).join('');
const castle = (z = 1) => at(0, 0, z, rc(-44, -40, 88, 60, 4, '#b08cf5') + [-52, 26].map(x => rc(x, -66, 28, 86, 4, '#9b6bec') + p(`M${x - 5}-64L${x + 14}-96 ${x + 33}-64Z`, '#ff8fb0')).join('') + p('M-12 20V-6Q0-22 12-6V20Z', '#5b3f9a'));
D('pass', {
  bg: () => R3({ rug: '#cfeedd' }),
  ask: S => chat(S, 'noa', { mood: 'calm', look: .6 }, PASS(S), '#9b8bf0') + Z(S, 'adam', { mood: 'happy', near: [44, 30, 34, 36] }, 1080, 1, 1.4) + Q(S, 440, 170),
  bad: S => BP(980, 340, 1.1, PASS(S)) + Z(S, 'noa', { mood: 'happy', near: [52, 10, 38, 30], hold: at(66, -150, 1, phB()) }, 260) + Z(S, 'adam', { mood: 'happy', near: [30, -40, 40, 0] }, 620, 1) + say(420, 170, 210, 140, at(-46, 0, .9, keyI()) + [0, 1, 2].map(i => el(20 + i * 26, 0, 9, 9, INK)).join(''), -1),
  hit: S => beam(312, 500, PX, PZ) + turn(S, 1.7, seat(S, 'noa', { mood: 'happy' }, 270, '#9b8bf0', at(270, 524, 1.5, phB())), seat(S, 'noa', { mood: 'sad' }, 270, '#9b8bf0', at(270, 524, 1.5, phB()))) + BP(PX, 375, PZ, rc(-104, 40, 208, 128, 0, '#8fd070') + p('M-104 150V168Q-104 186-86 186H86Q104 186 104 168V150Z', '#8fd070') + el(66, -140, 18, 18, '#ffc12e') + S.mv([[0, 0, 40, 1, 1], [1.2, 0, 40, 1, 1], [1.7, 0, 40, .2, 0], [5, 0, 40, .2, 0]], castle(1.3)) + S.vis(1.8, 99, at(0, 40, 1.3, ln('M-52 20V-62L-38-94-24-62V-40H24V-62L38-94 52-62V20Z', '#9fb4c9', 6, 'stroke-dasharray="12 11"')) + at(0, 0, .9, q('#e08a00')))) + S.vis(2.3, 99, drops2(S, 247, 422)),
  stop: S => turn(S, 1.4, Z(S, 'noa', { mood: 'happy', near: [52, 10, 38, 30], hold: at(66, -150, 1, phB()) }, 200), Z(S, 'noa', { mood: 'calm', near: [40, 40, 34, 40], hold: at(56, -120, 1, phB()) }, 200)) + Z(S, 'adam', { mood: 'calm' }, 540, 1) + adult(S, 'mom', 1390, 920, 1, lockI(1.2)),
  ok: S => BP(980, 340, 1.1, PASS(S, 4)) + F(S, 'adam', { mood: 'happy', back: 1 }, 620) + F(S, 'noa', { mood: 'happy', L: [18, 30, -22, 34], R: [-6, 20, 30, 30], hold: at(2, -122, 1, phB()) + K.arm(30, -152, 44, -110, 10, -132, WHO.noa) }, 260) + at(440, 220, 1, spinB(S, at(0, 0, 1.2, lockI()), 1.08))
});
/* "you won!" */
const WIN = (S, z = 1) => at(0, 0, z, rc(-92, -96, 184, 176, 18, '#fff3c4', 'stroke="#ff8a4c" stroke-width="7"') + sway(S, .5, 'scale(1.08)', 'none', at(0, -10, 1.15, gift())) + S.g(S.spin(.4, 'opacity:.2', 'opacity:1', 'alternate'), [[-66, -66], [66, -66], [-66, 40], [66, 40]].map(a => star(a[0], a[1], 13, '#ff5f8f')).join('')) + rc(-54, 48, 108, 40, 14, '#35b77c') + p('M-8 56L12 68-8 80Z', '#fff')), GAMEB = rc(-104, 60, 208, 100, 0, '#8fd070') + p('M-104 150V168Q-104 186-86 186H86Q104 186 104 168V150Z', '#8fd070') + el(64, -146, 18, 18, '#ffc12e') + el(-50, -140, 30, 14, '#fff');
D('win', {
  bg: () => R1({ rug: '#ffc7dc' }),
  ask: S => chat(S, 'tal', { mood: 'wow' }, GAMEB + WIN(S), '#9b6bec', '#ff8a4c') + Q(S, 440, 170),
  bad: S => chat(S, 'tal', { mood: 'happy' }, GAMEB + WIN(S), '#9b6bec', '#ff8a4c') + fing(S, PX + 24, 510),
  hit: S => beam(312, 500, PX, PZ) + turn(S, 1.6, seat(S, 'tal', { mood: 'happy' }, 270, '#9b6bec', at(270, 524, 1.5, phB('#ff8a4c'))), seat(S, 'tal', { mood: 'sad' }, 270, '#9b6bec', at(270, 524, 1.5, phB('#ff8a4c')))) + BP(PX, 375, PZ, GAMEB + [[-40, -100, .52, .2], [44, -40, .55, .6], [-34, 34, .58, 1], [40, 104, .55, 1.4], [-46, 128, .46, 1.8]].map(([x, y, z, t]) => S.mv([[0, x, y, .1, 0], [t, x, y, .1, 0], [t + .2, x, y, z * 1.1, 1], [t + .34, x, y, z, 1], [5, x, y, z, 1]], WIN(S))).join('')) + S.vis(2.3, 99, cloudB(440, 170, -1, frown(1))),
  stop: S => chatS(S, 'tal', 'happy', {}, GAMEB + WIN(S), 'dad', at(-34, 6, .9, gift()) + at(56, 0, .5, XX()), '#9b6bec', '#ff8a4c'),
  ok: S => showIt(S, 'tal', 'dad', at(-44, 6, .95, gift()) + at(50, 4, .8, q()), { c: '#9b6bec', pc: '#ff8a4c' })
});
/* something that is not nice to see */
const FOG = (S, z = 1) => at(0, 0, z, sway(S, 1.4, 'scale(1.06)', 'none', p('M-70 60Q-96 20-66-10-70-60-24-62 0-92 30-62 74-60 66-10 96 20 70 60 40 44 24 62 0 46-24 62-44 44-70 60Z', '#7a6b9c') + el(-24, -14, 13, 16, '#fff') + el(24, -14, 13, 16, '#fff') + el(-22, -12, 6, 7, INK) + el(26, -12, 6, 7, INK) + ln('M-20 24Q0 12 20 24', '#4b3f6b', 7)));
const DARK = rc(-104, -186, 208, 372, 18, '#3f3a5c');
D('scary', {
  bg: (S, m) => m == 'hit' ? RN() : R2({ rug: '#ffd9a0' }),
  ask: S => chat(S, 'omer', { mood: 'wow' }, DARK + FOG(S, 1.05), '#ff8a4c', '#1cb0f6') + Q(S, 440, 170),
  bad: S => chat(S, 'omer', { mood: 'sad' }, DARK + FOG(S, 1.05), '#ff8a4c', '#1cb0f6'),
  hit: S => at(560, 712, 1.35, sh(300) + rc(-290, -230, 26, 232, 8, '#c98d5a') + rc(264, -150, 26, 152, 8, '#c98d5a') + rc(-276, -100, 552, 50, 12, '#fff') + rc(-262, -140, 110, 50, 20, '#fff')) + at(560, 712, 1.35, `<g transform="translate(-196 -146)">${K.headF(WHO.omer, 'wow', { blink: blk(S), look: .6 })}</g>` + p('M-146-124Q40-170 262-116V-44H-154Z', '#6f9bea') + el(-128, -112, 12, 12, WHO.omer.s) + rc(-278, -58, 556, 22, 8, '#c98d5a')) + S.vis(.8, 99, cloudB(560, 220, -1, FOG(S, .62) , 1.15)),
  stop: S => chatS(S, 'omer', 'sad', {}, DARK + FOG(S, 1), 'mom', at(-40, 0, 1.2, `<g transform="rotate(180)">${phB('#1cb0f6')}</g>`) + at(44, 0, .8, heart('#ff5f8f')), '#ff8a4c', '#1cb0f6'),
  ok: S => TBL(200, 130, 720, 120) + at(200, 552, 1.2, `<g transform="rotate(90)">${phB('#1cb0f6')}</g>`) + at(200, 440, 1, OKV(.9)) + at(640, Y0, 1.45, K.pair(S, 'mom', 'omer', { mood: 'happy', look: .5, blink: blk(S) }, { mood: 'calm', look: -.6, blink: blk(S) })) + love(S, 640, 190, 1.1) + say(900, 200, 190, 150, at(0, 4, .8, at(0, 0, 1, FOG(S, .7))), 1)
});
/* a call from somebody that we do not know */
const RINGS = S => S.g(S.spin(.4, 'opacity:.2', 'opacity:1', 'alternate'), ln('M-66-40L-86-58M-70 0H-96M66-40L86-58M70 0H96', '#ff8a4c', 10)), CALLS = (S, f, on) => at(0, -84, 1.5, f) + el(-52, 118, 34, 34, '#35b77c') + at(-52, 116, .62, callI()) + el(52, 118, 34, 34, '#e8504a') + `<g transform="translate(52 122) rotate(135) scale(.62)">${callI()}</g>` + (on ? '' : S.g(S.spin(.7, 'opacity:.2', 'opacity:1', 'alternate'), el(0, -84, 74, 74, 'none', 'stroke="#fff" stroke-width="7"')));
const onEar = (k, c) => ({ near: [-6, -34, 44, 10], hold: `<g transform="translate(-8 -${WHO[k].big ? 270 : 214}) rotate(8) scale(.95)">${phB(c)}</g>` + el(-7, WHO[k].big ? -252 : -196, 14, 11, WHO[k].s) });
D('unk', {
  bg: () => R4({ rug: '#d7c4f7' }),
  ask: S => TBL(300, 200, 720, 130) + BP(780, 350, 1.3, CALLS(S, unk()), '#9fb4c9') + at(300, 530, 1.3, sway(S, .12, 'rotate(5deg)', 'rotate(-5deg)', `<g transform="rotate(90)">${phF(1, '', '#9fb4c9')}</g>`)) + at(300, 530, 1, RINGS(S)) + F(S, 'maya', { mood: 'calm', look: -.6 }, 520, 1.45, 706) + Q(S, 520, 190),
  bad: S => TBL(180, 160, 720, 130) + BP(880, 350, 1.25, CALLS(S, unk(), 1), '#9fb4c9') + Z(S, 'maya', { mood: 'open', ...onEar('maya', '#ffc12e') }, 420) + say(600, 200, 210, 150, at(-44, 0, 1, `<g opacity=".45">${face('mom', .9)}</g>` + el(0, 0, 40, 40, 'none', 'stroke="#8d9aa8" stroke-width="5" stroke-dasharray="9 9"')) + at(50, 4, .85, houseI()), -1),
  hit: S => TBL(180, 160, 720, 130) + BP(880, 350, 1.25, CALLS(S, unk(), 1), '#9fb4c9') + turn(S, 1.7, Z(S, 'maya', { mood: 'open', ...onEar('maya', '#ffc12e') }, 420), Z(S, 'maya', { mood: 'sad', ...onEar('maya', '#ffc12e') }, 420)) + qs(S, [[640, 130, 1.1, .7], [700, 240, 1, 1.1], [620, 330, .9, 1.5], [560, 210, .8, 1.9]]) + S.vis(2.2, 99, tears(S, 440)),
  stop: S => TBL(180, 160, 720, 130) + turn(S, 1.4, Z(S, 'maya', { mood: 'calm', ...onEar('maya', '#ffc12e') }, 420), Z(S, 'maya', { mood: 'calm', near: [70, 6, 46, 26], hold: at(80, -140, 1, phB('#ffc12e')) }, 420)) + adult(S, 'dad', 1390, 820, 1, at(-40, 0, .9, face('dad')) + at(46, 0, .9, callI('#35b77c'))),
  ok: S => TBL(150, 130, 720, 130) + Z(S, 'maya', { mood: 'happy', near: [50, 60, 36, 50] }, 400) + Z(S, 'dad', { mood: 'calm', ...onEar('dad', '#ffc12e') }, 720, 1, BIG) + BP(1040, 330, 1, CALLS(S, unk(), 1), '#9fb4c9') + at(560, 200, 1.1, spinB(S, OKV(1.3), 1.08))
});

/* ================= friends, and what we send ================= */
const PLATE = (z = 1) => at(0, 0, z, el(0, 0, 66, 15, '#fff', 'stroke="#c3d2de" stroke-width="5"') + p('M-44-4V-34Q-44-42-34-42H30L46-20V-4Z', '#7a4a2a') + p('M-44-24H43V-15H-44Z', '#ffe3b8') + p('M-44-34Q-44-46-34-46H28L40-32Q30-24 20-32 8-22-4-32-16-22-26-32-36-24-44-34Z', '#54301a') + el(-10, -52, 9, 9, '#e8504a'));
/* noa eats at a table; her face has sauce on it */
const eatN = (S, o, x = 830) => at(x, 712, 1.05, chair('#ff9a5c')) + N(S, 'noa', { L: [-18, 34, -34, 24], R: [18, 34, 34, 24], ...o }, x, 1.5, 712) + (o.back ? '' : S.g('', at(x + (o.look || 0) * 9 * 1.5, 712 - 188 * 1.5, 1.5, SAUCE))) + at(x, 738, 1.3, table(280, 128, '#e0b07a')) + `<g transform="translate(${x} 566)">${PLATE(1.15)}</g>`;
const FLASH = (S, x, y) => at(x, y, 1, S.g(S.spin(.5, 'opacity:.15;transform:scale(.8)', 'opacity:1;transform:scale(1.1)', 'alternate'), ln('M0-34V-60M24-24L42-42M34 0H60M24 24L42 42M0 34V60', '#ffb01f', 10)));
const shoot = (S, k, o, x, c) => Z(S, k, { near: [66, -22, 48, 12], far: [60, -12, 46, 16], hold: at(74, -186, 1, phB(c)), ...o }, x);
D('snap', {
  bg: () => R4({ wall: '#fff0d6', rug: '' }) + shelf(80, 260, 200, plant(140, 260, .7)),
  ask: S => Z(S, 'omer', { mood: 'happy', near: [54, 30, 36, 40], hold: at(66, -128, 1, phB('#1cb0f6')) }, 330) + eatN(S, { mood: 'happy' }) + Q(S, 480, 230),
  T: 2, bad: S => shoot(S, 'omer', { mood: 'happy' }, 380, '#1cb0f6') + FLASH(S, 540, 430) + eatN(S, { mood: 'wow', look: -.7, L: [-46, 6, -44, 26] }),
  hit: S => shoot(S, 'omer', { mood: 'wow' }, 330, '#1cb0f6') + turn(S, 1, eatN(S, { mood: 'wow', look: -.7, L: [-46, 6, -44, 26] }), eatN(S, { mood: 'sad' })) + S.vis(1.4, 99, drops2(S, 807, 420)) + pop(S, 600, 330, BP(0, 0, .62, at(0, -10, 2, pic('noa', 'wow', 1, '#ffe3b8', SAUCE))), .3),
  stop: S => turn(S, 1.4, shoot(S, 'omer', { mood: 'happy' }, 300, '#1cb0f6'), Z(S, 'omer', { mood: 'calm', near: [50, 40, 36, 44], hold: at(62, -118, 1, phB('#1cb0f6')) }, 300)) + eatN(S, { mood: 'calm', look: -.5 }, 680) + adult(S, 'mom', 1390, 1060, 1, at(-38, 0, .8, camI()) + at(50, 2, .8, q())),
  ok: S => Z(S, 'omer', { mood: 'happy', near: [54, 30, 36, 40], hold: at(66, -128, 1, phB('#1cb0f6')) }, 330) + say(430, 170, 220, 150, at(-42, 0, .85, camI()) + at(54, 2, .85, q()), -1) + at(830, 712, 1.05, chair('#ff9a5c')) + N(S, 'noa', { mood: 'happy', look: -.5, L: [-18, 34, -34, 24], R: [46, -46, 46, -4] }, 830, 1.5, 712) + at(830, 738, 1.3, table(280, 128, '#e0b07a')) + at(830, 566, 1, PLATE(1.15)) + say(1020, 210, 150, 130, OKV(1.2), 1)
});
/* a photo of a friend goes to everybody */
const FUN = pic('tal', 'open', 1.15, '#dcd3fb', SAUCE), GRP = hdr(at(-16, 0, .8, face('noa')) + at(16, 4, .8, face('adam')), '#35b77c');
D('share', {
  bg: () => R3({ rug: '#c9d9f7' }),
  ask: S => chat(S, 'adam', { mood: 'calm' }, GRP + at(0, 0, 1.35, FUN) + el(0, 130, 36, 36, '#35b77c') + p('M-13 114L18 130-13 146-6 130Z', '#fff'), '#4aa8f0', '#ff5f8f') + Q(S, 440, 170),
  T: 4, t: 2, bad: S => chat(S, 'adam', { mood: 'happy' }, GRP + goes(S, -30, FUN, 122, 118) + S.vis(1.7, 3.8, inn(76, at(-26, 0, .6, laugh()) + at(26, 0, .6, laugh()), 118, 66)), '#4aa8f0', '#ff5f8f'),
  hit: S => beam(312, 500, PX, PZ) + seat(S, 'tal', { mood: 'sad' }, 270, '#9b8bf0', at(270, 524, 1.5, phB('#ffc12e'))) + S.vis(1.4, 99, drops2(S, 247, 422)) + BP(PX, 375, PZ, GRP + inn(-36, FUN, 122, 118) + more(S, [[66, at(-26, 0, .6, laugh()) + at(26, 0, .6, laugh()), .7, 118, 66], [140, at(-26, 0, .6, laugh()) + at(26, 0, .6, laugh()), 1.2, 118, 66]])),
  stop: S => chatS(S, 'adam', 'happy', {}, GRP + at(0, 10, 1.3, FUN), 'mom', at(-36, 0, .85, face('tal')) + at(50, 2, .8, q()), '#4aa8f0', '#ff5f8f'),
  ok: S => Z(S, 'adam', { mood: 'happy', near: [70, 0, 46, 24], hold: at(80, -146, 1.05, phB('#ff5f8f')) }, 350) + Z(S, 'tal', { mood: 'happy', near: [58, 14, 40, 32] }, 720, 1) + say(480, 170, 230, 150, at(-46, 0, .72, FUN) + at(56, 2, .85, q()), -1) + BP(1010, 360, 1, at(0, -50, 1.3, FUN) + at(0, 110, 1.05, trash(1, '#e8504a')))
});
/* a message that hurts, in the class group */
D('mean', {
  bg: () => R1({ wall: '#e0f4e8', rug: '#ffc7a8' }),
  ask: S => chat(S, 'noa', { mood: 'calm' }, hdr(face('maya'), '#9b6bec') + inn(-46, pic('maya', 'happy', 1.02, '#cfeedd'), 112, 108), '#ff8fb0') + Q(S, 440, 170),
  T: 4, t: 2, bad: S => chat(S, 'noa', { mood: 'angry' }, hdr(face('maya'), '#9b6bec') + inn(-46, pic('maya', 'happy', 1.02, '#cfeedd'), 112, 108) + goes(S, 74, rude(.8), 118, 84), '#ff8fb0'),
  hit: S => beam(312, 500, PX, PZ) + turn(S, 1, seat(S, 'maya', { mood: 'happy' }, 270, '#35b77c', at(270, 524, 1.5, phB('#ffc12e'))), seat(S, 'maya', { mood: 'sad' }, 270, '#35b77c', at(270, 524, 1.5, phB('#ffc12e')))) + BP(PX, 375, PZ, hdr(face('noa'), '#ff8a4c') + outg(-46, pic('maya', 'happy', 1.02, '#cfeedd'), 112, 108) + more(S, [[74, rude(.8), .7, 118, 84]])) + S.vis(1.6, 99, drops2(S, 247, 422)) + S.vis(2, 99, at(440, 190, 1.2, heart('#b9c4cf') + ln('M4-28L-12-6 10 6-2 32', '#fff', 7))),
  stop: S => chatS(S, 'noa', 'angry', {}, hdr(face('maya'), '#9b6bec') + inn(-46, pic('maya', 'happy', 1.02, '#cfeedd'), 112, 108), 'mom', at(-40, 0, .85, face('maya')) + at(46, 2, .85, heart('#ff5f8f')), '#ff8fb0'),
  To: 4, to: 2, ok: S => chat(S, 'noa', { mood: 'happy' }, hdr(face('maya'), '#9b6bec') + inn(-46, pic('maya', 'happy', 1.02, '#cfeedd'), 112, 108) + goes(S, 74, at(-26, 2, .62, heart('#ff5f8f')) + at(28, 0, .62, smile()), 118, 84), '#ff8fb0') + love(S, 440, 190, 1)
});
/* message after message after message */
D('many', {
  bg: (S, m) => R2({ rug: '#ffd0de' }),
  ask: S => chat(S, 'tal', { mood: 'calm', look: .5 }, hdr(face('omer'), '#ff8a4c') + outg(-60, at(-22, 0, .8, ball(34)) + at(32, 0, .55, qq(1)), 118, 74), '#1cb0f6', '#ffc12e') + Q(S, 440, 170),
  T: 3, bad: S => chat(S, 'tal', { mood: 'open' }, `<clipPath id="mm"><rect x="-104" y="-108" width="208" height="290" rx="4"/></clipPath><g clip-path="url(#mm)">${S.g(S.a([[0, 'transform:none'], [3, 'transform:translateY(-240px)']]), Array.from({ length: 10 }, (_, i) => outg(-64 + i * 60, i % 2 ? q('#e08a00').replace(/^/, '<g transform="scale(.5)">') + '</g>' : at(0, 0, .5, ball(34)), 88, 50)).join(''))}</g>` + hdr(face('omer'), '#ff8a4c'), '#1cb0f6', '#ffc12e'),
  hit: S => at(440, 712, 1.05, chair('#4aa8f0')) + turn(S, 1.6, N(S, 'omer', { mood: 'wow', look: .7, ...MT }, 440, 1.5, 712), N(S, 'omer', { mood: 'sad', look: .6, L: [-26, -62, -56, -10], R: [26, -62, 56, -10] }, 440, 1.5, 712)) + DK(480) + at(420, DY, 1.15, book('#35b77c')) + at(640, DY + 2, 1.15, turn(S, 2.6, S.g(S.spin(.12, 'transform:rotate(7deg)', 'transform:rotate(-7deg)', 'alternate'), `<g transform="rotate(84) scale(1 .8)">${phF(1, '', '#8fd8ff')}</g>`) + at(0, -30, .6, RINGS(S)), `<g transform="rotate(84) scale(1 .8)">${phF(1, '', '#2b3340')}</g>`)) + [[760, 330, .3], [850, 230, .8], [980, 300, 1.2], [900, 420, 1.6], [1060, 190, 1.9], [1060, 420, 2.2]].map(([x, y, t], i) => S.mv([[0, 660, 470, .1, 0], [t, 660, 470, .1, 0], [t + .3, x, y, 1, 1], [5, x, y, 1, 1]], rc(-52, -34, 104, 68, 18, '#fff') + at(0, 0, .55, i % 2 ? qq(1) : ball(38)))).join(''),
  stop: S => chatS(S, 'tal', 'open', {}, hdr(face('omer'), '#ff8a4c') + [-70, -14, 42].map((y, i) => outg(y, i % 2 ? at(0, 0, .5, qq(1)) : at(0, 0, .5, ball(34)), 88, 48)).join(''), 'mom', hour(1.05), '#1cb0f6', '#ffc12e'),
  To: 6, to: 5, ok: S => BP(900, 375, PZ, hdr(face('omer'), '#ff8a4c') + outg(-60, at(-22, 0, .8, ball(34)) + at(32, 0, .55, qq(1)), 118, 74) + S.vis(3, 5.8, inn(40, at(-24, 0, .8, OKV()) + at(26, 0, .62, smile()), 118, 74))) + G0(S, 'tal', { mood: 'happy', look: .4 }, 300) + at(520, 734, 1, tower(5)) + `<g transform="translate(690 716) rotate(90)">${phB('#ffc12e')}</g>`
});
/* a friend is ill, and writes to me */
const ILL = pic('noa', 'sad', 1.05, '#cfe0ec', `<g transform="rotate(-24)">${rc(4, 20, 46, 9, 4, '#fff', 'stroke="#8d9aa8" stroke-width="3"')}${rc(4, 22, 14, 5, 2, '#e8504a')}</g>`);
const bedK = (S, k, m, o = {}, x = 440) => at(x, 712, 1.35, sh(300) + rc(-290, -230, 26, 232, 8, '#c98d5a') + rc(264, -150, 26, 152, 8, '#c98d5a') + rc(-276, -100, 552, 50, 12, '#fff') + `<g transform="translate(-190 -112)">${rc(-66, -44, 60, 96, 22, '#fff', 'stroke="#e1e8ee" stroke-width="3"')}<g transform="translate(0 106)">${br(S, {}, front(S, k, { sit: 1, noShadow: 1, mood: m, blink: blk(S), ...o }))}</g></g>` + p('M-250-92Q-190-122-120-104 60-140 262-104V-44H-256Z', o.c || '#8fd0f0') + rc(-278, -58, 556, 22, 8, '#c98d5a'));
D('kind', {
  bg: (S, m) => m == 'hit' ? R3({ rug: '' }) + frame(640, 170, flower(.8)) : R4({ wall: '#e4e9ff' }),
  ask: S => chat(S, 'omer', { mood: 'calm' }, hdr(face('noa'), '#ff8a4c') + inn(-46, ILL, 112, 110), '#ffc12e', '#1cb0f6') + Q(S, 440, 170),
  T: 4, t: 2, bad: S => BP(980, 350, 1.2, hdr(face('noa'), '#ff8a4c') + inn(-46, ILL, 112, 110)) + TBL(180, 140, 720, 120) + at(180, 552, 1.2, `<g transform="rotate(90)">${phF(1, '', '#8fd8ff')}</g>`) + S.mv([[0, 300, 716, 1.5, 0], [.12, 310, 716, 1.5, 1], [3.8, 760, 716, 1.5, 1], [4, 780, 716, 1.5, 0]], side(S, 'omer', { mood: 'happy', walk: [[0, 4]] })),
  hit: S => bedK(S, 'noa', 'sad', { ...HD, hold: at(2, -122, 1, phB()) }) + BP(960, 340, 1.2, hdr(face('omer'), '#35b77c') + outg(-46, ILL, 112, 110) + S.vis(1, 99, at(36, 74, 1, rc(-59, -40, 118, 80, 18, 'none', 'stroke="#9fb4c9" stroke-width="5" stroke-dasharray="12 11"') + at(0, 0, .62, qq(1))))) + S.vis(1.8, 99, cloudB(420, 190, -1, face('omer', .95) + at(60, -30, .6, q('#e08a00')))),
  stop: S => chatS(S, 'omer', 'calm', {}, hdr(face('noa'), '#ff8a4c') + inn(-46, ILL, 112, 110), 'mom', at(-36, 0, .85, heart('#ff5f8f')) + at(46, -8, .8, flower()), '#ffc12e', '#1cb0f6'),
  To: 4, to: 2, ok: S => chat(S, 'omer', { mood: 'happy' }, hdr(face('noa'), '#ff8a4c') + inn(-46, ILL, 112, 110) + goes(S, 76, at(-28, 2, .7, heart('#ff5f8f')) + at(28, -8, .75, flower()), 126, 88), '#ffc12e', '#1cb0f6') + love(S, 440, 190, 1)
});
/* a video call with grandma */
const GLASS = ln('M-31 0a13 13 0 1 0 26 0a13 13 0 1 0 -26 0M5 0a13 13 0 1 0 26 0a13 13 0 1 0 -26 0M-5-2H5', '#8a5fc0', 4), granS = (S, m = 'happy', wv) => `<clipPath id="gr"><rect x="-214" y="-144" width="428" height="288" rx="14"/></clipPath><g clip-path="url(#gr)">${rc(-214, -144, 428, 288, 0, '#ffeccb')}${rc(90, -120, 90, 80, 6, '#bfe8ff', 'stroke="#fff" stroke-width="8"')}<g transform="translate(0 380) scale(1.5)">${br(S, {}, front(S, 'gran', { mood: m, blink: blk(S), noShadow: 1, ...(wv ? { R: [0, 2, 0, 1] } : {}) }))}<g transform="translate(0 -269) scale(.9)">${GLASS}</g>${wv ? `<g transform="translate(33 -217)">${S.g(S.spin(.5, 'transform:rotate(12deg)', 'transform:rotate(-12deg)', 'alternate'), K.arm(0, 0, 52, -6, 46, -54, WHO.gran, 27))}</g>` : ''}</g></g>`;
const cam0 = (S, k, bg = '#cfe3ff', more = '') => at(152, 86, 1, rc(-54, -46, 108, 92, 10, '#fff') + rc(-48, -40, 96, 80, 7, bg) + (k ? `<g transform="translate(0 8) scale(.68)">${K.headF(WHO[k], 'happy')}</g>` : more));
const STD = x => at(x, 716, 1.3, table(420, 120, '#c98d5a')) + p(`M${x - 60} 562L${x - 30} 520H${x + 30}L${x + 60} 562Z`, '#8d9aa8');
const waveK = (S, k, o, x, z = 1.5) => F(S, k, { ...o, R: [0, 2, 0, 1] }, x, z) + at(x, Y0, z, `<g transform="translate(27 -159)">${S.g(S.spin(.45, 'transform:rotate(12deg)', 'transform:rotate(-12deg)', 'alternate'), K.arm(0, 0, 48, -6, 42, -52, WHO[k]))}</g>`);
D('gran', {
  bg: () => R1({ wall: '#ffe6ee', rug: '#c7e9d8' }),
  ask: S => STD(810) + BT(810, 360, 1.05, granS(S, 'happy') + cam0(S, 'maya')) + F(S, 'maya', { mood: 'calm', look: .6 }, 300) + Q(S, 440, 200),
  T: 4, t: 1.6, bad: S => STD(810) + BT(810, 360, 1.05, granS(S, 'wow') + cam0(S, '', '#ffe6ee')) + S.mv([[0, 520, 726, 1.5, 0], [.12, 510, 726, 1.5, 1], [3.8, 60, 726, 1.5, 1], [4, 40, 726, 1.5, 0]], `<g transform="scale(-1 1)">${side(S, 'maya', { mood: 'happy', walk: [[0, 4]] })}</g>`),
  hit: S => STD(810) + BT(810, 360, 1.05, turn(S, 1.2, granS(S, 'wow').replace(/"gr"|#gr/g, m => m.replace('gr', 'ga')), granS(S, 'sad')) + cam0(S, '', '#ffe6ee')) + G0(S, 'maya', { mood: 'happy', look: -.4 }, 250) + at(420, 690, 1, ball(38)) + S.vis(1.8, 99, say(470, 200, 180, 140, at(-34, 0, .8, face('maya')) + at(46, 2, .75, q('#e08a00')), 1)),
  stop: S => STD(640) + BT(640, 360, .95, granS(S, 'happy') + cam0(S, 'maya')) + turn(S, 1.4, Z(S, 'maya', { mood: 'happy' }, 250, 1), Z(S, 'maya', { mood: 'calm' }, 250)) + adult(S, 'mom', 1390, 1050, 1, at(0, -4, .95, WAVE(S)), { dx: -40, y: 120 }),
  ok: S => STD(810) + BT(810, 360, 1.05, granS(S, 'happy', 1) + cam0(S, 'maya')) + waveK(S, 'maya', { mood: 'happy', look: .5 }, 300) + love(S, 470, 230, 1)
});

/* ================= step by step ================= */
const st = (n, T, t, f) => sc(n, T, t, f), OUT = () => park({ trees: 0 }) + tree(130, 470, 1.4) + tree(1090, 470, 1.35, '#79cb62');
/* the time of the tablet */
const T1 = () => R1({ rug: '#ffd9a0', wall: '#e0f4e8' }) + plant(1110, 500, 1);
st('t1', 3, 1, S => T1() + TBL(600, 200, 716, 128) + timer(S, 600, 482, 1.1, .4, 0) + Z(S, 'omer', { mood: 'happy', near: [76, 10, 48, 30] }, 370) + mom0(S, { mood: 'happy', near: [74, 60, 44, 56] }, 830) + say(840, 130, 200, 150, at(-44, 0, .72, tbF()) + at(52, 2, .5, timer(S, 0, 0, 1, .4, 0)), 1));
st('t2', 6, 1, S => T1() + seat(S, 'omer', { mood: 'happy', ...HT }, 330, '#7c8cf0', at(330, 536, 1.35, tbB())) + TBL(720, 200, 716, 128) + [.4, .3, .2].map((v, i) => S.vis(i ? i * 2 : -1, i < 2 ? i * 2 + 2 : 99, timer(S, 720, 482, 1.1, v, 0), .02)).join(''));
st('t3', 3, 1, S => T1() + seat(S, 'omer', { mood: 'calm', look: .8, ...HT }, 330, '#7c8cf0', at(330, 536, 1.35, tbB())) + TBL(720, 200, 716, 128) + timer(S, 720, 482, 1.1, 0, 1));
st('t4', 5, 3, S => T1() + TBL(1000, 150, 716, 128) + timer(S, 1000, 482, .9, 0, 0) + Z(S, 'omer', { mood: 'happy', near: [74, 6, 46, 28], far: [68, 18, 44, 36] }, 330) + mom0(S, { mood: 'happy', near: [78, 44, 48, 46], far: [70, 54, 44, 50] }, 760) + S.mv([[0, 460, 510], [1.4, 460, 510], [2.6, 640, 512], [5, 640, 512]], tbF(1.15, '', 0), 'ease-in-out'));
st('t5', 2.4, .5, S => OUT() + Z(S, 'omer', { mood: 'happy', near: [60, -40, 44, 4], far: [56, -30, 42, 10] }, 330) + Z(S, 'mom', { mood: 'happy', near: [70, 0, 44, 24], far: [66, 10, 42, 30] }, 880, 1, BIG) + S.mv([[0, 430, 420], [.6, 620, 250], [1.2, 780, 400], [1.8, 620, 250], [2.4, 430, 420]], ball(42)) + joy(S, -1, [[180, 200, '#ffc12e'], [1040, 220, '#ff5a4f']]));
/* a call */
const C0 = () => R1({ wall: '#ffe6ee', rug: '#c7e9d8' }), CB = (S, scr) => STD(810) + BT(810, 360, 1.05, scr), CNT = (S, on) => [['gran', -120, -40], ['dad', 0, -40], ['tal', 120, -40]].map(([k, x, y]) => at(x, y, 1.15, face(k))).join('') + (on ? at(-120, -40, 1, S.g(S.spin(.6, 'opacity:.2', 'opacity:1', 'alternate'), el(0, 0, 58, 58, 'none', 'stroke="#ff8a4c" stroke-width="9"'))) : '') + [-120, 0, 120].map(x => el(x, 66, 26, 26, '#35b77c') + at(x, 64, .48, callI())).join('');
st('c1', 3, 1, S => C0() + CB(S, CNT(S)) + come(S, 'maya', 300, 300, 0, 0, { mood: 'happy' }).replace(/walk/, '') + frame(300, 180, flower(.8)));
st('c2', 3, 1, S => C0() + CB(S, CNT(S, 1)) + Z(S, 'maya', { mood: 'happy', near: [92, -40, 60, 0], far: [20, 70] }, 480) + frame(300, 180, flower(.8)));
st('c3', 3, 1, S => C0() + CB(S, granS(S, 'happy', 1) + cam0(S, 'maya')) + waveK(S, 'maya', { mood: 'happy', look: .5 }, 300) + frame(300, 180, flower(.8)));
st('c4', 3, 1, S => C0() + CB(S, granS(S, 'open') + cam0(S, 0, '#cfe3ff', at(0, 0, .7, rc(-52, -40, 104, 80, 5, '#fff') + at(-18, -2, .7, houseI()) + el(30, -18, 9, 9, '#ffc12e')))) + F(S, 'maya', { mood: 'happy', look: .5, L: [-26, 6, -44, 22], R: [26, 6, 44, 22], hold: at(0, -118, .8, rc(-66, -50, 132, 100, 5, '#fff', 'stroke="#cbd6df" stroke-width="4"') + at(-22, 0, .8, houseI()) + el(40, -26, 10, 10, '#ffc12e') + ln('M-56 34H56', '#58b947', 7)) }, 320) + love(S, 500, 220, .9));
st('c5', 3, 1, S => C0() + CB(S, granS(S, 'happy', 1) + cam0(S, 'maya') + el(-150, 96, 36, 36, '#e8504a') + `<g transform="translate(-150 100) rotate(135) scale(.62)">${callI()}</g>`) + waveK(S, 'maya', { mood: 'happy', look: .5 }, 300) + say(440, 190, 170, 140, WAVE(S), -1));
/* something came that is not nice */
const H0 = () => R2({ rug: '#cfe3ff' });
st('h1', 3, 1, S => H0() + chat(S, 'tal', { mood: 'wow' }, hdr(unk(), GR) + inn(-40, rude(.85), 118, 92), '#35b77c', '#ff8a4c'));
st('h2', 3, 1, S => H0() + at(170, 704, 1.3, arm1('#35b77c') + arm2('#35b77c')) + TBL(700, 170, 716, 130) + at(700, 546, 1.3, `<g transform="rotate(90)">${phB('#ff8a4c')}</g>`) + Z(S, 'tal', { mood: 'calm', near: [84, 14, 52, 32] }, 520) + say(560, 190, 190, 150, at(0, 0, 1, hand5(WHO.tal.s)), -1));
st('h3', 3, 1, S => H0() + showIt(S, 'tal', 'dad', rude(1.1), { back: at(170, 704, 1.3, arm1('#35b77c') + arm2('#35b77c')), pc: '#ff8a4c' }));
st('h4', 4, 2, S => H0() + beam(340, 385, PX + 60, 1.35) + Z(S, 'dad', { mood: 'calm', near: [56, 0, 40, 26], far: [50, 10, 36, 32], hold: at(66, -236, 1, phB('#ff8a4c')) }, 240, 0, BIG) + Z(S, 'tal', { mood: 'calm' }, 480, 1) + BP(PX + 60, 375, 1.35, hdr(unk(), GR) + S.vis(-1, 1.4, inn(-40, rude(.85), 118, 92), .1) + S.vis(1.6, 99, at(0, 20, 1.5, el(0, 0, 46, 46, '#fff', 'stroke="#e23b32" stroke-width="13"') + ln('M-31-31L31 31', '#e23b32', 13) + ''))));
st('h5', 3, 1, S => H0() + at(560, Y0, 1.45, K.pair(S, 'dad', 'tal', { mood: 'happy', look: .5, blink: blk(S) }, { mood: 'happy', look: -.6, blink: blk(S) })) + love(S, 580, 180, 1.2) + joy(S, -1, [[260, 220, '#ffc12e'], [900, 220, '#35b77c']]));
/* a photo with a friend */
const P0 = () => OUT(), nice = (S, o, x = 800) => F(S, 'noa', { mood: 'happy', ...o }, x);
st('s1', 3, 1, S => P0() + Z(S, 'adam', { mood: 'happy', near: [54, 30, 36, 40], hold: at(66, -128, 1, phB('#ff5f8f')) }, 380) + say(500, 180, 220, 150, at(-42, 0, .85, camI()) + at(54, 2, .85, q()), -1) + nice(S, { look: -.6 }));
st('s2', 3, 1, S => P0() + Z(S, 'adam', { mood: 'happy', near: [54, 30, 36, 40], hold: at(66, -128, 1, phB('#ff5f8f')) }, 380) + nice(S, { look: -.6, R: [46, -46, 46, -4] }) + say(960, 180, 170, 140, OKV(1.3), 1));
st('s3', 2, .4, S => P0() + shoot(S, 'adam', { mood: 'happy' }, 380, '#ff5f8f') + FLASH(S, 540, 430) + nice(S, { ...UP }));
st('s4', 3, 1, S => P0() + beam(540, 505, 940, 1.1) + F(S, 'adam', { mood: 'happy', look: .6, R: [44, 20, 42, 34], hold: at(74, -138, 1, phF(1, at(0, 0, .3, pic('noa')))) }, 420) + nice(S, { look: -.6 }, 640) + BP(940, 350, 1.15, at(0, -30, 1.9, pic('noa', 'happy', 1, '#bfe8ff')) + at(0, 120, 1, heart('#ff5f8f'))));
/* the phone goes to sleep */
st('g1', 4, 2, S => R3({ rug: '#c9d9f7' }) + beam(312, 500, PX, PZ) + seat(S, 'noa', { mood: 'calm' }, 270, '#9b8bf0', at(270, 524, 1.5, phB('#1cb0f6'))) + BP(PX, 375, PZ, rc(-104, -186, 208, 372, 18, '#2b3a63') + at(0, -40, 1.6, el(0, 0, 34, 34, '#fff3c4') + el(-13, -9, 30, 30, '#2b3a63')) + [[-60, -130], [60, -120], [-70, 40], [66, 60]].map(a => star(a[0], a[1], 9, '#fff')).join('') + rc(-62, 92, 124, 44, 22, '#5b6fae') + S.mv([[0, -38, 114], [1.4, -38, 114], [2.2, 38, 114], [4, 38, 114]], el(0, 0, 18, 18, '#fff'))));
const SH = (b = '') => shelf(640, 420, 360, b) + rc(1070, 380, 52, 60, 9, '#fff', 'stroke="#c3ced8" stroke-width="5"') + rc(1084, 400, 24, 22, 6, '#8d9aa8'), CORD = ln('M850 404Q1010 440 1030 400T1086 408', '#8d9aa8', 7);
st('g2', 3, 1, S => R3({ rug: '#c9d9f7' }) + SH(CORD) + `<g transform="translate(796 402) rotate(90)">${phF(1.3, '', '#8fd8ff')}</g>` + Z(S, 'noa', { mood: 'happy', near: [92, -58, 62, -4], far: [84, -50, 56, 0] }, 610));
const BAT = (S, x, y, z = 1) => at(x, y, z, rc(-46, -24, 84, 48, 10, '#fff', 'stroke="#35b77c" stroke-width="7"') + rc(40, -10, 9, 20, 4, '#35b77c') + [0, 1, 2].map(i => S.vis(i * .7 + .1, 99, rc(-37 + i * 24, -15, 18, 30, 4, '#35b77c'))).join(''));
st('g3', 3, 2.6, S => R3({ rug: '#c9d9f7' }) + SH(CORD) + `<g transform="translate(796 402) rotate(90)">${phF(1.3, '', '#2b3a63')}</g>` + BAT(S, 800, 280, 1.3) + Z(S, 'noa', { mood: 'happy' }, 380));
st('g4', 4, 2, S => RN() + bedK(S, 'noa', 'rest', {}, 470).replace('<g transform="translate(0 106)">', '<g transform="translate(-4 128) rotate(0)">') + zz(S, 330, 300) + love(S, 640, 240, .8, '#ff8fb0'));
function hand5(c) { return ln('M-22-6L-28-44M-7-12L-9-56M9-12L11-54M23-6L30-40M26 24L48 2', c, 15) + rc(-31, -14, 62, 56, 22, c); }

/* ================= things and signs. One thing fills the picture ================= */
const BGC = c => rc(0, 0, 1200, 750, 0, c) + el(600, 375, 330, 330, '#fff', 'opacity=".55"'), thing = (n, c, f) => sc('d-' + n, 3, 1, S => BGC(c) + f(S));
thing('phone', '#cfe8fb', S => BP(600, 375, 1.5, rc(-104, -186, 208, 372, 18, '#8fd8ff') + [0, 1, 2, 3, 4, 5].map(i => rc(-80 + i % 3 * 58, -120 + (i / 3 | 0) * 72, 46, 46, 12, COL[i])).join('') + rc(-86, 110, 172, 56, 18, '#fff', 'opacity=".5"') + [-56, 0, 56].map((x, i) => el(x, 138, 18, 18, ['#35b77c', '#ffc12e', '#ff8fb0'][i])).join('')));
thing('tablet', '#ffe6cf', S => at(600, 375, 4.3, tbF(1)));
thing('comp', '#e0f4e8', S => at(600, 560, 3.1, lap(1)));
thing('tv', '#e8e2fb', S => at(600, 360, 1, rc(-400, -250, 800, 470, 30, INK) + rc(-374, -224, 748, 418, 12, '#bfe8ff') + `<g transform="scale(1)">${p('M-374 90Q-200 20 0 80T374 60V182Q374 194 362 194H-362Q-374 194-374 182Z', '#8fd070')}${el(260, -140, 48, 48, '#ffc12e')}${S.mv([[0, -180, 120], [.75, 0, 40], [1.5, 170, 120], [2.25, 0, 40], [3, -180, 120]], ball(52))}</g>` + p('M-120 220H120L160 290H-160Z', '#8d9aa8')));
thing('ears', '#ffe0ea', S => at(600, 440, 3.6, sway(S, 1, 'rotate(3deg)', 'rotate(-3deg)', ln('M-62 0Q-66-86 0-86T62 0', INK, 15) + ln('M-50-34Q-42-72 0-74', '#6c7a90', 5) + rc(-86, -14, 40, 66, 18, '#ff5f8f') + rc(46, -14, 40, 66, 18, '#ff5f8f') + rc(-52, -8, 14, 54, 7, INK) + rc(38, -8, 14, 54, 7, INK))));
thing('mouse', '#dcebf5', S => at(600, 440, 3.2, sway(S, 1, 'translateX(10px)', 'translateX(-10px)', ln('M0-62Q-10-100 20-118T10-160', '#8d9aa8', 6) + el(4, 70, 62, 12, '#1c2b3a', 'opacity=".14"') + rc(-54, -66, 108, 138, 52, '#fff', 'stroke="#aab7c3" stroke-width="5"') + ln('M0-64V-14M-52-14H52', '#aab7c3', 4) + rc(-8, -50, 16, 28, 8, '#1cb0f6'))));
thing('keys', '#fff0c9', S => at(600, 400, 1, rc(-440, -150, 880, 320, 34, '#8d9aa8') + rc(-440, -160, 880, 316, 34, '#c3ced8') + [0, 1, 2].map(r => Array.from({ length: 10 }, (_, i) => rc(-406 + i * 82 + 0, -130 + r * 72, 68, 58, 10, '#fff')).join('')).join('') + rc(-242, 88, 484, 52, 10, '#fff') + S.vis(.6, 1.4, rc(-406 + 3 * 82, -130 + 72, 68, 58, 10, '#ffc12e'), .05) + S.vis(1.6, 2.4, rc(-406 + 7 * 82, -130, 68, 58, 10, '#1cb0f6'), .05)));
thing('plug', '#d9f3e4', S => at(600, 375, 1, ln('M230 60Q240 262 0 262T-230 130', '#aab7c3', 20) + at(230, -30, 2.6, `<g transform="rotate(0)">${rc(-40, -44, 80, 88, 16, '#fff', 'stroke="#aab7c3" stroke-width="5"')}${ln('M-16-46V-78M16-46V-78', '#8d9aa8', 10)}</g>`) + at(-230, -30, 5, phF(1, S.vis(.5, 99, rc(-9, 6, 18, 14, 3, '#35b77c')) + S.vis(1.2, 99, rc(-9, -10, 18, 14, 3, '#35b77c')), '#eaf4fb'))));
thing('cam', '#ffe0d6', S => at(600, 400, 6, camI()) + S.g(S.spin(.7, 'opacity:.1', 'opacity:1', 'alternate'), ln('M800 130L850 80M830 190H900M740 96V30', '#ffb01f', 22)));
thing('remote', '#e4e9ff', S => at(600, 375, 1, `<g transform="rotate(24)">${rc(-95, -300, 190, 600, 50, INK)}${el(0, -222, 34, 34, '#e8504a')}${[0, 1, 2].map(r => [-1, 0, 1].map(c => el(c * 52, -124 + r * 58, 19, 19, '#cfd8e2')).join('')).join('')}${el(0, 118, 66, 66, '#5f6c7a')}${el(0, 118, 28, 28, '#cfd8e2')}${rc(-60, 214, 48, 32, 12, '#35b77c')}${rc(12, 214, 48, 32, 12, '#ffc12e')}</g>`));
/* the little pictures on the screen */
const tile = (n, c, f) => sc('i-' + n, 2.4, 1, S => rc(0, 0, 1200, 750, 0, mix(c, .72)) + rc(316, 98, 568, 568, 130, mix(c, -.18)) + rc(316, 86, 568, 568, 130, c) + at(600, 370, 1, f(S))), W = '#fff';
const spk = p('M-150-50H-90L-10-120V120L-90 50H-150Z', W, 'stroke="#fff" stroke-width="22" stroke-linejoin="round"');
tile('call', '#35b77c', S => sway(S, .3, 'rotate(5deg)', 'rotate(-5deg)', at(0, -24, 4.6, callI())));
tile('hang', '#e8504a', S => `<g transform="translate(0 40) rotate(135) scale(4.6)">${callI()}</g>`);
tile('msg', '#1cb0f6', S => p('M-180-130H180Q210-130 210-100V60Q210 90 180 90H-30L-110 160V90H-180Q-210 90-210 60V-100Q-210-130-180-130Z', W) + sway(S, .5, 'translateY(-8px)', 'none', [-90, 0, 90].map(x => el(x, -20, 26, 26, '#1cb0f6')).join('')));
tile('cam', '#5a6b85', S => at(0, 10, 4.4, camI(1, '#fff').replace(/r="23" ry="23" fill="#fff"/, 'r="23" ry="23" fill="#5a6b85"')));
tile('video', '#9b6bec', S => rc(-210, -120, 270, 240, 44, W) + p('M90-40L210-116V116L90 40Z', W, 'stroke="#fff" stroke-width="16" stroke-linejoin="round"'));
tile('gal', '#ff8fb0', S => rc(-190, -150, 380, 300, 30, W) + rc(-164, -124, 328, 248, 14, '#bfe8ff') + el(90, -60, 34, 34, '#ffc12e') + p('M-164 100L-50-30 40 70 90 20 164 96V124H-164Z', '#58b947'));
tile('trash', '#8d9aa8', S => at(0, -10, 4.4, trash(1, '#fff').replace('stroke="#fff"', 'stroke="#8d9aa8"')));
tile('off', '#e8504a', S => ln('M-90-110A150 150 0 1 0 90-110M0-170V-10', W, 44));
tile('lock', '#ffb01f', S => at(0, 0, 4.2, ln('M-17-6V-20Q-17-38 0-38T17-20V-6', W, 9) + rc(-29, -8, 58, 46, 9, W) + el(0, 10, 7, 7, '#d98a00') + rc(-3, 12, 6, 15, 3, '#d98a00')));
tile('low', '#5f6c7a', S => rc(-210, -100, 380, 200, 40, 'none', 'stroke="#fff" stroke-width="28"') + rc(192, -44, 32, 88, 14, W) + S.g(S.spin(.6, 'opacity:.2', 'opacity:1', 'alternate'), rc(-176, -66, 70, 132, 14, '#ff5a4f')));
tile('full', '#5f6c7a', S => rc(-210, -100, 380, 200, 40, 'none', 'stroke="#fff" stroke-width="28"') + rc(192, -44, 32, 88, 14, W) + [0, 1, 2, 3].map(i => rc(-176 + i * 80, -66, 70, 132, 14, '#5fe08f')).join(''));
tile('wifi', '#1cb0f6', S => el(0, 130, 32, 32, W) + [['M-72 56Q0-6 72 56', .2], ['M-136-14Q0-124 136-14', .7], ['M-200-84Q0-240 200-84', 1.2]].map(([d, t]) => S.vis(t, 99, ln(d, W, 40))).join(''));
tile('vol', '#35b77c', S => spk + [['M60-60Q100 0 60 60', .2], ['M120-110Q190 0 120 110', .8]].map(([d, t]) => S.vis(t, 99, ln(d, W, 32))).join(''));
tile('mute', '#8d9aa8', S => spk + ln('M70-60L190 60M190-60L70 60', W, 34));
tile('send', '#35b77c', S => S.mv([[0, 0, 0], [1.2, 0, 0], [1.7, 24, 0], [2.4, 0, 0]], p('M-170-170L210 0-170 170-120 26 60 0-120-26Z', W, 'stroke="#fff" stroke-width="16" stroke-linejoin="round"')));

/* ================= who writes to me? ================= */
const note = (n, f, c, ic, bg) => sc('q-' + n, 3, 1, S => rc(0, 0, 1200, 750, 0, bg) + at(290, 330, 4.6, f(S)) + BP(820, 375, 1.7, hdr(f(S), c) + at(0, 40, 1, sway(S, 1, 'scale(1.03)', 'none', p('M66-70H104L86-44Z', '#fff') + rc(-90, -70, 180, 140, 24, '#fff') + ic(S)))));
const two = (a, b) => at(-42, 2, 1.1, a) + at(46, 0, .9, b);
note('gran', () => face('gran') + at(0, 6, .52, `<g transform="translate(0 0)">${GLASS}</g>`), '#9b6bec', S => two(at(0, 0, 1, heart('#ff5f8f')), smile(.9)), '#efe6ff');
note('friend', () => face('omer'), '#35b77c', S => two(ball(32), q('#e08a00')), '#dff5e6');
note('teacher', () => face('teacher'), '#26a69a', S => at(0, 4, 1.35, book('#e8504a')), '#d9f1ee');
note('mom', () => face('mom'), '#ef6f8f', S => two(houseI(), at(0, 0, 1, heart('#ff5f8f'))), '#ffe6ee');
note('hi', () => unk(), GR, S => at(0, 0, 1.25, smile()), '#e6ebf0');
note('house', () => unk(), GR, S => two(houseI(), qq(1)), '#e6ebf0');
note('photo', () => unk(), GR, S => two(camI(.9), qq(1)), '#e6ebf0');
note('secret', () => unk(), GR, S => at(0, -4, 1.3, shush()), '#e6ebf0');
note('meet', () => unk(), GR, S => two(at(0, 6, .55, tree(0, 60, 1)), qq(1)), '#e6ebf0');
note('gift', () => unk(), GR, S => at(0, 8, 1.2, gift()), '#e6ebf0');
note('key', () => unk(), GR, S => two(keyI(.9), qq(1)), '#e6ebf0');

/* ================= what can we do instead of a screen? ================= */
sc('a-ball', 2, .5, S => OUT() + Z(S, 'tal', { mood: 'happy', near: [60, -40, 44, 4], far: [56, -30, 42, 10] }, 340) + Z(S, 'maya', { mood: 'happy', near: [60, -40, 44, 4], far: [56, -30, 42, 10] }, 860, 1) + S.mv([[0, 440, 430], [.5, 600, 270], [1, 760, 430], [1.5, 600, 270], [2, 440, 430]], ball(42)));
sc('a-draw', 3, 1, S => R4({ rug: '' }) + easel(S, flower(2).replace(/^<g transform="[^"]*"/, '<g transform="translate(770 380) scale(2.2)"')) + Z(S, 'noa', { mood: 'happy', near: [86, -8, 54, 18], swing: S.spin(.7, 'transform:rotate(10deg)', 'transform:rotate(-8deg)', 'alternate'), tool: `<g transform="rotate(-40)">${rc(-8, -6, 74, 12, 5, '#c98d5a')}${rc(60, -9, 22, 18, 6, '#ff8fb0')}</g>` }, 480));
sc('a-read', 3, 1, S => R2({ rug: '#c7e9d8' }) + LAMP(860) + seat(S, 'omer', { mood: 'happy', L: [-16, 40, -34, 30], R: [16, 40, 34, 30] }, 520, '#ff9a5c', at(520, 540, 1.35, book('#35b77c'))));
sc('a-build', 4, 2.8, S => R1({ rug: '#c9d9f7' }) + G0(S, 'adam', { mood: 'happy', look: .6, R: [48, 0, 44, 26] }, 340) + at(620, 730, 1.1, tower(5)) + S.mv([[0, 480, 480, 1.1, 1], [1.2, 620, 576, 1.1, 1], [3.8, 620, 576, 1.1, 1], [4, 480, 480, 1.1, 1]], block(COL[5]), 'ease-in-out') + G0(S, 'maya', { mood: 'happy', look: -.6 }, 890));
sc('a-dance', 1.2, .3, S => R3({ rug: '#ffe08a' }) + S.mv([[0, 380, 712, 1.5], [.3, 380, 686, 1.5], [.6, 380, 712, 1.5], [.9, 380, 686, 1.5], [1.2, 380, 712, 1.5]], front(S, 'maya', { mood: 'happy', noShadow: 1, ...UP })) + S.mv([[0, 740, 686, 1.5], [.3, 740, 712, 1.5], [.6, 740, 686, 1.5], [.9, 740, 712, 1.5], [1.2, 740, 686, 1.5]], front(S, 'adam', { mood: 'happy', noShadow: 1, L: [-56, 6, -44, 20], R: [46, -48, 44, -6] })) + [[200, 250, '#9b6bec'], [560, 170, '#ff5a4f'], [950, 240, '#35b77c']].map(([x, y, c], i) => at(x, y, 1.3, sway(S, .4 + i * .1, 'translateY(-14px)', 'none', el(-10, 26, 15, 12, c) + ln('M3 24V-34Q24-24 24-4', c, 8)))).join(''));
sc('a-bike', 4, 1.6, S => OUT() + S.mv([[0, -200, 700, 1.7], [4, 1400, 700, 1.7]], K.bike(S, 'omer', { helmet: '#ff5a4f', mood: 'happy' })));

/* ================= pictures that stand still ================= */
sc('living', 3, 1, S => R1({ rug: '#c9d9f7' }) + rc(420, 120, 300, 190, 16, INK) + rc(434, 134, 272, 162, 6, '#bfe8ff') + p('M434 260Q520 220 590 250T706 240V296H434Z', '#8fd070') + el(660, 172, 18, 18, '#ffc12e') + shelf(840, 270, 300, at(930, 242, 1, `<g transform="rotate(90)">${phF(1, '', '#8fd8ff')}</g>`) + ln('M962 246Q1040 280 1070 250T1100 180', '#8d9aa8', 6) + rc(1080, 130, 42, 50, 8, '#fff', 'stroke="#c3ced8" stroke-width="4"') + rc(1091, 146, 20, 18, 4, '#8d9aa8')) + seat(S, 'adam', { mood: 'happy', ...HT }, 210, '#ff9a5c', at(210, 536, 1.35, tbB('#1cb0f6'))) + headP(210, 1.5, 704) + at(980, 716, 1.15, table(330, 150, '#e0b07a')) + at(1020, 546, .8, lap()) + at(870, 546, .85, JUICE()) + G0(S, 'noa', { mood: 'happy', look: .5, R: [44, 10, 42, 28] }, 480, 1.25, 716) + at(630, 726, .8, tower(4)) + `<g transform="translate(770 716) rotate(4) skewX(-18) scale(1 .6)">${tbF(1, undefined, 1, '#35b77c')}</g>`);
sc('desk', 3, 1, S => R2({ rug: '' }) + shelf(80, 210, 230, at(140, 210, .62, timer(S, 0, -64, 1, .3, 0)) + rc(210, 146, 24, 64, 3, COL[0]) + rc(238, 136, 24, 74, 3, COL[2]) + rc(266, 150, 24, 60, 3, COL[3])) + rc(60, 560, 1080, 34, 12, '#e0b07a') + rc(120, 590, 40, 150, 6, '#c0935f') + rc(1040, 590, 40, 150, 6, '#c0935f') + at(600, 556, 2.1, lap()) + at(930, 540, .62, rc(-54, -66, 108, 138, 52, '#fff', 'stroke="#aab7c3" stroke-width="6"') + ln('M0-64V-14M-52-14H52', '#aab7c3', 5) + rc(-8, -50, 16, 28, 8, '#1cb0f6')) + at(236, 528, 1.35, PHONES()) + at(1064, 500, 1.6, phF(1, at(0, 0, .3, callI('#35b77c')), '#fff')) + at(356, 560, 1.1, JUICE()));
/* a tablet full of messages: who writes, and what */
sc('chat', 3, 1, S => rc(0, 0, 1200, 750, 0, '#dfe8f5') + at(600, 375, 1, rc(-580, -355, 1160, 710, 60, INK) + rc(-540, -315, 1080, 630, 26, '#eaf4fb') + rc(230, -315, 310, 630, 0, '#fff') + ln('M230-315V315', '#d3dee8', 5) + [['gran', -225], ['omer', -75], ['teacher', 75]].map(([k, y]) => at(385, y, 1.5, face(k) + (k == 'gran' ? at(0, 6, .52, GLASS) : ''))).join('') + at(385, 225, 1.5, unk()) + [[-330, -205, at(0, 0, 1.4, heart('#ff5f8f'))], [30, -205, at(-50, 0, 1, ball(40)) + at(56, 0, 1.1, qq(1))], [-330, 5, at(0, 0, 1.35, rude())], [30, 5, at(0, 6, 1.5, book('#35b77c'))], [-330, 205, at(-50, 0, 1.3, houseI()) + at(56, 0, 1.1, qq(1))], [30, 205, at(0, 0, 1.25, FUN)]].map(([x, y, b], i) => at(x, y, 1, rc(-150, -86, 300, 172, 34, i % 2 ? '#bdeea6' : '#fff', 'stroke="#cbd9e4" stroke-width="4"') + b)).join('')));
/* the same act where it is all right: answering somebody we know */
sc('x-gran', 4, 2, S => R3({ rug: '#c7e9d8' }) + chat(S, 'omer', { mood: 'happy' }, hdr(face('gran') + at(0, 6, .52, GLASS), '#9b6bec') + inn(-46, at(-26, 2, .7, heart('#ff5f8f')) + at(28, 0, .7, smile()), 126, 88) + goes(S, 62, at(0, 2, .9, heart('#ff5f8f')), 118, 88), '#9b8bf0', '#1cb0f6'));
module.exports = out;
