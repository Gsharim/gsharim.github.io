{
/* what the lower sections show: [key, name, what the child does, colour] */
const GAMES = [["memory", "זיכרון", "הופכים קלפים ומוצאים זוגות"], ["shop", "יוצאים לקניות", "עגלה, רשימה, מדף, קופה ותודה"], ["balloon", "בלונים", "מפוצצים רק את הבלונים הנכונים"], ["puzzle", "פאזל", "מרכיבים תמונה מחלקים"], ["wheel", "גלגל מזל", "בוחרים תלמיד, תור או פעילות"], ["spell", "בניית מילה", "מסדרים אותיות למילה לפי תמונה"], ["draw", "ציור", "דף, עפרונות, טושים וצבעים. פשוט לכיף"], ["sort", "מיון לקבוצות", "גוררים כל פריט לקבוצה הנכונה"], ["snakes", "סולמות ונחשים", "משחק לוח עם קובייה ושאלות"], ["match", "התאמה", "מתאימים מילה לתמונה או למשפט"], ["touch", "נוגעים ורואים", "כל נגיעה עושה משהו. אין נכון ואין לא נכון"], ["clock", "מה השעה?", "קוראים שעון מחוגים"], ["shadow", "מה הצל?", "מתאימים תמונה לצל שלה"], ["order", "סידור לפי סדר", "שלבים, מספרים, סיפור או משפט"], ["plate", "צלחת בריאה", "מוציאים מהצלחת את מה שלא בריא"], ["listen", "מה שמעת?", "שומעים מילה ובוחרים תמונה"], ["find", "מצאו את", "לוחצים על כל מה שמתאים"], ["math", "תרגילי חשבון", "חיבור וחיסור עם ציורים לעזרה"], ["vanish", "מה נעלם?", "זוכרים מה היה ומוצאים מה חסר"], ["spot", "מוצאים בתמונה", "נוגעים במקום הנכון בצילום או בציור"], ["count", "ספירה", "סופרים ובוחרים את המספר"], ["whatif", "מה יקרה אם?", "בוחרים מה לעשות, ורואים מה קורה אחר כך"], ["meal", "בונים ארוחה", "מסדרים את המאכלים בצלחת המאוזנת"], ["tf", "נכון או לא נכון", "משפט ותמונה, מחליטים אם זה נכון"], ["pattern", "מה חסר בדוגמה?", "משלימים רצף שחוזר על עצמו"], ["money", "קניות בשקלים", "משלמים במטבעות ושטרות"], ["odd", "מה לא שייך?", "מוצאים את מה שיוצא דופן"], ["quiz", "בחירה והשלמה", "שאלה עם תשובות, גם השלמת משפט"], ["more", "איפה יש יותר?", "משווים בין שתי קבוצות"], ["flash", "כרטיסיות לימוד", "מכירים מילים לפני שמשחקים"]];
const SYMS = [[5441, "אני רוצה", 0], [26913, "עוד", 0], [28429, "די", 0], [5584, "כן", 0], [5526, "לא", 0], [12252, "עזרה", 0], [32814, "סיימתי", 0], [36109, "הפסקה", 0], [2430, "שירותים", 0], [8128, "תודה", 0], [2248, "מים", 1], [2349, "אוכל", 1], [31937, "מנוחה", 1], [4550, "חיבוק", 1], [5936, "שקט", 1], [35557, "קר לי", 1], [31923, "שמח", 3], [31939, "עצוב", 3], [31884, "כועס", 3], [31896, "מפחד", 3], [31744, "משועמם", 3], [39090, "מתרגש", 3], [31919, "נבוך", 3], [31408, "גאה", 3], [23392, "לשחק", 4], [8088, "לצייר", 4], [31680, "לקרוא", 4], [2746, "לשמוע מוזיקה", 4], [36544, "לדבר", 4], [2381, "להקשיב", 4], [2276, "לשתות", 4], [2439, "רוצה לשחק?", 6], [2255, "חברים", 6], [7158, "התור שלי", 6], [31801, "התור שלך", 6], [7202, "כלב", 7], [2406, "חתול", 7], [2520, "דג", 7], [2490, "ציפור", 7], [2351, "ארנב", 7], [2294, "סוס", 7], [2462, "תפוח", 8], [2530, "בננה", 8], [2483, "תפוז", 8], [11298, "קלמנטינה", 8], [3247, "ענבים", 8], [2557, "אבטיח", 8], [6964, "בית", 9], [3082, "בית ספר", 9], [33072, "כיתה", 9], [33064, "חצר", 9], [2434, "גינה", 9], [31148, "אמא", 2], [2497, "אבא", 2], [23710, "סבתא", 2], [8487, "חבר", 2], [2781, "להתלבש", 10], [2309, "חולצה", 10], [2565, "מכנסיים", 10], [2298, "גרביים", 10], [32015, "לשיר", 5], [35747, "לרקוד", 5], [4563, "למחוא כפיים", 5], [2578, "תוף", 5]];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* reading aloud: every word on this page was recorded in advance with the site's own voice, so it is heard on every device,
   also where the device itself has no Hebrew voice. Only what a visitor types is left to the voice of the device */
const vox = new Audio(), PACKS = {}, MADE = new Map(); let voxNo = 0, voxOf = null;
const vIndex = () => voxOf || (voxOf = fetch('m/voice.json').then(r => r.json()).catch(() => { voxOf = null; return {}; }));
const vPack = n => PACKS[n] || (PACKS[n] = fetch(`m/voice-${n}.mp3`).then(r => { if (!r.ok) throw 0; return r.blob(); }).catch(() => { delete PACKS[n]; return null; }));
const clip = async (t, l) => { const k = l + '|' + t; if (MADE.has(k)) return MADE.get(k); const at = (await vIndex())[k]; if (!at) return ''; const p = await vPack(at[0]); if (!p) return ''; const u = URL.createObjectURL(p.slice(at[1], at[1] + at[2], 'audio/mpeg')); MADE.set(k, u); return u; };
const hush = () => { voxNo++; vox.pause(); try { speechSynthesis.cancel(); } catch {} };
const speak = async (t, l = 'he') => { hush(); const my = voxNo; for (const x of [].concat(t)) { const w = x.replace(/[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}\u200d\ufe0f]/gu, '').trim(); let u = await clip(w, l); if (my !== voxNo) return;
  if (!u) { try { u = await parent.SITEVOICE?.(w, l) || ''; } catch {} if (my !== voxNo) return; }
  if (!u) { try { const s = new SpeechSynthesisUtterance(w); s.lang = { he: 'he-IL', en: 'en-US', ru: 'ru-RU', ar: 'ar-SA' }[l]; s.rate = .85; speechSynthesis.speak(s); } catch {} continue; }
  vox.src = u; try { await vox.play(); await new Promise(r => { vox.onended = vox.onpause = vox.onerror = r; }); } catch { return; } if (my !== voxNo) return; } };
/* the games and the slides are frames of their own: they ask, and the page speaks for them */
addEventListener('message', e => { const m = e.data; if (!m || typeof m.utter !== 'string' || ![...document.querySelectorAll('iframe')].some(f => f.contentWindow === e.source)) return; if (m.utter) speak(m.utter.trim(), m.lang || 'he'); else hush(); });
const pack = (a, n) => { const o = []; for (let i = 0; i < a.length; i += n) o.push(`<div class="gp">${a.slice(i, i + n).join('')}</div>`); return o.join(''); };
/* a word in a coloured pill rolls away and the next one rolls in, while the pill grows or shrinks to fit */
const rollTo = (pill, t) => { const o = pill.firstElementChild; if (o.textContent !== t) { const n = document.createElement('span'); n.textContent = t; if (still) o.replaceWith(n); else { pill.style.width = pill.offsetWidth + 'px'; n.style.position = 'absolute'; pill.append(n); const w = n.offsetWidth; n.style.position = ''; pill.style.width = ''; const W = w + pill.offsetWidth - o.offsetWidth; pill.animate([{ width: pill.offsetWidth + 'px' }, { width: W + 'px' }], { duration: 420, easing: 'cubic-bezier(.3,.8,.2,1)' });
    o.remove(); const g = o.cloneNode(true); g.className = 'gone'; g.setAttribute('aria-hidden', 'true'); pill.append(g); g.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-90%)', opacity: 0 }], { duration: 300, easing: 'ease-in', fill: 'forwards' }).finished.finally(() => g.remove()); n.animate([{ transform: 'translateY(90%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: 60, easing: 'cubic-bezier(.2,.9,.3,1.1)', fill: 'backwards' }); } } };
const near = (el, f) => new IntersectionObserver(e => f(e[e.length - 1].isIntersecting), { rootMargin: '120px' }).observe(el);

/* One engine for everything that travels. Items sit on a ring and one clock moves them, so nothing is laid twice and there is no seam.
   The speed glides to a stop while the pointer rests on it, and it can be dragged with a throw. axis 'x' or 'y', speed in px a second */
const loop = (box, items, { axis = 'x', speed = 30, gap = 0, hold = box, drag = true, calm = true, onmove }) => {
  let size = [], at = [], total = 0, view = 0, pos = 0, v = speed, rest = false, live = false, prev = 0, grab = null, seek = null, turnedOff = false;
  const X = axis === 'x', shown = new Set();
  const place = () => { for (let i = 0; i < items.length; i++) { let p = (at[i] + pos) % total; if (p < 0) p += total; if (p > view + 40) p -= total; const see = p > -size[i] - 40 && p < view + 40, e = items[i];
    if (see) { e.style.transform = X ? `translate3d(${p.toFixed(2)}px,0,0)` : `translate3d(0,${p.toFixed(2)}px,0)`; if (!shown.has(i)) { shown.add(i); e.style.visibility = 'visible'; } } else if (shown.has(i)) { shown.delete(i); e.style.visibility = 'hidden'; }
    e._p = p; e._see = see; } onmove && onmove(pos, shown, v); };
  const measure = () => { view = X ? box.clientWidth : box.clientHeight; size = items.map(e => X ? e.offsetWidth : e.offsetHeight); let s = 0; at = size.map(w => { const a = s; s += w + gap; return a; }); total = Math.max(s, view + Math.max(...size) + 80); shown.clear(); items.forEach(e => { e.style.visibility = 'hidden'; }); place(); };
  const step = now => { if (!live) return; const dt = Math.min(.05, Math.max(0, (now - prev) / 1000)); prev = now;
    if (seek !== null) { const d = seek - pos; pos += d * (1 - Math.exp(-dt / .16)); if (Math.abs(d) < .4) { pos = seek; seek = null; } v = 0; }
    else if (!grab) { const goal = rest || turnedOff ? 0 : speed; v += (goal - v) * (1 - Math.exp(-dt / .38)); if (Math.abs(goal - v) < .15) v = goal; pos += v * dt; }
    place(); requestAnimationFrame(step); };
  const run = on => { if (on === live) return; live = on; if (on) { prev = performance.now(); requestAnimationFrame(step); } };
  const zoom = () => box.getBoundingClientRect().width / box.offsetWidth || 1;
  hold.addEventListener('pointerenter', e => { if (calm && e.pointerType === 'mouse') rest = true; });
  hold.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') rest = false; });
  hold.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) { rest = true; const i = items.findIndex(x => x.contains(e.target)); if (i >= 0) { const t = e.target.closest('.wag,.sy') || items[i], in1 = t !== items[i] && items[i].contains(t), w = in1 ? (X ? t.offsetWidth : t.offsetHeight) : size[i], p = items[i]._p + (in1 ? (X ? t.offsetLeft : t.offsetTop) : 0), lo = view * .2, hi = view * .8 - w; if (p < lo || p > hi) seek = pos + (view - w) / 2 - p; } } });
  hold.addEventListener('focusout', () => { rest = calm && hold.matches(':hover'); });
  if (drag) {
    hold.addEventListener('pointerdown', e => { if (e.button) return; const c = X ? e.clientX : e.clientY; grab = { id: e.pointerId, c, last: c, t: e.timeStamp, sp: 0, far: false }; seek = null; });
    addEventListener('pointermove', e => { if (!grab || e.pointerId !== grab.id) return; const c = X ? e.clientX : e.clientY, z = zoom(); if (!grab.far && Math.abs(c - grab.c) < 6) return; if (!grab.far) { grab.far = true; grab.last = c; box.classList.add('pull'); return; } const d = (c - grab.last) / z, dt = Math.max(1, e.timeStamp - grab.t); pos += d; grab.sp = grab.sp * .6 + d / dt * 1000 * .4; grab.last = c; grab.t = e.timeStamp; });
    const drop = e => { if (!grab || e.pointerId !== grab.id) return; if (grab.far) { v = Math.max(-1600, Math.min(1600, e.timeStamp - grab.t > 90 ? 0 : grab.sp)); box.classList.remove('pull'); const stop = x => { x.stopPropagation(); x.preventDefault(); }; hold.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => hold.removeEventListener('click', stop, true), 60); } grab = null; if (e.pointerType !== 'mouse') rest = false; };
    addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  }
  items.forEach(e => { e.style.position = 'absolute'; if (X) e.style.left = 0; else e.style.top = 0; });
  /* what is further down is measured with the first drawing of the page. Measuring it here too made the page be laid out again and again before it was seen */
  if (onmove) measure(); new ResizeObserver(measure).observe(box); document.fonts.ready.then(measure);
  if (still) { turnedOff = true; v = 0; }
  near(box, run);
  return { set pos(p) { pos = p; place(); }, get pos() { return pos; }, get view() { return view; }, gap, measure };
};

