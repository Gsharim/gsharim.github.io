{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const icon = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const BACK = icon('M19 12H5m6-6-6 6 6 6');
const names = ['דנה', 'יוסי', 'מיכל', 'נועה', 'אורי', 'תמר'], tint = ['#1cb0f6', '#58cc02', '#ffc800', '#ff6b5e', '#ce82ff', '#ff9600'];
const pt = (a, r) => `${(100 + r * Math.sin(a)).toFixed(1)} ${(100 - r * Math.cos(a)).toFixed(1)}`, A = Math.PI / 3;
const wheel = `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="99" fill="#fff"/>${names.map((n, i) => `<path d="M100 100L${pt(i * A - A / 2, 93)}A93 93 0 0 1 ${pt(i * A + A / 2, 93)}Z" fill="${tint[i]}"/><text transform="rotate(${i * 60} 100 100)" x="100" y="38" text-anchor="middle" font-size="17" font-weight="700" fill="#14213a">${n}</text>`).join('')}<circle cx="100" cy="100" r="13" fill="#fff"/></svg>`;

/* five small worlds, each on a 300 by 300 field that stands on the floor of its card; one thing in each keeps moving */
const E = (x, y, s, e) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
const face = (x, y, r, body, c = '#fff') => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-41" y="-52" width="82" height="112" rx="17" fill="#232a45" opacity=".1"/><rect x="-41" y="-56" width="82" height="112" rx="17" fill="${c}"/>${body}</g>`;
const back = '<rect x="-32" y="-47" width="64" height="94" rx="11" fill="#ff9600"/><circle r="17" fill="#fff" opacity=".85"/>';
/* one card of the memory game: open, closed, or closed and turning over by itself */
const memo = (x, y, open, hid, n) => `<g transform="translate(${x} ${y})">${hid ? `<g class="ma m${n}">${face(0, 0, 0, back)}</g><g class="mb m${n}">${face(0, 0, 0, E(0, 21, 58, hid))}</g>` : face(0, 0, 0, open ? E(0, 21, 58, open) : back)}</g>`;
const tile = (x, y, c, e, w) => `<g class="tap" style="--w:${w}s"><rect x="${x}" y="${y}" width="74" height="74" rx="19" fill="${c}"/>${E(x + 37, y + 53, 44, e)}</g>`;
const floor = (y, c) => `<path d="M-900 ${y}H4000V700H-900Z" fill="${c}"/>`;
const house = (x, w, h, c, roof) => `<path d="M${x} 262V${262 - h}h${w}V262Z" fill="${c}"/>${roof}<path d="M${x + w / 2 - 13} 262v-26a13 13 0 0 1 26 0v26Z" fill="#fff" opacity=".85"/>`;
const round = (x, y, r, e, s, w) => `<g class="tap" style="--w:${w}s"><circle cx="${x}" cy="${y + 7}" r="${r}" fill="#232a45" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>${E(x, y + s * .35, s, e)}</g>`;
/* three pictures for the community, all from the same simple objects as the other cards */
const PEOPLE = {
  1: `<circle cx="40" cy="252" r="110" fill="#fff" opacity=".2"/><circle cx="270" cy="262" r="120" fill="#fff" opacity=".2"/>${floor(236, 'var(--fl)')}<rect x="76" y="-28" width="176" height="196" rx="28" fill="#fff" opacity=".5" transform="rotate(9 164 70)"/><rect x="58" y="-14" width="184" height="214" rx="30" fill="#232a45" opacity=".12"/><rect x="58" y="-22" width="184" height="214" rx="30" fill="#fff"/><rect x="74" y="-6" width="152" height="122" rx="20" fill="#ffe58a"/>${E(150, 84, 84, '🧩')}<circle cx="98" cy="154" r="22" fill="#cdeeff"/>${E(98, 165, 31, '👩‍🏫')}<rect x="130" y="140" width="58" height="11" rx="5.500" fill="#cfd8ea"/><rect x="130" y="159" width="36" height="11" rx="5.500" fill="#e4e9f4"/><g class="tap" style="--w:1s"><circle cx="230" cy="176" r="34" fill="#ff4b4b" stroke="#fff" stroke-width="7"/><path d="M230 194c-26-17-19-36-8-36 5 0 8 4 8 7 0-3 3-7 8-7 11 0 18 19-8 36Z" fill="#fff"/></g>`,
  2: `<circle cx="40" cy="252" r="110" fill="#fff" opacity=".2"/><circle cx="270" cy="262" r="120" fill="#fff" opacity=".2"/>${floor(236, 'var(--fl)')}<g class="hop"><path d="M54-44H176a32 32 0 0 1 32 32V56a32 32 0 0 1-32 32H88L58 116q-8 6-8-5V88a32 32 0 0 1-28-32V-12A32 32 0 0 1 54-44Z" fill="#fff"/><rect x="42" y="-24" width="146" height="92" rx="20" fill="#ffe58a"/>${E(115, 50, 74, '🧩')}</g><g class="tap" style="--w:3s"><path d="M168 104h82a28 28 0 0 1 28 28v36a28 28 0 0 1-26 28v20q0 10-8 4l-28-24H168a28 28 0 0 1-28-28v-36a28 28 0 0 1 28-28Z" fill="#fff"/><path d="M209 182c-42-27-31-58-13-58 8 0 13 6 13 11 0-5 5-11 13-11 18 0 29 31-13 58Z" fill="#ff4b4b"/></g>`,
  3: `<circle cx="40" cy="252" r="110" fill="#fff" opacity=".2"/><circle cx="270" cy="262" r="120" fill="#fff" opacity=".2"/>${floor(236, 'var(--fl)')}<g stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 17"><path d="M150 82V-20M150 82 58 158M150 82l92 76"/></g>${round(150, -30, 40, '👩‍🏫', 54, 0)}${round(54, 160, 40, '👨🏽‍🏫', 54, 2)}${round(246, 160, 40, '👩🏾‍🏫', 54, 4)}<rect x="98" y="38" width="104" height="104" rx="28" fill="#232a45" opacity=".12"/><rect x="98" y="30" width="104" height="104" rx="28" fill="#fff"/><rect x="109" y="41" width="82" height="82" rx="20" fill="#ffe58a"/>${E(150, 103, 58, '🧩')}`
};
const WORLD = {
  games: `<g fill="#fff" opacity=".17"><path class="air" d="M-62 96a62 62 0 0 1 124 0v52H28V98a28 28 0 0 0-56 0v50h-34Z"/><circle class="air" cx="306" cy="-14" r="46" style="animation-delay:-6s"/><path d="M-20 236a96 96 0 0 1 192 0ZM196 236a74 74 0 0 1 148 0Z"/></g>${floor(236, 'var(--fl)')}<g transform="translate(150 84) scale(.9)">${memo(-94, -62, '', '🐥', 1)}${memo(0, -62, '🐸')}${memo(94, -62, '')}${memo(-94, 62, '')}${memo(0, 62, '', '🐥', 2)}${memo(94, 62, '🐸')}</g>`,
  boards: `<circle cx="40" cy="262" r="120" fill="#fff" opacity=".25"/><circle cx="270" cy="282" r="130" fill="#fff" opacity=".25"/>${floor(262, 'var(--fl)')}<rect x="54" y="82" width="192" height="196" rx="30" fill="#232a45" opacity=".1"/><rect x="54" y="74" width="192" height="196" rx="30" fill="#fff"/>${tile(70, 90, '#ffe58a', '🙋', 0)}${tile(156, 90, '#c9f2a5', '👉', 1.5)}${tile(70, 178, '#ffd0b8', '🍎', 3)}${tile(156, 178, '#cdeeff', '🥤', 4.500)}<g class="pop"><path d="M176 62l-8 24 30-14h58a20 20 0 0 0 20-20V18a20 20 0 0 0-20-20h-68a20 20 0 0 0-20 20v28a20 20 0 0 0 8 16Z" fill="#fff"/>${E(222, 49, 44, '🍎')}</g>`,
  slides: `<path d="M150 20L-10 250H310Z" fill="#fff" opacity=".22"/>${floor(250, 'var(--fl)')}<rect x="28" y="52" width="244" height="164" rx="22" fill="#232a45" opacity=".12"/><rect x="28" y="44" width="244" height="164" rx="22" fill="#fff"/><g transform="translate(84 60) scale(.66)"><g class="spin" style="transform-box:view-box;transform-origin:100px 100px">${wheel.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></g><path d="M139 50h22l-11 18Z" fill="#3a4468"/><g fill="var(--dp)"><path d="M14 300a40 40 0 0 1 80 0Z"/><path d="M110 300a40 40 0 0 1 80 0Z"/><path d="M206 300a40 40 0 0 1 80 0Z"/></g>`,
  timer: `<g class="air" fill="#fff" opacity=".6"><rect x="6" y="44" width="92" height="30" rx="15"/><rect x="30" y="26" width="44" height="40" rx="20"/></g><g class="air" fill="#fff" opacity=".45" style="animation-delay:-5s"><rect x="214" y="12" width="78" height="26" rx="13"/></g>${floor(258, 'var(--fl)')}<ellipse cx="150" cy="268" rx="88" ry="10" fill="#232a45" opacity=".12"/><rect x="135" y="52" width="30" height="30" rx="8" fill="#3a4468"/><rect x="216" y="82" width="32" height="21" rx="9" transform="rotate(45 232 92)" fill="#3a4468"/><circle cx="150" cy="166" r="98" fill="#3a4468"/><circle cx="150" cy="166" r="84" fill="#fff"/><g transform="rotate(-90 150 166)"><circle class="clk" cx="150" cy="166" r="35" fill="none" stroke="#ff4b4b" stroke-width="70" pathLength="100" stroke-dasharray="100"/></g><g class="hand" style="transform-box:view-box;transform-origin:150px 166px"><path d="M150 166V98" stroke="#3a4468" stroke-width="9" stroke-linecap="round"/></g><circle cx="150" cy="166" r="11" fill="#3a4468"/>`,
  people: PEOPLE[1]
};
const AREAS = [
  { k: 'games', n: 'משחקים', c: '#ff7f6b', d: '#ff5a4f', e: '#d93a33' },
  { k: 'boards', n: 'לוחות תקשורת', c: '#7ddb2f', d: '#58cc02', e: '#3d9200' },
  { k: 'slides', n: 'מצגות', c: '#c98bff', d: '#a65cf2', e: '#7c35c9' },
  { k: 'timer', n: 'טיימר', c: '#ffd83d', d: '#ffc000', e: '#c77f00' },
  { k: 'people', n: 'קהילה', c: '#56c8fc', d: '#1cb0f6', e: '#0b7fba' },
  { k: 'looks', n: 'נגישות', c: '#ff9cc4', d: '#ff74a9', e: '#cf3f78' }
];
/* three ways to lay the areas out. Every button is a real shape: [area, x, y, width, height, outline, picture x, y, size, name: from right or middle, from bottom] */
const door = (w, h, r = 34) => `M0 ${w / 2}A${w / 2} ${w / 2} 0 0 1 ${w} ${w / 2}V${h - r}a${r} ${r} 0 0 1-${r} ${r}H${r}a${r} ${r} 0 0 1-${r}-${r}Z`;
const fan = (w, h, r) => `M${r} 0H${w - 34}a34 34 0 0 1 34 34V${h - 34}a34 34 0 0 1-34 34H34a34 34 0 0 1-34-34V${r}A${r} ${r} 0 0 1 ${r} 0Z`;
const dome = (w, h) => `M0 ${h - 40}C0 ${h * .3} ${w * .2} 0 ${w / 2} 0S${w} ${h * .3} ${w} ${h - 40}a40 40 0 0 1-40 40H40a40 40 0 0 1-40-40Z`;
const roof = (w, h, y) => `M${w / 2 - 22} 9q22-17 44 0L${w - 13} ${y - 24}q13 10 13 28V${h - 34}a34 34 0 0 1-34 34H34a34 34 0 0 1-34-34V${y + 4}q0-18 13-28Z`;
const ring = d => `M0 ${d / 2}a${d / 2} ${d / 2} 0 0 1 ${d} 0a${d / 2} ${d / 2} 0 0 1-${d} 0Z`;
const card = (w, h, a, b, c, d) => `M${a} 0H${w - b}a${b} ${b} 0 0 1 ${b} ${b}V${h - c}a${c} ${c} 0 0 1-${c} ${c}H${d}a${d} ${d} 0 0 1-${d}-${d}V${a}A${a} ${a} 0 0 1 ${a} 0Z`;
const hump = (w, h, r = 24) => `M0 48C0 28 12 20 34 17Q${w / 2} -14 ${w - 34} 17C${w - 12} 20 ${w} 28 ${w} 48V${h - r}a${r} ${r} 0 0 1-${r} ${r}H${r}a${r} ${r} 0 0 1-${r}-${r}Z`;
/* a stone of a real arch: wider on top, curved above and below, and turned as a whole towards the middle of the circle */
const stone = (k, cx, top, rad, h, half, turn, s, sy, nb, small) => {
  const g = Math.PI / 180, w = 2 * (rad * Math.sin(half * g) - 8), b = 2 * ((rad - h) * Math.sin(half * g) - 8), n = small ? 14 : 22, d = (w - b) / 2, sag = w * w / rad / 8, f = v => v.toFixed(1);
  const x = cx + rad * Math.sin(turn * g) - w / 2, y = top + rad - rad * Math.cos(turn * g);
  return [k, x, y, w, h, `~M${n} ${f(n + sag)}A${rad} ${rad} 0 0 1 ${f(w - n)} ${f(n + sag)}L${f(w - d - n)} ${h - n}A${rad - h} ${rad - h} 0 0 0 ${f(d + n)} ${h - n}Z`, (w - s) / 2, sy, s, 0, nb, 0, turn * 6, 90, turn, n, rad];
};
const LAY = {
  F: [1240, 392,
    ['games', 910, 0, 330, 386, card(330, 386, 165, 40, 40, 40), 6, 48, 318, 0, 22, 0, 0, 120],
    ['boards', 676, 118, 214, 266, card(214, 266, 38, 38, 38, 90), 7, 14, 200, 0, 14, 0, 0, 120],
    ['slides', 386, 16, 270, 316, door(270, 316, 40), 4, 46, 262, 0, 18, 0, 0, 120],
    ['timer', 200, 146, 168, 236, card(168, 236, 38, 84, 38, 38), 4, 22, 160, 0, 14, 0, 0, 120],
    ['people', 0, 44, 182, 300, card(182, 300, 38, 38, 91, 38), 0, 78, 182, 0, 18, 0, 0, 120]],
  G: [1240, 392,
    stone('games', 620, 0, 1929, 300, 3.75, 15, 208, 40, 26),
    stone('boards', 620, 0, 1929, 300, 3.75, 7.5, 184, 38, 26),
    stone('slides', 620, 0, 1929, 300, 3.75, .02, 222, 30, 26),
    stone('timer', 620, 0, 1929, 300, 3.75, -7.5, 204, 34, 26),
    stone('people', 620, 0, 1929, 300, 3.75, -15, 196, 66, 26)],
  /* a phone: one wide card with an arched top, and four equal ones under it */
  g: [364, 424,
    ['games', 0, 0, 364, 148, hump(364, 148), 24, 34, 154, 32, 46, 0, 0, 90],
    ['boards', 188, 160, 176, 126, card(176, 126, 24, 24, 24, 24), 37, -20, 102, 0, 10, 0, 60, 90],
    ['slides', 0, 160, 176, 126, card(176, 126, 24, 24, 24, 24), 34, -10, 108, 0, 10, 0, -60, 90],
    ['timer', 188, 298, 176, 126, card(176, 126, 24, 24, 44, 24), 43, -5, 90, 0, 10, 0, 60, 90],
    ['people', 0, 298, 176, 126, card(176, 126, 24, 24, 24, 44), 47, 17, 82, 0, 10, 0, -60, 90]],
  D: [1240, 392,
    ['games', 800, 6, 440, 366, fan(440, 366, 300), 92, 36, 280, 0, 18, -1.5, 160, 60],
    ['boards', 552, 0, 380, 212, '~M22 22H357.500A350 350 0 0 0 229.500 190H50A28 28 0 0 1 22 162Z', 126, -4, 176, 134, 16, 0, 30, -140],
    ['slides', 318, 230, 452, 162, dome(452, 162), 92, 2, 156, 84, 18, 2, 0, 150],
    ['timer', 296, 6, 212, 212, ring(212), 16, -8, 180, 0, -10, 0, -60, -150],
    ['people', 0, 62, 282, 318, roof(282, 318, 84), 6, 44, 270, 0, 18, -4, -170, 40]],
  E: [720, 600,
    ['games', 360, 0, 360, 338, fan(360, 338, 270), 60, 28, 260, 0, 18, 0, 90, -90],
    ['boards', 78, 14, 370, 200, '~M22 22H349.300A318 318 0 0 0 249.700 178H50A28 28 0 0 1 22 150Z', 118, -8, 170, 124, 14, 0, -40, -130],
    ['slides', 330, 364, 384, 216, dome(384, 216), 84, 4, 212, 0, 18, -2, 110, 110],
    ['timer', 152, 238, 178, 178, ring(178), 12, -8, 154, 0, -14, 0, -150, 0],
    ['people', 6, 404, 296, 194, '~M22 22H56Q140 22 162 88H246A28 28 0 0 1 274 116V172H22Z', 0, 24, 170, 18, 16, 3, -120, 120]],
  d: [360, 510,
    ['games', 128, 0, 232, 200, fan(232, 200, 150), 44, 2, 162, 0, 10, 0, 60, -40],
    ['boards', 172, 216, 188, 152, fan(188, 152, 36), 42, 2, 108, 0, 10, 2, 60, 0],
    ['slides', 0, 206, 156, 164, door(156, 164, 30), 22, 14, 112, 0, 10, -2, -60, 0],
    ['timer', 0, 24, 118, 118, ring(118), 10, -8, 98, 0, -24, 0, -50, -40],
    ['people', 0, 386, 360, 124, dome(360, 124), 128, 4, 104, 0, 8, 0, 0, 60]]
};
LAY.e = LAY.f = LAY.d;
const phone = matchMedia('(max-width:640px)');
/* ---------- the design: every number the tools change lives here ---------- */
const ONE = { x: 0, y: 0, s: 1, w: 1, h: 1, r: 0, c: '', name: '', art: '', shape: '', z: 0, show: true };
const BASE = {
  v: 1, look: 'now',
  name: { text: 'גשרים', x: 0, y: 0, s: 1, r: 0, c: '#232a45', w: 800, font: 'Heebo', show: true },
  lead: { text: 'משחקים, לוחות תקשורת ומצגות לחינוך המיוחד, בהתאמה לכל ילד.', x: 0, y: 0, s: 1, r: 0, c: '#5a627d', show: true },
  body: 'Heebo',
  set: { layout: 'arch', shape: 'stone', art: 'world', fill: 'grad', pill: 'white', x: 0, y: 0, s: 1, w: 236, h: 300, gap: 16, bend: 15, r: 34, ps: 1, py: 0, ns: 1, ny: 26, sh: 1, order: ['games', 'boards', 'slides', 'timer', 'people'] },
  card: Object.fromEntries(['games', 'boards', 'slides', 'timer', 'people'].map(k => [k, { ...ONE }])),
  quick: { x: 0, y: 0, s: 1, r: 0, dir: 'v', gl: 1, see: 5, tile: 'soft', names: true, title: true, show: true },
  bg: { k: 'soft', c: '#eaf2ff', set: 'logo', o: 1, sc: '' },
  bar: { w: 1240, r: 33, o: 1, show: true },
  move: { enter: 'fan', t: 1.9, wave: 'up', a: 11, ft: 3, lag: .5, inner: 1 }
};
let S = structuredClone(BASE);
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const GROUND = { games: '#e2473e', boards: '#46a302', slides: '#7f3bd0', timer: '#ff9600', people: '#0a88cc' };
/* the five tones of a card: light top, main, dark, ground, and what is written straight on it */
const tone = k => {
  const a = AREAS.find(o => o.k === k), own = S.card[k].c, b = own || a.d; let t = own ? [mix(b, '#ffffff', .2), b, mix(b, '#101828', .3), mix(b, '#101828', .16)] : [a.c, a.d, a.e, GROUND[k]], on = '#ffffff';
  if (S.set.fill === 'flat') t = [b, b, t[2], mix(b, '#101828', .1)];
  if (S.set.fill === 'soft') { t = [mix(b, '#ffffff', .72), mix(b, '#ffffff', .6), t[2], mix(b, '#ffffff', .34)]; on = mix(b, '#101828', .55); }
  if (S.set.fill === 'white') { t = ['#ffffff', '#ffffff', t[2], mix(b, '#ffffff', .72)]; on = mix(b, '#101828', .4); }
  if (S.set.fill === 'deep') t = [mix(b, '#101828', .3), mix(b, '#101828', .52), mix(b, '#ffffff', .1), mix(b, '#101828', .66)];
  return [...t, on];
};
const RAD = Math.PI / 180, F1 = v => v.toFixed(1);
/* outlines: each gives a path for a card of w by h. A leading ~ means: drawn 22 inside its edge, and a thick round line gives the soft corners */
const cut = (w, h, d, n = 22, flip, more = '') => { const s = d[0] === '~', m = 50; return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-m} ${-m} ${w + 2 * m} ${h + 2 * m}" preserveAspectRatio="none">${more}<path${more ? ' class="a"' : ''}${flip ? ` transform="matrix(1 0 0 -1 0 ${h})"` : ''} d="${s ? d.slice(1) : d}"${s ? ` stroke="#000" stroke-width="${2 * n}" stroke-linejoin="round"` : ''}/></svg>`)}")`; };
const SHAPE = {
  stone: (w, h, r, R) => { const n = Math.min(r * .65, w / 5, h / 5), half = Math.asin(Math.min(.9, (w / 2 + 8) / R)), b = Math.max(w * (w > h * .95 ? .9 : .35), 2 * ((R - h) * Math.sin(half) - 8)), d = (w - b) / 2, sag = w * w / R / 8; return [`~M${F1(n)} ${F1(n + sag)}A${F1(R)} ${F1(R)} 0 0 1 ${F1(w - n)} ${F1(n + sag)}L${F1(w - d - n)} ${F1(h - n)}A${F1(R)} ${F1(R)} 0 0 0 ${F1(d + n)} ${F1(h - n)}Z`, n]; },
  rect: (w, h, r) => { r = Math.min(r, w / 2, h / 2); return [card(w, h, r, r, r, r)]; },
  capsule: (w, h) => { const r = Math.min(w, h) / 2; return [card(w, h, r, r, r, r)]; },
  door: (w, h, r) => { const t = Math.min(w / 2, h * .8), b = Math.min(r, w / 2, h - t); return [`M0 ${t}A${w / 2} ${t} 0 0 1 ${w} ${t}V${h - b}a${b} ${b} 0 0 1-${b} ${b}H${b}a${b} ${b} 0 0 1-${b}-${b}Z`]; },
  house: (w, h, r) => { const n = Math.min(r * .65, 30); return [`~M${w / 2} ${n}L${w - n} ${F1(n + w * .27)}V${h - n}H${n}V${F1(n + w * .27)}Z`, n]; },
  leaf: (w, h, r) => { const b = Math.min(w, h) * .5, s = Math.min(r, b); return [card(w, h, b, s, b, s)]; },
  hex: (w, h, r) => { const n = Math.min(r * .65, 30), q = Math.min(h * .2, w * .28); return [`~M${w / 2} ${n}L${w - n} ${F1(q + n * .5)}V${F1(h - q - n * .5)}L${w / 2} ${h - n}L${n} ${F1(h - q - n * .5)}V${F1(q + n * .5)}Z`, n]; },
  ticket: (w, h, r) => { r = Math.min(r, w / 3, h / 3); const y = h * .66, c = Math.min(17, h * .1); return [`M${r} 0H${w - r}a${r} ${r} 0 0 1 ${r} ${r}V${F1(y - c)}a${c} ${c} 0 0 0 0 ${2 * c}V${h - r}a${r} ${r} 0 0 1-${r} ${r}H${r}a${r} ${r} 0 0 1-${r}-${r}V${F1(y + c)}a${c} ${c} 0 0 0 0-${2 * c}V${r}A${r} ${r} 0 0 1 ${r} 0Z`]; },
  puzzle: (w, h, r) => { r = Math.min(r, w / 4, h / 4); const y = h * .42, k = Math.min(24, h * .11); return [`M${r} 0H${w - r}a${r} ${r} 0 0 1 ${r} ${r}V${F1(y - k * .7)}a${k} ${k} 0 1 1 0 ${F1(k * 1.4)}V${h - r}a${r} ${r} 0 0 1-${r} ${r}H${r}a${r} ${r} 0 0 1-${r}-${r}V${F1(y + k * .7)}a${k} ${k} 0 1 0 0-${F1(k * 1.4)}V${r}A${r} ${r} 0 0 1 ${r} 0Z`]; },
  blob: (w, h) => [`M${w * .5} 0C${w * .86} 0 ${w} ${h * .16} ${w} ${h * .42}C${w} ${h * .62} ${w * .93} ${h * .7} ${w * .95} ${h * .82}C${w * .98} ${h * .97} ${w * .78} ${h} ${w * .52} ${h}C${w * .2} ${h} 0 ${h * .98} 0 ${h * .74}C0 ${h * .6} ${w * .07} ${h * .52} ${w * .03} ${h * .36}C${w * -.02} ${h * .12} ${w * .18} 0 ${w * .5} 0Z`],
  cloud: (w, h, r) => { const b = w / 3, t = b * .55; r = Math.min(r, w / 3); return [`M0 ${t}A${b / 2} ${b / 2} 0 0 1 ${b} ${t * .7}A${b / 2} ${b / 2} 0 0 1 ${2 * b} ${t * .7}A${b / 2} ${b / 2} 0 0 1 ${w} ${t}V${h - r}a${r} ${r} 0 0 1-${r} ${r}H${r}a${r} ${r} 0 0 1-${r}-${r}Z`]; }
};
/* arrangements: where the middle of every card stands. The first card is the one on the right */
const LAYOUT = {
  arch: (n, st, h, b) => curve(n, st, h, Math.abs(b)), bowl: (n, st, h, b) => curve(n, st, h, -Math.abs(b)),
  row: (n, st) => each(n, q => ({ x: q * st })),
  fan: (n, st, h, b) => curve(n, st * .56, h, Math.max(14, Math.abs(b) * 1.5)),
  wave: (n, st) => each(n, (q, i) => ({ x: q * st, y: -44 * Math.sin(i / Math.max(1, n - 1) * 6.283), r: 5 * Math.cos(i / Math.max(1, n - 1) * 6.283) })),
  zigzag: (n, st) => each(n, (q, i) => ({ x: q * st, y: i % 2 ? 62 : 0 })),
  steps: (n, st) => each(n, q => ({ x: q * st, y: q * 30 })),
  podium: (n, st, h) => { const z = each(n, q => ({ f: 1.12 - Math.abs(q) * .15, q })); let x = 0; const X = z.map(o => { const v = x + st * o.f / 2; x += st * o.f; return v; }); return z.map((o, i) => ({ x: x / 2 - X[i], y: -h * o.f / 2, f: o.f })); },
  valley: (n, st, h) => { const m = (n - 1) / 2, z = each(n, q => ({ f: .82 + Math.abs(q) * .15 })); let x = 0; const X = z.map(o => { const v = x + st * o.f / 2; x += st * o.f; return v; }); return z.map((o, i) => ({ x: x / 2 - X[i], y: 0, f: o.f })); },
  scatter: (n, st) => each(n, (q, i) => ({ x: q * st * .94, y: [6, 58, 0, 66, 20, 50][i % 6], r: [7, -6, 3, -8, 6, -4][i % 6] })),
  tilt: (n, st) => each(n, q => ({ x: q * st, r: 6 })),
  bricks: (n, st, h) => { const a = Math.ceil(n / 2), W = st * 1.36, H = h * .56; return each(n, (q, i) => { const top = i < a, m = top ? a : n - a, j = top ? i : i - a; return { x: ((m - 1) / 2 - j) * W, y: top ? 0 : H + 16, fw: 1.38, fh: .56 }; }); },
  bento: (n, st, h, b, w) => { const H = h * .6, g = st - w, one = w * 1.18, c = w * .875 + g + one / 2; return each(n, (q, i) => i ? { x: -c - ((i - 1) % 2) * (one + g), y: (i > 2 ? 1 : 0) * (H + g) - (H + g) / 2, fw: 1.18, fh: .6 } : { x: 0, y: 0, fw: 1.75, fh: (2 * H + g) / h }); },
  parts: null, mixed: null
};
function each(n, f) { const m = (n - 1) / 2; return Array.from({ length: n }, (_, i) => f(m - i, i)); }
function curve(n, st, h, b) {
  const step = b / 2; if (Math.abs(step) < .2) return each(n, q => ({ x: q * st }));
  const s = Math.sign(step), R = st / (2 * Math.sin(Math.abs(step) * RAD / 2));
  return each(n, q => { const a = q * Math.abs(step) * RAD, y = R * (1 - Math.cos(a)) + Math.cos(a) * h / 2; return { x: R * Math.sin(a) - Math.sin(a) * h / 2 * 1, y: s * y, r: s * q * Math.abs(step), R, flip: s < 0 }; });
}
const WIDE = { games: .881, boards: .779, slides: .94, timer: .864, people: .83 }, DOWN = { games: 40, boards: 38, slides: 30, timer: 34, people: 66 };
/* the full list for one design: middle, size, turn, outline, picture and name of every card, in units of a 1240 by 392 field */
const spots = (D, only) => {
  const t = D.set, ks = t.order.filter(k => D.card[k].show), raw = !only && phone.matches ? LAY.g : t.layout === 'parts' ? LAY.D : t.layout === 'mixed' ? LAY.F : null; let L;
  if (raw) { const [W, H, ...l] = raw; L = ks.map(k => { const [, x, y, w, h, d, sx, sy, s, nr, nb, tilt, , , all = 0, n = 22, R] = l.find(o => o[0] === k), T = Math.sin(all * RAD) * h / 2; return { k, x: x + w / 2 - T, y: y + Math.cos(all * RAD) * h / 2, w, h, r: all, d: [d, n], sx, sy, ps: s, nr, nb, tilt, R }; }); L.W = W; L.H = H; if (raw === LAY.g) return L; }
  else {
    const st = t.w + t.gap, P = LAYOUT[t.layout](ks.length, st, t.h, t.bend, t.w);
    L = ks.map((k, i) => { const o = P[i], w = t.w * (o.fw || o.f || 1), h = t.h * (o.fh || o.f || 1); return { k, x: o.x, y: o.y || 0, r: o.r || 0, w, h, R: o.R || 1929, arc: o.R, flip: o.flip }; });
    const box = L.map(o => { const a = Math.abs(o.r) * RAD, hw = (o.w * Math.cos(a) + o.h * Math.sin(a)) / 2, hh = (o.w * Math.sin(a) + o.h * Math.cos(a)) / 2; return [o.x - hw, o.x + hw, o.y - hh, o.y + hh]; });
    const mx = (Math.min(...box.map(b => b[0])) + Math.max(...box.map(b => b[1]))) / 2, my = (Math.min(...box.map(b => b[2])) + Math.max(...box.map(b => b[3]))) / 2;
    L.forEach(o => { o.x += 620 - mx; o.y += 196 - my; });
  }
  L.forEach(o => {
    const c = D.card[o.k], q = c.s * t.s, z = raw ? t.s * c.s : 1;
    o.x = 620 + (o.x - 620) * t.s + t.x + c.x; o.y = 196 + (o.y - 196) * t.s + t.y + c.y; o.r += c.r; o.w *= q * c.w; o.h *= q * c.h; if (o.arc) o.arc *= t.s; if (o.R) o.R *= q;
    const own = c.shape || (raw ? '' : t.shape);
    if (own || c.w !== 1 || c.h !== 1 || z !== 1) { if (raw) { o.tilt = 0; o.nr = 0; } const f = SHAPE[own || 'rect']; o.d = f(o.w, o.h, t.r * q, o.R || 1929 * q); }
    const g = q * Math.min(o.w / q / 236, o.h / q / 300 * 1.08);
    if (!raw || own || z !== 1) { o.ps = 236 * WIDE[o.k] * g; o.sx = (o.w - o.ps) / 2; o.sy = DOWN[o.k] * o.h / 300; o.nb = t.ny * o.h / 300; }
    const p = o.ps * t.ps; o.sx += (o.ps - p) / 2; o.sy += (o.ps - p) * .6 + t.py * q; o.ps = p; o.q = q;
  });
  /* from left to right the first area stands on the left */
  if (!only && window.TG && !TG.rtl()) L.forEach(o => { o.x = 1240 - o.x; o.r = -o.r; });
  L.W = 1240; L.H = 392; return L;
};
const FACE = { games: '🧩', boards: '💬', slides: '🎡', timer: '⏰', people: '💛' }, SHOT = { games: 'g-match', boards: 'board', slides: 'sl-wheel', timer: 'clock', people: 'g-memory' };
const RINGS = '<svg viewBox="0 0 300 300" style="inset:0;width:100%;height:100%" preserveAspectRatio="xMidYMid slice"><circle cx="36" cy="300" r="130" fill="#fff" opacity=".2"/><circle cx="276" cy="20" r="96" fill="#fff" opacity=".16"/></svg>';
const paint = (k, art) => art === 'photo' ? `<img src="${SHOT[k]}.jpg" alt="" draggable="false"><i class="wash"></i>` : art === 'emoji' ? `${RINGS}<span class="big">${FACE[k]}</span>` : art === 'icon' ? `${RINGS}<span class="big">${icon(SIGN[k])}</span>` : art === 'none' ? '' : `<svg class="w" viewBox="0 0 300 300" aria-hidden="true">${WORLD[k]}</svg>`;
let spot = [];
const cards = () => {
  const box = $('.cards'), first = $('.first'), u = v => `calc(var(--p)*${+v.toFixed(2)})`; spot = spots(S); first.dataset.lay = 'G'; box.style.setProperty('--w', spot.W); box.style.setProperty('--h', spot.H);
  $$('.piece').forEach(e => { if (!spot.some(o => o.k === e.dataset.open)) e.remove(); });
  spot.forEach((o, i) => {
    const k = o.k, c = S.card[k], a = AREAS.find(x => x.k === k), t = tone(k), art = c.art || S.set.art, mid = (spot.length - 1) / 2; let e = box.querySelector(`[data-open=${k}]`);
    if (!e) { e = document.createElement('button'); e.className = 'piece'; e.dataset.open = k; e.innerHTML = `<span class="shade"></span><span class="skin"></span><span class="name"><b></b><span class="dot">${BACK}</span></span>`; }
    if (box.children[i] !== e) box.insertBefore(e, box.children[i] || null);
    const [shade, skin, name] = e.children, [d, n] = o.d;
    if (skin.dataset.a !== art) { skin.dataset.a = art; skin.innerHTML = paint(k, art); }
    e.style.cssText = `left:${u(o.x - o.w / 2)};top:${u(o.y - o.h / 2)};width:${u(o.w)};height:${u(o.h)};--c:${t[0]};--c2:${t[1]};--c3:${t[2]};--fl:${t[3]};--dp:${mix(t[3], '#101828', .2)};--on:${t[4]};--i:${i};--z:${20 - Math.round(Math.abs(mid - i) * 2) - (i > mid ? 1 : 0) + c.z * 20};rotate:${(o.r || .02).toFixed(2)}deg`; e.dataset.pill = S.set.pill;
    const key = [o.w, o.h, d, n, o.flip].join(); if (skin.dataset.m !== key) { skin.dataset.m = key; const m = cut(o.w, o.h, d, n, o.flip); skin.style.webkitMaskImage = skin.style.maskImage = m; }
    skin.style.inset = u(-50); skin.style.rotate = `${o.tilt || 0}deg`;
    const sk = key + t[2]; if (shade.dataset.m !== sk) { shade.dataset.m = sk; shade.style.backgroundImage = cut(o.w, o.h, d, n, o.flip, `<style>.a{fill:${t[2]};stroke:${d[0] === '~' ? t[2] : 'none'};opacity:.36;filter:url(#f)}</style><filter id="f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="13"/></filter>`); }
    shade.style.inset = `${u(-36)} ${u(-50)} ${u(-64)}`; shade.style.rotate = skin.style.rotate;
    const im = skin.querySelector('.w'); if (im) im.style.cssText = `left:${u(o.sx + 50)};top:${u(o.sy + 50)};width:${u(o.ps)}`;
    const big = skin.querySelector('.big'); if (big) { const z = Math.min(o.w, o.h * .8) * (art === 'emoji' ? .56 : .6) * S.set.ps; big.style.cssText = `left:${u(50 + (o.w - z) / 2)};top:${u(50 + (o.h * .8 - z) / 2 + S.set.py * o.q)};width:${u(z)};height:${u(z)};font-size:${u(z * .86)}`; }
    name.classList.toggle('mid', !o.nr); name.style.cssText = `bottom:${u(o.nb)};--ns:${(S.set.ns * (phone.matches ? 1 : o.q * Math.min(1, o.h / o.q / 300 * 1.4))).toFixed(3)};${o.nr ? `right:${u(o.nr)}` : ''}`; name.firstChild.textContent = c.name || a.n;
  });
};
/* backgrounds */
const BG = {
  soft: 'linear-gradient(#f4f6fe,#fbfcff)', white: '#fff', cream: 'linear-gradient(#fff8ea,#fffdf8)', sky: 'linear-gradient(#cfeaff,#f7fbff 85%)', mint: 'linear-gradient(#e2f8ea,#fbfefc)', lilac: 'linear-gradient(#efe6ff,#fcfaff)', peach: 'linear-gradient(#ffe8df,#fffaf7)', dawn: 'linear-gradient(160deg,#ffe7f0,#eef0ff 45%,#e3f6ff)', night: 'linear-gradient(#1d2650,#3a4a8c)',
  dots: 'radial-gradient(#cfdcf5 2.500px,#0000 3px) 0 0/30px 30px,#fafbff', grid: 'linear-gradient(#e3eafb 1.500px,#0000 1.500px) 0 0/40px 40px,linear-gradient(90deg,#e3eafb 1.500px,#0000 1.500px) 0 0/40px 40px,#fbfcff', glow: 'radial-gradient(60% 70% at 50% 75%,#fff4cf,#0000),linear-gradient(#f4f6fe,#fbfcff)', own: ''
};
const BITS = { circles: ['ring', [[86, -14, 300], [-8, 44, 360], [68, 70, 240], [30, 8, 90], [8, 6, 60]]], hills: ['hill', [[-10, 62, 620], [38, 70, 700], [74, 60, 560]]], clouds: ['cloud', [[5, 13, 200], [80, 9, 240], [88, 62, 150], [2, 66, 130]]], confetti: ['mix', [[6, 14, 34], [14, 52, 26], [22, 26, 22], [90, 20, 34], [82, 48, 26], [94, 62, 30], [70, 12, 20], [34, 10, 20], [8, 80, 28], [88, 86, 24]]] };
const BIT = { ring: '<circle cx="50" cy="50" r="50"/>', hill: '<ellipse cx="50" cy="60" rx="70" ry="50"/>', cloud: '<path d="M22 72a20 20 0 0 1 2-40 27 27 0 0 1 51-3 22 22 0 0 1 3 43Z"/>' };
let logoBits;
const ground = () => {
  const f = $('.first'), sh = f.querySelector('.sh'), b = S.bg; if (!logoBits && sh.innerHTML) logoBits = sh.innerHTML;
  f.style.setProperty('--bg', b.k === 'own' ? `linear-gradient(${b.c},${mix(b.c, '#ffffff', .75)})` : BG[b.k]);
  const key = b.set + b.sc; if (sh.dataset.k !== key) { sh.dataset.k = key; const hue = ['#ff5a4f', '#58cc02', '#ffc000', '#1cb0f6', '#a65cf2'], t = BITS[b.set]; sh.innerHTML = b.set === 'none' ? '' : t ? t[1].map(([x, y, z], i) => `<i style="left:${x}%;top:${y}%;--z:${z}px;--r:0deg;--t:${17 + i % 4 * 3}s"><svg viewBox="0 0 100 100" aria-hidden="true"><g fill="${b.sc || (t[0] === 'mix' ? hue[i % 5] : t[0] === 'cloud' ? '#fff' : '#d6e8fb')}" opacity="${t[0] === 'mix' ? .8 : .75}">${t[0] === 'mix' ? [BIT.ring, '<rect x="8" y="8" width="84" height="84" rx="24"/>', '<path d="M50 4 96 88H4Z" stroke-linejoin="round"/>'][i % 3] : BIT[t[0]]}</g></svg></i>`).join('') : logoBits; if (!t && b.sc) sh.querySelectorAll('path').forEach(p => p.setAttribute('fill', b.sc)); }
  sh.style.opacity = b.o; f.dataset.dark = b.k === 'night' ? 1 : '';
};
const words = () => {
  const h = $('h1'), l = $('.first .lead'), n = S.name, s = S.lead, on = (e, o) => { e.style.setProperty('--x', `${o.x}px`); e.style.setProperty('--y', `${o.y}px`); e.style.setProperty('--s', o.s); e.style.setProperty('--r', `${o.r}deg`); e.style.visibility = o.show ? '' : 'hidden'; };
  if (h.textContent !== n.text) h.textContent = n.text; if (l.textContent !== s.text) l.textContent = s.text; on(h, n); on(l, s); const f = $('.first').style; f.setProperty('--hf', `'${n.font}'`); f.setProperty('--hw', n.w); f.setProperty('--hc', n.c); f.setProperty('--lc', s.c); f.setProperty('--bf', `'${S.body}'`);
};
/* the strip was placed by hand, in pixels, on a window 1920 wide. In the right half it belongs to the right edge: there it keeps its distance, and always stays whole on the screen */
const DRAWN = 1920, berth = q => {
  if (document.documentElement.classList.contains('editing')) return [q.x, q.y]; const W = document.documentElement.clientWidth, w = quick.offsetWidth * q.s, h = quick.offsetHeight * q.s, x0 = quick.offsetLeft, gap = DRAWN - x0 - q.x - w;
  const x = q.x + x0 + w / 2 < DRAWN / 2 ? q.x : W - w - x0 - Math.max(20, Math.min(gap, gap - (DRAWN - W) / 2)); return [Math.max(20 - x0, Math.min(x, W - w - 20 - x0)), Math.max(0, Math.min(q.y, innerHeight - quick.offsetTop - h - 20))];
};
const strip = () => {
  if (QOFF) return;
  const q = S.quick, e = quick; if (phone.matches || innerWidth < 1001) { ['--x', '--y', '--s'].forEach(p => e.style.removeProperty(p)); return; } e.style.setProperty('--s', q.s); e.style.setProperty('--gl', q.gl); e.style.setProperty('--see', q.see); e.style.visibility = q.show ? '' : 'hidden';
  e.dataset.dir = q.dir; e.dataset.tile = q.tile; e.classList.toggle('mute', !q.names); e.classList.toggle('bare', !q.title); const [x, y] = berth(q); document.documentElement.classList.toggle('qr', q.show && q.dir !== 'h' && q.x + e.offsetLeft > DRAWN / 2); e.style.setProperty('--x', `${x}px`); e.style.setProperty('--y', `${y}px`); fade();
};
const live = () => { const m = S.move, f = $('.first').style, a = m.wave === 'none' ? 0 : m.a; f.setProperty('--mx', `${m.wave === 'side' ? a : 0}px`); f.setProperty('--my', `${m.wave === 'side' ? 0 : -a}px`); f.setProperty('--ft', `${m.ft}s`); f.setProperty('--lag', `${m.wave === 'together' ? 0 : m.lag}s`); f.setProperty('--sh', S.set.sh); pace(); };
const pace = () => $$('.piece *').forEach(e => e.getAnimations().forEach(a => { a.playbackRate = S.move.inner || .0001; }));
const bar = () => { const t = $('.top').style, b = S.bar; t.width = `min(${b.w}px,100% - 40px)`; t.borderRadius = `${b.r}px`; t.background = `rgb(255 255 255/${b.o})`; t.boxShadow = b.o < .1 ? 'none' : ''; t.visibility = b.show ? '' : 'hidden'; };
const draw = () => { cards(); ground(); words(); strip(); live(); if (innerWidth > 1000) bar(); };
/* the entrance: one continuous path per card, worked out in advance, so nothing stops or swaps on the way */
const calmer = matchMedia('(prefers-reduced-motion:reduce)'), glideIn = t => t < 0 ? 0 : t > 1 ? 1 : 1 - (1 - t) ** 3;
const ease = (() => { /* a smooth S that leaves gently and lands very softly */ const N = 200, T = [0]; let s = 0; for (let i = 0; i < N; i++) { const t = (i + .5) / N; s += t ** 1.4 * (1 - t) ** 2.4; T.push(s); } return t => { t = t <= 0 ? 0 : t >= 1 ? 1 : t; const i = Math.min(N - 1, Math.floor(t * N)); return (T[i] + (T[i + 1] - T[i]) * (t * N - i)) / s; }; })();
let runs = [];
const enter = () => {
  runs.forEach(a => a.cancel()); runs = []; const f = $('.first'), m = S.move, box = $('.cards'); if (m.enter === 'none' || calmer.matches || !spot.length) { f.style.setProperty('--fd', '0s'); f.classList.remove('in'); return; }
  const p = box.clientWidth / spot.W, cx = spot.reduce((s, o) => s + o.x, 0) / spot.length, cy = spot.reduce((s, o) => s + o.y, 0) / spot.length, n = spot.length, T = m.t * 1000; f.style.setProperty('--fd', `${m.t + .1}s`); f.classList.add('in');
  spot.forEach((o, i) => {
    const e = box.querySelector(`[data-open=${o.k}]`), g = -o.r * RAD, q = (n - 1) / 2 - i, round = o.arc && !S.card[o.k].x && !S.card[o.k].y ? (o.arc - o.h / 2) * (o.flip ? -1 : 1) : 0, K = [];
    for (let j = 0; j <= 60; j++) {
      const t = j / 60; let x = 0, y = 0, r = 0, op = 1, tr;
      if (m.enter === 'fan') { const go = 1 - ease((t - .16) / .84), up = (1 - glideIn(t / .5)) * 150; op = glideIn(t / .12);
        if (round) { const back = -o.r * go * .9; tr = `translateY(${(round * p).toFixed(2)}px) rotate(${back.toFixed(3)}deg) translateY(${(-round * p + up).toFixed(2)}px)`; }
        else { x = (cx - o.x) * p * go * .93; y = (cy - o.y) * p * go + up; r = (-o.r + q * -1.500) * go; } }
      else if (m.enter === 'rise') { const v = (t - i / n * .4) / .6; y = (1 - ease(v)) * 260; op = glideIn(v / .5); }
      else if (m.enter === 'drop') { const v = Math.min(1, Math.max(0, (t - i / n * .4) / .6)); y = -(1 - glideIn(v)) * 420 + Math.sin(v * 9.42) * (1 - v) * 16; op = glideIn(v / .3); }
      else if (m.enter === 'sides') { const v = (t - Math.abs(q) / n * .3) / .7; x = (q === 0 ? 0 : Math.sign(q)) * (1 - ease(v)) * 520; y = q === 0 ? (1 - ease(v)) * 200 : 0; op = glideIn(v / .4); }
      else if (m.enter === 'roll') { const v = (t - i / n * .3) / .7, go = 1 - ease(v); x = -go * 700; r = -go * 120; op = glideIn(v / .3); }
      else { const v = (t - Math.abs(q) / n * .3) / .7; op = ease(v); y = (1 - ease(v)) * 24; }
      K.push({ transform: tr || `translate(${(x * Math.cos(g) - y * Math.sin(g)).toFixed(2)}px,${(x * Math.sin(g) + y * Math.cos(g)).toFixed(2)}px) rotate(${r.toFixed(3)}deg)`, opacity: +op.toFixed(3), offset: t });
    }
    const a = e.animate(K, { duration: T, delay: 60, fill: 'backwards', easing: 'linear' }); runs.push(a);
  });
  const mine = runs; Promise.all(runs.map(a => a.finished)).then(() => { if (runs === mine) { f.classList.remove('in'); } }, () => {});
};
phone.addEventListener('change', draw); window.TG?.on(draw); window.TG?.ready.then(() => { if (!TG.rtl()) draw(); });
const SIGN = {
  games: 'M9.500 4.500a2.200 2.200 0 0 1 4.400 0V6H18a1.500 1.500 0 0 1 1.500 1.500V11h-1a2.200 2.200 0 0 0 0 4.400h1V18.500A1.500 1.500 0 0 1 18 20H6a1.500 1.500 0 0 1-1.500-1.500v-3.100h1a2.200 2.200 0 0 0 0-4.400h-1V7.500A1.500 1.500 0 0 1 6 6h3.500Z', boards: 'M6.500 4.500h11A2.500 2.500 0 0 1 20 7v7a2.500 2.500 0 0 1-2.500 2.500H12L7.500 20.500v-4h-1A2.500 2.500 0 0 1 4 14V7a2.500 2.500 0 0 1 2.500-2.500ZM8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01',
  slides: 'M5.500 5h13A1.500 1.500 0 0 1 20 6.500v8a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 14.500v-8A1.500 1.500 0 0 1 5.500 5ZM12 16v4M8.500 20h7M10.500 8.300v4.400l3.700-2.200Z', timer: 'M12 5.500a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15ZM12 9v4.200l2.600 1.600M4 6.500l3-3M20 6.500l-3-3', people: 'M9 11.500a3.300 3.300 0 1 0 0-6.600 3.300 3.300 0 0 0 0 6.600ZM3.500 19.500a5.500 5.500 0 0 1 11 0M15.500 5.200a3.300 3.300 0 0 1 0 6M17.500 14.300a5.500 5.500 0 0 1 3 5.200', lessons: 'M5 18.500c4 0 3-6 7-6s3-6 7-6M3.400 18.500a1.600 1.600 0 1 0 3.200 0a1.600 1.600 0 1 0-3.200 0M17.400 6.500a1.600 1.600 0 1 0 3.200 0a1.600 1.600 0 1 0-3.200 0', looks: 'M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12ZM12 9a3 3 0 1 0 .1 0Z'
};
$$('h2[data-k]').forEach(h => { const a = AREAS.find(o => o.k === h.dataset.k); h.dataset.fam = h.closest('.twos') ? 'pair' : 'area'; h.innerHTML = `<span class="sign" style="--c:${a.d};--c3:${a.e}">${icon(SIGN[a.k])}</span>${h.textContent}`; });
$$('.go[data-open]').forEach(b => b.insertAdjacentHTML('beforeend', BACK));
/* shortcuts: what the teacher chose to keep at hand. Five are seen at once, up to ten can be kept */
const KIND = { games: 'משחק', boards: 'לוח תקשורת', slides: 'מצגת', timer: 'טיימר', url: 'קישור לאתר' }, MAX = 10;
const THINGS = [['🍎', 'פירות וירקות', 'games'], ['🌞', 'סדר היום', 'slides'], ['🦁', 'חיות בחווה', 'games'], ['😊', 'איך אני מרגיש', 'boards'], ['🔤', 'אות ראשונה', 'games'], ['🎂', 'יום הולדת לילדי הכיתה', 'slides'], ['⏰', 'חמש דקות לסיום', 'timer'],
  ['🥪', 'ארוחת עשר', 'boards'], ['🌧️', 'מזג האוויר', 'slides'], ['🎈', 'סופרים עד עשר', 'games'], ['🛝', 'משחקים בחצר', 'boards'], ['🎵', 'שיר הבוקר', 'slides']];
/* on the site the list is the teacher's own (app/quick.js). Before anything was chosen, these ideas are shown */
const QS = (() => { try { return parent.QK || null; } catch { return null; } })(), keyOf = o => QS ? QS.key(o.g) : o.t;
const IDEAS = THINGS.map(([e, t, k]) => ({ e, t, k, p: '', g: { kind: 'idea', id: t } })), first = () => IDEAS.slice(0, 7), load = () => QS && QS.list() || first();
const txt = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), qpic = o => o.p ? `<img src="${txt(o.p)}" alt="">` : txt(o.e);
let kept = load();
const quick = $('.quick'), QOFF = !!QS && QS.on === false; if (QOFF) document.documentElement.classList.add('noq');
const colour = k => (AREAS.find(a => a.k === k) || AREAS[4]).d, STAR = 'm12 3.500 2.600 5.400 5.900.800-4.300 4.100 1.100 5.900L12 16.900l-5.300 2.800 1.100-5.900L3.500 9.700l5.900-.800Z';
quick.innerHTML = `<b class="st">קיצורים</b><div class="view"><ul></ul><button class="more u" tabindex="-1" aria-hidden="true">${icon('m6 14.500 6-6 6 6')}</button><button class="more d" tabindex="-1" aria-hidden="true">${icon('m6 9.500 6 6 6-6')}</button></div><button class="plus" aria-haspopup="dialog" aria-expanded="false" aria-label="הוספה או הסרה של קיצורים"><i>${icon('M12 5v14M5 12h14')}</i>הוספה</button><div class="tip" aria-hidden="true"></div>`;
const row = quick.querySelector('ul'), view = quick.querySelector('.view'), tip = quick.querySelector('.tip'), plus = quick.querySelector('.plus');
const ends = () => { const side = row.scrollWidth > row.clientWidth + 4, at = side ? Math.abs(row.scrollLeft) : row.scrollTop, all = side ? row.scrollWidth - row.clientWidth : row.scrollHeight - row.clientHeight; view.classList.toggle('up', !side && at > 6); view.classList.toggle('dn', at < all - 6); };
const fade = () => { $$('.lbl').forEach(l => { const s = l.firstChild; l.classList.remove('long'); s.style.fontSize = ''; let over = s.offsetWidth - l.clientWidth; if (over > 0 && over < 11) { s.style.fontSize = '11.8px'; over = s.offsetWidth - l.clientWidth; } if (over > 0) { l.classList.add('long'); const go = over + 5 + 18; l.style.setProperty('--go', `${go}px`); l.style.setProperty('--t', `${(go / 18 / .48).toFixed(1)}s`); } }); ends(); };
const put = fresh => { row.innerHTML = kept.map((o, i) => `<li><button class="q${o === fresh ? ' new' : ''}"${QS ? '' : ` data-go="${txt(o.t)}"`} data-n="${i}" aria-label="${txt(o.t)}, ${KIND[o.k]}" style="--c:${colour(o.k)}"><i>${qpic(o)}</i><span class="lbl"><span>${txt(o.t)}</span></span></button></li>`).join(''); fade(); };
const opens = () => { const r = quick.getBoundingClientRect(); return r.left + r.width / 2 > innerWidth / 2; };
const hint = b => { if (!b) return tip.classList.remove('on'); const { t, k } = kept[b.dataset.n] || kept[0]; tip.innerHTML = `${txt(t)}<small>${KIND[k]}</small>`; tip.style.setProperty('--c', colour(k)); const r = b.getBoundingClientRect(); tip.style.top = `${r.top + r.height / 2 - quick.getBoundingClientRect().top}px`; tip.classList.toggle('lt', opens()); tip.classList.add('on'); };
quick.addEventListener('mouseover', e => hint(e.target.closest('.q'))); quick.addEventListener('mouseleave', () => hint());
quick.addEventListener('focusin', e => { if (e.target.matches('.q:focus-visible')) hint(e.target); }); quick.addEventListener('focusout', () => hint());
row.addEventListener('scroll', () => { hint(); ends(); }, { passive: true });
const calm = matchMedia('(prefers-reduced-motion:reduce)'), glide = o => row.scrollBy({ behavior: calm.matches ? 'auto' : 'smooth', ...o });
quick.querySelector('.d').addEventListener('click', () => glide({ top: 144 })); quick.querySelector('.u').addEventListener('click', () => glide({ top: -144 }));
if (QS) row.addEventListener('click', e => { const b = e.target.closest('.q'), o = b && kept[b.dataset.n]; if (o) { hint(); QS.go(o); } });
window.qkFresh = () => { if (pick || QOFF) return; const l = load(); if (JSON.stringify(l) !== JSON.stringify(kept)) { kept = l; put(); } };
let pick, all = [];
/* what can be chosen: first what is already here, then what the teacher made, then the ideas */
const gather = () => { const seen = new Set(), l = [...kept, ...(QS ? QS.mine() : []), ...IDEAS]; return l.filter(o => { const k = keyOf(o); return !seen.has(k) && seen.add(k); }); };
const list = () => { const full = kept.length >= MAX, has = new Set(kept.map(keyOf)), q = (pick.querySelector('.fnd input')?.value || '').trim(), at = all.map((o, i) => [o, i]).filter(([o]) => !q || o.t.includes(q));
  pick.querySelector('.in').innerHTML = at.map(([o, i]) => { const on = has.has(keyOf(o)); return `<button class="r" data-t="${i}" aria-pressed="${on}"${full && !on ? ' aria-disabled="true"' : ''} style="--c:${colour(o.k)}"><i>${qpic(o)}</i><span><b>${txt(o.t)}</b><small>${KIND[o.k]}</small></span>${icon(STAR)}</button>`; }).join('') || '<div class="no">לא מצאנו. אולי מילה אחרת?</div>';
  pick.querySelector('.ft>span').textContent = full ? `יש כבר ${kept.length} קיצורים. כדי להוסיף, מורידים אחד.` : `${kept.length} מתוך ${MAX} קיצורים`; const w = pick.querySelector('.web'); if (w) w.hidden = full; };
