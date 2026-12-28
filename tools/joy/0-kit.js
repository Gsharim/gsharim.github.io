/* Touch games on the whole screen: cause and effect. No goal, no mistakes, no end.
   Each one is a scene on a canvas. JOY.def(name, function (J) { ... return {bg, draw, down, move, up, auto} }):
     bg()     the place itself, painted once behind
     draw()   everything that lives, every frame. J.t = seconds since the start, J.dt = since the last frame
     down(p), move(p), up(p)   a finger: p.x, p.y, and anything the scene wants to keep on it. Several fingers at once
     auto()   where Enter or a switch touches: returns [x, y], or [x, y, x2, y2] for a stroke. Without it: anywhere
   Sizes are in U: a hundredth of the short side of the screen. The names and the words are in m/joy.js, the engine calls JOY.run (ENG.touch in core.html and h/m/play.html).
   Rules: nothing flashes over the whole screen, sounds are soft and few at once, every place on the screen answers.
   Loaded by old browsers too: nothing newer than ES2015 */
(function () {
'use strict';
var DEF = {}, x, W = 0, H = 0, U = 1, J = null;
const TAU = Math.PI * 2, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, R = Math.random, floor = Math.floor;
const rr = (a, b) => a + R() * (b - a), pick = a => a[floor(R() * a.length)], cl = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, k) => a + (b - a) * k, dist = (a, b, c, d) => Math.hypot(a - c, b - d);
const eo = t => 1 - Math.pow(1 - cl(t, 0, 1), 3), ei = t => Math.pow(cl(t, 0, 1), 3), eio = t => { t = cl(t, 0, 1); return t * t * (3 - 2 * t); }, back = t => { t = cl(t, 0, 1) - 1; return 1 + 2.7 * t * t * t + 1.7 * t * t; }, wob = t => t <= 0 ? 0 : Math.exp(-4.5 * t) * sin(t * 19);
const COL = ['#ff5d73', '#ffa62b', '#ffd93d', '#5fd068', '#3fb8f5', '#a06cf0', '#ff85c0'];
/* ---- drawing ---- */
const P2 = {}, pth = d => P2[d] || (P2[d] = new Path2D(d));
const F = (d, c) => { x.fillStyle = c; x.fill(pth(d)); }, S = (d, c, w) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.stroke(pth(d)); };
const C = (a, b, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(a, b, max(0, r), 0, TAU); x.fill(); };
const E = (a, b, rx, ry, c, o) => { x.fillStyle = c; x.beginPath(); x.ellipse(a, b, max(0, rx), max(0, ry), o || 0, 0, TAU); x.fill(); };
const O = (a, b, r, c, w, f, t) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.arc(a, b, max(0, r), f || 0, t === undefined ? TAU : t); x.stroke(); };
const rp = (a, b, w, h, r) => { r = min(r, w / 2, h / 2); x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
const B = (a, b, w, h, r, c) => { rp(a, b, w, h, r); x.fillStyle = c; x.fill(); };
const L = (p, c, w) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.stroke(); };
const Q = (a, b, cx, cy, d, e, c, w) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(cx, cy, d, e); x.stroke(); };
const at = (a, b, s, r, f, sx) => { x.save(); x.translate(a, b); if (r) x.rotate(r); x.scale(s * (sx || 1), s); f(); x.restore(); };
const A = (v, f) => { const o = x.globalAlpha; x.globalAlpha = o * cl(v, 0, 1); f(); x.globalAlpha = o; };
const V = (y0, y1, ...c) => { const g = x.createLinearGradient(0, y0, 0, y1); c.forEach((k, i) => g.addColorStop(i / (c.length - 1), k)); return g; };
const Hz = (a, b, ...c) => { const g = x.createLinearGradient(a, 0, b, 0); c.forEach((k, i) => g.addColorStop(i / (c.length - 1), k)); return g; };
const Rd = (a, b, r, ...c) => { const g = x.createRadialGradient(a, b, 0, a, b, max(.1, r)); c.forEach((k, i) => g.addColorStop(i / (c.length - 1), k)); return g; };
const fillAll = c => { x.fillStyle = c; x.fillRect(0, 0, W, H); };
const six = c => c.length === 4 ? '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3] : c; const hx = (c, k, b) => { c = six(c); b = b || '#ffffff'; let o = '#'; for (let i = 1; i < 7; i += 2) o += ('0' + Math.round(mix(parseInt(c.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16)).slice(-2); return o; };
const lite = (c, k) => hx(c, k), dark = (c, k) => hx(c, k, '#141433'), al = (c, a) => (c = six(c)) && 'rgba(' + parseInt(c.slice(1, 3), 16) + ',' + parseInt(c.slice(3, 5), 16) + ',' + parseInt(c.slice(5, 7), 16) + ',' + a + ')';
/* a picture that is drawn once and then stamped */
const bake = (w, h, f, k) => { const s = (k || 1) * J.D, c = document.createElement('canvas'); c.width = max(1, Math.ceil(w * s)); c.height = max(1, Math.ceil(h * s)); const o = x; x = c.getContext('2d'); x.scale(s, s); f(); x = o; c.w = w; c.h = h; return c; };
const put = (c, a, b, s) => { s = s === undefined ? 1 : s; x.drawImage(c, a - c.w * s / 2, b - c.h * s / 2, c.w * s, c.h * s); };
const glow = {}, light = (a, b, r, c, v) => { let g = glow[c]; if (!g) { g = glow[c] = document.createElement('canvas'); g.width = g.height = 64; const q = g.getContext('2d'), k = q.createRadialGradient(32, 32, 0, 32, 32, 32); k.addColorStop(0, al(c, 1)); k.addColorStop(.35, al(c, .45)); k.addColorStop(1, al(c, 0)); q.fillStyle = k; q.fillRect(0, 0, 64, 64); } const o = x.globalAlpha; x.globalAlpha = o * cl(v === undefined ? 1 : v, 0, 1); x.drawImage(g, a - r, b - r, 2 * r, 2 * r); x.globalAlpha = o; };
/* pieces of places */
const hill = (y, h, c, n, o) => { x.fillStyle = c; x.beginPath(); x.moveTo(-5, H + 5); for (let i = 0; i <= 48; i++) { const p = i / 48; x.lineTo(p * (W + 10) - 5, y + sin(p * n * PI + (o || 0)) * h + sin(p * n * 1.7 * PI + (o || 0) * 2) * h * .4); } x.lineTo(W + 5, H + 5); x.fill(); };
const cloud = (a, b, s, c) => { x.fillStyle = c || '#fff'; x.beginPath(); x.arc(a - 9 * s, b, 6 * s, 0, TAU); x.arc(a - 2 * s, b - 4.5 * s, 8 * s, 0, TAU); x.arc(a + 7 * s, b - 1.5 * s, 6.5 * s, 0, TAU); x.arc(a + 13 * s, b + 1.5 * s, 4.5 * s, 0, TAU); x.rect(a - 9 * s, b, 22 * s, 6 * s); x.fill(); };
const stars = (n, y) => { for (let i = 0; i < n; i++) A(rr(.25, .9), () => C(R() * W, R() * y, rr(.12, .42) * U, '#fff')); };
const tuft = (a, b, s, c) => { for (let i = -2; i < 3; i++) Q(a + i * s * .35, b, a + i * s * .5, b - s * .6, a + i * s * .95, b - s * (1.2 - abs(i) * .22), c, s * .24); };
const star = (a, b, r, c, o, k) => { x.fillStyle = c; x.beginPath(); for (let i = 0; i < 10; i++) { const q = (o || 0) - PI / 2 + i * PI / 5, z = i % 2 ? r * (k || .48) : r; x.lineTo(a + cos(q) * z, b + sin(q) * z); } x.closePath(); x.fill(); };
const HEART = 'M0 9C-13 0-11-10-5-10-2-10 0-7 0-5 0-7 2-10 5-10 11-10 13 0 0 9Z';
const eye = (a, b, r, lx, ly, sh) => { const bl = sh || (J.t * .23 + a * .013 + b * .007) % 1 > .975; if (bl) return O(a, b - r * .3, r * .8, '#22313b', r * .3, .2 * PI, .8 * PI); C(a, b, r, '#fff'); C(a + (lx || 0) * r * .32, b + (ly || 0) * r * .32, r * .62, '#22313b'); C(a + (lx || 0) * r * .32 + r * .2, b + (ly || 0) * r * .32 - r * .24, r * .22, '#fff'); };
const dot = (a, b, r, sh) => { if (sh || (J.t * .23 + a * .013 + b * .007) % 1 > .975) return O(a, b - r * .4, r, '#22313b', r * .5, .15 * PI, .85 * PI); C(a, b, r, '#22313b'); C(a + r * .3, b - r * .35, r * .34, '#fff'); };
const cheek = (a, b, r) => A(.5, () => E(a, b, r, r * .7, '#ff8f9c'));
const smile = (a, b, r, w, open) => { if (open) { x.fillStyle = '#7a2740'; x.beginPath(); x.arc(a, b, r, 0, PI); x.closePath(); x.fill(); x.save(); x.clip(); E(a, b + r * .95, r * .75, r * .5, '#ff8296'); x.restore(); } else O(a, b - r * .4, r, '#22313b', w, .18 * PI, .82 * PI); };
const flower = (a, b, r, c, k, n, o) => { n = n || 6; k = k === undefined ? 1 : k; for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) { const q = (o || 0) + (i + j * .5) * TAU / n; x.save(); x.translate(a, b); x.rotate(q); E(0, -r * (.62 - j * .16) * k, r * (.36 - j * .05), r * (.46 - j * .08) * k, j ? lite(c, .22) : c); x.restore(); } C(a, b, r * .3, '#ffc93c'); C(a - r * .07, b - r * .08, r * .16, '#ffe28a'); };
/* ---- small things that fly ---- */
let parts = [];
const add = p => { if (parts.length < (J.q < 1 ? 260 : 620)) parts.push(p); return p; };
/* kinds: c dot, s star, h heart, f paper, l leaf, d drop, r ring, n note, g light */
const burst = (a, b, n, o) => { o = o || {}; n = Math.ceil(n * (J.rm ? .45 : J.q < 1 ? .6 : 1)); for (let i = 0; i < n; i++) { const q = o.a === undefined ? R() * TAU : o.a + (R() - .5) * (o.w || 1), v = (o.v || 40) * U * rr(.45, 1); add({ k: o.k || 'c', x: a + (R() - .5) * (o.j || 0) * U, y: b + (R() - .5) * (o.j || 0) * U, vx: cos(q) * v, vy: sin(q) * v, g: (o.g === undefined ? 60 : o.g) * U, d: o.d || 1, t: -(o.l || 0) * R(), m: (o.m || 1) * rr(.7, 1.2), s: (o.s || 1.6) * U * rr(.6, 1.25), c: Array.isArray(o.c) ? pick(o.c) : o.c || pick(COL), r: R() * TAU, w: rr(-6, 6), fl: o.fl }); } };
const ring = (a, b, r, c, m, w) => add({ k: 'r', x: a, y: b, vx: 0, vy: 0, g: 0, d: 0, t: 0, m: m || .7, s: r, c: c || '#fff', w: w || 1 });
const NOTE = 'M4-9V5M4-9L10-7', part = p => { const l = cl(p.t / p.m, 0, 1), a = l < .6 ? 1 : 1 - (l - .6) / .4;
  if (p.k === 'r') return A((1 - l) * .8, () => O(p.x, p.y, p.s * eo(l), p.c, max(.3, p.w * (1 - l)) * U));
  if (p.k === 'g') return light(p.x, p.y, p.s * 2.4, p.c, a);
  A(a, () => { const s = p.s * (l < .12 ? l / .12 : 1); if (p.k === 'c') { C(p.x, p.y, s, p.c); C(p.x - s * .3, p.y - s * .3, s * .3, 'rgba(255,255,255,.65)'); } else if (p.k === 's') star(p.x, p.y, s * 1.5, p.c, p.r + p.t * p.w * .4); else if (p.k === 'h') at(p.x, p.y, s / 7, sin(p.t * 4 + p.r) * .3, () => F(HEART, p.c)); else if (p.k === 'f') at(p.x, p.y, 1, p.r + p.t * p.w, () => { x.fillStyle = p.c; const q = abs(cos(p.t * 5 + p.r)); x.fillRect(-s, -s * .6 * q, 2 * s, 1.2 * s * q + .5); }); else if (p.k === 'l') at(p.x, p.y, s / 8, p.r + p.t * p.w * .5, () => { F('M0-11C8-6 9 4 0 11-9 4-8-6 0-11Z', p.c); S('M0-8V13', 'rgba(0,0,0,.22)', 1.2); }); else if (p.k === 'd') { const q = Math.atan2(p.vy, p.vx); at(p.x, p.y, s, q + PI / 2, () => F('M0-1.9C.5-.9 1-.4 1 .3A1 1 0 1 1-1 .3C-1-.4-.5-.9 0-1.900Z', p.c)); } else if (p.k === 'n') at(p.x, p.y, s / 6, sin(p.t * 5 + p.r) * .25, () => { E(0, 6, 5, 3.8, p.c, -.3); S(NOTE, p.c, 2.4); }); }); };