/* games: the train brings the games to the big screen. The wagon under the screen plays; the pointer on a wagon stops the train and plays that one */
const HUE = [['#ff5a4f', '#d93a31'], ['#1cb0f6', '#0a86c4'], ['#ffb400', '#dd8a00'], ['#58cc02', '#3f9c00'], ['#a65cf2', '#7f38cc']];
const wheel = '<svg class="wh" viewBox="0 0 60 60"><circle cx="30" cy="30" r="29" fill="#232a45"/><circle cx="30" cy="30" r="21" fill="#4a5378"/><path d="M30 11v38M11 30h38M16.600 16.600l26.800 26.800M43.400 16.600 16.600 43.400" stroke="#232a45" stroke-width="4.500"/><circle cx="30" cy="30" r="21" fill="none" stroke="#8791b8" stroke-width="2.500"/><circle cx="30" cy="30" r="7" fill="#ffd23c"/></svg>';
const PAINT = [['#5ccbff', '#1cb0f6', '#0a86c4', '#ff8178', '#e2443a', '#c9332a'], ['#8be04a', '#58cc02', '#3f9c00', '#ffd95c', '#ffb400', '#dd8a00'], ['#ff8f86', '#ff5a4f', '#d93a31', '#6fd0ff', '#1cb0f6', '#0a86c4'], ['#c493ff', '#a65cf2', '#7f38cc', '#9be35f', '#58cc02', '#3f9c00'], ['#ffd45a', '#ffb400', '#dd8a00', '#c493ff', '#a65cf2', '#7f38cc'], ['#ff9fca', '#f0639f', '#cc3f7d', '#6fd0ff', '#1cb0f6', '#0a86c4']];
const loco = n => { const [a, b, d, e, f, g] = PAINT[n]; return `<div class="eng" aria-hidden="true"><span class="pf"><i></i><i></i><i></i></span><svg class="bd" viewBox="0 0 300 220"><defs><linearGradient id="l1${n}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${d}"/></linearGradient><linearGradient id="l2${n}" x2="0" y2="1"><stop stop-color="${e}"/><stop offset="1" stop-color="${f}"/></linearGradient><linearGradient id="l3${n}" x2="0" y2="1"><stop stop-color="#ffe88a"/><stop offset="1" stop-color="#ffb400"/></linearGradient></defs>
<path d="M207 60h38l-7 46h-24Z" fill="url(#l3${n})"/><rect x="200" y="48" width="52" height="16" rx="8" fill="#ff9600"/>
<rect x="116" y="98" width="164" height="84" rx="38" fill="url(#l1${n})"/><path d="M150 108h92a26 26 0 0 1 20 9H142a10 10 0 0 1 8-9Z" fill="#fff" opacity=".42"/><rect x="176" y="98" width="9" height="84" fill="#ffd23c"/><rect x="226" y="98" width="9" height="84" fill="#ffd23c"/>
<path d="M152 98a18 18 0 0 1 36 0Z" fill="url(#l3${n})"/>
<rect x="22" y="56" width="112" height="128" rx="16" fill="url(#l2${n})"/><rect x="38" y="76" width="80" height="54" rx="14" fill="#dff4ff"/><path d="M38 116 74 76h22l-44 54H52a14 14 0 0 1-14-14Z" fill="#fff" opacity=".7"/><rect x="38" y="146" width="80" height="22" rx="11" fill="#fff" opacity=".28"/>
<path d="M12 60a14 14 0 0 1 14-16h104a14 14 0 0 1 14 16l-2 4H14Z" fill="${g}"/>
<circle cx="280" cy="140" r="13" fill="#fff3b8"/><circle cx="280" cy="140" r="8" fill="#ffd23c"/>
<rect x="6" y="176" width="280" height="16" rx="8" fill="#232a45"/><path d="M276 176h14l8 26h-26Z" fill="#ff9600"/></svg><span class="ax">${wheel}${wheel}${wheel}</span></div>`; };
const rail = $('.rail'), scr = $('.scr'), film = $('.scr video'), pic = $('.scr img'), now = $('.now');
/* six short trains, five games on each. The locomotive leads on the right, and the next train follows right behind */
const atlas = i => `${i % 5 * 25}% ${(i / 5 | 0) * 20}%`, SET = 5;
const wagon = ([k, n], i) => `<button class="wag" data-open="games" data-g="${i}" style="--c:${HUE[i % 5][0]};--c2:${HUE[i % 5][1]}"><em class="tag" aria-hidden="true"><i></i><u>על המסך</u></em><span class="cart"><i class="im" style="background-position:${atlas(i)}"></i><b><u>${n}</u></b></span><span class="ax" aria-hidden="true">${wheel}${wheel}</span></button>`;
const all = GAMES.map(wagon), sets6 = Array.from({ length: Math.ceil(all.length / SET) }, (_, n) => `<div class="tr">${all.slice(n * SET, n * SET + SET).reverse().join('')}${loco(n)}</div>`);
rail.innerHTML = '<div class="track" aria-hidden="true"></div>' + sets6.join('');
const ride = $('.ride');
const wags = $$('.wag', rail).sort((a, b) => a.dataset.g - b.dataset.g), trains = $$('.tr', rail).reverse(), blobs = new Map();
wags.forEach(w => { w._t = w.parentElement; w._bar = $('.tag i', w); });
const place1 = w => w._t._p + w._x, onView = w => w._t._see && place1(w) > -w._w && place1(w) < train.view;
const sizes = () => wags.forEach(w => { w._x = w.offsetLeft; w._w = w.offsetWidth; });
let lost = 0, wait;
const shine = () => { const w = wags[cur]; if (w && hovered < 0 && !onView(w) && ++lost > 20) { lost = 0; show(due()); } if (hovered >= 0 && !onView(wags[hovered])) { hovered = -1; clearTimeout(wait); } };
let cur = -1, ask = 0, inView = false, hovered = -1;
const reel = async i => { const k = GAMES[i][0]; if (!blobs.has(k)) blobs.set(k, fetch(`m/${k}.mp4`).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => URL.createObjectURL(new Blob([b], { type: 'video/mp4' }))).catch(() => { blobs.delete(k); return ''; })); return blobs.get(k); };
const show = async i => {
  if (i === cur) return; cur = i; const my = ++ask, [k, n, d] = GAMES[i];
  wags.forEach((w, x) => { w.classList.toggle('on', x === i); w._bar.style.transform = 'scaleX(0)'; }); ride.style.setProperty('--c', HUE[i % 5][0]); ride.style.setProperty('--c2', HUE[i % 5][1]);
  /* the old picture stays underneath while the new one fades in over it */
  const old = pic.cloneNode(); old.className = 'old'; if (film.readyState > 1 && film.classList.contains('up')) { try { const c = document.createElement('canvas'); c.width = 1280; c.height = 800; c.getContext('2d').drawImage(film, 0, 0, 1280, 800); c.className = 'old'; scr.prepend(c); } catch { scr.prepend(old); } } else if (pic.src) scr.prepend(old);
  film.pause(); film.classList.remove('up'); pic.src = `m/p-${k}.webp`; pic.alt = `המשחק ${n}`; try { await pic.decode(); } catch {} if (my !== ask) return;
  pic.animate([{ opacity: 0 }, { opacity: 1 }], { duration: still ? 0 : 380, easing: 'ease-out' }).finished.then(() => $$('.old', scr).slice(my === ask ? 0 : 1).forEach(o => o.remove()), () => {});
  $('b', now).textContent = n; $('span', now).textContent = d; if (!still) now.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 380, easing: 'ease-out' });
  if (still) return; const src = await reel(i); if (my !== ask || !src) { if (!src) setTimeout(() => my === ask && done(), 6000); return; }
  { const n = after(i); if (n >= 0) reel(n); } film.src = src; film.onloadeddata = () => { if (my !== ask) return; film.classList.add('up'); if (scrOn) film.play().catch(() => {}); };
};
/* where the station is: the middle of the big screen */
const station = () => { const r = rail.getBoundingClientRect(), s = scr.getBoundingClientRect(), z = r.width / rail.offsetWidth || 1; return (s.left + s.width / 2 - r.left) / z; };
const due = () => { const s = station(); let best = 0, far = 1e9; wags.forEach((w, i) => { if (!onView(w)) return; const d = Math.abs(place1(w) + w._w / 2 - s); if (d < far) { far = d; best = i; } }); return best; };
const done = () => { if (!scrOn) return; const i = hovered >= 0 ? hovered : due(); if (i === cur) { film.currentTime = 0; film.play().catch(() => {}); } else show(i); };
film.addEventListener('ended', () => setTimeout(done, 500));
/* the bar on the tag follows the clip four times a second, and the browser glides between */
film.addEventListener('timeupdate', () => { const w = wags[cur]; if (w && film.duration) w._bar.style.transform = `scaleX(${Math.min(1, (film.currentTime + .25) / film.duration).toFixed(3)})`; });
/* the wheels turn by themselves, as fast as the train rolls. Nothing is redrawn for them */
const V = 28, turning = new Map(); let rate = 1;
const wheels = t => { let a = turning.get(t); if (!a) { a = still ? [] : $$('.wh', t).map(w => { const x = w.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: Math.PI * (w.getBoundingClientRect().width / (rail.getBoundingClientRect().width / rail.offsetWidth || 1) || 42) / V * 1000, iterations: Infinity }); x.currentTime = 4e6; return x; }); turning.set(t, a); } return a; };
let rolling = new Set(), train;
train = loop(rail, trains, { calm: false, speed: V, gap: Math.round(innerWidth < 640 ? 44 : 84), onmove: (p, seen, v) => { if (!train || !inView) return; shine(); const r = Math.round(v / V * 20) / 20;
  for (const i of seen) if (!rolling.has(i)) { rolling.add(i); wheels(trains[i]).forEach(a => { a.playbackRate = rate; a.play(); }); } for (const i of rolling) if (!seen.has(i)) { rolling.delete(i); wheels(trains[i]).forEach(a => a.pause()); }
  if (r !== rate) { rate = r; for (const i of rolling) wheels(trains[i]).forEach(a => { a.playbackRate = r; }); } } });
const halt = () => { rolling.forEach(i => wheels(trains[i]).forEach(a => a.pause())); rolling.clear(); };
new ResizeObserver(() => { sizes(); }).observe(rail); document.fonts.ready.then(sizes); sizes();
const point = i => { if (i === hovered) return; hovered = i; clearTimeout(wait); if (i >= 0) wait = setTimeout(() => show(i), 110); };
rail.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || rail.classList.contains('pull') || !(e.movementX || e.movementY)) return; const w = e.target.closest('.wag'); if (w) point(+w.dataset.g); });
rail.addEventListener('pointerleave', () => point(-1)); rail.addEventListener('focusin', e => { const w = e.target.closest('.wag:focus-visible'); if (w) point(+w.dataset.g); }); rail.addEventListener('focusout', () => point(-1));
/* a finger has no hover: the first tap plays the wagon's game, a second one opens it */
let touch = false; rail.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; });
rail.addEventListener('click', e => { const w = e.target.closest('.wag'); if (w && touch && e.detail && +w.dataset.g !== cur) { e.stopPropagation(); show(+w.dataset.g); } }, true);
/* the first game is ready before anyone gets here, and the clip runs whenever the big screen itself can be seen */
let scrOn = false; train.pos = train.view * .985 - trains[trains.length - 1].offsetWidth - trains.slice(0, -1).reduce((s, t) => s + t.offsetWidth + train.gap, 0);
near(rail, on => { inView = on; if (!on) halt(); });
near(scr, on => { scrOn = on; if (!on) film.pause(); else if (cur >= 0 && film.src) film.play().catch(() => {}); });
/* the wagon that comes under the screen next: its clip is fetched while this one plays */
const after = i => { const p = place1(wags[i]); let best = -1, far = -1e9; wags.forEach((w, x) => { if (x === i || !w._t._see) return; const q = place1(w); if (q < p && q > far) { far = q; best = x; } }); return best; };
document.fonts.ready.then(() => { sizes(); if (cur < 0) show(due()); });