/* a link to a site: its address, and a name if wanted */
const webForm = () => { const f = pick.querySelector('.wbf'); f.hidden = !f.hidden; pick.querySelector('.web').setAttribute('aria-expanded', !f.hidden); if (!f.hidden) f.querySelector('input').focus({ preventScroll: true }); };
const webAdd = e => { e.preventDefault(); const [a, n] = pick.querySelectorAll('.wbf input'); let u; try { const v = a.value.trim(); u = new URL(/^https?:/i.test(v) ? v : 'https://' + v); if (!/^https?:$/.test(u.protocol) || !u.hostname.includes('.')) throw 0; } catch { a.setAttribute('aria-invalid', 'true'); a.focus(); return; }
  a.removeAttribute('aria-invalid'); const o = { e: '🌐', t: n.value.trim() || u.hostname.replace(/^www\./, ''), k: 'url', p: '', g: { kind: 'url', url: u.href } }; if (kept.some(x => keyOf(x) === keyOf(o))) return webForm(); add(o); all.unshift(o); a.value = n.value = ''; webForm(); list(); pick.querySelector('.in').scrollTop = 0; };
const add = o => { kept = [...kept, o]; QS && QS.set(kept); put(o); row.lastChild.scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
const host = on => { try { window.parent !== window && window.parent.HOMEVEIL?.(on); } catch {} };
const close = () => { if (!pick) return; const p = pick, v = $('.veil:not(.out)'); p.inert = true; v.classList.add('out'); host(false); const end = () => { p.remove(); v.remove(); }; if (calm.matches || document.documentElement.classList.contains('ax-still')) end(); else { p.style.animation = 'none'; p.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: innerWidth > 1000 ? 'scale(.96)' : 'translateY(60px)' }], { duration: 150, easing: 'ease-in', fill: 'forwards' }).onfinish = end; } pick = null; if (QS) window.qkFresh(); plus.setAttribute('aria-expanded', false); plus.focus({ preventScroll: true }); };
const choose = () => {
  document.body.insertAdjacentHTML('beforeend', '<div class="veil"></div><div class="pick" role="dialog" aria-modal="true" aria-labelledby="pt"><div class="hd"><h3 id="pt">הקיצורים שלי</h3><button class="x" aria-label="סגירה">' + icon('M6 6l12 12M18 6 6 18') + '</button></div><p>לוחצים על כוכב כדי להוסיף או להוריד.</p>' + (gather().length > 14 ? '<label class="fnd"><input type="search" placeholder="חיפוש" aria-label="חיפוש ברשימה"></label>' : '') + '<div class="in"></div>' + (QS ? '<form class="wbf" hidden novalidate><input type="url" dir="ltr" placeholder="www.example.co.il" aria-label="כתובת האתר"><input maxlength="40" placeholder="איך לקרוא לו?" aria-label="השם של הקיצור"><button class="ok">הוספה</button></form>' : '') + '<div class="ft"><span aria-live="polite"></span>' + (QS ? `<button class="web" aria-expanded="false">${icon('M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.500-5.500l-1 1M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.500 5.500l1-1')}קישור לאתר</button>` : '') + '</div></div>');
  pick = $('.pick:not([inert])'); host(true); all = gather(); list(); pick.querySelector('.fnd input')?.addEventListener('input', () => { list(); pick.querySelector('.in').scrollTop = 0; }); pick.querySelector('.web')?.addEventListener('click', webForm); pick.querySelector('.wbf')?.addEventListener('submit', webAdd); const r = quick.getBoundingClientRect(); if (innerWidth > 1000) { const w = pick.offsetWidth, x = opens() ? r.left - 14 - w : r.right + 14; pick.classList.toggle('lt', opens()); pick.style.left = `${Math.max(12, Math.min(x, innerWidth - w - 12))}px`; pick.style.top = `${Math.max(12, Math.min(r.top, innerHeight - pick.offsetHeight - 16)) + scrollY}px`; } plus.setAttribute('aria-expanded', true); hint(); pick.querySelector('.r').focus({ preventScroll: true });
  const v = $('.veil:not(.out)'); v.addEventListener('click', close); for (const k of ['wheel', 'touchmove']) v.addEventListener(k, e => e.preventDefault(), { passive: false }); pick.querySelector('.x').addEventListener('click', close);
  pick.addEventListener('click', e => { const b = e.target.closest('.r'); if (!b || b.getAttribute('aria-disabled')) return; const i = +b.dataset.t, o = all[i], k = keyOf(o), on = kept.some(x => keyOf(x) === k), top = pick.querySelector('.in').scrollTop; if (on) { kept = kept.filter(x => keyOf(x) !== k); QS && QS.set(kept); put(); } else add(o); list(); pick.querySelector('.in').scrollTop = top; pick.querySelector(`[data-t="${i}"]`).focus({ preventScroll: true }); });
  pick.addEventListener('keydown', e => { if (e.key === 'Escape') close(); if (e.key === 'Tab') { const f = [...pick.querySelectorAll('button,input')].filter(x => x.offsetWidth), last = f[f.length - 1]; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); f[0].focus(); } } });
};
plus.addEventListener('click', () => { if (!QS || !QS.wait()) choose(); }); put();
$$('.cmp button').forEach(b => b.addEventListener('click', () => { $('.first').dataset.size = b.dataset.size; $$('.cmp button').forEach(x => x.setAttribute('aria-pressed', x === b)); }));
let wide = innerWidth; addEventListener('resize', () => { strip(); fade(); /* the keyboard of a phone changes only the height */if (pick && innerWidth !== wide) close(); wide = innerWidth; }); document.fonts.ready.then(fade);
const NAV = [['בית', 'M4 11.500 12 4l8 7.500V20h-5.500v-5h-5v5H4Z'], ['תפריט', 'M4 7h16M4 12h16M4 17h16'], ['עדכונים', 'M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15ZM10 20.500h4']].map(([t, d], i) => `<button ${i ? `data-go="${t}"` : 'aria-current="page"'}>${icon(d)}${t}</button>`).join('');
$('.top nav').innerHTML = $('.low').innerHTML = NAV;



