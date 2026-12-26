/* The films that explain the site. A film is not a recorded video: it is a live drawing that follows the narrator.
   FILMS[key] = { title, end, build(stage, H) -> draw(T) } is given by the film's own file (home.js), and the drawing is a pure function of the time,
   so it can go anywhere at once, change speed, and change language in the middle.
   T is the time of the Hebrew track. Every other track is stretched between the starts of its phrases (times.js), so what is said is always what is seen */
(() => {
const FILMS = window.FILMS = {}, D = document, SRC = D.currentScript.src, BASE = SRC.replace(/[^/]*$/, ''), VER = (SRC.match(/\?.*$/) || [''])[0];
const bez = (a, c, q, d) => { const X = u => 3 * (1 - u) ** 2 * u * a + 3 * (1 - u) * u * u * q + u ** 3, Y = u => 3 * (1 - u) ** 2 * u * c + 3 * (1 - u) * u * u * d + u ** 3, N = 240, tb = [];
  for (let i = 0; i <= N; i++) { let l = 0, h = 1; for (let j = 0; j < 24; j++) { const m = (l + h) / 2; X(m) < i / N ? l = m : h = m; } tb.push(Y((l + h) / 2)); }
  const f = x => { if (!(x > 0)) return 0; if (x >= 1) return 1; const i = x * N | 0; return tb[i] + (tb[i + 1] - tb[i]) * (x * N - i); }; let b = 0; f.pk = 0; for (let i = 1; i < 240; i++) { const v = tb[i + 1] - tb[i - 1]; if (v > b) { b = v; f.pk = i / 240; } } return f; };
const EZ = { whip: bez(.7, 0, .1, 1), soft: bez(.5, 0, .16, 1), long: bez(.62, 0, .04, 1), late: bez(.8, 0, .3, 1), snap: bez(.2, 0, .06, 1), io: bez(.45, 0, .55, 1) };
/* how far a move is: from t0, for d seconds */
const P = (t, t0, d, e) => EZ[e || 'soft']((t - t0) / d), mix = (a, b, k) => a + (b - a) * k;
/* comes in with a small lively overshoot, and goes out quickly */
const pop = (t, a, b = 1e9, d = .62) => { if (t <= a || t >= b + .26) return 0; const k = (t - a) / d, i = k >= 1 ? 1 : 1 - Math.exp(-6.2 * k) * Math.cos(8.2 * k) * (1 - k); return t > b ? i * (1 - P(t, b, .26, 'soft')) : i; };
const layers = (base, L, drift = {}) => t => { const o = base.map((v, i) => v + (drift[i] || 0) * t); for (const [tp, d, q, e] of L) { const f = EZ[e || 'whip'], k = f((t - tp) / d + f.pk); if (k) for (const i in q) o[i] += q[i] * k; } return o; };
const put = (e, x, y, s = 1, r = 0, o = 1, sy) => { if (o <= .004 || s <= .004) { if (e._h !== 1) { e._h = 1; e.style.display = 'none'; } return; }
  const m = `translate(-50%,-50%) translate(${x.toFixed(2)}px,${y.toFixed(2)}px)${r ? ` rotate(${r.toFixed(2)}deg)` : ''}${s != 1 || sy != null ? ` scale(${s.toFixed(4)}${sy != null ? ',' + sy.toFixed(4) : ''})` : ''}`;
  if (e._h !== 0) { e._h = 0; e.style.display = ''; } if (e._m !== m) { e._m = m; e.style.transform = m; } const q = o >= 1 ? '' : o.toFixed(3); if (e._o !== q) { e._o = q; e.style.opacity = q; } };
const css = (e, k, v) => { const c = e._c || (e._c = {}); if (c[k] !== v) { c[k] = v; e.style.setProperty(k, v); } };
const cls = (e, k, on) => { const c = e._k || (e._k = {}); if (c[k] !== !!on) { c[k] = !!on; e.classList.toggle(k, !!on); } };
const el = (p, c, h = '', st = '') => { const e = D.createElement('div'); e.className = c; e.innerHTML = h; if (st) e.style.cssText = st; p.append(e); return e; };

const LG = { he: 'עברית', en: 'English', ru: 'Русский' }, SP = [.75, 1, 1.25, 1.5], KEY = 'gs-film';
const I = { play: '<path d="M8 5.500v13a1 1 0 0 0 1.500.86l11-6.500a1 1 0 0 0 0-1.720l-11-6.500A1 1 0 0 0 8 5.500Z" fill="currentColor" stroke="none"/>', pause: '<path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" fill="currentColor" stroke="none"/>', again: '<path d="M4.500 12a7.500 7.500 0 1 0 2.300-5.400M4.500 4v4h4"/>', on: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', off: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM16 9.500l5 5M21 9.500l-5 5"/>', cc: '<rect x="3" y="5" width="18" height="14" rx="3.500"/><path d="M10.500 10.500a2 2 0 1 0 0 3M17 10.500a2 2 0 1 0 0 3"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>', full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', small: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>' };
const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
const clock = s => { s = Math.max(0, Math.floor(s + .02)); return (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0'); };

/* small soft sounds under the voice: a pop, a tap, a whoosh and a bell. They are made here and need no files */
let AC, bus; const tone = { pop: [[420, 760, .11, .1]], tap: [[900, 520, .05, .07]], bell: [[1046, 1046, .7, .06], [1568, 1568, .9, .035]], spin: [[1300, 900, .03, .035]] };
const sfx = (k, vol) => { try { if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); bus = AC.createGain(); bus.connect(AC.destination); } if (AC.state == 'suspended') AC.resume(); const n = AC.currentTime; bus.gain.value = vol;
  if (k == 'whoosh') { const L = .5, b = AC.createBuffer(1, AC.sampleRate * L, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / d.length) ** 2; const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(300, n); f.frequency.exponentialRampToValueAtTime(1500, n + L * .5); f.frequency.exponentialRampToValueAtTime(350, n + L); g.gain.value = .07; s.connect(f).connect(g).connect(bus); s.start(); return; }
  for (const [a, b, d, v] of tone[k]) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(a, n); o.frequency.exponentialRampToValueAtTime(b, n + d); g.gain.setValueAtTime(.0001, n); g.gain.exponentialRampToValueAtTime(v, n + .008); g.gain.exponentialRampToValueAtTime(.0001, n + d); o.connect(g).connect(bus); o.start(n); o.stop(n + d + .05); } } catch {} };

/* one track's time <-> the Hebrew track's time */
const warp = (F, l) => { const flat = x => [0, ...F.times[x].t.flat(), F.times[x].end], a = flat(l), b = flat('he'), go = (x, y) => t => { let i = 1; while (i < x.length - 1 && t > x[i]) i++; const w = x[i] - x[i - 1]; return y[i - 1] + (w ? Math.min(1, Math.max(0, (t - x[i - 1]) / w)) : 0) * (y[i] - y[i - 1]); }; return { to: go(a, b), from: go(b, a) }; };

const open = (key, act = {}) => {
  const F = FILMS[key]; if (!F || D.querySelector('dialog.film')) return;
  let kept = {}; try { kept = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  const S = { l: LG[kept.l] ? kept.l : 'he', cc: kept.cc !== 0, cl: LG[kept.cl] ? kept.cl : '', sp: SP.includes(kept.sp) ? kept.sp : 1, mute: !!kept.mute };
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ l: S.l, cc: S.cc ? 1 : 0, cl: S.cl, sp: S.sp, mute: S.mute })); } catch {} };
  const CALM = matchMedia('(prefers-reduced-motion:reduce)').matches || D.documentElement.classList.contains('ax-still'), phone = matchMedia('(pointer:coarse)').matches;
  const d = D.createElement('dialog'); d.className = 'film'; d.setAttribute('aria-label', F.title); d.dir = 'rtl'; d.tabIndex = -1;
  d.innerHTML = `<div class="fm-box"><div class="fm-scr"><div class="fm-stage" aria-hidden="true"></div><button class="fm-hit" tabindex="-1" aria-label="ניגון או עצירה"><i></i></button><div class="fm-wait" hidden></div><div class="fm-end" hidden></div></div><p class="fm-cc" aria-live="off"></p>
<div class="fm-bar" dir="ltr"><div class="fm-line" role="slider" tabindex="0" aria-label="מיקום בסרטון" aria-valuemin="0"><div class="fm-seg"></div><i class="fm-knob"></i><span class="fm-tip" dir="rtl"></span></div>
<div class="fm-row"><button data-a="play"></button><button data-a="mute"></button><span class="fm-time"></span><b class="fm-ch" dir="rtl"></b><span class="fm-sp"></span>
<button data-a="cc" aria-label="כתוביות">${ic('cc')}</button><button data-a="lang" class="w" aria-haspopup="true" aria-expanded="false" aria-label="שפת הקריינות והכתוביות">${ic('globe')}<b></b><s></s></button><button data-a="speed" class="w" aria-haspopup="true" aria-expanded="false" aria-label="מהירות"><b dir="ltr"></b></button><button data-a="full" aria-label="מסך מלא">${ic('full')}</button></div>
<div class="fm-menu" data-m="lang" dir="rtl" hidden></div><div class="fm-menu s" data-m="speed" dir="rtl" hidden></div></div>
<button class="fm-x" data-a="shut" aria-label="סגירת הסרטון">${ic('x')}</button></div>`;
  D.body.append(d);
  const $ = q => d.querySelector(q), box = $('.fm-box'), scr = $('.fm-scr'), stage = $('.fm-stage'), bar = $('.fm-bar'), cap = $('.fm-cc'), line = $('.fm-line'), endb = $('.fm-end'), wait = $('.fm-wait'), au = new Audio(); au.preload = 'auto';
  let W, on = false, T = 0, over = false, pend = 0, last = 0, base = 0, baseAt = 0, dead = false, loadNo = 0, lastT = 0, hideAt = 0, raf = 0, silent = false;
  const H = { P, mix, pop, layers, put, css, cls, el, EZ, CALM, base: BASE, M: (i, k = 0) => F.times.he.t[i][k], Z: i => F.times.he.t[i].at(-1), end: F.times.he.end, ART: window.FILMART, words: [], get lang() { return S.l; } };
  /* words that are part of the picture and change with the language of the voice */
  H.word = (e, he, en, ru) => { H.words.push([e, { he, en, ru }]); e.textContent = he; return e; };
  const draw = F.build(stage, H), CH = F.chapters.map(([n, i]) => ({ n, t: i ? F.times.he.t[i][0] - .4 : 0 }));
  $('.fm-seg').innerHTML = CH.map(() => '<i><u></u></i>').join('');
  const lab = (a, t) => { const b = $(`[data-a=${a}]`); b.setAttribute('aria-label', t); b.title = t; return b; };
  const trackNow = () => on && !silent ? Math.min(F.times[S.l].end, base + (performance.now() - baseAt) / 1000 * S.sp) : base;
  const sync = () => { base = silent ? trackNow() : au.currentTime; baseAt = performance.now(); };
  const menus = () => { $('[data-m=lang]').innerHTML = `<b>קריינות</b><div role="group" aria-label="קריינות">${Object.keys(LG).map(k => `<button lang="${k}" data-l="${k}" aria-pressed="${S.l == k}">${LG[k]}</button>`).join('')}</div><b>כתוביות</b><div role="group" aria-label="כתוביות"><button data-c="off" aria-pressed="${!S.cc}">בלי</button>${Object.keys(LG).map(k => `<button lang="${k}" data-c="${k}" aria-pressed="${S.cc && (S.cl || S.l) == k}">${LG[k]}</button>`).join('')}</div>`;
    $('[data-m=speed]').innerHTML = `<b>מהירות</b><div role="group" aria-label="מהירות">${SP.map(v => `<button data-v="${v}" aria-pressed="${S.sp == v}" dir="ltr">${v == 1 ? 'רגילה' : '×' + v}</button>`).join('')}</div>`; };
  const paint = () => { const b = lab('play', over ? 'לצפות שוב' : on ? 'עצירה' : 'ניגון'); b.innerHTML = ic(over ? 'again' : on ? 'pause' : 'play'); lab('mute', S.mute ? 'להחזיר את הקול' : 'השתקה').innerHTML = ic(S.mute ? 'off' : 'on'); const c = lab('cc', S.cc ? 'להסתיר כתוביות' : 'להציג כתוביות'); c.setAttribute('aria-pressed', S.cc); $('[data-a=lang] b').textContent = LG[S.l]; $('[data-a=lang] s').textContent = { he: 'עב', en: 'EN', ru: 'RU' }[S.l]; $('[data-a=speed] b').textContent = S.sp + '×'; d.classList.toggle('on', on); d.classList.toggle('nocc', !S.cc); menus(); };
  /* ---- the voice ---- */
  const FILES = d._f = {};
  const file = l => FILES[l] || (FILES[l] = fetch(BASE + F.voice(l) + VER).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => URL.createObjectURL(b)).catch(() => { delete FILES[l]; throw 0; }));
  const load = async (l, at, go) => { const no = ++loadNo, t = setTimeout(() => no == loadNo && (wait.hidden = false), 350); let u = ''; try { u = await file(l); } catch {} clearTimeout(t); if (dead || no != loadNo) return; wait.hidden = true;
    S.l = l; W = warp(F, l); silent = !u; H.words.forEach(([e, w]) => { e.textContent = w[l]; e.lang = l; }); base = Math.min(W.from(at), F.times[l].end); baseAt = performance.now();
    if (u) { au.src = u; au.currentTime = base; au.playbackRate = au.defaultPlaybackRate = S.sp; au.preservesPitch = true; au.muted = S.mute; } else say(l == 'he' ? 'אין כרגע חיבור לקול. אפשר לעקוב אחרי הכתוביות.' : 'הקול בשפה הזאת לא נטען. בודקים את החיבור לאינטרנט ומנסים שוב.');
    paint(); at0 = -1; last = T; if (go) play(); };
  let msg = 0; const say = t => { let m = $('.fm-say') || el(scr, 'fm-say'); m.textContent = t; m.setAttribute('role', 'status'); clearTimeout(msg); msg = setTimeout(() => m.remove(), 5000); };
  const play = () => { if (over) { over = false; endb.hidden = true; seek(0); } on = true; baseAt = performance.now(); if (!silent) { au.playbackRate = S.sp; au.play().then(sync).catch(() => { on = false; paint(); }); } paint(); wake(); tick(); };
  const pause = () => { sync(); on = false; au.pause(); paint(); wake(); };
  const seek = t => { t = Math.min(H.end, Math.max(0, t)); over = false; endb.hidden = true; base = W.from(t); baseAt = performance.now(); if (!silent) try { au.currentTime = base; } catch {} last = t; paint(); T = t; frame(); };
  au.addEventListener('playing', sync); au.addEventListener('seeked', sync); au.addEventListener('waiting', () => { if (on) baseAt = performance.now() + 1e9; }); au.addEventListener('ended', () => { base = F.times[S.l].end; });
  /* ---- the picture ---- */
  let at0 = -1, chNow = -1, size = 0;
  const frame = () => { draw(T); const i = F.times.he.t.findIndex((x, i) => T >= x[0] - .06 && T < Math.min(x.at(-1) + .5, (F.times.he.t[i + 1] || [1e9])[0] - .06)), l = S.cl || S.l, k = i + l + S.cc; if (k != at0) { at0 = k; cap.innerHTML = i < 0 || !S.cc ? '' : `<span lang="${l}" dir="${l == 'he' ? 'rtl' : 'ltr'}"></span>`; if (cap.firstChild) cap.firstChild.textContent = F.lines[i][l]; }
    const c = CH.findLastIndex(x => T >= x.t - .01), end = H.end; if (c != chNow) { chNow = c; $('.fm-ch').textContent = CH[c].n; } d.querySelectorAll('.fm-seg i').forEach((e, i) => { const a = CH[i].t, b = CH[i + 1] ? CH[i + 1].t : end; if (!e._w) { e._w = 1; e.style.flexGrow = b - a; } css(e.firstChild, 'transform', `scaleX(${Math.min(1, Math.max(0, (T - a) / (b - a))).toFixed(4)})`); });
    css($('.fm-knob'), 'left', (T / end * 100).toFixed(3) + '%'); const w = F.times[S.l].end, tx = clock(W.from(T)) + ' / ' + clock(w); if (tx != frame._x) { frame._x = tx; $('.fm-time').textContent = tx; line.setAttribute('aria-valuemax', Math.round(w)); line.setAttribute('aria-valuenow', Math.round(W.from(T))); line.setAttribute('aria-valuetext', clock(W.from(T)) + ', ' + CH[c].n); } };
  const tick = () => { if (raf || dead) return; const f = () => { raf = 0; if (dead) return; if (on) { if (!silent && !au.paused && Math.abs(au.currentTime - trackNow()) > .12) sync(); T = Math.max(0, W.to(Math.max(0, trackNow())));
      if (!S.mute && T > last && T - last < .5) for (const [t, k] of F.sounds(H)) if (t > last && t <= T) sfx(k, .9); last = T; if (T >= H.end - .03) { T = H.end; on = false; over = true; au.pause(); finish(); paint(); } frame(); if (hideAt && performance.now() > hideAt) { hideAt = 0; if (!bar.contains(D.activeElement) || !d.classList.contains('kb')) { if (bar.contains(D.activeElement)) d.focus({ preventScroll: true }); d.classList.add('rest'); } } raf = requestAnimationFrame(f); } }; raf = requestAnimationFrame(f); };
  const finish = () => { endb.hidden = false; endb.querySelector('button').focus({ preventScroll: true }); };
  endb.innerHTML = F.finish.map(([n, k], i) => `<button class="${i ? 'b2' : 'b1'}" data-end="${k}">${k == 'again' ? ic('again') : ''}${n}</button>`).join('');
  const wake = () => { d.classList.remove('rest'); hideAt = on ? performance.now() + 2600 : 0; };
  const fit = () => { const w = scr.clientWidth; if (w && w != size) { size = w; stage.style.transform = `scale(${w / 1600})`; d.style.setProperty('--k', w / 1600); } };
  const ro = new ResizeObserver(fit); ro.observe(scr);
  /* ---- the whole screen. A phone that is held upright turns the film on its side ---- */
  const turned = () => d.classList.contains('turn'), isFull = () => !!D.fullscreenElement || turned() || d.classList.contains('wide');
  const full = async () => { if (isFull()) { d.classList.remove('turn', 'wide'); if (D.fullscreenElement) try { await D.exitFullscreen(); } catch {} } else { let ok = false; try { await d.requestFullscreen(); ok = true; } catch {} if (ok) try { await screen.orientation.lock('landscape'); } catch {} if (phone && innerHeight > innerWidth) d.classList.add('turn'); else if (!ok) d.classList.add('wide'); } fullPaint(); };
  const fullPaint = () => { lab('full', isFull() ? 'יציאה ממסך מלא' : 'מסך מלא').innerHTML = ic(isFull() ? 'small' : 'full'); d.classList.toggle('big', isFull()); };
  const onFull = () => { if (!D.fullscreenElement) d.classList.remove('turn', 'wide'); fullPaint(); }, onSize = () => { if (turned() && innerWidth > innerHeight) { d.classList.remove('turn'); d.classList.add('wide'); fullPaint(); } }; D.addEventListener('fullscreenchange', onFull); addEventListener('resize', onSize);
  /* ---- buttons ---- */
  const menu = k => { for (const m of d.querySelectorAll('.fm-menu')) { const o = m.dataset.m == k && m.hidden; m.hidden = !o; $(`[data-a=${m.dataset.m}]`).setAttribute('aria-expanded', o); if (o) hideAt = 0; } };
  const lang = l => { if (l == S.l) return; const was = on; if (on) { sync(); au.pause(); on = false; } keepL(l); load(l, T, was); }, keepL = l => { const o = S.l; S.l = l; keep(); S.l = o; };
  const shut = () => { if (d.open) d.close(); };
  d.addEventListener('click', e => { const b = e.target.closest('button'); wake(); if (!b) { if (e.target == d) shut(); else if (!e.target.closest('.fm-menu')) menu(); return; } const D0 = b.dataset, a = D0.a;
    if (b.classList.contains('fm-hit')) { if ([...d.querySelectorAll('.fm-menu')].some(m => !m.hidden)) return menu(); if (phone && on && hitAt.rest) return; const i = b.firstChild; on ? pause() : W && play(); i.innerHTML = ic(on ? 'play' : 'pause'); i.classList.remove('go'); void i.offsetWidth; i.classList.add('go'); return; }
    if (a == 'play') return void (W && (on ? pause() : play())); if (a == 'mute') { S.mute = !S.mute; au.muted = S.mute; keep(); return paint(); } if (a == 'cc') { S.cc = !S.cc; keep(); paint(); at0 = -1; return frame(); } if (a == 'lang' || a == 'speed') return menu(a); if (a == 'full') return void full(); if (a == 'shut') return shut();
    if (D0.l) { menu(); $('[data-a=lang]').focus(); return lang(D0.l); } if (D0.c) { S.cc = D0.c != 'off'; if (S.cc) S.cl = D0.c == S.l ? '' : D0.c; keep(); paint(); at0 = -1; frame(); menu(); return $('[data-a=lang]').focus(); } if (D0.v) { sync(); S.sp = +D0.v; au.playbackRate = S.sp; baseAt = performance.now(); keep(); paint(); menu(); return $('[data-a=speed]').focus(); }
    if (D0.end) { if (D0.end == 'again') return play(); shut(); act[D0.end] && act[D0.end](); } });
  const hitAt = { rest: false }; d.addEventListener('pointerdown', () => { hitAt.rest = d.classList.contains('rest'); d.classList.remove('kb'); }, true); d.addEventListener('pointermove', e => { if (e.pointerType == 'mouse') wake(); });
  const spot = e => { const r = line.getBoundingClientRect(); return Math.min(1, Math.max(0, turned() ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width)); }; let drag = false, wasOn = false;
  const tip = k => { const t = k * H.end, m = $('.fm-tip'); m.textContent = CH[CH.findLastIndex(x => t >= x.t - .01)].n + '  ' + clock(W.from(t)); m.style.left = `clamp(70px,${k * 100}%,calc(100% - 70px))`; };
  line.addEventListener('pointerdown', e => { if (!W) return; e.preventDefault(); line.setPointerCapture(e.pointerId); drag = true; wasOn = on; if (on) { on = false; au.pause(); } tip(spot(e)); seek(spot(e) * H.end); });
  line.addEventListener('pointermove', e => { if (!W) return; tip(spot(e)); if (drag) seek(spot(e) * H.end); }); const up = () => { if (!drag) return; drag = false; if (wasOn) play(); }; line.addEventListener('pointerup', up); line.addEventListener('pointercancel', up);
  d.addEventListener('keydown', e => { d.classList.add('kb'); wake(); const k = e.key, btn = e.target.closest('button:not(.fm-hit)'); if (k == 'Escape') { e.preventDefault(); e.stopPropagation(); if ([...d.querySelectorAll('.fm-menu')].some(m => !m.hidden)) return menu(); if (isFull()) return void full(); return shut(); } if (!W || e.ctrlKey || e.metaKey || e.altKey) return;
    const go = { ArrowRight: 5, ArrowLeft: -5, Home: -1e3, End: 1e3 }[k]; if (go) { e.preventDefault(); const w = on; if (w) { on = false; au.pause(); } seek(W.to(Math.min(F.times[S.l].end - .1, Math.max(0, W.from(T) + go)))); if (w) play(); return; }
    if ((k == ' ' || k == 'Enter') && btn) return; const c = e.code; if (k == ' ' || c == 'KeyK') { e.preventDefault(); on ? pause() : play(); } else if (c == 'KeyM') $('[data-a=mute]').click(); else if (c == 'KeyC') $('[data-a=cc]').click(); else if (c == 'KeyF') full(); });
  d.addEventListener('cancel', e => e.preventDefault());
  const vis = () => { if (D.hidden && on) pause(); }; D.addEventListener('visibilitychange', vis);
  d.addEventListener('close', () => { dead = true; au.pause(); if (D.fullscreenElement) D.exitFullscreen().catch(() => 0); D.removeEventListener('visibilitychange', vis); D.removeEventListener('fullscreenchange', onFull); removeEventListener('resize', onSize); ro.disconnect(); for (const k in FILES) FILES[k].then(u => URL.revokeObjectURL(u), () => 0); d.remove(); act.closed && act.closed(); });
  W = warp(F, S.l); d.showModal(); fit(); fullPaint(); paint(); frame(); $('[data-a=play]').focus({ preventScroll: true }); W = null; const s0 = S.l; W = warp(F, s0); load(s0, 0, true);
  if (window.FILMTEST) window.FILMTEST = { S, H, draw, at: t => { T = t; on = false; frame(); }, get T() { return T; }, get on() { return on; }, au, chapters: CH };
  return d;
};
window.FILM = { open };
})();