/* boards: real symbols from the ready boards, and emoji. Pressing one says it and adds it to the sentence */
const TINT = [['#fff3cf', '#e0a100'], ['#ffe3e0', '#e2443a'], ['#ffe6f2', '#d9468d'], ['#fff3cf', '#e0a100'], ['#e2f6d3', '#3f9c00'], ['#efe3ff', '#7f38cc'], ['#e2f6d3', '#3f9c00'], ['#def3ff', '#0a86c4'], ['#ffe9d3', '#dd7a00'], ['#def3ff', '#0a86c4'], ['#efe3ff', '#7f38cc']];
const EMO = '🍕 פיצה|🚀 טיל|🦋 פרפר|🎈 בלון|🏀 כדורסל|🌻 חמנייה|🚲 אופניים|🎸 גיטרה|🍦 גלידה|🦊 שועל|🌈 קשת|🐢 צב|🎁 מתנה|🚁 מסוק|🍩 סופגנייה|🐙 תמנון|🌵 קקטוס|🎨 צבעים|🚒 כבאית|🍔 המבורגר|🐝 דבורה|🎹 פסנתר|🎂 עוגה|🦁 אריה'.split('|').map((x, i) => { const k = x.indexOf(' '); return { e: x.slice(0, k), t: x.slice(k + 1), g: [1, 7, 4, 8, 5][i % 5] }; });
const PICS = [...SYMS.map((s, i) => ({ i, t: s[1], g: s[2] })), ...EMO];
const sign = p => p.e ? `<i class="ic"><u class="e">${p.e}</u></i>` : `<i class="ic"><u style="background-position:${(p.i % 8 / 7 * 100).toFixed(3)}% ${((p.i / 8 | 0) / 7 * 100).toFixed(3)}%"></u></i>`;
const wall = $('.wall'), tile = i => { const p = PICS[i]; return `<button class="sy" data-y="${i}" aria-label="${p.t}" style="--c:${TINT[p.g][0]};--c2:${TINT[p.g][1]}">${sign(p)}<span>${p.t}</span></button>`; };
const half = SYMS.length / 2, mixed = SYMS.map((_, i) => i * 23 % SYMS.length);
wall.innerHTML = [mixed.slice(0, half), EMO.map((_, i) => SYMS.length + i), mixed.slice(half)].map(r => `<div class="ln">${pack(r.map(tile), 6)}</div>`).join('');
$$('.ln', wall).forEach((l, i) => loop(l, $$('.gp', l), { speed: [16, -13, 19][i], gap: 14 }));
const ICO = { play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>', bin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 7h15M9.500 7V5.500A1.500 1.500 0 0 1 11 4h2a1.500 1.500 0 0 1 1.500 1.500V7M6.500 7l.8 11.200A2 2 0 0 0 9.300 20h5.400a2 2 0 0 0 2-1.800L17.500 7M10.200 11v5M13.800 11v5"/></svg>' };
/* the press moves only the picture inside the tile: the tile itself is placed by the wall's motion */
wall.addEventListener('click', e => { const b = e.target.closest('.sy'); if (!b) return; speak(PICS[+b.dataset.y].t); if (!still) b.firstElementChild.firstElementChild.animate([{ scale: 1 }, { scale: .84, offset: .3 }, { scale: 1.08, offset: .68 }, { scale: 1 }], { duration: 380, easing: 'ease-out' }); });
/* a child's sentence, in pictures. The headline ends in a speech bubble; cards jump into it and are said aloud.
   Every moment of the day opens its own ready board. The boards, the words and the translations are the site's own */
const DAY = {"rows": 7, "b": [["קמים בבוקר", [["להתעורר", 0], ["שירותים", 1], ["לשטוף פנים", 2], ["לצחצח שיניים", 3], ["להתלבש", 4], ["להסתרק", 5], ["ארוחת בוקר", 6], ["לנעול נעליים", 7], ["תיק", 8], ["עוד קצת לישון", 9], ["מאחרים", 10], ["להתראות", 11]]], ["ארוחת עשר", [["כריך", 12], ["פרי", 13], ["ירקות", 14], ["יוגורט", 15], ["מים", 16], ["אני רעב", 17], ["אני שבע", 18], ["זה טעים", 19], ["זה לא טעים", 20], ["לפתוח לי בבקשה", 21], ["מפית", 22], ["לזרוק לפח", 23]]], ["הפסקה בחצר", [["כדור", 24], ["נדנדה", 25], ["מגלשה", 26], ["לרוץ", 27], ["תופסת", 28], ["מחבואים", 29], ["לשחק ביחד", 30], ["התור שלי", 31], ["התור שלך", 32], ["מים", 16], ["נפלתי", 33], ["חוזרים לכיתה", 34]]], ["מה מרגיע אותי", [["לנשום", 35], ["חיבוק", 36], ["צריך מקום שקט", 37], ["אוזניות נגד רעש", 38], ["לשמוע מוזיקה", 39], ["להיות לבד", 40], ["שמיכה", 41], ["מים", 16], ["לספור", 42], ["כדור לחיצה", 43], ["נדנדה", 25], ["לצאת החוצה", 44]]], ["איפה כואב", [["כואב בראש", 45], ["כואב בבטן", 46], ["כואב בגרון", 47], ["כואב באוזן", 48], ["כואבת שן", 49], ["כואב בגב", 50], ["כואבת היד", 51], ["כואבת הרגל", 52], ["קצת", 53], ["הרבה", 54], ["תרופה", 55], ["רופא", 56]]], ["לילה טוב", [["לילה טוב", 57], ["לישון", 9], ["מיטה", 58], ["שמיכה", 41], ["כרית", 59], ["דובי", 60], ["סיפור", 61], ["להדליק אור", 62], ["לכבות אור", 63], ["חיבוק", 36], ["חלום רע", 64], ["אני מפחד", 65]]]], "tr": {"להתעורר": ["Wake up", "Проснуться", "الاِسْتِيقَاظ"], "שירותים": ["Toilet", "Туалет", "حَمَّام"], "לשטוף פנים": ["Wash my face", "Умыться", "غَسْلُ الوَجْه"], "לצחצח שיניים": ["Brush teeth", "Чистить зубы", "تَنْظِيفُ الأَسْنَان"], "להתלבש": ["Get dressed", "Одеться", "اِرْتِدَاءُ المَلَابِس"], "להסתרק": ["Comb my hair", "Причесаться", "تَمْشِيطُ الشَّعْر"], "ארוחת בוקר": ["Breakfast", "Завтрак", "فَطُور"], "לנעול נעליים": ["Put on shoes", "Обуться", "لُبْسُ الحِذَاء"], "תיק": ["Bag", "Рюкзак", "حَقِيبَة"], "עוד קצת לישון": ["Sleep a little more", "Поспать ещё немного", "النَّوْمُ قَلِيلًا بَعْد"], "מאחרים": ["We are late", "Мы опаздываем", "نَحْنُ مُتَأَخِّرُون"], "להתראות": ["Goodbye", "До свидания", "إِلَى اللِّقَاء"], "כריך": ["Sandwich", "Бутерброд", "شَطِيرَة"], "פרי": ["Fruit", "Фрукт", "فَاكِهَة"], "ירקות": ["Vegetables", "Овощи", "خُضَار"], "יוגורט": ["Yogurt", "Йогурт", "لَبَن"], "מים": ["Water", "Вода", "مَاء"], "אני רעב": ["I'm hungry", "Я хочу есть", "أَنَا جَائِع"], "אני שבע": ["I am full", "Я сыт", "أَنَا شَبْعَان"], "זה טעים": ["It tastes good", "Это вкусно", "هٰذَا لَذِيذ"], "זה לא טעים": ["It doesn't taste good", "Это невкусно", "هٰذَا لَيْسَ لَذِيذًا"], "לפתוח לי בבקשה": ["Please open it for me", "Открой мне, пожалуйста", "اِفْتَحْ لِي مِنْ فَضْلِك"], "מפית": ["Napkin", "Салфетка", "مِنْدِيل"], "לזרוק לפח": ["Throw in the bin", "Выбросить в мусор", "الرَّمْيُ فِي سَلَّةِ المُهْمَلَات"], "כדור": ["Ball", "Мяч", "كُرَة"], "נדנדה": ["Swing", "Качели", "أُرْجُوحَة"], "מגלשה": ["Slide", "Горка", "زُحْلَيْقَة"], "לרוץ": ["Run", "Бежать", "الرَّكْض"], "תופסת": ["Tag", "Догонялки", "لُعْبَةُ المُطَارَدَة"], "מחבואים": ["Hide and seek", "Прятки", "الغُمَّيْضَة"], "לשחק ביחד": ["Play together", "Играть вместе", "اللَّعِبُ مَعًا"], "התור שלי": ["My turn", "Моя очередь", "دَوْرِي"], "התור שלך": ["Your turn", "Твоя очередь", "دَوْرُكَ"], "נפלתי": ["I fell", "Я упал", "وَقَعْت"], "חוזרים לכיתה": ["Back to class", "Возвращаемся в класс", "نَعُودُ إِلَى الصَّفّ"], "לנשום": ["Breathe", "Дышать", "التَّنَفُّس"], "חיבוק": ["Hug", "Объятие", "عِنَاق"], "צריך מקום שקט": ["I need a quiet place", "Мне нужно тихое место", "أَحْتَاجُ إِلَى مَكَانٍ هَادِئ"], "אוזניות נגד רעש": ["Ear defenders", "Наушники от шума", "سَمَّاعَات ضِدَّ الضَّجِيج"], "לשמוע מוזיקה": ["Listen to music", "Слушать музыку", "سَمَاعُ المُوسِيقَى"], "להיות לבד": ["Be alone", "Побыть одному", "البَقَاءُ وَحْدِي"], "שמיכה": ["Blanket", "Одеяло", "بَطَّانِيَّة"], "לספור": ["Count", "Считать", "العَدّ"], "כדור לחיצה": ["Squeeze ball", "Мячик-антистресс", "كُرَةُ الضَّغْط"], "לצאת החוצה": ["Go outside", "Выйти на улицу", "الخُرُوجُ إِلَى الخَارِج"], "כואב בראש": ["My head hurts", "У меня болит голова", "رَأْسِي يُؤْلِمُنِي"], "כואב בבטן": ["My stomach hurts", "У меня болит живот", "بَطْنِي يُؤْلِمُنِي"], "כואב בגרון": ["My throat hurts", "У меня болит горло", "حَلْقِي يُؤْلِمُنِي"], "כואב באוזן": ["My ear hurts", "Болит ухо", "أُذُنِي تُؤْلِمُنِي"], "כואבת שן": ["My tooth hurts", "У меня болит зуб", "سِنِّي يُؤْلِمُنِي"], "כואב בגב": ["My back hurts", "Болит спина", "ظَهْرِي يُؤْلِمُنِي"], "כואבת היד": ["My hand hurts", "У меня болит рука", "يَدِي تُؤْلِمُنِي"], "כואבת הרגל": ["My leg hurts", "У меня болит нога", "رِجْلِي تُؤْلِمُنِي"], "קצת": ["A little", "Немного", "قَلِيلًا"], "הרבה": ["A lot", "Много", "كَثِيرًا"], "תרופה": ["Medicine", "Лекарство", "دَوَاء"], "רופא": ["Doctor", "Врач", "طَبِيب"], "לילה טוב": ["Good night", "Спокойной ночи", "تُصْبِحُ عَلَى خَيْر"], "לישון": ["Sleep", "Спать", "النَّوْم"], "מיטה": ["Bed", "Кровать", "سَرِير"], "כרית": ["Pillow", "Подушка", "وِسَادَة"], "דובי": ["Teddy bear", "Мишка", "دُبْدُوب"], "סיפור": ["Story", "Сказка", "قِصَّة"], "להדליק אור": ["Turn on the light", "Включить свет", "إِشْعَالُ الضَّوْء"], "לכבות אור": ["Turn off the light", "Выключить свет", "إِطْفَاءُ الضَّوْء"], "חלום רע": ["Bad dream", "Плохой сон", "حُلْم سَيِّئ"], "אני מפחד": ["I'm scared", "Мне страшно", "أَنَا خَائِف"]}};
const HOURS = [
  { n: 'קמים', say: ['עוד קצת לישון'], ic: 0 },
  { n: 'ארוחת עשר', say: ['לפתוח לי בבקשה', 'יוגורט'], ic: 0 },
  { n: 'הפסקה', say: ['לשחק ביחד', 'כדור'], ic: 0 },
  { n: 'רועש לי', say: ['צריך מקום שקט', 'אוזניות נגד רעש'], ic: 3 },
  { n: 'כואב לי', say: ['כואב בבטן', 'קצת'], ic: 1 },
  { n: 'לילה טוב', say: ['חיבוק', 'סיפור'], ic: 5 }];
const day = $('.day'), grid = $('.tgrid'), bub = $('.bub'), chips = $('.tchips');
let hour = -1, lang = 'he', said = [], mineDay = false, dayRun = 0;
const symAt = i => `background-position:${(i % 10 / 9 * 100).toFixed(3)}% ${((i / 10 | 0) / (DAY.rows - 1) * 100).toFixed(3)}%`, 
  /* the Arabic words are kept with their vowel marks: the voice gets them as they are, and the screen shows them without */
  forVoice = w => lang === 'he' ? w : DAY.tr[w][{ en: 0, ru: 1, ar: 2 }[lang]], inLang = w => forVoice(w).replace(/[\u064c-\u0652\u0670]/g, '').replace(/(\u064b\u0627|\u0627\u064b)|\u064b/g, (m, k) => k || ''), rtl = () => lang === 'he' || lang === 'ar';