/* the logo's own pieces: arch, dome, block, and a ring. [piece, x%, y%, size, turn, colour, darker colour, layer] */
const PIECE = {
  arch: 'M4 92V50a46 46 0 0 1 92 0v42a5 5 0 0 1-5 5H75a5 5 0 0 1-5-5V52a20 20 0 0 0-40 0v40a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z',
  dome: 'M4 70a46 46 0 0 1 92 0a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z',
  block: 'M22 6h56a16 16 0 0 1 16 16v56a16 16 0 0 1-16 16H22A16 16 0 0 1 6 78V22A16 16 0 0 1 22 6Z',
  disc: 'M50 4a46 46 0 1 1-.1 0Z',
  half: 'M30 4a46 46 0 0 1 0 92Z'
};
/* background: few, large, one quiet tone per area, drifting slowly. [piece, x%, y%, size, turn] */
const SCENE = {
  hero: ['#d5e9fb', .5, ['arch', -9, 46, 420, -10], ['disc', 85, -12, 400, 0], ['dome', 78, 72, 380, 8]],
};
$$('.sh').forEach((s, m) => { const [c, o, ...list] = SCENE[s.dataset.s]; s.innerHTML = list.map(([p, x, y, z, r], i) => `<i style="left:${x}%;top:${y}%;--z:clamp(${Math.round(z * .5)}px,${(z / 14.4).toFixed(1)}vw,${z}px);--r:${r}deg;--t:${17 + (m + i) % 4 * 3}s"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${PIECE[p]}" fill="${c}" opacity="${o}"/></svg></i>`).join(''); });