const fx = () => { const dt = J.dt; let j = 0; for (let i = 0; i < parts.length; i++) { const p = parts[i]; p.t += dt; if (p.t < 0) { parts[j++] = p; continue; } if (p.t >= p.m || p.y > H + 60 && p.vy > 0) continue; const f = Math.exp(-p.d * dt); p.vx *= f; p.vy = p.vy * f + p.g * dt; p.x += p.vx * dt + (p.fl ? sin(p.t * 3 + p.r) * p.fl * U * dt : 0); p.y += p.vy * dt; part(p); parts[j++] = p; } parts.length = j; };
/* ---- sound: a few soft instruments. No more than a handful at once, whatever the number of fingers ---- */
let live = [], out = null, outOf = null;
const ac = n => { const c = J && J.o.ctx(); if (!c) return null; const now = c.currentTime; live = live.filter(t => t > now); if (live.length > 22) return null; if (outOf !== c) { outOf = c; out = c.createGain(); out.gain.value = .8; try { const k = c.createDynamicsCompressor(); k.threshold.value = -20; k.ratio.value = 8; out.connect(k); k.connect(c.destination); } catch (e) { out.connect(c.destination); } } return c; };
const vol = () => J.o.soft ? .45 : 1;
const tone = (f0, f1, t, len, v, type) => { const c = ac(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), s = c.currentTime + (t || 0); live.push(s + len); o.type = type || 'sine'; o.frequency.setValueAtTime(f0, s); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(max(20, f1), s + len * .8); g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(max(.0002, v * vol()), s + .008); g.gain.exponentialRampToValueAtTime(.0001, s + len); o.connect(g); g.connect(out); o.start(s); o.stop(s + len + .03); };
let NB = null; const hiss = (t, len, v, f0, f1, q, atk) => { const c = ac(); if (!c) return; if (!NB || NB.sampleRate !== c.sampleRate) { NB = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = NB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1; } const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), n = c.currentTime + (t || 0); live.push(n + len); s.buffer = NB; f.type = 'bandpass'; f.Q.value = q || .8; f.frequency.setValueAtTime(f0, n); f.frequency.exponentialRampToValueAtTime(max(30, f1 || f0), n + len); g.gain.setValueAtTime(.0001, n); g.gain.exponentialRampToValueAtTime(max(.0002, v * vol()), n + (atk || .008)); g.gain.exponentialRampToValueAtTime(.0001, n + len); s.connect(f); f.connect(g); g.connect(out); s.start(n, R() * (2 - min(1.9, len)), len + .05); };
/* the five notes that always sound well together, from middle C up */
const note = i => 261.63 * Math.pow(2, ([0, 2, 4, 7, 9][((i % 5) + 5) % 5] + 12 * floor(i / 5)) / 12);
const Z = {
  pluck(f, v, t) { tone(f, f, t, .5, .13 * (v || 1), 'triangle'); tone(f * 2, f * 2, t, .22, .04 * (v || 1)); },
  bell(f, v, t) { v = v || 1; tone(f, f, t, 1.5, .09 * v); tone(f * 2.01, f * 2.01, t, .9, .035 * v); tone(f * 3.02, f * 3.02, t, .4, .015 * v); },
  pad(f, v, t) { const c = ac(); if (!c) return; tone(f, f, t, 1.8, .06 * (v || 1)); tone(f * 1.005, f * 1.005, t, 1.8, .05 * (v || 1)); },
  pop(k, v) { k = k || 1; tone(320 * k, 900 * k, 0, .09, .16 * (v || 1)); hiss(0, .04, .05 * (v || 1), 1800); },
  drop(k, v, t) { k = k || 1; tone(420 * k, 1100 * k, t, .13, .13 * (v || 1)); },
  splash(v) { v = v || 1; hiss(0, .42, .13 * v, 900, 380, .7); hiss(.06, .5, .05 * v, 2600, 1200, .8); tone(300, 90, 0, .16, .1 * v); },
  boing(k, v) { k = k || 1; const c = ac(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), l = c.createOscillator(), m = c.createGain(), s = c.currentTime; live.push(s + .45); o.type = 'triangle'; o.frequency.setValueAtTime(150 * k, s); o.frequency.exponentialRampToValueAtTime(330 * k, s + .3); l.frequency.setValueAtTime(26, s); l.frequency.linearRampToValueAtTime(10, s + .4); m.gain.setValueAtTime(60 * k, s); m.gain.linearRampToValueAtTime(1, s + .42); l.connect(m); m.connect(o.frequency); g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(.15 * (v || 1) * vol(), s + .012); g.gain.exponentialRampToValueAtTime(.0001, s + .45); o.connect(g); g.connect(out); o.start(s); l.start(s); o.stop(s + .5); l.stop(s + .5); },
  whoosh(v, up) { hiss(0, .5, .11 * (v || 1), up ? 400 : 1400, up ? 1700 : 380, .9, .12); },
  thud(v) { tone(130, 55, 0, .2, .28 * (v || 1)); hiss(0, .07, .06 * (v || 1), 400); },
  click(k, v, t) { tone(1100 * (k || 1), 700 * (k || 1), t, .05, .09 * (v || 1), 'triangle'); hiss(t, .03, .04 * (v || 1), 2600); },
  /* a voice: a buzzy tone through a mouth that opens and closes */
  voice(f0, f1, len, m0, m1, v, t, type) { const c = ac(); if (!c) return; const o = c.createOscillator(), b = c.createBiquadFilter(), b2 = c.createBiquadFilter(), g = c.createGain(), s = c.currentTime + (t || 0); live.push(s + len); o.type = type || 'sawtooth'; o.frequency.setValueAtTime(f0, s); o.frequency.linearRampToValueAtTime(f1, s + len); b.type = 'bandpass'; b.Q.value = 3.5; b.frequency.setValueAtTime(m0, s); b.frequency.linearRampToValueAtTime(m1, s + len * .5); b.frequency.linearRampToValueAtTime(m0, s + len); b2.type = 'lowpass'; b2.frequency.value = 3200; g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime((v || .2) * vol(), s + .03); g.gain.setValueAtTime((v || .2) * vol(), s + len * .55); g.gain.exponentialRampToValueAtTime(.0001, s + len); o.connect(b); b.connect(b2); b2.connect(g); g.connect(out); o.start(s); o.stop(s + len + .03); },
  happy(n) { for (let i = 0; i < (n || 4); i++) Z.pluck(note([5, 7, 8, 10, 12][i % 5]), .8, i * .09); }
};
/* ---- running one ---- */
const HAND = 'M8 13V5.500a1.500 1.500 0 0 1 3 0V12m0-.5v-2a1.500 1.500 0 1 1 3 0V12m0-1.500a1.500 1.500 0 0 1 3 0V12m0-.5a1.500 1.500 0 0 1 3 0V16a6 6 0 0 1-6 6h-2h.208a6 6 0 0 1-5.012-2.700L7 19c-.312-.479-1.407-2.388-3.286-5.728a1.500 1.500 0 0 1 .536-2.022a1.867 1.867 0 0 1 2.280.280L8 13';
const run = (k, box, o) => {
  const bgc = document.createElement('canvas'), cv = document.createElement('canvas'), bx = bgc.getContext('2d'), cx = cv.getContext('2d'); box.append(bgc, cv);
  const me = { o, t: 0, dt: 0, D: 1, parts: [], q: 1, rm: !!o.rm, pal: o.pal || COL, ptr: {}, top: 0, first: o.demo ? 0 : 1, last: 0 }; let sc = null, raf = 0, prev = 0, slow = 0, w = 0, h = 0, u = 1, dead = 0, ghosts = [];
  const on = () => { if (J !== me) { if (J) J.parts = parts; parts = me.parts || []; } J = me; W = w; H = h; U = u; x = cx; x.setTransform(me.D, 0, 0, me.D, 0, 0); };
  const paint = () => { bx.setTransform(me.D, 0, 0, me.D, 0, 0); x = bx; x.clearRect(0, 0, W, H); sc.bg(); x = cx; };
  const make = () => { on(); parts = []; me.ptr = {}; ghosts = []; sc = DEF[k](me); paint(); };
  const size = again => { const a = box.offsetWidth, b = box.offsetHeight; if (!a || !b) return; const D = min(2, window.devicePixelRatio || 1, Math.sqrt(2.6e6 / (a * b))) * (me.q < 1 ? .7 : 1); if (sc && !again && abs(a - w) < 3 && abs(b - h) < 60) return; w = a; h = b; u = min(w, h) / 100; me.D = D; me.top = o.top ? o.top() : 0; bgc.width = cv.width = Math.round(w * D); bgc.height = cv.height = Math.round(h * D); if (again && sc) { on(); paint(); } else make(); };
  const xy = e => { const r = box.getBoundingClientRect(); return [(e.clientX - r.left) * w / r.width, (e.clientY - r.top) * h / r.height]; };
  const down = (id, a, b, g) => { on(); if (!g) me.first = 0; me.last = me.t; const p = me.ptr[id] = { id, x: a, y: b, x0: a, y0: b, px: a, py: b, t: me.t, g }; if (sc.down) sc.down(p); };
  const move = (id, a, b) => { const p = me.ptr[id]; if (!p) return; on(); me.last = me.t; p.px = p.x; p.py = p.y; p.x = a; p.y = b; if (sc.move) sc.move(p); }, up = id => { const p = me.ptr[id]; if (!p) return; on(); delete me.ptr[id]; if (sc.up) sc.up(p); };
  const step = now => { if (dead) return; if (!o.live()) return api.stop(); raf = requestAnimationFrame(step); if (!sc) return size(); const raw = now - prev; prev = now; if (raw > 34 && raw < 400) { if (++slow > 40 && me.q === 1) { me.q = .5; size(1); } } else if (slow > 0) slow -= .5;
    on(); me.dt = cl(raw / 1000, 0, .05) * (me.rm ? .6 : 1); me.t += me.dt; x.clearRect(0, 0, W, H);
    ghosts = ghosts.filter(g => { g.t += me.dt; const q = cl(g.t / g.m, 0, 1), a = mix(g.a[0], g.a[2], eio(q)), b = mix(g.a[1], g.a[3], eio(q)) - sin(q * PI) * g.c; move(g.id, a, b); if (q >= 1) { up(g.id); return false; } return true; });
    sc.draw(); if (!sc.own) fx();
    if (me.first && me.t > .8) { const q = (me.t * .8) % 1, a = W / 2, b = max(H * .5, me.top + 20 * U), s = 5.5 * U; A((1 - q) * .55, () => O(a, b, s * (1 + q * 1.5), '#fff', .7 * U)); A(.94, () => { C(a, b, s * 1.25, '#fff'); at(a, b, s / 13 * (1 - .1 * sin(q * PI)), 0, () => { x.translate(-12, -13); S(HAND, '#2b3a55', 1.9); }); }); } };
  let gid = 0, lastAuto = 0;
  const api = {
    down(e) { const p = xy(e); down(e.pointerId, p[0], p[1]); }, move(e) { if (!me.ptr[e.pointerId]) return; const p = xy(e); move(e.pointerId, p[0], p[1]); }, up(e) { up(e.pointerId); },
    auto() { if (!sc || Date.now() - lastAuto < 220) return; lastAuto = Date.now(); on(); const a = sc.auto ? sc.auto() : [rr(.15, .85) * W, rr(max(.2, me.top / H + .08), .85) * H], id = 'g' + (++gid); down(id, a[0], a[1]); ghosts.push({ id, t: 0, m: a.length > 2 ? .9 : .22, a: a.length > 2 ? a : [a[0], a[1], a[0], a[1]], c: a.length > 2 ? 12 * U : 0 }); },
    /* is the top of the place bright? Then the words over it have to be dark */
    bright() { try { const c = document.createElement('canvas'); c.width = c.height = 1; const q = c.getContext('2d'); q.drawImage(bgc, 0, 0, bgc.width, Math.max(1, bgc.height * .1), 0, 0, 1, 1); const d = q.getImageData(0, 0, 1, 1).data; return d[0] * .3 + d[1] * .59 + d[2] * .11 > 150; } catch (e) { return false; } },
    stop() { dead = 1; cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (J === me) { parts = []; J = null; } bgc.width = cv.width = 1; }, me };
  let ro = null; size(); if (window.ResizeObserver) { ro = new ResizeObserver(() => size()); ro.observe(box); } prev = performance.now(); raf = requestAnimationFrame(step); return api;
};
window.JOY = { run, has: k => !!DEF[k], def: (k, f) => { DEF[k] = f; }, all: () => Object.keys(DEF) };
const def = window.JOY.def;