const talk = t => speak(t, lang);
$('.hours').innerHTML = HOURS.map((h, i) => `<button class="ho" data-h="${i}"><u style="${symAt(DAY.b[i][1][h.ic][1])}"></u><b>${h.n}</b></button>`).join('');
$('.tlang').innerHTML = [['he', 'עברית'], ['en', 'English'], ['ru', 'Русский'], ['ar', 'العربية']].map(([k, n]) => `<button data-l="${k}" lang="${k}" aria-pressed="${k === 'he'}">${n}</button>`).join('');
$('.tplay').innerHTML = ICO.play; $('.tbin').innerHTML = ICO.bin;
const tiles = () => { grid.dir = rtl() ? 'rtl' : 'ltr'; grid.lang = lang; grid.innerHTML = DAY.b[hour][1].map(([w, i], k) => `<button class="tl" data-w="${w}" data-i="${i}" style="--c:${TINT[[7, 4, 0, 5, 1, 8][k % 6]][0]}"><i><u style="${symAt(i)}"></u></i><b>${inLang(w)}</b></button>`).join(''); };
/* the bubble grows and shrinks around its words, and long sentences get smaller letters */
const strip1 = fresh => { const was = bub.offsetWidth; bub.getAnimations().forEach(a => a.id !== 'open' && a.cancel()); chips.dir = rtl() ? 'rtl' : 'ltr'; chips.lang = lang; bub.classList.toggle('none', !said.length);
  chips.innerHTML = said.map(([w, i], x) => `<span${fresh && x === said.length - 1 ? ' class="in"' : ''}><u style="${symAt(i)}"></u><b>${inLang(w)}</b></span>`).join('') || '<em><i></i><i></i><i></i></em>';
  bub.style.setProperty('--s', 1); if (said.length && innerWidth > 1000) { let s = 1; while (s > .5 && chips.scrollWidth > chips.clientWidth + 1) bub.style.setProperty('--s', s -= .06); }
  bub.style.marginTop = ''; if (innerWidth <= 1000) { const m = parseFloat(getComputedStyle(bub).marginTop) || 0, room = 146; if (bub.offsetHeight < room) bub.style.marginTop = m + room - bub.offsetHeight + 'px'; }
  const now = bub.offsetWidth; if (!still && was && now !== was && innerWidth > 1000) bub.animate([{ width: was + 'px' }, { width: now + 'px' }], { duration: 420, easing: 'cubic-bezier(.3,1.2,.4,1)' }); };
/* a pressed card jumps up into the bubble */
const add = (b, aloud) => { const w = b.dataset.w, i = +b.dataset.i; if (said.length > 2) { said = []; strip1(); } if (aloud) talk(forVoice(w));
  const put = () => { said.push([w, i]); strip1(true); }; if (still) return put();
  b.animate([{ scale: 1 }, { scale: .93, offset: .3 }, { scale: 1.03, offset: .7 }, { scale: 1 }], { duration: 360, easing: 'ease-out' });
  const u = b.querySelector('u'), D = day.getBoundingClientRect(), z = D.width / day.offsetWidth || 1, q = u.getBoundingClientRect(), r = chips.getBoundingClientRect(), g = u.cloneNode(); g.className = 'hopp'; g.style.cssText += `;left:${(q.left - D.left) / z}px;top:${(q.top - D.top) / z}px;width:${q.width / z}px;height:${q.height / z}px`; day.append(g);
  const end = said.length ? (chips.dir === 'rtl' ? r.left : r.right) : r.left + r.width / 2, tx = (end - q.left - q.width / 2) / z, ty = (r.top + r.height / 2 - q.top - q.height / 2) / z;
  g.animate([{ transform: 'none' }, { transform: `translate(${tx * .5}px,${ty * .55 - 50}px) scale(1.35)`, offset: .5 }, { transform: `translate(${tx}px,${ty}px) scale(.9)` }], { duration: 480, easing: 'cubic-bezier(.4,0,.3,1)' }).finished.finally(() => { g.remove(); put(); }); };
/* said aloud: word after word lifts, as if the finger follows the voice */
const sayAll = aloud => { if (!said.length) return; if (aloud) talk(said.map(x => forVoice(x[0]))); if (still) return;
  $('.tplay').animate([{ scale: 1 }, { scale: .86 }, { scale: 1 }], 260); $$('span', chips).forEach((s, k) => s.animate([{ transform: 'none' }, { transform: 'translateY(-9%) scale(1.07)', offset: .35 }, { transform: 'none' }], { duration: 760, delay: 120 + k * 700, easing: 'ease-in-out' })); };
const goHour = i => { if (i === hour) return; const dir = i > hour ? 1 : -1, first = hour < 0; hour = i; const B = $$('.ho', day); B.forEach((b, x) => b.setAttribute('aria-pressed', x === i)); $('.ttl').textContent = DAY.b[i][0]; $('.stat b').textContent = ['07:05', '10:00', '11:20', '12:30', '14:10', '20:00'][i];
  if (first) { said = HOURS[0].say.map(w => DAY.b[0][1].find(x => x[0] === w)); strip1(); tiles(); return; } said = []; strip1(); if (still) { tiles(); return; }
  const wave = k => (dir > 0 ? k % 4 : 3 - k % 4) * 60 + (k / 4 | 0) * 70, my = i; $$('.tl', grid).forEach((t, k) => t.animate([{ transform: 'none', opacity: 1 }, { transform: 'perspective(800px) rotateY(80deg) scale(.86)', opacity: 0 }], { duration: 220, delay: wave(k), easing: 'ease-in', fill: 'forwards' }));
  setTimeout(() => { if (my !== hour) return; tiles(); $$('.tl', grid).forEach((t, k) => t.animate([{ transform: 'perspective(800px) rotateY(-80deg) scale(.86)', opacity: 0 }, { transform: 'perspective(800px) rotateY(8deg) scale(1.02)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], { duration: 440, delay: wave(k), easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' })); }, 400); };
const touched = () => { mineDay = true; clearTimeout(dayRun); };
day.addEventListener('click', e => { const h = e.target.closest('.ho'), t = e.target.closest('.tl'), l = e.target.closest('[data-l]');
  if (h) { touched(); goHour(+h.dataset.h); } else if (t) { touched(); add(t, true); } else if (l) { touched(); lang = l.dataset.l; $$('[data-l]', day).forEach(b => b.setAttribute('aria-pressed', b === l)); tiles(); strip1(); if (!still) $$('.tl b', grid).forEach((b, k) => b.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 300, delay: k * 18, fill: 'backwards' })); }
  else if (e.target.closest('.tplay')) { touched(); sayAll(true); } else if (e.target.closest('.tbin')) { touched(); said = []; strip1(); } });
goHour(0); document.fonts?.ready.then(() => strip1());
/* until someone touches it, it goes by itself: cards jump, the sentence is said, and the next moment opens */
let step1 = 9, dayOn = false, overDay = false; grid.addEventListener('pointerenter', () => { overDay = true; }); grid.addEventListener('pointerleave', () => { overDay = false; });
const live2 = () => { clearTimeout(dayRun); if (mineDay || !dayOn) return; if (overDay) { dayRun = setTimeout(live2, 500); return; } const S = HOURS[hour].say; let wait = 1300;
  if (step1 < S.length) { const b = $$('.tl', grid).find(x => x.dataset.w === S[step1]); if (b) { b.classList.add('tap'); setTimeout(() => b.classList.remove('tap'), 460); add(b); } step1++; } else if (step1 === S.length) { sayAll(); step1++; wait = 3600; } else { step1 = 0; goHour((hour + 1) % HOURS.length); wait = 2000; } dayRun = setTimeout(live2, wait); };