{ const D = {"v":1,"look":"now","name":{"text":"גשרים","x":0,"y":0,"s":1,"r":0,"c":"#232a45","w":800,"font":"Heebo","show":true},"lead":{"text":"משחקים, לוחות תקשורת ומצגות לחינוך המיוחד, בהתאמה לכל ילד.","x":0,"y":0,"s":1,"r":0,"c":"#5a627d","show":true},"body":"Heebo","set":{"layout":"arch","shape":"stone","art":"world","fill":"grad","pill":"white","x":0,"y":0,"s":1.1,"w":236,"h":300,"gap":16,"bend":13,"r":60,"ps":1,"py":0,"ns":0.95,"ny":26,"sh":1,"order":["games","boards","slides","timer","people"]},"quick":{"x":1700,"y":85,"s":1.01,"r":0,"dir":"v","gl":1,"see":5,"tile":"white","names":true,"title":true,"show":true},"bg":{"k":"sky","c":"#eaf2ff","set":"clouds","o":0.91,"sc":""},"bar":{"w":1240,"r":33,"o":1,"show":true},"move":{"enter":"fade","t":1.2,"wave":"up","a":11,"ft":3,"lag":0.5,"inner":1}}; for (const k in D) S[k] = typeof D[k] === "object" ? { ...S[k], ...D[k] } : D[k]; }
const wideQ = matchMedia("(min-width:1001px)"), vw1 = () => { document.documentElement.classList.toggle("viewing", wideQ.matches); strip(); draw(); }; wideQ.addEventListener("change", vw1); vw1(); enter();
/* what the design tools in edit.js use */
window.GB = { BASE, ONE, SHAPE, LAYOUT, BG, BITS, AREAS, SIGN, FACE, spots, tone, mix, cut, draw, cards, ground, words, strip, live, bar, enter, icon, get S() { return S; }, set S(v) { S = v; }, get spot() { return spot; } };
}
