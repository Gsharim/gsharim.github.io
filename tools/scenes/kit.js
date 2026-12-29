/* people, cars and streets for the ready scenes (m/p/<name>.svg). A scene is one picture file that moves by itself in a loop:
   it works everywhere a picture works. All movement is CSS inside the file. The first frame is always the moment that matters (a negative delay),
   so a small picture, a print and "no motion" show the right thing. <name>.svg#still stands still. */
const f1 = n => +(+n).toFixed(1);
/* one scene collects its animations here */
class Sc {
  constructor(T, t0, once) { this.T = T; this.t0 = t0; this.once = once; /* once = what happens after an answer: played one time, and the end stays */ this.css = []; this.n = 0; }
  /* k = [[second, css],...]. Every animation lasts the whole loop, so everything stays together */
  a(k, ease = 'linear') {
    const id = 'a' + this.n++, T = this.T;
    k = k.slice().sort((x, y) => x[0] - y[0]); if (k[0][0] > 0) k.unshift([0, k[0][1]]); if (k[k.length - 1][0] < T) k.push([T, k[k.length - 1][1]]);
    this.css.push(`@keyframes ${id}{${k.map(([t, c]) => `${f1(t / T * 1000) / 10}%{${c}}`).join('')}}.${id}{animation:${id} ${T}s ${ease} ${this.once ? '0s 1 both' : `-${this.t0}s infinite`}}`);
    return id;
  }
  /* something that always turns or shakes, whatever the story does */
  spin(sec, css = 'transform:rotate(360deg)', from = '', dir = '') { const id = 'a' + this.n++; this.css.push(`@keyframes ${id}{${from ? `from{${from}}` : ''}to{${css}}}.${id}{animation:${id} ${sec}s linear infinite ${dir}}`); return id; }
  /* legs that walk only between the given seconds: [[from,to],...] */
  gait(iv, amp, half = .32, sign = 1, f = v => `transform:rotate(${f1(v)}deg)`) {
    const k = [[0, f(0)]];
    for (const [a, b] of iv) { const n = Math.max(2, Math.round((b - a) / half)); for (let i = 0; i <= n; i++) k.push([a + (b - a) * i / n + (i ? 0 : .001), f(i == 0 || i == n ? 0 : (i % 2 ? 1 : -1) * amp * sign)]); }
    return this.a(k, 'ease-in-out');
  }
  g(cls, body, tr = '') { const b = cls ? `<g class="${cls}">${body}</g>` : body; return tr ? `<g transform="${tr}">${b}</g>` : cls ? b : `<g>${b}</g>`; }
  /* moving a thing: [[second, x, y, scale, opacity],...] */
  mv(k, body, ease) { return this.g(this.a(k.map(([t, x, y, s = 1, o]) => [t, `transform:translate(${f1(x)}px,${f1(y)}px) scale(${s})` + (o != null ? `;opacity:${o}` : '')]), ease), body); }
  /* seen only between two seconds */
  vis(a, b, body, soft = .18) { const T = this.T, k = []; if (a > 0) k.push([0, 'opacity:0'], [Math.max(0, a - soft), 'opacity:0']); k.push([Math.max(0, a), 'opacity:1']); if (b < T) k.push([b, 'opacity:1'], [Math.min(T, b + soft), 'opacity:0']); return this.g(this.a(k), body); }
  svg(body, w = 1200, h = 750, extra = '') {
    return `<svg xmlns="http://www.w3.org/2000/svg" id="still" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><style>${this.css.join('')}svg:target *{${this.once ? 'animation-delay:-60s!important;' : ''}animation-play-state:paused!important}@media(prefers-reduced-motion:reduce){*{${this.once ? 'animation-delay:-60s!important;' : ''}animation-play-state:paused!important}}</style>${extra}${body}</svg>`;
  }
}
const mix = (c, k) => { if (c.length == 4) c = '#' + [...c.slice(1)].map(x => x + x).join(''); const n = parseInt(c.slice(1), 16), t = k < 0 ? 0 : 255, p = Math.abs(k), q = s => Math.round(((n >> s) & 255) * (1 - p) + t * p); return '#' + [16, 8, 0].map(s => q(s).toString(16).padStart(2, '0')).join(''); };
const el = (x, y, rx, ry, c, e = '') => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry ?? rx)}" fill="${c}" ${e}/>`;
const rc = (x, y, w, h, r, c, e = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${c}" ${e}/>`;
const p = (d, c, e = '') => `<path d="${d}" fill="${c}" ${e}/>`;
const ln = (d, c, w, e = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;

/* ---------- people. The feet stand on 0,0 and a child is about 270 high ---------- */
const WHO = {
  noa: { s: '#f3c49b', h: '#4a2c1d', t: '#ffc12e', b: '#3f6fd1', sh: '#e8504a', hair: 'curl' },
  omer: { s: '#e2ab7f', h: '#2b1d17', t: '#35b77c', b: '#46536b', sh: '#ffffff', hair: 'short' },
  maya: { s: '#fad7bb', h: '#b4622c', t: '#9b6bec', b: '#33415f', sh: '#ff8fb0', hair: 'pony' },
  adam: { s: '#8c5a3a', h: '#21160f', t: '#ff7f3f', b: '#2f6e8f', sh: '#ffd23f', hair: 'afro' },
  tal: { s: '#f7ceaa', h: '#e0a548', t: '#38a9ea', b: '#6b4a8c', sh: '#46c08a', hair: 'mop' },
  dad: { s: '#e2ab7f', h: '#2b1d17', t: '#4a7bd8', b: '#3a4258', sh: '#5b4033', hair: 'short', big: 1, beard: 1 },
  mom: { s: '#f3c49b', h: '#4a2c1d', t: '#ef6f8f', b: '#3d4b6e', sh: '#7a4b3a', hair: 'long', big: 1 },
  teacher: { s: '#8c5a3a', h: '#21160f', t: '#26a69a', b: '#51466e', sh: '#3b2f2a', hair: 'bun', big: 1 },
  /* the child of the social stories: a boy and a girl */
  tb: { s: '#f0c096', h: '#54311e', t: '#38a9ea', b: '#46536b', sh: '#ff8a4c', hair: 'mop' },
  tg: { s: '#f0c096', h: '#54311e', t: '#ff7f6e', b: '#4a5fa8', sh: '#ffd23f', hair: 'pony' },
  doc: { s: '#e2ab7f', h: '#33241c', t: '#f3fbff', b: '#4fb3a8', sh: '#ffffff', hair: 'bun', big: 1 },
  driver: { s: '#fad7bb', h: '#7b7f88', t: '#5d7fa3', b: '#333', sh: '#333', hair: 'short', big: 1 } };
const EYE = '#2c2320';
/* the face, shared by both views. Dark skin gets darker lips, so the mouth is seen. A beard keeps the mouth in front of it */
const tone = (S, c, t) => { const a = parseInt(S.slice(1), 16), b = parseInt(c.slice(1), 16); return '#' + [16, 8, 0].map(k => Math.round((a >> k & 255) * (1 - t) + (b >> k & 255) * t).toString(16).padStart(2, '0')).join(''); };
const lum = S => { const n = parseInt(S.slice(1), 16); return (n >> 16) + (n >> 8 & 255) + (n & 255); };
const lipC = w => w.beard ? '#e59c86' : lum(w.s) < 420 ? '#54241a' : '#a2543c', dark = S => lum(S) < 420, EAR = S => dark(S) ? tone(S, '#4a2010', .16) : tone(S, '#a4421c', .2), EARI = S => dark(S) ? tone(S, '#2e120a', .45) : tone(S, '#7d2f16', .42), inC = w => dark(w.s) || w.beard ? '#701f27' : '#8a2c30', TEETH = '#fff', TONGUE = '#ef8079';
/* the head, looking at us. mood: happy, calm, wow, sad */
const headF = (w, mood = 'happy', { helmet, look = 0, blink = '', back } = {}) => {
  const H = w.h, S = w.s, D = mix(S, -.14), dx = look * 9; let behind = '', top = '';
  if (w.hair == 'curl') { behind = [[-44, 4, 22], [44, 4, 22], [-38, 30, 19], [38, 30, 19], [-34, -26, 24], [34, -26, 24]].map(a => el(a[0], a[1], a[2], a[2], H)).join(''); top = el(-20, -39, 23, 18, H) + el(8, -42, 25, 19, H) + el(28, -35, 18, 16, H) + el(-38, -26, 12, 15, H) + el(39, -24, 10, 13, H); }
  if (w.hair == 'short') top = p('M-46-4C-50-58 50-60 46-4 40-22 30-26 6-26-18-26-38-24-46-4Z', H);
  if (w.hair == 'pony') { behind = p('M30-30C76-44 82 6 62 40 58 14 48-4 30-10Z', H); top = p('M-46 0C-52-58 52-60 46 0 40-16 26-30-8-32-20-22-40-18-46 0Z', H) + el(36, -30, 7, 7, '#ff5f8f'); }
  if (w.hair == 'afro') { behind = el(0, -18, 58, 50, H); top = p('M-46-2C-44-34-24-36 0-36S44-34 46-2C59-36 46-70 0-70S-59-36-46-2Z', H); }
  if (w.hair == 'mop') top = p('M-48 2C-56-62 56-62 48 2 42-10 38-18 32-24 26-14 16-18 10-26 2-16-8-16-14-26-22-14-40-12-48 2Z', H);
  if (w.hair == 'long') { behind = p('M-48-10C-54-62 54-62 48-10 58 24 58 54 44 70 34 60 38 30 34 10H-34C-38 30-34 60-44 70-58 54-58 24-48-10Z', H); top = p('M-46-2C-50-62 50-62 46-2 38-22 14-30-4-34-16-22-36-16-46-2Z', H); }
  if (w.hair == 'bun') { behind = el(0, -56, 24, 20, H); top = p('M-46-2C-50-61 50-61 46-2 34-26 14-30 0-30S-34-26-46-2Z', H); }
  const cap = helmet ? `<g>${p('M-52-10C-56-72 56-72 52-10 30-20-30-20-52-10Z', helmet)}${p('M-14-59C-18-44-20-30-20-19M14-59C18-44 20-30 20-19', 'none', `stroke="${mix(helmet, -.28)}" stroke-width="6" stroke-linecap="round"`)}${ln('M-44-10C-42 26-24 42 0 45S42 26 44-10', '#3b4658', 4.5)}</g>` : '';
  if (back) return el(-45, 5, 8, 10, EAR(S)) + el(45, 5, 8, 10, EAR(S)) + behind + el(0, 0, 45, 44, H) + top + (helmet ? p('M-52-4C-56-72 56-72 52-4 30 6-30 6-52-4Z', helmet) : '');
  const lip = lipC(w), IN = inC(w), G = (d, a = '') => `<g transform="translate(${f1(dx)} 0)"${a}>${d}</g>`;
  const mouth = G({ happy: p('M-13 16.5Q0 20 13 16.5Q11 33 0 33T-13 16.5Z', IN) + el(0, 29.5, 5.5, 2.8, TONGUE) + p('M-11.5 17.3Q0 20.2 11.5 17.3L10.5 20.8Q0 23.6-10.5 20.8Z', TEETH), calm: ln('M-9 21Q0 27 9 21', lip, 4), wow: el(0, 24, 7, 9, IN) + el(0, 29.4, 4, 2.6, TONGUE), sad: ln('M-9 27Q0 19 9 27', lip, 4), angry: ln('M-10 27Q0 20 10 27', lip, 4.5), rest: ln('M-9 20Q0 27 9 20', lip, 4), open: el(0, 23, 14, 12, IN) + p('M-9 14H9V18Q0 21-9 18Z', TEETH) }[mood] || '');
  /* the brows stay under the hair and over the eyes */
  const brow = { wow: ln('M-25-14Q-18-20-11-17M25-14Q18-20 11-17', H, 4), sad: ln('M-26-10.5Q-19-16.5-12-17M26-10.5Q19-16.5 12-17', H, 4), angry: ln('M-27-17L-11-11.5M27-17L11-11.5', H, 4.6) }[mood], brows = brow ? G(brow) : '';
  const shut = mood == 'rest' ? ln(`M${-24 + dx} 0q7 6 14 0M${10 + dx} 0q7 6 14 0`, EYE, 4) : '';
  const beard = w.beard ? p('M-43 6C-42 40-22 48 0 48S42 40 43 6C34 18 22 10 0 10S-34 18-43 6Z', H) : '';
  return behind + el(-45, 5, 9, 11, EAR(S)) + el(45, 5, 9, 11, EAR(S)) + el(-47.5, 5, 4, 6, EARI(S)) + el(47.5, 5, 4, 6, EARI(S)) + el(0, 0, 45, 44, S) + el(-27 + dx * .6, 13, 8, 6, '#f0806a', 'opacity=".32"') + el(27 + dx * .6, 13, 8, 6, '#f0806a', 'opacity=".32"') + beard +
    shut + (shut ? '' : `<g class="${blink}">${el(-17 + dx, 0, 5.4, mood == 'wow' ? 8 : 6.6, EYE)}${el(17 + dx, 0, 5.4, mood == 'wow' ? 8 : 6.6, EYE)}${el(-15.5 + dx, -2.4, 1.8, 1.8, '#fff')}${el(18.5 + dx, -2.4, 1.8, 1.8, '#fff')}</g>`) + mouth + top + brows + cap;
};
/* the head from the side, looking to the right. The hair covers the whole back of the head, down to the neck, and goes round the ear */
const headS = (w, mood = 'happy', { helmet, blink } = {}) => {
  const H = w.h, S = w.s; let behind = '', top = '';
  /* from the forehead round the ear to the neck, and back up behind */
  const hair = (front, crown = 'C-55-62 34-68 43-16') => p('M-46 4' + crown + front + 'C-14-10-22-6-22 8-21 20-20 30-26 38-38 33-47 20-46 4Z', H);
  if (w.hair == 'curl') { behind = [[-40, -22, 24], [-48, 6, 23], [-42, 34, 21], [-22, 42, 15]].map(a => el(a[0], a[1], a[2], a[2], H)).join(''); top = hair('C32-24 14-24 4-14 2-8-2-6-5-7') + el(-16, -38, 26, 20, H) + el(12, -40, 24, 18, H) + el(30, -30, 13, 12, H) + el(-32, 16, 13, 16, H) + el(-28, 34, 11, 10, H); }
  if (w.hair == 'short') top = hair('C28-28 14-27 8-20 5-12 5-2 2 7-3 5-3-4-7-7');
  if (w.hair == 'pony') { behind = p('M-34-24C-86-34-92 14-70 46-64 20-54 6-34 4Z', H); top = hair('C26-32 12-24 4-14 1-9-2-6-6-7') + el(-45, -14, 7, 9, '#ff5f8f'); }
  if (w.hair == 'afro') { behind = el(-14, -20, 54, 50, H) + el(-32, 8, 28, 30, H); top = hair('C28-27 14-26 8-20 5-12 5-2 2 7-3 5-3-4-7-7', 'C-60-74 38-74 43-18'); }
  if (w.hair == 'mop') top = hair('C38-20 32-24 27-28 20-16 12-16 4-22 6-12 6 2 2 10-4 6-3-4-7-7', 'C-58-66 38-70 46-14');
  if (w.hair == 'long') top = p('M43-16C34-68-58-66-52 14L-54 62Q-30 70-6 60C0 40-14 6-4-18 6-26 26-32 43-16Z', H);
  if (w.hair == 'bun') { behind = el(-44, -36, 21, 19, H); top = hair('C26-32 12-24 4-14 1-9-2-6-6-7'); }
  const lip = lipC(w), IN = inC(w), mouth = { happy: p('M19 17Q28 20.5 36 15.5Q36 29 27.5 29.5 20 28 19 17Z', IN) + p('M20.3 18Q28 21 35.7 16.7L35 20.2Q28 23.6 21.3 21.5Z', TEETH), calm: ln('M22 22Q29 25.5 35 20', lip, 4), wow: el(29, 23, 5.5, 7.5, IN) + el(29, 27.4, 3.2, 2.2, TONGUE), sad: ln('M21 28Q26 20.5 33 23', lip, 4), angry: ln('M21 28Q26 21.5 33.5 23', lip, 4.5), rest: ln('M22 21Q28 26 34 20', lip, 4), open: el(28, 22, 7.5, 9, IN) + p('M22.5 16.5L34 15V18Q28 21 22 19.5Z', TEETH) }[mood] || '';
  const brow = { wow: ln('M17-14Q24-20 32-15', H, 4), sad: ln('M16-11.5Q23-16.5 32-17', H, 4), angry: ln('M15-17L32-11', H, 4.6) }[mood] || '';
  const cap = helmet ? p('M-54 0C-60-70 46-74 54-14 30-22-26-16-54 0Z', helmet) + ln('M-22-56C-26-40-28-24-26-10M12-60C16-46 18-32 18-18', mix(helmet, -.28), 6) + ln('M-10-10C-10 20 4 40 22 42', '#3b4658', 4.5) : '';
  return behind + el(0, 0, 44, 44, S) + el(43.5, 6, 7.5, 7, S) + el(9, 15, 8, 6, '#f0806a', 'opacity=".32"') + (w.beard ? p('M-14 12C-11 42 10 48 24 44 40 40 44 26 42 16 34 12 22 14 14 10 4 14-6 16-14 12Z', H) : '') + (blink ? `<g class="${blink}">` : '') + (mood == 'rest' ? ln('M19 0q6 6 12 0', EYE, 4) : el(25, -1, 5, mood == 'wow' ? 8 : 6.6, EYE) + el(26.5, -3.4, 1.7, 1.7, '#fff')) + (blink ? '</g>' : '') + mouth + top + brow + (w.hair == 'long' ? '' : el(-12, 6, 9, 11, EAR(S)) + ln('M-15.5 1.5q7-2.5 7 3 0 4-3.5 5.5-1 1-1 2.5', EARI(S), 2.6)) + cap;
};
const arm = (sx, sy, ex, ey, hx, hy, w, wd = 24, sleeve = 1) => ln(`M${sx} ${sy}Q${ex} ${ey} ${hx} ${hy}`, w.s, wd - 5) + el(hx, hy, wd * .52, wd * .52, w.s) + (sleeve ? ln(`M${sx} ${sy}Q${f1((sx + ex) / 2)} ${f1((sy + ey) / 2)} ${f1((sx + 2 * ex + hx) / 4)} ${f1((sy + 2 * ey + hy) / 4)}`, mix(w.t, -.08), wd) : '');
const legsLen = w => w.big ? 132 : 92, HD = w => w.big ? .9 : 1;
/* a whole person, looking at us (or away, back:1). o.walk = seconds of walking, o.L and o.R = where the hands are, from the shoulder; o.hold = something in front of the body */
const front = (S, k, o = {}) => {
  const w = { ...WHO[k], ...(o.w || {}) }, L = legsLen(w), H = 88 + (w.big ? 18 : 0), top = -L - H, wd = w.big ? 88 : 76, W = o.walk || [], up = s => S.gait(W, 17, .3, s, v => `transform:translateY(${f1(-Math.max(0, v))}px) scaleY(${f1((1 - Math.max(0, v) / 90) * 100) / 100})`);
  const leg = (x, s) => S.g('', S.g(W.length ? up(s) : '', ln(`M0 0V${L - 16}`, s > 0 ? w.b : mix(w.b, -.1), w.big ? 32 : 28, '') + p(`M-17 ${L}v-8q0-13 17-13t17 13v8q0 3-4 3h-26q-4 0-4-3Z`, w.sh, `stroke="${mix(w.sh, -.25)}" stroke-width="2"`)), `translate(${x} ${-L})`);
  const bob = W.length ? S.gait(W, 7, .15, 1, v => `transform:translateY(${f1(-Math.max(0, v))}px)`) : '';
  const A = (sd, h) => { const [hx, hy, ex = hx * .8 + sd * 16, ey = hy * .5] = h; return arm(0, 0, ex, ey, hx, hy, w, w.big ? 27 : 24); };
  /* an arm turns at the shoulder: it goes forward (shorter) and back, and a little away from the body, never into it */
  const swing = s => W.length ? S.gait(W, 1, .3, 1, v => `transform:rotate(${f1(-s * (2 + s * v * 3))}deg) scaleY(${f1((.95 - s * v * .06) * 100) / 100})`) : '', armG = (sd, h, key) => S.g('', S.g(o[key] ? '' : swing(sd), A(sd, h)), `translate(${sd * (wd / 2 - 11)} ${top + 21})`);
  const Lh = o.L || [-14, 78], Rh = o.R || [14, 78], body = p(`M${-wd / 2} ${top + 26}Q${-wd / 2} ${top} ${-wd / 2 + 24} ${top}H${wd / 2 - 24}Q${wd / 2} ${top} ${wd / 2} ${top + 26}L${wd / 2 + 2} ${-L + 12}Q${wd / 2} ${-L + 18} ${wd / 2 - 8} ${-L + 18}H${-wd / 2 + 8}Q${-wd / 2} ${-L + 18} ${-wd / 2 - 2} ${-L + 12}Z`, w.t) + (o.vest ? p(`M${-wd / 2} ${top + 26}Q${-wd / 2} ${top} ${-wd / 2 + 24} ${top}H-10V${-L + 14}H${-wd / 2 - 1}ZM${wd / 2} ${top + 26}Q${wd / 2} ${top} ${wd / 2 - 24} ${top}H10V${-L + 14}H${wd / 2 + 1}Z`, '#d9f22e') + rc(-wd / 2 - 1, top + 50, wd / 2 - 9, 13, 2, '#fff') + rc(10, top + 50, wd / 2 - 9, 13, 2, '#fff') : '') + (o.bag ? (o.back ? rc(-30, top + 8, 60, 70, 16, o.bag) + rc(-22, top + 40, 44, 28, 8, mix(o.bag, -.15)) : ln(`M${-wd / 2 + 17} ${top + 4}V${top + 56}M${wd / 2 - 17} ${top + 4}V${top + 56}`, o.bag, 9)) : '');
  const head = S.g(o.headCls || '', headF(w, o.mood, { helmet: o.helmet, look: o.look, back: o.back, blink: o.blink }), `translate(0 ${top - 34 * HD(w)}) scale(${HD(w)})`);
  return `<g>${o.noShadow ? '' : el(0, 0, 50, 10, '#1c2b3a', 'opacity=".16"')}${o.sit ? '' : leg(-17, 1) + leg(17, -1)}${S.g(bob, (o.under || '') + rc(-11, top - 10, 22, 20, 6, mix(w.s, -.12)) + (o.armsBack ? armG(-1, Lh, 'L') + armG(1, Rh, 'R') : '') + body + (o.armsBack ? '' : armG(-1, Lh, 'L') + armG(1, Rh, 'R')) + head + (o.hold || ''))}</g>`;
};
/* o.tool = a thing held in the near hand (a pencil), o.swing = the class that moves that whole arm, so hand and tool stay together */
/* a whole person from the side, walking to the right. o.run leans and takes long steps. o.near, o.far = fixed hands from the shoulder */
const side = (S, k, o = {}) => {
  const w = { ...WHO[k], ...(o.w || {}) }, L = legsLen(w), H = 88 + (w.big ? 18 : 0), top = -L - H, W = o.walk || [], am = o.run ? 40 : 25, hf = o.step || (o.run ? .2 : .33);
  const leg = s => S.g(W.length ? S.gait(W, am, hf, s) : '', ln(`M0 0V${L - 14}`, s > 0 ? w.b : mix(w.b, -.16), w.big ? 32 : 28) + p(`M-13 ${L}v-9q0-11 13-11 8 0 14 6l12 4q7 2 7 10Z`, w.sh, `stroke="${mix(w.sh, -.25)}" stroke-width="2"`), `translate(0 ${-L})`);
  const sh = [0, top + 20], hand = (h, s) => h ? arm(0, 0, h[2] ?? h[0] * .45 - 6, h[3] ?? h[1] * .7 + 10, h[0], h[1], w, w.big ? 27 : 24) : arm(0, 0, o.run ? -12 : -5, 40, o.run ? 22 : 7, o.run ? 60 : 78, w, w.big ? 27 : 24);
  const ar = (h, s) => S.g(h || !W.length ? (h && s > 0 && o.swing) || '' : S.gait(W, am * .85, hf, -s), (h && s > 0 && o.tool ? `<g transform="translate(${h[0]} ${h[1]})">${o.tool}</g>` : '') + hand(h, s), `translate(${sh[0]} ${sh[1]})`);
  /* the body rises when one leg passes the other and sinks on a full step */
  const bob = W.length ? S.gait(W, o.run ? 14 : 8, hf / 2, 1, v => `transform:translateY(${f1(-Math.max(0, v))}px)`) : '';
  return `<g>${o.noShadow ? '' : el(0, 0, 48, 10, '#1c2b3a', 'opacity=".16"')}${S.g(bob, S.g('', ar(o.far, -1) + leg(-1) + leg(1) + rc(-10, top - 12, 22, 24, 6, mix(w.s, -.12)) + (o.bag ? rc(-54, top + 6, 40, 72, 15, o.bag) : '') + p(`M-29 ${top + 24}Q-28 ${top} -4 ${top}H6Q29 ${top} 29 ${top + 26}L27 ${-L + 14}Q26 ${-L + 18} 20 ${-L + 18}H-22Q-28 ${-L + 18} -28 ${-L + 12}Z`, w.t) + (o.vest ? p(`M-29 ${top + 24}Q-28 ${top} -4 ${top}H6Q29 ${top} 29 ${top + 26}L28 ${-L + 4}H-28Z`, '#d9f22e') + rc(-29, top + 48, 58, 13, 2, '#fff') : '') + S.g(o.headCls || '', headS(w, o.mood, { helmet: o.helmet, blink: o.blink }), `translate(2 ${top - 34 * HD(w)}) scale(${HD(w)})`) + ar(o.near, 1) + (o.hold || ''), o.run ? 'rotate(9)' : ''))}</g>`;
};

/* ---------- things that drive. The wheels stand on 0, and the front is on the right ---------- */
const wheel = (S, x, r, turn = 1, sec = .6) => S.g('', el(0, 0, r, r, '#2b3340') + S.g(turn ? S.spin(sec) : '', el(0, 0, r * .56, r * .56, '#c9d3dc') + ln(`M0 ${-r * .42}V${r * .42}M${-r * .42} 0H${r * .42}`, '#8d9aa8', r * .12) + el(0, 0, r * .16, r * .16, '#5f6c7a')), `translate(${x} ${-r})`);
const car = (S, c, o = {}) => { const D = mix(c, -.16), Li = mix(c, .22), t = o.turn ?? 1; return `<g>${el(0, 0, 190, 13, '#1c2b3a', 'opacity=".2"')}${p('M-178-38C-184-84-168-98-124-104L-86-152C-80-160-70-164-58-164H34C48-164 58-160 68-150L112-106C158-102 178-92 180-54V-38Q180-26 168-26H-166Q-177-26-178-38Z', c)}${p('M-178-46H180V-38Q180-26 168-26H-166Q-177-26-178-38Z', D)}${p('M-102-108L-72-144C-68-149-64-150-58-150H-14V-108Z', '#cdeeff')}${p('M0-108V-150H32C42-150 48-148 55-141L88-108Z', '#cdeeff')}${p('M-90-108L-58-150H-44L-76-108ZM14-108L30-150H40L26-108Z', '#fff', 'opacity=".5"')}${o.driver === 0 ? '' : `<g transform="translate(36 -121) scale(.5)">${headS(WHO[o.who || 'driver'], o.mood || 'calm')}</g>${p('M60-108L70-124', 'none', 'stroke="#3b4658" stroke-width="6" stroke-linecap="round"')}`}${o.inside || ''}${ln('M-7-104V-34M-104-84H-88M16-84H32', D, 4)}${rc(158, -86, 20, 18, 7, '#fff3b0')}${rc(-177, -86, 12, 20, 5, o.brake || '#ff5a4f')}${o.brakeCls ? S.g(o.brakeCls, el(-174, -76, 26, 26, '#ff3b30', 'opacity=".55"')) : ''}${ln('M-160-118H-128', Li, 0)}${wheel(S, -106, 31, t)}${wheel(S, 110, 31, t)}</g>`; };
const bus = (S, o = {}) => { const c = '#2fae66', D = mix(c, -.17), t = o.turn ?? 1; const w = x => rc(x, -232, 92, 84, 10, '#cdeeff') + p(`M${x + 14}-148L${x + 50}-232H${x + 70}L${x + 34}-148Z`, '#fff', 'opacity=".45"'); return `<g>${el(0, 0, 400, 15, '#1c2b3a', 'opacity=".2"')}${rc(-390, -268, 780, 236, 30, c)}${rc(-390, -120, 780, 26, 0, '#fff')}${p('M-390-74H390V-52Q390-32 370-32H-370Q-390-32-390-52Z', D)}${[-368, -264, -160, -56, 48].map(w).join('')}${rc(156, -236, 96, 198, 8, '#b9e6f8')}${ln('M204-236V-38', '#5f7a86', 5)}${rc(156, -236, 96, 198, 8, 'none', 'stroke="#5f7a86" stroke-width="5"')}${p('M270-232H360Q382-232 384-206V-130H270Z', '#cdeeff')}<g transform="translate(330 -166) scale(.6)">${headS(WHO.driver, 'happy')}</g>${rc(270, -130, 120, 30, 0, c)}${rc(270, -120, 120, 26, 0, '#fff')}${(o.pass || []).map(([k, x]) => `<g transform="translate(${x} -176) scale(.5)">${headF(WHO[k], 'happy')}</g>`).join('')}${rc(372, -88, 18, 22, 7, '#fff3b0')}${rc(-390, -96, 12, 26, 5, '#ff5a4f')}${wheel(S, -258, 38, t)}${wheel(S, 306, 38, t)}</g>`; };
/* a bicycle with its rider, to the right. o.k the child, o.helmet, o.walk1 = no rider */
const bike = (S, k, o = {}) => {
  const r = 46, fx = 74, bx = -74, c = o.c || '#ff5a4f', w = k && { ...WHO[k] }, cr = [-6, -44], hip = [-34, -140], per = .9, th = 52, sh = 56;
  const ik = a => { const px = cr[0] + 17 * Math.cos(a), py = cr[1] + 17 * Math.sin(a), dx = px - hip[0], dy = py - hip[1], d = Math.min(th + sh - .5, Math.hypot(dx, dy)), b = Math.atan2(dy, dx), A = Math.acos((th * th + d * d - sh * sh) / (2 * th * d)), B = Math.acos((th * th + sh * sh - d * d) / (2 * th * sh)); return [(b - A) * 180 / Math.PI - 90, 180 - B * 180 / Math.PI]; };
  const legK = ph => { const n = 12, K = [[], []]; for (let i = 0; i <= n; i++) { const v = ik(i / n * Math.PI * 2 + ph); K[0].push(`${f1(i / n * 100)}%{transform:rotate(${f1(v[0])}deg)}`); K[1].push(`${f1(i / n * 100)}%{transform:rotate(${f1(v[1])}deg)}`); } return K.map(x => { const id = 'a' + S.n++; S.css.push(`@keyframes ${id}{${x.join('')}}.${id}{animation:${id} ${per}s linear infinite}`); return id; }); };
  const leg = (ph, col) => { const [a, b] = legK(ph); return S.g('', S.g(a, ln(`M0 0V${th}`, col, 27) + S.g('', S.g(b, ln(`M0 0V${sh - 8}`, col, 24) + p(`M-10 ${sh + 6}v-8q0-10 10-10l20 9q5 2 5 9Z`, w.sh)), `translate(0 ${th})`)), `translate(${hip[0]} ${hip[1]})`); };
  const wh = x => S.g('', el(0, 0, r, r, 'none', 'stroke="#2b3340" stroke-width="9"') + S.g(o.stop ? '' : S.spin(.9), ln([0, 45, 90, 135].map(a => { const q = a * Math.PI / 180; return `M${f1(-Math.cos(q) * r)} ${f1(-Math.sin(q) * r)}L${f1(Math.cos(q) * r)} ${f1(Math.sin(q) * r)}`; }).join(''), '#a9b5c0', 2.5)) + el(0, 0, 7, 7, '#5f6c7a'), `translate(${x} ${-r})`);
  const frame = ln(`M${bx} ${-r}L${cr[0]} ${cr[1]}L48-112L-34-112L${bx} ${-r}M-34-112L${cr[0]} ${cr[1]}M48-112L${fx} ${-r}M48-112L44-134`, c, 9) + ln('M44-134L62-140', '#3b4658', 9) + rc(-56, -130, 42, 12, 6, '#3b4658') + el(cr[0], cr[1], 10, 10, '#5f6c7a');
  if (!k) return `<g>${el(0, 0, 118, 11, '#1c2b3a', 'opacity=".16"')}${wh(bx)}${wh(fx)}${frame}</g>`;
  return `<g>${el(0, 0, 118, 11, '#1c2b3a', 'opacity=".16"')}${leg(Math.PI, mix(w.b, -.16))}${wh(bx)}${wh(fx)}${frame}${leg(0, w.b)}<g transform="translate(-34 -140) rotate(14)">${rc(-8, -98, 20, 20, 6, mix(w.s, -.12))}${p('M-28-60Q-28-88-2-88H6Q28-88 28-62L24 8Q24 14 16 14H-20Q-28 14-28 6Z', w.t)}${o.bag ? rc(-54, -78, 36, 66, 14, o.bag) : ''}</g><g transform="translate(4 -262)">${headS(w, o.mood, { helmet: o.helmet })}</g>${arm(-12, -206, 14, -160, 56, -144, w, 24)}</g>`;
};
const ball = r => el(0, 0, r, r, '#ff5a4f') + p(`M${-r} 0A${r} ${r} 0 0 1 ${r} 0Q0 ${r * .62} ${-r} 0Z`, '#fff') + p(`M${-r * .97} ${-r * .24}Q0 ${r * .3} ${r * .97} ${-r * .24}Q0 ${-r * .3} ${-r * .97} ${-r * .24}Z`, '#ffc12e') + el(-r * .34, -r * .46, r * .2, r * .14, '#fff', 'opacity=".8"');
const wchair = (S, k, o = {}) => { const w = WHO[k]; return `<g>${el(0, 0, 70, 12, '#1c2b3a', 'opacity=".16"')}${rc(-46, -170, 92, 96, 14, '#3f4c63')}${el(-52, -44, 11, 44, 'none', 'stroke="#2b3340" stroke-width="9"')}${el(52, -44, 11, 44, 'none', 'stroke="#2b3340" stroke-width="9"')}<g transform="translate(0 6)">${front(S, k, { ...o, sit: 1, noShadow: 1, L: [-16, 62, -26, 34], R: [16, 62, 26, 34] })}</g>${rc(-44, -88, 88, 26, 13, w.b)}${ln('M-19-74V-30M19-74V-30', w.b, 28)}${p('M-36-12v-8q0-13 17-13t17 13v8ZM2-12v-8q0-13 17-13t17 13v8Z', w.sh)}${rc(-42, -14, 84, 9, 4, '#3f4c63')}</g>`; };

/* ---------- places ---------- */
const tree = (x, y, z = 1, c = '#5fbf57') => `<g transform="translate(${x} ${y}) scale(${z})">${rc(-9, -70, 18, 72, 6, '#9a6a44')}${el(0, -120, 58, 56, c)}${el(-38, -92, 36, 32, c)}${el(38, -92, 36, 32, mix(c, -.07))}${el(-16, -138, 20, 14, mix(c, .22), 'opacity=".7"')}</g>`;
const house = (x, w, h, c, o = {}) => { const y = 330 - h, n = Math.max(1, Math.floor((w - 30) / 72)), rw = Math.max(1, Math.floor((h - 66) / 74)), gx = (w - n * 44) / (n + 1); let s = rc(x, y, w, h, 6, c) + (o.roof ? p(`M${x - 14} ${y + 4}L${x + w / 2} ${y - 56}L${x + w + 14} ${y + 4}Z`, o.roof) : rc(x - 6, y - 8, w + 12, 16, 5, mix(c, -.14))); for (let r = 0; r < rw; r++)for (let i = 0; i < n; i++)s += rc(x + gx + i * (44 + gx), y + 26 + r * 74, 44, 46, 6, o.lit ? ((r + i) % 2 ? '#ffe08a' : '#5b6d94') : '#dff3ff', 'stroke="#fff" stroke-width="4"'); s += rc(x + w / 2 - 19, 330 - 54, 38, 54, 6, o.door || '#a8683f') + el(x + w / 2 + 10, 330 - 26, 3, 3, '#ffe08a'); if (o.shop) s += rc(x + 8, 330 - 84, w - 16, 26, 6, '#fff') + Array.from({ length: Math.floor((w - 16) / 24) }, (_, i) => p(`M${x + 8 + i * 24} 246h24v14q-12 14-24 0Z`, i % 2 ? '#fff' : o.shop)).join(''); return s; };
const cloud = (S, x, y, z, sec) => `<g transform="translate(${x} ${y}) scale(${z})">${S.g(S.spin(sec, 'transform:translateX(46px)', 'transform:translateX(-20px)', 'alternate'), `<g fill="#fff" opacity=".92">${el(0, 0, 46, 26, '#fff')}${el(-34, 8, 30, 20, '#fff')}${el(36, 8, 34, 20, '#fff')}</g>`)}</g>`;
const R0 = 392, R1 = 612; /* the road: from the far kerb to the near one */
/* the street, seen from the pavement on our side. v = which houses, zebra = middle of the crossing (or 0), night */
const street = (S, o = {}) => {
  const N = o.night, v = o.v || 0, sky = N ? '#25355f' : ['#bfe8ff', '#cfeeff', '#ffe6c4'][v % 3], HS = [
    [[20, 190, 190, '#ffd9a0', { roof: '#e2705a' }], [236, 150, 236, '#f7b7a3', {}], [610, 210, 176, '#cfe0a8', { shop: '#ef6f5f' }], [846, 160, 232, '#a9d4ef', {}], [1030, 180, 184, '#ffe08f', { roof: '#c9604e' }]],
    [[-30, 210, 226, '#b9d9f2', {}], [204, 190, 170, '#ffe3a6', { shop: '#3fa7d6' }], [560, 170, 236, '#f5c0ae', {}], [754, 200, 180, '#d5e8b4', { roof: '#b8624a' }], [1000, 220, 226, '#f3cf9b', {}]],
    [[40, 200, 178, '#f6c8b6', { roof: '#a95f8a' }], [270, 170, 230, '#cde3f5', {}], [640, 180, 182, '#ffe6b0', { roof: '#5e9c76' }], [842, 190, 230, '#e3d3f5', {}], [1056, 170, 172, '#f9d58f', { shop: '#5fb36b' }]]][v % 3];
  const g = N ? c => mix(c, -.48) : c => c, z = o.zebra;
  let s = rc(0, 0, 1200, 340, 0, sky) + (N ? el(1010, 82, 40, 40, '#fff3c4') + el(994, 72, 36, 36, sky) + [[90, 60], [250, 110], [420, 48], [620, 90], [790, 40], [880, 120], [1130, 150], [520, 130]].map(a => el(a[0], a[1], 3, 3, '#fff')).join('') : el(1070, 86, 44, 44, '#ffd84f') + cloud(S, 330, 74, 1, 19) + cloud(S, 760, 56, .8, 26));
  s += HS.map(h => house(h[0], h[1], h[2], g(h[3]), { ...h[4], ...(h[4].roof ? { roof: g(h[4].roof) } : {}), ...(h[4].shop ? { shop: g(h[4].shop) } : {}), door: g('#a8683f'), lit: N })).join('') + tree([432, 470, 520][v % 3], 334, 1, g('#5fbf57')) + tree([560, 1, 600][v % 3], 336, .8, g('#79cb62')) + tree([1196, 962, 236][v % 3], 336, .9, g('#6cc55c'));
  s += rc(0, 328, 1200, 54, 0, g('#e6ddd0')) + ln(Array.from({ length: 15 }, (_, i) => `M${i * 86 + 20} 330L${i * 86 + 4} 380`).join(''), g('#d3c8b8'), 3) + rc(0, 378, 1200, 16, 0, g('#c2b7a8'));
  s += rc(0, R0, 1200, R1 - R0, 0, g('#5e6a78')) + rc(0, R0, 1200, 7, 0, g('#4d5866'));
  s += Array.from({ length: 13 }, (_, i) => { const x = i * 104 - 20; return z && x + 60 > z - 170 && x < z + 170 ? '' : rc(x, 494, 60, 9, 4, g('#fff'), 'opacity=".85"'); }).join('');
  if (z) for (let i = 0; i < 5; i++) { const y = R0 + 12 + i * 42, h = 24, a = 104 + (y - R0) * .16, b = 104 + (y + h - R0) * .16; s += p(`M${f1(z - a)} ${y}H${f1(z + a)}L${f1(z + b)} ${y + h}H${f1(z - b)}Z`, g('#fff')); }
  s += rc(0, R1 - 4, 1200, 20, 0, g('#cfc4b4')) + rc(0, R1 + 14, 1200, 130, 0, g('#efe6d8')) + ln(Array.from({ length: 13 }, (_, i) => `M${i * 104 + 10} ${R1 + 16}L${i * 104 - 30} 750`).join('') + `M0 ${R1 + 72}H1200`, g('#ded3c2'), 3);
  return s;
};
/* the light for people who walk. st: red, green, or two classes that switch them */
const manR = c => el(0, -14.5, 4.8, 4.8, c) + rc(-7.8, -8, 15.6, 6, 3, c) + ln('M-5.9-5L-6.4 5.5M5.9-5L6.4 5.5', c, 3.6) + rc(-4.2, -7, 8.4, 15, 2, c) + ln('M-2.3 7V18M2.3 7V18', c, 4),
  manG = c => el(1.5, -15, 4.8, 4.8, c) + ln('M.6-5L-.4 5', c, 7.6) + ln('M1-6L6.4-.6 10.4-2.6M-.4-6L-6-.4-6.6 5', c, 3.6) + ln('M.2 6L5 11.4 6 18.6M-.8 6L-3.4 12.6-9 17.4', c, 4.4);
const light = (x, y, z, st, S, cR = '', cG = '') => `<g transform="translate(${x} ${y}) scale(${z})">${el(0, 0, 26, 7, '#1c2b3a', 'opacity=".2"')}${rc(-6, -190, 12, 192, 4, '#596675')}${rc(-37, -300, 74, 132, 16, '#2b3340')}${rc(-37, -300, 74, 132, 16, 'none', 'stroke="#46515f" stroke-width="4"')}${el(0, -266, 26, 26, '#4a2529')}${el(0, -202, 26, 26, '#1f4030')}<g transform="translate(0 -267)">${manR('#6f3a3e')}</g><g transform="translate(0 -203)">${manG('#2f6048')}</g>${st == 'green' ? '' : `<g${cR ? ` class="${cR}"` : ''}>${el(0, -266, 31, 31, '#ff3b30', 'opacity=".3"')}${el(0, -266, 26, 26, '#ff4438')}<g transform="translate(0 -267)">${manR('#fff')}</g></g>`}${st == 'red' ? '' : `<g${cG ? ` class="${cG}"` : ''}>${el(0, -202, 31, 31, '#2fd36f', 'opacity=".3"')}${el(0, -202, 26, 26, '#2ec866')}<g transform="translate(0 -203)">${manG('#fff')}</g></g>`}</g>`;
const signZ = (x, y, z = 1) => `<g transform="translate(${x} ${y}) scale(${z})">${el(0, 0, 20, 6, '#1c2b3a', 'opacity=".2"')}${rc(-5, -170, 10, 172, 4, '#7b8794')}${rc(-42, -252, 84, 84, 10, '#2473c8', 'stroke="#fff" stroke-width="4"')}${p('M0-240L34-182H-34Z', '#fff')}<g transform="translate(-1 -204) scale(.95)">${manG('#26303a')}</g></g>`;
/* "!" and noise lines, when something nearly happens */
const bang = (x, y, z = 1) => `<g transform="translate(${x} ${y}) scale(${z})">${p('M0-58L14-24 48-34 28-4 54 22 18 18 6 52-10 20-46 28-26-2-50-30-14-24Z', '#ffd23f', 'stroke="#ff8a1f" stroke-width="6" stroke-linejoin="round"')}${rc(-5, -26, 10, 30, 5, '#d8342a')}${el(0, 14, 6, 6, '#d8342a')}</g>`;
const skid = (x, y) => ln(`M${x} ${y}h-74M${x - 14} ${y - 22}h-46M${x - 10} ${y - 44}h-30`, '#fff', 7, 'opacity=".9"');
/* a cloud that hides the moment itself, and a child who sits hurt: a bandage, a plaster and a sad face. Nothing more is ever shown */
const boom = (S, a, x, y, z = 1) => S.vis(a, a + .75, `<g transform="translate(${x} ${y}) scale(${z})">${[[-70, 10, 48], [-34, -42, 52], [30, -48, 54], [74, 0, 48], [36, 40, 50], [-30, 44, 50], [0, 0, 66]].map(c => el(c[0], c[1], c[2], c[2], '#fff', 'stroke="#dfe7ee" stroke-width="5"')).join('')}${[[-70, 10, 46], [-34, -42, 50], [30, -48, 52], [74, 0, 46], [36, 40, 48], [-30, 44, 48], [0, 0, 66]].map(c => el(c[0], c[1], c[2], c[2], '#fff')).join('')}${p('M0-62L14-24 48-34 28-4 54 22 18 18 6 52-10 20-46 28-26-2-50-30-14-24Z', '#ffd23f', 'stroke="#ff8a1f" stroke-width="6" stroke-linejoin="round" transform="scale(1.15)"')}</g>`, .09);
const star = (x, y, r, c = '#ffc12e') => p(`M${x} ${y - r}L${f1(x + r * .3)} ${f1(y - r * .33)} ${x + r} ${f1(y - r * .3)} ${f1(x + r * .47)} ${f1(y + r * .2)} ${f1(x + r * .66)} ${f1(y + r * .93)} ${x} ${f1(y + r * .5)} ${f1(x - r * .66)} ${f1(y + r * .93)} ${f1(x - r * .47)} ${f1(y + r * .2)} ${x - r} ${f1(y - r * .3)} ${f1(x - r * .3)} ${f1(y - r * .33)}Z`, c);
const hurt = (S, k, o = {}) => { const w = { ...WHO[k], ...(o.w || {}) }, y = 92 - 30; return `<g>${el(0, 0, 78, 13, '#1c2b3a', 'opacity=".18"')}<g transform="translate(0 ${y})">${front(S, k, { sit: 1, noShadow: 1, mood: 'sad', bag: o.bag, w: o.w, L: [-12, 66, -24, 32], R: [12, 66, 24, 32] })}</g>${ln('M-17-28Q-34-18-40-14M17-28Q34-18 40-14', w.b, 30)}${p('M-62-2v-16q0-15 16-15t16 15v16q0 5-5 5h-22q-5 0-5-5ZM30-2v-16q0-15 16-15t16 15v16q0 5-5 5h-22q-5 0-5-5Z', w.sh, `stroke="${mix(w.sh, -.25)}" stroke-width="2"`)}<g transform="rotate(-24 27 -24)">${rc(12, -33, 32, 14, 7, '#ffe0bd', 'stroke="#d9a877" stroke-width="2"')}${rc(23, -31, 10, 10, 2, '#fff')}</g><g transform="translate(0 ${y - 92 - 88 - 34})">${p('M-46-22Q0-38 46-22L45-6Q0-22-45-6Z', '#fff', 'stroke="#d6dfe8" stroke-width="2.5"')}${rc(16, -30, 16, 16, 3, '#ff6b5e')}${ln('M24-27V-17M19-22H29', '#fff', 3.5)}${p('M-22 12q8 12 0 17-8-5 0-17Z', '#6cc3ff')}<g transform="translate(0 -62) scale(1 .36)">${S.g(S.spin(2.4), [0, 120, 240].map(a => `<g transform="rotate(${a}) translate(52 0) rotate(${-a}) scale(1 2.7)">${star(0, 0, 13)}</g>`).join(''))}</g></g></g>`; };
/* an adult and a child hand in hand, looking at us (or away). The two hands meet at one point. ad = the side of the adult */
const pair = (S, big, kid, oB = {}, oK = {}, ad = -1) => { const Y = -128, xb = ad * 54, xk = -ad * 56, mx = ad * 10, sB = [xb - ad * 33, -217], sK = [xk + ad * 27, -159], H = s => { const x = mx - s[0], y = Y - s[1]; return [x, y, x * .35 + (s == sB ? -ad : ad) * 7, y * .62]; }; const [B, C] = ad < 0 ? ['R', 'L'] : ['L', 'R'];
  return `<g transform="translate(${xb} 0)">${front(S, big, { ...oB, [B]: H(sB) })}</g><g transform="translate(${xk} 0)">${front(S, kid, { ...oK, [C]: H(sK) })}</g>`; };
/* the same from the side, walking to the right: the adult behind, the child in front */
const pairS = (S, big, kid, oB = {}, oK = {}) => `<g transform="translate(62 6)">${side(S, kid, { step: .26, ...oK, far: [-62, 36, -34, 36] })}</g><g transform="translate(-56 0)">${side(S, big, { ...oB, near: [54, 98, 18, 62] })}</g>`;
/* a bicycle or a scooter that fell: flat on the ground */
const fallen = (x, y, body, z = 1, d = 1) => `<g transform="translate(${x} ${y}) scale(${z * d} ${z}) rotate(-5) skewX(-24) scale(1 .5)">${body}</g>`;
module.exports = { pair, pairS, fallen, boom, star, hurt, Sc, WHO, mix, el, rc, p, ln, front, side, car, bus, bike, ball, wchair, tree, house, street, light, signZ, bang, skid, headF, headS, arm, R0, R1, f1, wheel };