if (!still) new IntersectionObserver(e => { dayOn = e[e.length - 1].isIntersecting; clearTimeout(dayRun); if (dayOn) { strip1(); dayRun = setTimeout(live2, 1800); } }, { threshold: .4 }).observe(day);
/* the area opens once, when it is reached: its sign pops in the middle, slides to its place and the name comes out of it, then the sentence and the bubble */
{ const h = $('.talk h2'), nm = document.createElement('span'); nm.className = 'nx'; nm.textContent = h.lastChild.textContent; h.lastChild.replaceWith(nm); const sg = h.firstElementChild, sub = $('.talk .sub'), tab = $('.tab'), P = [sg, nm, sub, bub, tab];
  if (!still && h.getBoundingClientRect().top > innerHeight) { P.forEach(e => { e.style.opacity = 0; });
    const io = new IntersectionObserver(es => { if (!es.some(e => e.isIntersecting)) return; io.disconnect(); P.forEach(x => { x.style.opacity = ''; }); if (h.getBoundingClientRect().top < 0) return;
      sg.animate([{ transform: 'scale(0) rotate(-14deg)', opacity: 0 }, { transform: 'scale(1.45) rotate(4deg)', opacity: 1, offset: .45, easing: 'ease-in-out' }, { transform: 'none' }], { duration: 800, easing: 'cubic-bezier(.2,1,.4,1)' });
      nm.animate([{ clipPath: 'inset(0 0 0 100%)', transform: 'translateX(12%)' }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }], { duration: 560, delay: 360, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' });
      sub.animate([{ opacity: 0, transform: 'translateY(34px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 600, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      bub.animate([{ opacity: 0, transform: 'translateY(40px) scale(.7)' }, { opacity: 1, transform: 'none' }], { id: 'open', duration: 700, delay: 980, easing: 'cubic-bezier(.2,1.25,.35,1)', fill: 'backwards' });
      tab.animate([{ opacity: 0, transform: 'translateY(60px)' }, { opacity: 1, transform: 'none' }], { duration: 750, delay: 560, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }); }, { rootMargin: '0px 0px -14% 0px' }); io.observe(h); io.observe(day); } }
/* four things that make a board one's own */
const S1 = i => `<u class="d" style="${symAt(i)}"></u>`, D1 = k => DAY.b[k][1].map(x => x[1]);
$('.own').innerHTML = [
  ['לוח משלו לכל תלמיד', 'עם המילים שהוא באמת צריך', `<div class="o1">${[['👧🏾', 5], ['👦🏼', 2], ['👧🏻', 0]].map(([f, k]) => `<div><em>${f}</em>${D1(k).slice(0, 4).map(S1).join('')}</div>`).join('')}</div>`],
  ['תמונות מהחיים שלכם', 'מצלמים, והתמונה הופכת לכרטיס', `<div class="o2"><div class="ph"><u class="e">🧸</u></div><div class="fl"></div><div class="nt"><u class="e">🧸</u><b>הדובי שלי</b></div></div>`],
  ['גם בלי אינטרנט', 'בטיול, באוטובוס ובחצר', `<div class="o3"><svg class="wf" viewBox="0 0 64 56"><path d="M6 22a38 38 0 0 1 52 0M16 33a23 23 0 0 1 32 0M26 43a9 9 0 0 1 12 0"/><path class="no" d="M10 4 54 52"/></svg><div class="g">${[4, 8, 0, 3].map(k => `<span style="--k:${k}">${S1(D1(1)[k])}</span>`).join('')}</div><em></em><em></em></div>`],
  ['גם על נייר', 'לוח לקיר, או כרטיסים לגזירה', `<div class="o4"><div>${D1(3).slice(0, 9).map(i => `<span>${S1(i)}</span>`).join('')}</div><em>📌</em></div>`]
].map(([a, b, c]) => `<li>${c}<b>${a}</b><span>${b}</span></li>`).join('');

/* numbers roll like a counter each time their area comes to the middle of the screen */
const say = n => n.toLocaleString('en-US');
if (still) $$('.sea b,.ready .figs b').forEach(b => { const t = say(+b.dataset.n); b.innerHTML = `<span class="vh">${t}</span><span class="odo" aria-hidden="true">${[...t].map(c => /\d/.test(c) ? `<i><s><u>${c}</u></s></i>` : `<em>${c}</em>`).join('')}</span>`; });
if (!still) $$('.figs').forEach(f => {
  $$('b', f).forEach(b => { const t = say(+b.dataset.n); let k = 0; b.innerHTML = `<span class="vh">${t}</span><span class="odo" aria-hidden="true">${[...t].map(c => /\d/.test(c) ? `<i style="--d:${+c + 10};--k:${k++}"><s>${[...'01234567890123456789'].map(x => `<u>${x}</u>`).join('')}</s></i>` : `<em>${c}</em>`).join('')}</span>`; });
  new IntersectionObserver(e => { if (e[e.length - 1].isIntersecting) f.classList.add('up'); }, { rootMargin: '-6% 0px -4%', threshold: .5 }).observe(f);
  new IntersectionObserver(e => { if (!e[e.length - 1].isIntersecting) f.classList.remove('up'); }).observe(f);
});

/* change anything: the game in the middle is the site's own engine in a frame of its own. A choice flies from its button into the screen,
   and where it lands the new game opens like a wave. Until the engine is up, or if it cannot run, a picture of the real game stands in */
const DIAL = {
  c: [['pets', 'חיות', '🐶🐱🐰'], ['fruit', 'פירות', '🍎🍌🍇'], ['feel', 'רגשות', '😀😢😠'], ['kids', 'ילדי הכיתה', '👧🏻👦🏽👧🏾']],
  t: [['balloon', 'בלונים'], ['memory', 'זיכרון'], ['spell', 'בניית מילה'], ['puzzle', 'פאזל'], ['sort', 'מיון'], ['wheel', 'גלגל מזל'], ['match', 'התאמה'], ['vanish', 'מה נעלם?']],
  l: [['world', 'של המשחק'], ['sea', 'ים'], ['jungle', 'ג׳ונגל'], ['space', 'חלל'], ['snow', 'שלג'], ['party', 'מסיבה']],
  n: [[1, 'קל'], [2, 'בינוני'], [3, 'קשה']]
};
const SAY = { c: 'את התמונות', t: 'את המשחק', l: 'את הרקע', n: 'את הרמה', name: 'את השם' };
const lab = $('.lab'), tv = $('.tv'), glass = $('.glass', tv), pill = $('.pill'), got = { t: 'balloon', c: 'pets', l: 'world', n: 2 };
const wagonAt = k => atlas(GAMES.findIndex(g => g[0] === k));
$$('.dial').forEach(d => { const k = d.dataset.d; $('div', d).innerHTML = DIAL[k].map(([v, n, e], i) => `<button data-k="${k}" data-v="${v}" aria-pressed="${String(got[k]) === String(v)}">${e ? `<i class="em">${e.match(/\p{Emoji_Presentation}\p{Emoji_Modifier}?/gu).map(x => `<u>${x}</u>`).join('')}</i>` : k === 't' ? `<i class="im" style="background-position:${wagonAt(v)}"></i>` : k === 'l' ? `<i class="bgk" style="background-position:${i * 20}% 0"></i>` : `<i class="lv">${[1, 2, 3].map(x => `<u${x <= v ? ' class="f"' : ''}></u>`).join('')}</i>`}<span>${n}</span></button>`).join(''); });
let turnNo = 0, mine = false, who = '', eng = null, up = false, real = false, waiting = null, calm = 0;
const size1 = () => { if (!eng) return; const w = glass.clientWidth, W = w < 560 ? 900 : 1120; eng.style.width = W + 'px'; eng.style.height = W * .625 + 'px'; eng.style.transform = `scale(${w / W})`; };
const wake = () => { if (eng) return; const f = eng = document.createElement('iframe'); f.title = 'משחק לדוגמה'; f.setAttribute('allow', 'autoplay'); f.src = 'm/play.html'; f.style.opacity = 0; glass.append(f); size1(); };
/* the headline names what has just changed, and then says again: everything */
let backTo = 0; const word = (t, last) => { rollTo(pill, t);
  clearTimeout(backTo); if (!last) backTo = setTimeout(() => word('הכול', true), 2600); };
/* from the button to the screen: how far, and where on the screen it lands */
const fly = b => { const Z = lab.getBoundingClientRect(), z = Z.width / lab.offsetWidth || 1, t = tv.getBoundingClientRect(), s = b && (b.querySelector('i') || b), q = s ? s.getBoundingClientRect() : t, cx = q.left + q.width / 2, cy = q.top + q.height / 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const tx = clamp(cx, t.left + t.width * .16, t.right - t.width * .16), ty = clamp(cy, t.top + t.height * .2, t.bottom - t.height * .2), at = { x: (tx - t.left) / t.width, y: (ty - t.top) / t.height };
  if (!s || s.tagName !== 'I' || still) return { at, land: Promise.resolve() };
  const g = s.cloneNode(true); g.className += ' flyer'; g.style.cssText += `;width:${s.offsetWidth}px;height:${s.offsetHeight}px;left:${(q.left - Z.left) / z}px;top:${(q.top - Z.top) / z}px`; b.closest('.dial').append(g); const p = g.offsetParent.getBoundingClientRect(); g.style.left = (q.left - p.left) / z + 'px'; g.style.top = (q.top - p.top) / z + 'px';
  const dx = (tx - cx) / z, dy = (ty - cy) / z; const a = g.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * .55}px,${dy * .55 - 46}px) scale(1.45)`, opacity: 1, offset: .55 }, { transform: `translate(${dx}px,${dy}px) scale(.35)`, opacity: .2 }], { duration: 440, easing: 'cubic-bezier(.45,0,.4,1)', fill: 'forwards' }); a.finished.finally(() => g.remove());
  return { at, land: new Promise(r => setTimeout(r, 370)) }; };
const send = at => eng.contentWindow.postMessage({ play: { ...got, name: who, id: ++turnNo, ...at } }, '*');
const pane = async at => { const p = document.createElement('div'); p.className = 'pane'; const u = `m/p-${got.t}.webp`, i = new Image(); i.src = u; try { await i.decode(); } catch { return; } if (real) return; p.style.backgroundImage = `url(${u})`; glass.insertBefore(p, eng); if (!still) await p.animate([{ clipPath: `circle(0% at ${at.x * 100}% ${at.y * 100}%)` }, { clipPath: `circle(130% at ${at.x * 100}% ${at.y * 100}%)` }], { duration: 760, easing: 'cubic-bezier(.4,.1,.2,1)' }).finished.catch(() => {}); while (p.previousElementSibling) p.previousElementSibling.remove(); };
const turn = async b => { const my = ++calm, { at, land } = fly(b); await land; if (my !== calm) return; if (up) send(at); else pane(at); };
addEventListener('message', e => { if (!eng || e.source !== eng.contentWindow) return; const m = e.data && e.data.lab; if (!m) return;
  if (m.ready) { up = true; send({ x: .5, y: .5 }); }
  if (m.on && !real) { real = true; eng.style.opacity = 1; if (!still) eng.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500 }); tv.classList.add('real'); setTimeout(() => { const r = glass.getBoundingClientRect(); if (r.top > innerHeight + 500 || r.bottom < -500) eng.style.display = 'none'; }, 1200); setTimeout(() => $$('.pane', glass).forEach(p => p.remove()), 700); }
  if (m.touch) { mine = true; tv.classList.add('used'); } if (m.wheel) roll(m.wheel, m.x); });
const press = () => $$('[data-k]', lab).forEach(b => b.setAttribute('aria-pressed', String(got[b.dataset.k]) === b.dataset.v));
const change = (k, v) => { if (String(got[k]) === String(v)) return; got[k] = k === 'n' ? +v : v; press(); word(SAY[k]); turn($(`[data-k=${k}][data-v="${v}"]`, lab)); };
$('.pane', tv).style.backgroundImage = 'url(m/p-balloon.webp)';
lab.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; mine = true; change(b.dataset.k, b.dataset.v); });
/* a name typed here is in the game a moment later */
let typing = 0; $('#kid').addEventListener('input', e => { mine = true; who = e.target.value.trim(); clearTimeout(typing); typing = setTimeout(() => { got.c = 'kids'; if (/puzzle/.test(got.t)) got.t = 'spell'; press(); word(SAY.name); turn(e.target); }, 420); });
/* the engine is made ready while the train is being watched, so it is there before anyone reaches it */
near(rail, on => { if (on) setTimeout(() => (window.requestIdleCallback || setTimeout)(wake), 1800); }); near(lab, on => { if (on) wake(); }); new ResizeObserver(size1).observe(glass);
const TOUR = [['l', 'sea'], ['t', 'spell'], ['c', 'kids'], ['l', 'party'], ['t', 'puzzle'], ['c', 'pets'], ['t', 'sort'], ['l', 'jungle'], ['t', 'wheel'], ['n', 3], ['l', 'space'], ['t', 'memory'], ['c', 'fruit'], ['n', 2], ['l', 'snow'], ['t', 'match'], ['c', 'feel'], ['t', 'vanish'], ['l', 'world'], ['c', 'pets'], ['t', 'balloon']];
/* until someone touches it, it shows by itself what each choice does. Resting on it holds it */
let stop = 0, tourOn = 0, rest = false; lab.addEventListener('pointerenter', () => { rest = true; }); lab.addEventListener('pointerleave', () => { rest = false; });
const tour = () => { if (mine || rest) return; const [k, v] = TOUR[stop++ % TOUR.length]; const b = $(`[data-k=${k}][data-v="${v}"]`, lab); b.classList.add('tap'); setTimeout(() => { b.classList.remove('tap'); if (!mine) change(k, v); }, 260); };
if (!still) new IntersectionObserver(e => { clearInterval(tourOn); if (e[e.length - 1].isIntersecting) tourOn = setInterval(tour, 4200); }, { threshold: .45 }).observe(lab);
/* the true ranges of the settings in the site */
const KNOB = [['חלקים בפאזל', '4 עד 48'], ['תשובות לבחירה', '2 עד 6'], ['מספרים עד', '100'], ['תמונות מהטלפון', 'שלכם'], ['שניות להסתכל', '1 עד 30'], ['מהירות הבלונים', 'לאט או מהר'], ['אותיות מבלבלות', '0 עד 8'], ['סיבובים במשחק', '1 עד 30'], ['מילות עידוד', 'במילים שלכם'], ['שחקנים', '1 עד 4'], ['רמזים', 'עם או בלי'], ['הקראה בקול', 'עם או בלי'], ['רקעים מוכנים', '15'], ['זמן לחשוב לפני שעונים', 'עד 30 שניות'], ['קונפטי בסיום', 'עם או בלי']];
const knobs = $('.knobs'); knobs.innerHTML = pack(KNOB.map(([a, b], i) => `<span style="--c:${HUE[i % 5][1]}">${a}<b>${b}</b></span>`), 3);
loop(knobs, $$('.gp', knobs), { speed: 22, gap: 12 });

/* presentations: one morning in class, on the big board. The slides are the site's own and really work; a hand shows each one until somebody presses */
const DECKS = [['מפגש בוקר', 9, 'מי הגיע, מה מזג האוויר ומה עושים היום. הבוקר כולו במצגת אחת.'], ['שוטפים ידיים', 8, 'שלושה צעדים, שאלה, טיימר ומשחק. ככה לומדים הרגל.'], ['חידון בעלי חיים', 6, 'שואלים, מנחשים ומגלים. הכיתה עונה ישר על הלוח.'], ['עונות השנה', 7, 'מה לובשים, מה נופל מהעצים, ומה קורה היום בחוץ.'], ['הודעות לכיתה', 7, 'מה השתנה היום, מי מגיע ומה לא לשכוח למחר.']];
const les = $('.les'), dk = $('.dk'), strip = $('.strip'), tip = $('.les .line1'), bar = $('.bar2');
const pg = (d, r) => `<i style="background-position:${d * 25}% ${r * 50}%"></i>`;
strip.innerHTML = DECKS.map((x, d) => `<button class="dq" data-d="${d}" aria-pressed="false"><span class="pile">${pg(d, 2)}${pg(d, 1)}${pg(d, 0)}</span><span class="dn"><b>${x[0]}</b><em>${x[1]} שקופיות</em></span></button>`).join('');
let deckF = null, deckUp = false, deckOn = false, deckMine = false, lesAt = 0, lesD = -1, deckT = 0;
const toDeck = m => deckF && deckF.contentWindow.postMessage({ deckIn: m }, '*');
const count = () => { const n = DECKS[lesD][1]; $('.cnt', bar).textContent = `שקופית ${lesAt + 1} מתוך ${n}`; $$('.dots i', bar).forEach((x, i) => x.classList.toggle('on', i === lesAt)); };
/* a deck is opened, or a page of it is turned */
const lesTo = (d, i, act = true) => { clearTimeout(deckT); const n = DECKS[d][1]; if (i >= n) { d = (d + 1) % DECKS.length; i = 0; } if (i < 0) i = 0; lesAt = i;
  if (d !== lesD) { const first = lesD < 0; lesD = d; $$('.dq', strip).forEach((b, x) => b.setAttribute('aria-pressed', x === d)); tip.textContent = DECKS[d][2]; $('.nm2', bar).textContent = DECKS[d][0]; $('.dots', bar).innerHTML = '<i></i>'.repeat(DECKS[d][1]);
    if (!first && !still) [tip, $('.nm2', bar)].forEach(e => e.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 380, easing: 'ease-out' }));
    if (innerWidth <= 1000) { const b = strip.children[d]; strip.scrollTo({ left: b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2, behavior: first || still ? 'auto' : 'smooth' }); } }
  count(); if (deckUp) { toDeck({ show: i, deck: d }); if (act && deckOn) toDeck({ act: 1 }); } };
const deckWake = () => { if (deckF) return; deckF = document.createElement('iframe'); deckF.title = 'מצגת לדוגמה'; deckF.setAttribute('allow', 'autoplay'); deckF.src = 'm/deck.html'; deckF.style.opacity = 0; dk.append(deckF); };
/* turned by hand: no page turns by itself any more, until the area is met again */
const byHand = () => { deckMine = true; clearTimeout(deckT); toDeck({ stop: 1 }); $('.bd2').classList.add('used'); };
strip.addEventListener('click', e => { const b = e.target.closest('.dq'); if (!b) return; deckMine = false; toDeck({ free: 1 }); deckWake(); lesTo(+b.dataset.d, 0); });
bar.addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (!b) return; const s = +b.dataset.step, n = DECKS[lesD][1]; deckWake(); byHand(); lesTo(lesD, (lesAt + s + n) % n, false); });
addEventListener('message', e => { if (!deckF || e.source !== deckF.contentWindow) return; const m = e.data && e.data.deck; if (!m) return;
  if (m.ready) { deckUp = true; toDeck({ show: lesAt, deck: lesD }); setTimeout(() => { deckF.style.opacity = 1; if (!still) deckF.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 }); $('.bd2').classList.add('real'); if (deckOn && !deckMine) toDeck({ act: 1 }); deckNap(); }, 500); }
  if (m.touch) { deckMine = true; clearTimeout(deckT); $('.bd2').classList.add('used'); }
  if (m.want != null) lesTo(lesD, m.want, false);
  if (m.done != null && !deckMine && deckOn) deckT = setTimeout(() => lesTo(lesD, lesAt + 1), 300);
  if (m.wheel != null && !e.data.x) scrollBy({ top: m.wheel }); });
/* far away it sleeps, and costs nothing */
let deckNear = false; const deckNap = () => { if (deckF && deckUp) deckF.style.display = deckNear ? '' : 'none'; };
new IntersectionObserver(e => { deckNear = e[e.length - 1].isIntersecting; if (deckNear) deckWake(); deckNap(); }, { rootMargin: '120px' }).observe(dk);
new IntersectionObserver(e => { const on = e[e.length - 1].isIntersecting; if (on === deckOn) return; deckOn = on; clearTimeout(deckT); if (!on) { toDeck({ stop: 1 }); return; } if (still) return; if (!deckMine) { if (deckUp) { toDeck({ free: 1 }); toDeck({ act: 1 }); } } }, { threshold: .55 }).observe(dk);
lesTo(0, 0, false);
/* the area opens like the boards: sign, name, sentence, and then the board itself */
{ const h = $('.lesson h2'), nm = document.createElement('span'); nm.className = 'nx'; nm.textContent = h.lastChild.textContent; h.lastChild.replaceWith(nm); const sg = h.firstElementChild, sub = $('.lesson .sub'), bd = $('.bd2'), P = [sg, nm, sub, bd, strip];
  if (!still && h.getBoundingClientRect().top > innerHeight) { P.forEach(e => { e.style.opacity = 0; });
    const io = new IntersectionObserver(es => { if (!es.some(e => e.isIntersecting)) return; io.disconnect(); P.forEach(x => { x.style.opacity = ''; }); if (h.getBoundingClientRect().top < 0) return;
      const up = 'cubic-bezier(.2,.8,.2,1)'; sg.animate([{ transform: 'scale(0) rotate(-14deg)', opacity: 0 }, { transform: 'scale(1.45) rotate(4deg)', opacity: 1, offset: .45, easing: 'ease-in-out' }, { transform: 'none' }], { duration: 800, easing: 'cubic-bezier(.2,1,.4,1)' });
      nm.animate([{ clipPath: 'inset(0 0 0 100%)', transform: 'translateX(12%)' }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }], { duration: 560, delay: 360, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' });
      sub.animate([{ opacity: 0, transform: 'translateY(34px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 600, easing: up, fill: 'backwards' });
      bd.animate([{ opacity: 0, transform: 'translateY(60px)' }, { opacity: 1, transform: 'none' }], { duration: 750, delay: 460, easing: up, fill: 'backwards' });
      $$('.dq', strip).forEach((b, i) => b.animate([{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 820 + i * 60, easing: up, fill: 'backwards' })); }, { rootMargin: '0px 0px -14% 0px' }); io.observe(h); io.observe(les); } }
/* the ready slides pass by behind the words, in one pale ink, like the symbols behind the numbers of the boards */
$$('.lane').forEach((l, r) => { l.innerHTML = Array.from({ length: 10 }, (_, i) => { const k = (r * 7 + i * (r === 1 ? 3 : 1)) % 20; return `<u style="background-position:${k % 5 * 25}% ${(k / 5 | 0) / 3 * 100}%"></u>`; }).join(''); loop(l, $$('u', l), { speed: [17, -14, 20][r], gap: Math.round(innerWidth < 700 ? 16 : 30), drag: false, calm: false }); });
/* what else a deck can do in class */
/* the same slide on the board and in the hand: a finger drags on the phone, and the board follows */
const SO = (x = '') => `<u class="so"><em>🥕</em>${x}</u>`;
const SL = n => `<u class="sm" style="background-image:url(m/${n}.webp)"></u>`, TH = r => `<u class="sm th" style="background-position:0 ${r * 50}%"></u>`;
$('.can').innerHTML = [
  ['c1', 'הטלפון הוא השלט', 'לוחצים וגוררים מכל מקום בכיתה', `<div class="brd">${SO()}</div><span class="rm"><i class="rn"><svg viewBox="0 0 24 24"><path d="M20 12H5M11 5.500 4.500 12l6.500 6.500"/></svg></i>${SO('<s></s>')}<i class="rp"><svg viewBox="0 0 24 24"><path d="M4 12h15M13 5.500l6.500 6.500-6.500 6.500"/></svg></i></span>`],
  ['c2', 'עיפרון על המסך', 'מקיפים ומסמנים מול כולם', `<div class="brd">${SL('b26')}<svg class="ink" viewBox="0 0 160 90"><path pathLength="100" d="M101 47c-3-12-26-13-32-2-5 11 1 27 15 28 16 1 23-13 16-25-3-5-9-7-15-6"/></svg></div><span class="pn"><svg viewBox="0 0 40 40"><path d="M4 36l3-11L27 5l8 8-20 20Z" fill="#ffc22e"/><path d="M27 5l8 8 2-2a4 4 0 0 0 0-5l-3-3a4 4 0 0 0-5 0Z" fill="#ff7eb6"/><path d="M4 36l3-11 8 8Z" fill="#ffe3bd"/><path d="M4 36l1.300-4.700 3.400 3.400Z" fill="#e2443a"/></svg></span>`],
  ['c3', 'משחק בתוך המצגת', 'כל משחק שהכנתם נפתח מתוך שקופית', `<div class="brd"><u class="sm gm" style="background-image:url(m/p-balloon.webp)"></u><u class="sm cv"><i><svg viewBox="0 0 24 24"><path d="M8 5.500v13l10.500-6.500Z"/></svg></i></u></div>`],
  ['c4', 'זרקור', 'מאירים רק את מה שמדברים עליו', `<div class="brd">${SL('b38')}<u class="spt"></u></div>`]
].map(([c, a, b, h]) => `<li class="${c}"><div aria-hidden="true">${h}</div><b>${a}</b><span>${b}</span></li>`).join('');

/* the timer: the site's own clock. It runs once by itself, short, and a press on a time starts it for real */
const clock = $('.clock'), ring = $('.ring', clock), num = $$('.num text', clock), LEN = 2 * Math.PI * 118; ring.style.strokeDasharray = LEN;
let part = 1, partWas = 1, glide = -1e9; const two = n => String(n).padStart(2, '0'), dial = (left, full) => { const s = Math.max(0, Math.ceil(left - .02)); [...two(s / 60 | 0), ':', ...two(s % 60)].forEach((c, i) => { if (num[i].textContent !== c) num[i].textContent = c; }); const to = full ? Math.min(1, Math.max(0, left / full)) : 0, p = Math.min(1, (performance.now() - glide) / 480); part = p < 1 ? partWas + (to - partWas) * (1 - (1 - p) ** 3) : to; ring.style.strokeDashoffset = LEN * (1 - part); };
let story = 0, timeOn = false, own = false; const ease = p => 1 - (1 - p) ** 3;
const mood = m => { const c = 'clock ' + m; if (clock.className !== c) clock.className = c; };
const bits = () => { for (let i = 0; i < 40; i++) { const b = document.createElement('i'); b.className = 'cf'; b.style.cssText = `background:${HUE[i % 5][0]};left:50%;top:42%;border-radius:${i % 3 ? 3 : 9}px`; clock.append(b); const a = Math.random() * 6.283, r = 130 + Math.random() * 190; b.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r * .7 - 90}px) rotate(${r}deg)`, opacity: 1, offset: .45, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * r * 1.15}px,${Math.sin(a) * r * .7 + 220}px) rotate(${r * 3}deg)`, opacity: 0 }], { duration: 2300 + Math.random() * 900, easing: 'cubic-bezier(.1,.8,.3,1)' }).finished.then(() => b.remove(), () => b.remove()); } };
const pre = $('.pre'); pre.innerHTML = [[30, 'חצי דקה'], [60, 'דקה'], [300, '5 דקות'], [600, '10 דקות']].map(([s, n]) => `<button data-sec="${s}" aria-pressed="false">${n}</button>`).join(''); let lit = -1; const chosen = s => { if (s === lit) return; lit = s; $$('button', pre).forEach(b => b.setAttribute('aria-pressed', +b.dataset.sec === s)); };
/* set, run, nearly over, over */
const PLAY = [
  [2600, t => { mood('set'); dial(300 * ease(Math.min(1, t / 1300)), 300); chosen(300); }],
  [5200, t => { mood('tick'); dial(300 - 295 * Math.min(1, t / 5200), 300); chosen(300); }],
  [5000, t => { mood('tick last'); dial(5 - t / 1000, 300); chosen(300); }],
  [4600, (t, first) => { mood('done'); chosen(0); if (first) { part = 1; ring.style.strokeDashoffset = 0; if (!still) bits(); } }]
];
let base = 0, frame = 0, fresh = true, until = 0, whole = 0, tick = 0;
const beat = now => { frame = 0; if (!timeOn) return; if (own) { const l = (until - Date.now()) / 1000; if (l <= 0) { own = false; story = 3; base = now; fresh = true; } else { mood(l < 5.02 ? 'tick last' : 'tick'); dial(l, whole); } } if (!own) { if (now - base >= PLAY[story][0]) { story = (story + 1) % 4; base = now; fresh = true; } PLAY[story][1](Math.max(0, now - base), fresh); fresh = false; } frame = requestAnimationFrame(beat); };
pre.addEventListener('click', e => { const b = e.target.closest('[data-sec]'); if (!b) return; own = true; if (!still) { partWas = part; glide = performance.now(); } whole = +b.dataset.sec; until = Date.now() + whole * 1000; chosen(whole); mood('tick'); dial(whole, whole); if (still) { clearInterval(tick); tick = setInterval(() => { const l = (until - Date.now()) / 1000; dial(Math.max(0, l), whole); if (l <= 0) { clearInterval(tick); own = false; mood('done'); chosen(0); } }, 1000); } else if (!frame) frame = requestAnimationFrame(beat); });
dial(300, 300); if (still) { mood('set'); chosen(300); } else new IntersectionObserver(e => { timeOn = e[e.length - 1].isIntersecting; if (!timeOn) return; if (!own) { story = 0; base = performance.now(); fresh = true; } if (!frame) frame = requestAnimationFrame(beat); }, { threshold: .4 }).observe(clock);

/* the community: a game, a board and a deck that other teachers made. The front one is offered, and one press keeps it */
const fan3 = $('.fan3'), kinds = $('.kinds'), GIVE = [['משחק', 'm/p-shop.webp', '👩‍🏫'], ['לוח תקשורת', 'board.jpg', '👨🏽‍🏫'], ['מצגת', 'm/b37.webp', '👩🏾‍🏫']], PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>', TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg>';
fan3.innerHTML = GIVE.map(([n, p, w]) => `<div class="sh3"><i class="im" style="background-image:url(${p})"></i><i class="who" aria-hidden="true">${w}</i><button class="save"></button></div>`).join(''); kinds.innerHTML = GIVE.map((g, i) => `<button data-kd="${i}">${g[0]}</button>`).join('');
let front = 0, giveOn = 0, giveMine = false; const kept = i => $$('.save', fan3)[i], keep1 = (i, on) => { const b = kept(i); b.classList.toggle('did', on); b.innerHTML = on ? `${TICK}<span>נשמר אצלי</span>` : `${PLUS}<span>שמירה אצלי</span>`; if (on && !still) { b.animate([{ scale: 1 }, { scale: 1.14 }, { scale: 1 }], { duration: 420, easing: 'ease-out' }); } };
const bring = i => { front = i; $$('.sh3', fan3).forEach((c, x) => { c.dataset.p = (x - i + 3) % 3; }); $$('button', kinds).forEach((b, x) => b.setAttribute('aria-pressed', x === i)); }; GIVE.forEach((_, i) => keep1(i, false)); bring(0);
kinds.addEventListener('click', e => { const b = e.target.closest('[data-kd]'); if (b) { giveMine = true; bring(+b.dataset.kd); } });
fan3.addEventListener('click', e => { giveMine = true; const c = e.target.closest('.sh3'); if (!c) return; const i = $$('.sh3', fan3).indexOf(c); if (i !== front) return bring(i); const b = e.target.closest('.save'); if (b) keep1(i, !b.classList.contains('did')); });
if (!still) { const go = () => { if (giveMine) return; if (!kept(front).classList.contains('did')) { keep1(front, true); giveOn = setTimeout(go, 1900); } else { const was = front; bring((front + 1) % 3); setTimeout(() => { if (!giveMine) keep1(was, false); }, 700); giveOn = setTimeout(go, 2300); } };
  new IntersectionObserver(e => { clearTimeout(giveOn); if (e[e.length - 1].isIntersecting) { giveMine = false; giveOn = setTimeout(go, 1800); } }, { threshold: .4 }).observe(fan3); }

/* fitted to the child: choose a child, and the big screen shows what suits that child. A real game, a board or a deck, never the same one */
const ART2 = {"contrast": "<svg viewBox=\"0 0 72 48\" aria-hidden=\"true\"><text x=\"54\" y=\"32\" font-size=\"24\" font-weight=\"700\" fill=\"#b4c3cd\" text-anchor=\"middle\" direction=\"rtl\">א</text><path d=\"M0 0h36v48H0Z\" fill=\"#fff\"/><path d=\"M36 0v48\" stroke=\"#000\" stroke-width=\"3\"/><text x=\"18\" y=\"33\" font-size=\"26\" font-weight=\"900\" fill=\"#000\" text-anchor=\"middle\" direction=\"rtl\">א</text></svg>", "big": "<svg viewBox=\"0 0 72 48\" aria-hidden=\"true\"><rect x=\"52\" y=\"18\" width=\"14\" height=\"12\" rx=\"4\" fill=\"#b9dd9d\"/><path d=\"M48 24h-5m2.500-3-3 3 3 3\" fill=\"none\" stroke=\"#7b919e\" stroke-width=\"2.200\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"6\" y=\"9\" width=\"32\" height=\"28\" rx=\"8\" fill=\"#58cc02\"/><path d=\"M10 38.500h24\" stroke=\"#46a302\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>", "scan": "<svg viewBox=\"0 0 72 48\" aria-hidden=\"true\"><g fill=\"#fff\" stroke=\"#b7c9d4\" stroke-width=\"2\"><rect x=\"6\" y=\"6\" width=\"15\" height=\"15\" rx=\"4\"/><rect x=\"51\" y=\"6\" width=\"15\" height=\"15\" rx=\"4\"/></g><rect x=\"28\" y=\"5\" width=\"17\" height=\"17\" rx=\"5\" fill=\"#fff\" stroke=\"#ff9600\" stroke-width=\"4\"/><path d=\"M20 42h32\" stroke=\"#22313b\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M25 38a11 8 0 0 1 22 0Z\" fill=\"#ff9600\"/></svg>", "font": "<svg viewBox=\"0 0 72 48\" aria-hidden=\"true\"><text x=\"36\" y=\"33\" font-size=\"26\" letter-spacing=\"3\" style=\"font-family:Arial,sans-serif!important\" font-weight=\"700\" fill=\"#22313b\" text-anchor=\"middle\" direction=\"rtl\">אבג</text></svg>", "voice": "<svg viewBox=\"0 0 72 48\" aria-hidden=\"true\"><circle cx=\"22\" cy=\"21\" r=\"13\" fill=\"#ffd9b8\" stroke=\"#e0a878\" stroke-width=\"2\"/><circle cx=\"18\" cy=\"18\" r=\"1.900\" fill=\"#22313b\"/><circle cx=\"27\" cy=\"18\" r=\"1.900\" fill=\"#22313b\"/><ellipse cx=\"23\" cy=\"26.500\" rx=\"4.200\" ry=\"3.400\" fill=\"#b3372f\"/><path d=\"M43 14a12 12 0 0 1 0 15M50 9a20 20 0 0 1 0 25\" fill=\"none\" stroke=\"#1686b5\" stroke-width=\"3.400\" stroke-linecap=\"round\"/><path d=\"M8 44a14 10 0 0 1 28 0Z\" fill=\"#58cc02\"/></svg>", "captions": "<svg viewBox=\"0 0 72 48\" aria-hidden=\"true\"><rect x=\"8\" y=\"5\" width=\"56\" height=\"38\" rx=\"8\" fill=\"#9fd8f5\"/><circle cx=\"36\" cy=\"17\" r=\"7\" fill=\"#fff\"/><path d=\"M33.500 18.500q2.500 2.500 5 0\" fill=\"none\" stroke=\"#22313b\" stroke-width=\"1.800\" stroke-linecap=\"round\"/><rect x=\"13\" y=\"29\" width=\"46\" height=\"10\" rx=\"4\" fill=\"#111\"/><path d=\"M18 34h10M32 34h7M43 34h11\" stroke=\"#fff\" stroke-width=\"2.600\" stroke-linecap=\"round\"/></svg>", "motion": "<svg viewBox=\"0 0 72 48\" aria-hidden=\"true\"><path d=\"m36 8 4.6 9.6 10.4 1.4-7.6 7.3 1.9 10.4L36 31.700l-9.300 5 1.900-10.400-7.600-7.300 10.400-1.400Z\" fill=\"#ffc83d\" stroke=\"#e5a91a\" stroke-width=\"2\" stroke-linejoin=\"round\"/><g><circle cx=\"55\" cy=\"35\" r=\"10\" fill=\"#22313b\"/><path d=\"M52 31v8M58 31v8\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/></g></svg>", "sounds": "<svg viewBox=\"0 0 72 48\" aria-hidden=\"true\"><path d=\"M27 33V13l22-5v20\" fill=\"none\" stroke=\"#1686b5\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27 19l22-5\" stroke=\"#1686b5\" stroke-width=\"4\"/><ellipse cx=\"21.500\" cy=\"34\" rx=\"6.500\" ry=\"5.200\" fill=\"#1cb0f6\"/><ellipse cx=\"43.500\" cy=\"29\" rx=\"6.500\" ry=\"5.200\" fill=\"#1cb0f6\"/><path d=\"M59 12v8M55 16h8\" stroke=\"#ffc83d\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>"};
const KIDS2 = [
  ['read', '👧🏽', 'עוד לא קוראת', 'משחק', 'מתאימה כל חיה לצל שלה. לא צריך לקרוא אף מילה.'],
  ['talk', '👦🏻', 'עוד לא מדבר', 'לוח', 'לוחץ על תמונה, והלוח אומר אותה בקול בשבילו.'],
  ['pace', '👧🏾', 'לומדת בקצב שלה', 'משחק', 'רק שתי תשובות על המסך. כשזה כבר קל, מוסיפים עוד.'],
  ['change', '👦🏼', 'קשה לו עם שינויים', 'מצגת', 'רואה מראש מה לא יהיה היום, ומה יהיה במקום.'],
  ['aim', '👧🏻', 'קשה לה לדייק', 'משחק', 'כפתור אחד גדול, ובכל נגיעה קורה משהו חדש.'],
  ['one', '👦🏾', 'משחק עם כפתור אחד', 'משחק', 'המסגרת עוברת לבד, והוא לוחץ כשהיא במקום הנכון.'],
  ['see', '👧🏼', 'קשה לה לראות', 'משחק', 'שומעת, ובוחרת מתמונות גדולות על רקע לבן.'],
  ['more', '👦🏽', 'מחפש אתגר', 'משחק', 'בונה מילים שלמות, גם כשיש אותיות מבלבלות.']
];
const fit = $('.fit'), axb = $('.axb'), axd = $('.axd'), say3 = $('.line3'); let axF = null, axUp = false, dkF = null, dkUp = false, axOn = false, axMine = false, axT = 0, axTap = 0, axK = '', axNear = false;
fit.innerHTML = KIDS2.map(f => `<button data-fit="${f[0]}" aria-pressed="false"><i>${f[1]}</i><b>${f[2]}</b></button>`).join('');
$('.calm4').innerHTML = [['a1', 'כמה תשובות', 'משתיים ועד שש על המסך', `<span class="six">${'<i></i>'.repeat(6)}</span>`], ['a2', 'איזו רמה', 'קל, בינוני או קשה', '<span class="lvl"><i></i><i></i><i></i></span>'], ['a3', 'אילו תמונות', 'מה שהילד אוהב, ומי שהוא מכיר', '<span class="pics"><i><u style="--c:#d7f2c4">⚽</u><s>כדורגל</s></i><i><u>👵🏻</u><s>סבתא</s><em><svg viewBox="0 0 24 24"><path d="M4 8h3.500L9 5.500h6L16.500 8H20v11H4Z"/><circle cx="12" cy="13" r="3.200"/></svg></em></i><i><u style="--c:#d9efff">🐶</u><s>כלב</s></i></span>'], ['a4', 'איך רואים ושומעים', 'ניגודיות, כתב גדול, הקראה וכתוביות', `<span class="four">${['contrast', 'font', 'voice', 'captions'].map(k => `<i>${ART2[k]}</i>`).join('')}</span>`]].map(([c, a, b, h]) => `<li class="${c}"><div aria-hidden="true">${h}</div><b>${a}</b><span>${b}</span></li>`).join('');
const frame2 = (src, title) => { const f = document.createElement('iframe'); f.title = title; f.setAttribute('allow', 'autoplay'); f.src = src; axd.append(f); return f; };
const toAx = m => axF && axF.contentWindow.postMessage({ ax: m }, '*'), toDk = m => dkF && dkF.contentWindow.postMessage({ deckIn: m }, '*');
const axSize = () => { const w = axd.clientWidth, W = w < 560 ? 820 : 1120; if (axF) { axF.style.width = W + 'px'; axF.style.height = W * .625 + 'px'; axF.style.transform = `scale(${w / W})`; } if (dkF) { dkF.style.height = '100%'; dkF.style.width = '111.111%'; dkF.style.left = '-5.555%'; } }; new ResizeObserver(axSize).observe(axd);
const axWake = () => { if (axF) return; axF = frame2('m/play.html', 'משחק לדוגמה'); axF.className = 'gm2'; dkF = frame2('m/deck.html', 'שקופית לדוגמה'); dkF.className = 'dk2'; axSize(); };
/* the board of the child who does not speak yet: the site's own symbols, and a press says the word */
const bd3 = $('.bd3'), W3 = DAY.b[3][1].filter(x => !['שמיכה', 'לספור', 'כדור לחיצה', 'נדנדה'].includes(x[0])), sent = $('.sent', bd3);
$('.g3', bd3).innerHTML = W3.map(([w, i], k) => `<button class="t3" data-i="${i}" style="--c:${TINT[[7, 4, 0, 5, 1, 8][k % 6]][0]}"><u style="${symAt(i)}"></u><b>${w}</b></button>`).join('');
const press3 = (b, aloud) => { const w = b.querySelector('b').textContent; sent.innerHTML = `<u style="${symAt(+b.dataset.i)}"></u><b>${w}</b>`; $$('.t3', bd3).forEach(x => x.classList.toggle('on', x === b)); if (aloud) speak(w); if (!still) { sent.animate([{ scale: .8, opacity: 0 }, { scale: 1.05, opacity: 1, offset: .6 }, { scale: 1, opacity: 1 }], { duration: 380, easing: 'ease-out' }); b.animate([{ scale: 1 }, { scale: .93 }, { scale: 1 }], 260); } };
bd3.addEventListener('click', e => { const b = e.target.closest('.t3'); if (b) { byMe(); press3(b, true); } });
const byMe = () => { if (!axMine) { axMine = true; clearTimeout(axT); axb.classList.add('used'); } clearTimeout(axTap); };
const kind2 = k => k === 'talk' ? 'board' : k === 'change' ? 'deck' : 'game';
/* what is out of sight sleeps: only the frame that is on the screen is awake */
const awake = () => { const k = kind2(axK); if (axF) axF.style.display = axNear && (!axUp || k === 'game') ? '' : 'none'; if (dkF) dkF.style.display = axNear && (!dkUp || k === 'deck') ? '' : 'none'; };
const child = k => { const was = kind2(axK), now = kind2(k), b = $(`[data-fit=${k}]`, fit); axK = k; const f = KIDS2.find(x => x[0] === k); $$('button', fit).forEach(x => x.setAttribute('aria-pressed', x === b));
  say3.innerHTML = `<b>${f[3]}.</b> ${f[4]}`; $('.axb em').textContent = { 'משחק': 'זה משחק אמיתי, שחקו בו', 'לוח': 'זה לוח אמיתי, לחצו על תמונה', 'מצגת': 'זו שקופית אמיתית מהאתר' }[f[3]]; if (!still) say3.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 360, easing: 'ease-out' });
  if (innerWidth <= 1000) fit.scrollTo({ left: b.offsetLeft - (fit.clientWidth - b.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' });
  axd.dataset.k = now; awake(); clearTimeout(axTap); hush(); if (was !== 'game' || now !== 'game') toAx({ hush: 1 });
  if (was !== now && !still) { const e = { game: axF, deck: dkF, board: bd3 }[now]; e && e.animate([{ opacity: 0, scale: now === 'game' ? 1 : 1.03 }, { opacity: 1, scale: 1 }], { duration: 420, easing: 'ease-out' }); }
  if (now === 'game' && axUp) { const r = axd.getBoundingClientRect(), q = b.getBoundingClientRect(); toAx({ kid: k, slow: axMine, rest: !axOn, ...(was === 'game' ? { x: Math.max(.02, Math.min(.98, (q.left + q.width / 2 - r.left) / r.width)) } : {}) }); if (k === 'aim') axTap = setTimeout(() => toAx({ tap: 1 }), 1500); }
  if (now === 'deck' && dkUp) toDk({ show: 1, deck: 4 });
  if (now === 'board') { sent.innerHTML = '<em>לוחצים על תמונה</em>'; $$('.t3', bd3).forEach(x => x.classList.remove('on')); axTap = setTimeout(() => press3($$('.t3', bd3)[3], false), 1500); } };
fit.addEventListener('click', e => { const b = e.target.closest('[data-fit]'); if (!b) return; byMe(); axWake(); child(b.dataset.fit); });
addEventListener('message', e => { if (!axF || !e.data) return;
  if (e.source === axF.contentWindow) { const l = e.data.lab, m = e.data.axs; if (l && l.ready) toAx({}); if (l && l.wheel) roll(l.wheel, l.x); if (m && m.on) { axUp = true; axF.classList.add('up'); axd.classList.add('done'); awake(); if (kind2(axK) === 'game') toAx({ kid: axK, rest: !axOn }); } if (m && m.touch) byMe(); }
  if (e.source === dkF.contentWindow) { const m = e.data.deck; if (!m) return; if (m.ready) { dkUp = true; toDk({ show: 1, deck: 4 }); setTimeout(() => { dkF.classList.add('up'); awake(); }, 500); } if (m.touch) byMe(); if (m.wheel != null) roll(m.wheel, 0); } });
/* by itself it goes from child to child, until someone presses */
const axTour = () => { if (axMine || !axOn) return; const i = KIDS2.findIndex(x => x[0] === axK); child(KIDS2[(i + 1) % KIDS2.length][0]); axT = setTimeout(axTour, axK === 'one' ? 7400 : 5600); };
child('read');
new IntersectionObserver(e => { axNear = e[e.length - 1].isIntersecting; if (axNear) axWake(); awake(); }, { rootMargin: '250px' }).observe(axd);
new IntersectionObserver(e => { const on = e[e.length - 1].isIntersecting; if (on === axOn) return; axOn = on; clearTimeout(axT); if (!on) { clearTimeout(axTap); toAx({ hush: 1, scan: false }); return; } if (axK === 'one') toAx({ scan: true }); if (!axMine && !still) axT = setTimeout(axTour, 4200); }, { threshold: .35 }).observe(axd);

/* what is out of sight stands still: every drawing that moves by itself is paused until its area comes back */
const eyes = new IntersectionObserver(e => e.forEach(x => x.target.classList.toggle('away', !x.isIntersecting)), { rootMargin: '80px' }); $$('main>section').forEach(s => eyes.observe(s));
/* the ring on the timer card is redrawn eight times a second and not at every frame. It turns so slowly that the eye sees no difference */
const top1 = $('.first'); new IntersectionObserver(e => { top1.classList.toggle('peek', e[e.length - 1].intersectionRatio < .22); }, { threshold: [0, .1, .22, .3] }).observe(top1);
if (!still) setInterval(() => { if (document.hidden || top1.matches('.away,.peek')) return; const r = $('.clk', top1), h = $('.hand', top1), a = h && h.getAnimations()[0]; if (r && a && a.currentTime !== null) r.style.strokeDashoffset = (-100 * (a.currentTime % 48000) / 48000).toFixed(2); }, 125);

/* the area signs on the seams, and the name of the area in the bar at the top */
$$('.sg').forEach(s => { const a = GB.SIGN && GB.SIGN[s.dataset.k]; s.innerHTML = `<svg class="i" viewBox="0 0 24 24"><path d="${a}"/></svg>`; });
const ZONE = { games: ['משחקים', '#ff5a4f'], boards: ['לוחות תקשורת', '#46a302'], slides: ['מצגות', '#8a43dd'], timer: ['טיימר וקהילה', '#c77400'], looks: ['נגישות', '#d9468d'] }, hereEl = $('.here'), marksAt = $$('[data-area]').filter(e => ZONE[e.dataset.area]);
let zone = null; const where = () => { const y = innerHeight * .45; let z = ''; for (const m of marksAt) if (m.getBoundingClientRect().top < y) z = m.dataset.area; if (z === zone) return; zone = z; if (!z) { hereEl.className = 'here'; return; } hereEl.className = 'here on'; hereEl.style.setProperty('--c', ZONE[z][1]); hereEl.innerHTML = `<b>${ZONE[z][0]}</b>`; };
addEventListener('scroll', where, { passive: true }); where();

/* A mouse wheel moves the page in steps; here every step is glided. A touchpad, a finger and the keyboard are already smooth and stay as they are */
let aim = 0, posY = 0, gliding = 0, tick0 = 0;
const maxY = () => document.documentElement.scrollHeight - innerHeight;
const go1 = t => { const dt = Math.min(.05, (t - tick0) / 1000); tick0 = t; if (Math.abs(scrollY - posY) > 3) { gliding = 0; return; } posY += (aim - posY) * (1 - Math.exp(-dt / .1)); if (Math.abs(aim - posY) < .5) { posY = aim; gliding = 0; } scrollTo({ top: posY, behavior: 'instant' }); posY = Math.abs(posY - scrollY) < 2 ? posY : scrollY; if (gliding) gliding = requestAnimationFrame(go1); };
function roll(d, x) { if (still || x || Math.abs(d) < 50) { if (gliding) { aim = Math.max(0, Math.min(maxY(), aim + d)); return; } scrollBy({ top: d, behavior: 'instant' }); return; } if (!gliding) { aim = posY = scrollY; tick0 = performance.now(); gliding = requestAnimationFrame(go1); } aim = Math.max(0, Math.min(maxY(), aim + d)); }
const inner = (e, d) => { for (; e && e !== document.body && e.nodeType === 1; e = e.parentElement) if (e.scrollHeight > e.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(e).overflowY)) return true; return false; };
if (!still) addEventListener('wheel', e => { if (e.ctrlKey || e.shiftKey || e.defaultPrevented || e.deltaX) return; const d = e.deltaMode === 1 ? e.deltaY * 36 : e.deltaMode === 2 ? e.deltaY * innerHeight * .9 : e.deltaY; if (Math.abs(d) < 50 || inner(e.target)) return; e.preventDefault(); roll(d); }, { passive: false });
['pointerdown', 'keydown', 'touchstart'].forEach(k => addEventListener(k, () => { gliding && cancelAnimationFrame(gliding); gliding = 0; }, { passive: true }));
/* everything further down is fetched quietly, in the order it is met, once the first screen is up. A few at a time, so scrolling stays free */
{ const calm1 = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 200)), keep = []; let moved = 0, off; const begun = new Promise(r => { off = r; }); addEventListener('scroll', () => { moved = performance.now(); off(); }, { passive: true });
  /* a live game or presentation is a heavy page of its own, and opening one is felt in the movement of the first screen. So they open after somebody began to go down the page, in a moment of rest, one at a time. near() still opens one that is reached earlier */
  let line = begun; const rest = f => line = line.then(async () => { do await new Promise(r => setTimeout(r, 300)); while (performance.now() - moved < 900); f(); await new Promise(r => setTimeout(r, 900)); });
  const img = u => new Promise(r => { const i = new Image(); keep.push(i); i.decoding = 'async'; i.fetchPriority = 'low'; i.onload = i.onerror = r; i.src = u; });
  const jobs = [...['wagons', 'cargo', 'grounds', 'grounds2', 'day', 'ink', 'symbols'].map(n => () => img(`m/${n}.webp`)), ...GAMES.map(g => () => img(`m/p-${g[0]}.webp`)), async () => { rest(() => { wake(); new IntersectionObserver(e => { eng.style.display = !real || e[e.length - 1].isIntersecting ? '' : 'none'; }, { rootMargin: '500px' }).observe(glass); }); },
    ...['deck0', 'decks', 'pale'].map(n => () => img(`m/${n}.webp`)), async () => { rest(deckWake); }, () => img('board.jpg'), () => img('m/b37.webp'), () => img('m/ax0.webp'), async () => { rest(axWake); }];
  /* the recordings (5.5MB) come only when their part of the page is near, or when something is pressed */
near($('.talk'), on => { if (on) { vIndex(); vPack('b'); } }); near($('.lesson'), on => { if (on) { vIndex(); vPack('d'); } }); near($('.looks'), on => { if (on) { vIndex(); vPack('b'); vPack('g'); vPack('d'); } }); near(lab, on => { if (on) { vIndex(); vPack('g'); } });
  const work = async () => { while (jobs.length) { const f = jobs.shift(); await new Promise(r => calm1(r)); try { await f(); } catch {} } };
  const go = () => setTimeout(() => { for (let n = 0; n < 3; n++) work(); }, 500); if (document.readyState === 'complete') go(); else addEventListener('load', go); }

/* the end of the page: the train comes over the bridge of the logo and stops, and every wagon is a way in */
{ const ride = $('.eride'), end = $('.endb');
  ride.innerHTML = loco(0) + GB.AREAS.slice(0, 5).map(a => `<button class="ecar" data-open="${a.k}" style="--c:${a.d};--e:${a.e}"><span class="ebox"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${GB.SIGN[a.k]}"/></svg><b>${a.n}</b></span><span class="ax" aria-hidden="true">${wheel}${wheel}</span></button>`).join('');
  /* the hanging bridge: half its width, the towers, how high they stand, how low the cable hangs, the strings, thickness. The deck and the water are plain CSS, so they reach the edges of any screen */
  const hang = (name, C, T, up, dip, step, k) => { const R = up + 24, B = 124, y = x => { const a = Math.abs(x); return a <= T ? R - dip - (up - 10 - dip) * (a / T) ** 2 : R - (up - 10) * (1 - ((a - T) / (C - T)) ** .9); };
    let s = '', p = ''; for (let x = -Math.floor(C / step) * step; x <= C; x += step) if (Math.abs(Math.abs(x) - T) > 16 * k) s += `M${x} ${y(x).toFixed(1)}V${R}`; for (let x = -C; x <= C; x += 5) p += `${p ? 'L' : 'M'}${x} ${y(x).toFixed(1)}`;
    const tw = x => `<path d="M${x - 15 * k} ${R + B}L${x - 9 * k} ${R - up}h${18 * k}L${x + 15 * k} ${R + B}Z" fill="#fff"/><path d="M${x + 3 * k} ${R - up}h${6 * k}L${x + 15 * k} ${R + B}h${-9 * k}Z" fill="#d9d2f1"/><circle cx="${x}" cy="${R - up - 4 * k}" r="${13 * k}" fill="#ffd23c"/><path d="M${x + 3 * k} ${R - up - 16.700 * k}a${13 * k} ${13 * k} 0 0 1 0 ${25.400 * k}a${17 * k} ${17 * k} 0 0 0 0 ${-25.400 * k}Z" fill="#f0b400"/>`;
    return `<svg class="hang ${name}" viewBox="${-C} 0 ${2 * C} ${R + B}" style="--w:${2 * C};--h:${R + B}" aria-hidden="true"><path d="${s}" stroke="#cfc7ec" stroke-width="${2.500 * k}"/><g fill="none"><path d="${p}" stroke="#c3b9e6" stroke-width="${4 * k}" transform="translate(0 ${4 * k})"/><path d="${p}" stroke="#fff" stroke-width="${8 * k}"/></g>${tw(-T)}${tw(T)}</svg>`; };
  $('.eway').insertAdjacentHTML('afterbegin', hang('wide', 900, 590, 262, 150, 40, 1) + hang('slim', 250, 158, 150, 44, 15, .7));
  if (!still) { end.classList.add('far'); const io = new IntersectionObserver(e => { if (!e[e.length - 1].isIntersecting) return; io.disconnect(); end.classList.replace('far', 'come'); }, { threshold: .35 }); io.observe($('.eway')); ride.addEventListener('focusin', () => end.classList.replace('far', 'here')); }
}
GB.GAMES = GAMES;
}
