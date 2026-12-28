/* The drawn stories: a scene with people who can be moved, things, and words (window.PUP). Used by the slides (scenes.js, deck.html) and by the screen that makes a story (app/maker.js).
   A scene is plain data: {bg, o:[...]} in a picture of 1200 on 750. What is later in the list is in front.
     a person  {id,k:'kid', x,y (between the feet), s, r, v:'f'|'b'|'r'|'l' (front, back, right, left), look:{z (c child, a adult, o grandparent, b baby),s,h,hs,t,ts,b,bt,sh,ls,x:[],ph}, face:{e,m,b,x}, g:[across,down] where the eyes look, p:{la,ra,ll,rl,h,b,hip}, k1 the ready pose, mv what keeps moving, tk talking}
     a thing   {id,k:'obj', n:key in PUPA.T, x,y,s,r,f, in:{f:person,h:'r'|'l'} when a hand holds it}
     a picture {id,k:'pic', v, x,y,s,r,f}          words {id,k:'say', t, st:'say'|'think'|'shout'|'text', x,y,s, to:person or tx,ty}
   An arm or a leg is [turn at the shoulder, turn at the elbow]; 0 hangs down, and the numbers turn clockwise. A leg has a third number: how long the thigh looks (sitting, seen from the front).
   Every joint is a <g data-j> whose place is one CSS transform, so a change between two pages is a smooth movement of the same drawing (PUP.go). */
(function () {
  'use strict';
  var A = function () { return window.PUPA || { P: {}, T: {}, G: [] }; };
  var f1 = function (n) { return Math.round(n * 10) / 10; }, clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); }, RAD = Math.PI / 180;
  var mix = function (c, k) { var n = parseInt(c.slice(1), 16), t = k < 0 ? 0 : 255, p = Math.abs(k), q = function (s) { return Math.round(((n >> s) & 255) * (1 - p) + t * p); }; return '#' + [16, 8, 0].map(function (s) { return ('0' + q(s).toString(16)).slice(-2); }).join(''); };
  var el = function (x, y, rx, ry, c, e) { return '<ellipse cx="' + f1(x) + '" cy="' + f1(y) + '" rx="' + f1(rx) + '" ry="' + f1(ry) + '" fill="' + c + '" ' + (e || '') + '/>'; };
  var rc = function (x, y, w, h, r, c, e) { return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + r + '" fill="' + c + '" ' + (e || '') + '/>'; };
  var p = function (d, c, e) { return '<path d="' + d + '" fill="' + c + '" ' + (e || '') + '/>'; };
  var ln = function (d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || '') + '/>'; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var hex = function (c, d) { return /^#[0-9a-f]{6}$/i.test(c || '') ? c : d; };
  var EYE = '#2c2320';

  /* ---------- measures: thigh, shin, body, width, head, upper arm, lower arm ---------- */
  var DIM = { c: { th: 44, sn: 48, H: 88, w: 76, hd: 1, a: 41, b: 41, aw: 24, lw: 28 }, a: { th: 63, sn: 69, H: 106, w: 88, hd: .87, a: 52, b: 51, aw: 27, lw: 32 }, o: { th: 58, sn: 63, H: 102, w: 88, hd: .88, a: 50, b: 50, aw: 27, lw: 32 }, b: { th: 20, sn: 24, H: 60, w: 62, hd: .94, a: 27, b: 27, aw: 21, lw: 25 } };
  var dim = function (f) { return DIM[(f.look || {}).z] || DIM.c; }, legL = function (d) { return d.th + d.sn; };
  var shoulder = function (f, side) { var d = dim(f), v = f.v; return v == 'r' || v == 'l' ? [0, -d.H + 21] : [side * (d.w / 2 - 11), -d.H + 21]; }, hip = function (f, side) { return f.v == 'r' || f.v == 'l' ? [0, 0] : [side * (dim(f).z == 'b' ? 13 : 17), 0]; };
  /* mi = the same person in a mirror, so that a movement of the right hand is also of the left */
  var side1 = function (f) { return (f.v == 'l') != !!f.mi ? -1 : 1; };
  var isSide = function (f) { return f.v == 'r' || f.v == 'l'; };

  /* ---------- a limb that reaches a point. x, y are measured from the shoulder or the hip ---------- */
  var solve = function (f, part, x, y) {
    var d = dim(f), arm = part.charAt(1) == 'a', L1 = arm ? d.a : d.th, L2 = arm ? d.b : d.sn, sd = part.charAt(0) == 'r' ? 1 : -1, D = clamp(Math.hypot(x, y), Math.abs(L1 - L2) + 3, L1 + L2 - .3), base = Math.atan2(-x, y);
    var A1 = Math.acos(clamp((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1)), K = Math.PI - Math.acos(clamp((L1 * L1 + L2 * L2 - D * D) / (2 * L1 * L2), -1, 1));
    var two = [[base + A1, -K], [base - A1, K]], want = isSide(f) ? (arm ? -1 : 1) : sd, ex = function (o) { return -Math.sin(o[0]) * want; }, o = arm && isSide(f) ? two[0] /* from the side an elbow bends only forward */ : ex(two[0]) >= ex(two[1]) ? two[0] : two[1], a = o[0] / RAD, b = o[1] / RAD, lo = !arm ? -180 : isSide(f) || sd > 0 ? -270 : -90;
    while (a > lo + 360) a -= 360; while (a <= lo) a += 360;
    return [f1(a), f1(b)];
  };

  /* ---------- the head: 0,0 is its middle, about 90 wide ---------- */
  /* the hair from the side covers the whole back of the head, down to the neck, and goes round the ear */
  var back = function (H, front, crown) { return p('M-46 4' + (crown || 'C-55-62 34-68 43-16') + front + 'C-14-10-22-6-22 8-21 20-20 30-26 38-38 33-47 20-46 4Z', H); };
  var HAIR = {
    short: { f: function (H) { return ['', p('M-46-4C-50-58 50-60 46-4 40-22 30-26 6-26-18-26-38-24-46-4Z', H)]; }, s: function (H) { return ['', back(H, 'C28-28 14-27 8-20 5-12 5-2 2 7-3 5-3-4-7-7')]; } },
    mop: { f: function (H) { return ['', p('M-48 2C-56-62 56-62 48 2 42-10 38-18 32-24 26-14 16-18 10-26 2-16-8-16-14-26-22-14-40-12-48 2Z', H)]; }, s: function (H) { return ['', back(H, 'C38-20 32-24 27-28 20-16 12-16 4-22 6-12 6 2 2 10-4 6-3-4-7-7', 'C-58-66 38-70 46-14')]; } },
    spike: { f: function (H) { return ['', p('M-46 0C-54-26-48-42-40-46L-38-58-26-52-20-66-8-56 2-68 12-56 24-66 28-52 40-56 40-44C50-38 52-22 46 0 42-18 34-26 20-24L10-32 2-24-10-32-18-24C-34-26-42-18-46 0Z', H)]; }, s: function (H) { return ['', p('M-46 4C-54-10-54-30-46-40L-46-54-34-50-28-64-16-56-6-68 4-56 18-64 22-52 36-52 36-42 44-18C34-28 18-28 8-20 5-12 5-2 2 7-3 5-3-4-7-7-14-10-22-6-22 8-21 20-20 30-26 38-38 33-47 20-46 4Z', H)]; } },
    curl: { f: function (H) { return [[[-44, 4, 22], [44, 4, 22], [-38, 30, 19], [38, 30, 19], [-34, -26, 24], [34, -26, 24]].map(function (a) { return el(a[0], a[1], a[2], a[2], H); }).join(''), el(-20, -38, 23, 20, H) + el(8, -42, 25, 20, H) + el(28, -32, 18, 17, H) + el(-36, -24, 14, 15, H)]; }, s: function (H) { return [[[-40, -22, 24], [-48, 6, 23], [-42, 34, 21], [-22, 42, 15]].map(function (a) { return el(a[0], a[1], a[2], a[2], H); }).join(''), back(H, 'C32-24 14-24 4-14 2-8-2-6-5-7') + el(-16, -38, 26, 20, H) + el(12, -40, 24, 18, H) + el(30, -30, 13, 12, H) + el(-32, 16, 13, 16, H) + el(-28, 34, 11, 10, H)]; } },
    afro: { f: function (H) { return [el(0, -18, 58, 50, H), p('M-46-2C-44-34-24-36 0-36S44-34 46-2C54-60 20-70 0-70S-54-60-46-2Z', H)]; }, s: function (H) { return [el(-14, -20, 54, 50, H) + el(-32, 8, 28, 30, H), back(H, 'C28-28 14-27 8-20 5-12 5-2 2 7-3 5-3-4-7-7', 'C-60-74 38-74 43-18')]; } },
    bob: { f: function (H) { return [p('M-50 0C-60-64 60-64 50 0 56 22 54 36 46 46 36 40 36 24 34 8H-34C-36 24-36 40-46 46-54 36-56 22-50 0Z', H), p('M-47 6C-52-64 52-64 47 6 42-8 40-20 34-24H-34C-40-20-42-8-47 6Z', H)]; }, s: function (H) { return ['', p('M43-16C34-68-58-66-52 10-52 28-54 38-50 46-36 54-14 52-2 44 0 24-10 2-3-18 8-26 28-28 43-16Z', H)]; } },
    long: { f: function (H) { return [p('M-48-10C-54-62 54-62 48-10 58 24 58 54 44 70 34 60 38 30 34 10H-34C-38 30-34 60-44 70-58 54-58 24-48-10Z', H), p('M-46-2C-50-62 50-62 46-2 38-22 14-30-4-34-16-22-36-16-46-2Z', H)]; }, s: function (H) { return ['', p('M43-16C34-68-58-66-52 14L-54 62Q-30 70-6 60C0 40-14 6-4-18 6-26 26-32 43-16Z', H)]; } },
    pony: { f: function (H) { return [p('M30-30C76-44 82 6 62 40 58 14 48-4 30-10Z', H), p('M-46 0C-52-58 52-60 46 0 40-16 26-30-8-32-20-22-40-18-46 0Z', H) + el(36, -30, 7, 7, '#ff5f8f')]; }, s: function (H) { return [p('M-34-24C-86-34-92 14-70 46-64 20-54 6-34 4Z', H), back(H, 'C26-32 12-24 4-14 1-9-2-6-6-7') + el(-45, -14, 7, 9, '#ff5f8f')]; } },
    pig: { f: function (H) { return [el(-56, -16, 21, 24, H) + el(56, -16, 21, 24, H) + el(-41, -24, 7, 7, '#1cb0f6') + el(41, -24, 7, 7, '#1cb0f6'), p('M-46 0C-52-62 52-62 46 0 40-18 24-28 0-34-24-28-40-18-46 0Z', H)]; }, s: function (H) { return [el(-50, -22, 22, 24, H), back(H, 'C26-32 12-24 4-14 1-9-2-6-6-7') + el(-41, -20, 7, 8, '#1cb0f6')]; } },
    braid: { f: function (H) { var b = function (x) { return el(x, 26, 11, 13, H) + el(x * 1.04, 45, 10, 12, H) + el(x * 1.04, 62, 9, 11, H) + el(x * 1.04, 74, 6, 5, '#ffc12e') + el(x * 1.04, 83, 6, 8, H); }; return [b(-46) + b(46), p('M-47 12C-54-66 54-66 47 12 42-14 26-28 0-34-26-28-42-14-47 12Z', H)]; }, s: function (H) { return [el(-34, 26, 11, 13, H) + el(-36, 45, 10, 12, H) + el(-36, 62, 9, 11, H) + el(-36, 74, 6, 5, '#ffc12e') + el(-36, 83, 6, 8, H), back(H, 'C26-32 12-24 4-14 1-9-2-6-6-7')]; } },
    bun: { f: function (H) { return [el(0, -56, 24, 20, H), p('M-46-2C-50-61 50-61 46-2 34-26 14-30 0-30S-34-26-46-2Z', H)]; }, s: function (H) { return [el(-44, -36, 21, 19, H), back(H, 'C26-32 12-24 4-14 1-9-2-6-6-7')]; } },
    bald: { f: function () { return ['', '']; }, s: function () { return ['', '']; } }
  };
  var HAIRS = [['short', 'קצר'], ['mop', 'פוני'], ['spike', 'קוצים'], ['curl', 'תלתלים'], ['afro', 'אפרו'], ['bob', 'קארה'], ['long', 'ארוך'], ['pony', 'קוקו'], ['pig', 'שני קוקואים'], ['braid', 'צמות'], ['bun', 'גולגול'], ['bald', 'בלי שיער']];
  /* one eye at x,y */
  var EYES = {
    open: function (x, y) { return el(x, y, 5.4, 6.6, EYE) + el(x + 1.5, y - 2.4, 1.8, 1.8, '#fff'); }, wide: function (x, y) { return el(x, y, 9.5, 11, '#fff') + el(x, y, 5, 6.2, EYE) + el(x + 1.5, y - 2.2, 1.8, 1.8, '#fff'); },
    joy: function (x, y) { return ln('M' + f1(x - 8) + ' ' + f1(y + 3) + 'q8-10 16 0', EYE, 4.5); }, rest: function (x, y) { return ln('M' + f1(x - 7) + ' ' + f1(y) + 'q7 6 14 0', EYE, 4); },
    half: function (x, y) { return p('M' + f1(x - 6.5) + ' ' + f1(y - 1) + 'h13a6.5 7 0 0 1-13 0Z', EYE) + ln('M' + f1(x - 9) + ' ' + f1(y - 1.5) + 'h18', EYE, 3.5); }, tight: function (x, y, i) { return ln(i ? 'M' + f1(x + 6) + ' ' + f1(y - 6) + 'l-11 6 11 6' : 'M' + f1(x - 6) + ' ' + f1(y - 6) + 'l11 6-11 6', EYE, 4); },
    love: function (x, y) { return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ')">' + p('M0 10C-15 0-13-11-5.5-11-2 -11 0-8.500 0-7 0-8.500 2-11 5.500-11 13-11 15 0 0 10Z', '#ff4d6d') + '</g>'; }
  };
  EYES.wink = function (x, y, i) { return i ? EYES.joy(x, y) : EYES.open(x, y); };
  /* the colours of a mouth go by the skin, so that it is seen on every one: l a line, p the lips, i inside */
  var light = function (c) { return parseInt(c.slice(1, 3), 16) + parseInt(c.slice(3, 5), 16) + parseInt(c.slice(5, 7), 16); };
  /* hair that is almost the colour of the skin is drawn darker, or the face is lost in it */
  var hairOf = function (l) { var S = hex(l.s, '#f0c096'), H = hex(l.h, '#54311e'); return Math.abs(light(H) - light(S)) < 60 ? mix(H, -.5) : H; };
  var lips = function (S) { var n = light(S); return n >= 420 ? { l: '#a2543c', p: '#c9655b', i: '#8a2c30' } : n > 230 ? { l: '#54241a', p: '#c0776a', i: '#701f27' } : { l: '#cf8a76', p: '#b9695d', i: '#330b10', o: 1 }; };
  var tone = function (S, c, t) { var a = parseInt(S.slice(1), 16), b = parseInt(c.slice(1), 16); return '#' + [16, 8, 0].map(function (k) { return ('0' + Math.round((a >> k & 255) * (1 - t) + (b >> k & 255) * t).toString(16)).slice(-2); }).join(''); };
  /* the shapes and the colours of the face are those of the ready drawings (tools/scenes/kit.js): change both together. Only on the darkest skin an open mouth has a line round it */
  var TEETH = '#fff', TONGUE = '#ef8079', lip = function (C) { return C.o ? 'stroke="' + C.p + '" stroke-width="2.400" stroke-linejoin="round"' : ''; };
  /* the mouth from the front, its middle at 0,20 */
  var MOUTH = {
    happy: function (C) { return p('M-13 16.500Q0 20 13 16.500Q11 33 0 33T-13 16.500Z', C.i, lip(C)) + el(0, 29.500, 5.500, 2.800, TONGUE) + p('M-11.500 17.300Q0 20.200 11.500 17.300L10.500 20.800Q0 23.600-10.500 20.800Z', TEETH); }, smile: function (C) { return ln('M-10 20Q0 28 10 20', C.l, 4); },
    laugh: function (C) { return p('M-16 13H16Q14 36 0 36T-16 13Z', C.i) + p('M-15.500 13H15.500L14.500 18Q0 21-14.500 18Z', TEETH) + p('M-9.500 32Q0 24 9.500 32 6 36 0 36T-9.500 32Z', TONGUE) + p('M-16 13H16Q14 36 0 36T-16 13Z', 'none', lip(C)); },
    flat: function (C) { return ln('M-9 22H9', C.l, 4); }, sad: function (C) { return ln('M-10 27Q0 18 10 27', C.l, 4); }, cry: function (C) { return p('M-13 30Q-9 17 0 17T13 30Q0 25-13 30Z', C.i, lip(C)); },
    wow: function (C) { return el(0, 24, 7, 9, C.i, lip(C)) + el(0, 29.400, 4, 2.600, TONGUE); }, open: function (C) { return el(0, 23, 13, 11, C.i) + p('M-10 16Q0 9.500 10 16 0 20-10 16Z', TEETH) + el(0, 23, 13, 11, 'none', lip(C)); },
    grit: function (C) { return rc(-14, 15, 28, 13, 6, TEETH) + ln('M-6 15.500V27.500M0 15.500V27.500M6 15.500V27.500M-13 21.500H13', '#c9b3ab', 1.6) + rc(-14, 15, 28, 13, 6, 'none', 'stroke="' + C.p + '" stroke-width="3"'); }, wave: function (C) { return ln('M-12 23q4-5 8 0t8 0 8 0', C.l, 4); }, side: function (C) { return ln('M-7 23Q4 25 10 18', C.l, 4); },
    tongue: function (C) { return p('M-13 17Q0 21 13 17Q8 28 0 28T-13 17Z', C.i, lip(C)) + p('M-2 24h12v7a6 6 0 0 1-12 0Z', '#ff7a8a') + ln('M4 25v5', '#e65a6d', 1.8); }, kiss: function (C) { return p('M0 17.500Q-3 14.500-6 17.500-8 20-5.500 22-8 25-5 27 0 30 5 27 8 25 5.500 22 8 20 6 17.500 3 14.500 0 17.500Z', C.p) + ln('M-4.500 22H4.500', C.i, 1.8); }
  };
  /* from the side the mouth opens at the edge of the face (a circle of 44), and never goes out of it */
  var SMOUTH = {
    happy: function (C) { return p('M19 17Q29 20.500 39.500 15.500 39.500 24 34 28 21 31 19 17Z', C.i, lip(C)) + el(29.500, 26.600, 4, 2, TONGUE) + p('M20.300 18Q29 21 39 16.800L37.500 20.200Q29 23.600 21.600 21.600Z', TEETH); }, smile: function (C) { return ln('M23 20Q29 27 36.500 22', C.l, 3.8); },
    laugh: function (C) { return p('M18 14.500H38.500Q39.500 24 31 30.500 20 31 18 14.500Z', C.i) + p('M18 14.500H38.500L38.300 18.500Q29 21 19 19Z', TEETH) + p('M24.500 28Q30 23 35 26.500L31 31Q27 31 24.500 28Z', TONGUE) + p('M18 14.500H38.500Q39.500 24 31 30.500 20 31 18 14.500Z', 'none', lip(C)); },
    flat: function (C) { return ln('M23 22H36.500', C.l, 3.8); }, sad: function (C) { return ln('M23 27Q28 19.500 36.500 21.500', C.l, 3.8); }, cry: function (C) { return p('M21 29Q25 17.500 38.500 20A44 44 0 0 1 33.500 28Q27 25 21 29Z', C.i, lip(C)); },
    wow: function (C) { return el(31, 22, 5, 7.500, C.i, lip(C)) + el(31, 26.400, 2.900, 2, TONGUE); }, open: function (C) { return p('M21 17Q30 13.500 40.500 16A44 44 0 0 1 33 28.500Q22 31 21 17Z', C.i) + p('M22 17Q30 13.500 40 16.200L39 19Q30 20.500 22 17Z', TEETH) + p('M21 17Q30 13.500 40.500 16A44 44 0 0 1 33 28.500Q22 31 21 17Z', 'none', lip(C)); },
    grit: function (C) { var d = 'M24 15.500H40.500A44 44 0 0 1 35.500 27H24Q19 27 19 21.200T24 15.500Z'; return p(d, TEETH) + ln('M25 16V26.500M31 16V26.500M20 21.300H38', '#c9b3ab', 1.6) + p(d, 'none', 'stroke="' + C.p + '" stroke-width="2.800" stroke-linejoin="round"'); },
    wave: function (C) { return ln('M21 23q2.700-4.500 5.400 0t5.400 0 4.600-1', C.l, 3.8); }, side: function (C) { return ln('M23 23.500Q32 24.500 36.500 18.500', C.l, 3.8); },
    tongue: function (C) { return p('M21 18Q30 21 40 17.500A44 44 0 0 1 34.500 27Q24 28 21 18Z', C.i, lip(C)) + p('M31 22.500Q38 20.500 43.500 25 47 30 42.500 32.500 38 33.500 34.500 28.500Z', '#ff7a8a') + ln('M35 24.500Q39 25 41 28', '#e65a6d', 1.8); }, kiss: function (C) { return p('M30 22Q32 15 38.500 16 44.500 17.500 41.500 21.800 44.500 26.500 38 28 32 28.500 30 22Z', C.p) + ln('M32.500 22H40.500', C.i, 1.8); }
  };
  var BROWS = {
    none: function () { return ''; }, up: function (H) { return ln('M-25-17q7-7 14-4M11-21q8-2 14 4', H, 4); }, sad: function (H) { return ln('M-26-11q6-7 14-8M12-19q8 1 14 8', H, 4); }, mad: function (H) { return ln('M-28-19l17 7M28-19l-17 7', H, 5); }, calm: function (H) { return ln('M-25-15q7-4 14-1M11-16q7-3 14 1', H, 4); }, one: function (H) { return ln('M-25-13q7-3 14 0M11-20q8-5 15 1', H, 4); }
  };
  /* from the side the nose is on the right: anger goes down to it, sadness goes up to it */
  var SBROW = {
    none: function () { return ''; }, up: function (H) { return ln('M17-16Q24-22 32-17', H, 4); }, sad: function (H) { return ln('M16-12.500Q23-18 32-18.500', H, 4); }, mad: function (H) { return ln('M15-18.500L32-12', H, 4.6); }, calm: function (H) { return ln('M17-14Q24-18 32-15', H, 4); }, one: function (H) { return ln('M17-17Q24-23 32-20', H, 4); }
  };
  var FACES = [['happy', 'שמח', { e: 'open', m: 'happy', b: 'none' }], ['laugh', 'צוחק', { e: 'joy', m: 'laugh', b: 'none' }], ['calm', 'רגוע', { e: 'open', m: 'smile', b: 'none' }], ['proud', 'גאה', { e: 'joy', m: 'smile', b: 'up' }], ['love', 'אוהב', { e: 'love', m: 'happy', b: 'none' }], ['sad', 'עצוב', { e: 'open', m: 'sad', b: 'sad' }], ['cry', 'בוכה', { e: 'rest', m: 'cry', b: 'sad', x: 'tear' }], ['mad', 'כועס', { e: 'half', m: 'sad', b: 'mad' }], ['rage', 'מתעצבן', { e: 'open', m: 'grit', b: 'mad', x: 'red' }], ['fear', 'מפחד', { e: 'wide', m: 'wave', b: 'sad' }], ['wow', 'מופתע', { e: 'wide', m: 'wow', b: 'up' }], ['tired', 'עייף', { e: 'half', m: 'flat', b: 'sad' }], ['sleep', 'ישן', { e: 'rest', m: 'smile', b: 'none' }], ['think', 'חושב', { e: 'open', m: 'side', b: 'one' }], ['shy', 'מתבייש', { e: 'open', m: 'side', b: 'sad', x: 'red' }], ['pain', 'כואב לו', { e: 'tight', m: 'grit', b: 'sad' }], ['sick', 'חולה', { e: 'half', m: 'wave', b: 'sad', x: 'sick' }], ['silly', 'משתטה', { e: 'wink', m: 'tongue', b: 'up' }]];
  var faceDef = FACES[0][2];
  /* the face by age (look.z): where the eyes are (x, y) and how large (k); the mouth down and how large; the cheeks. A baby has large low eyes and full cheeks; an adult a longer chin, smaller eyes, a nose and brows; a grandparent also lines */
  var AGE = { c: { x: 17, y: 0, k: 1, m: 0, mk: 1, cx: 28.5, cy: 14, cr: 8.5 }, b: { x: 18.5, y: 6, k: 1.2, m: 7, mk: .8, cx: 30, cy: 20, cr: 10.5, ny: 7 }, a: { x: 16, y: -2, k: .84, m: 4.5, mk: .92, cx: 28, cy: 16, cr: 7.5, ny: 0, ad: 1 }, o: { x: 16, y: -1, k: .8, m: 5, mk: .9, cx: 29, cy: 15, cr: 8, ny: 0, ad: 1, old: 1 } };
  var ageOf = function (f) { return AGE[(f.look || {}).z] || AGE.c; };
  /* the calm brows of an adult whose feeling has none */
  var RB = function (H, sd) { return sd ? ln('M18-14Q24-17 31-14.500', H, 3) : ln('M-23-13.500q6-3.500 12-.8M11-14.300q6-2.700 12 .8', H, 3); };
  /* what sits on the head: front, side. The back uses the front one where it fits */
  var ONHEAD = {
    gl: ['משקפיים', function () { return ln('M-31 0a13 13 0 1 0 26 0a13 13 0 1 0-26 0M5 0a13 13 0 1 0 26 0a13 13 0 1 0-26 0M-5-2q5-4 10 0M-31-2l-13-3M31-2l13-3', '#3b4658', 3.5); }, function () { return ln('M13 0a12 13 0 1 0 24 0a12 13 0 1 0-24 0M13-2L-10-4', '#3b4658', 3.5); }],
    ha: ['מכשיר שמיעה', function () { return ln('M-52-4q-6 9 2 15', '#1c8fd6', 6) + el(-47, 12, 4.500, 4.500, '#1c8fd6'); }, function () { return ln('M-20-4q-6 11 4 18', '#1c8fd6', 6) + el(-13, 11, 4.500, 4.500, '#1c8fd6'); }],
    hp: ['אוזניות', function () { return ln('M-48 2C-56-66 56-66 48 2', '#3b4658', 8) + rc(-61, -12, 20, 34, 9, '#ff5f8f') + rc(41, -12, 20, 34, 9, '#ff5f8f'); }, function () { return ln('M-11-4C-15-24-12-40-5-46', '#3b4658', 8) + rc(-25, -12, 28, 36, 12, '#ff5f8f') + rc(-18, -4, 14, 20, 7, '#ff9dbb'); }],
    kp: ['כיפה', function () { return p('M-27-37Q0-62 27-37Q0-46-27-37Z', '#3f6fd1', 'stroke="#2c55a8" stroke-width="2.500"'); }, function () { return p('M-38-26Q-30-58 6-46Q-18-42-38-26Z', '#3f6fd1', 'stroke="#2c55a8" stroke-width="2.500"'); }],
    cp: ['כובע מצחייה', function () { return p('M-49-14C-54-68 54-68 49-14 30-26-30-26-49-14Z', '#e8504a') + p('M-40-17Q0-34 40-17Q36-4 0-6T-40-17Z', '#c23c37'); }, function () { return p('M-47-4C-58-68 40-72 46-20 14-28-20-22-47-4Z', '#e8504a') + p('M26-26Q56-30 76-14 60-10 34-14Z', '#c23c37'); }, function () { return p('M-49-4C-56-68 56-68 49-4 30-12-30-12-49-4Z', '#e8504a') + ln('M-16-11Q0-24 16-11', '#c23c37', 5); }],
    wt: ['כובע צמר', function () { return p('M-48-14C-52-70 52-70 48-14Z', '#7b4fd6') + rc(-52, -26, 104, 20, 9, '#a98bea') + el(0, -64, 13, 13, '#a98bea'); }, function () { return p('M-48-8C-56-72 44-74 46-20Z', '#7b4fd6') + '<g transform="rotate(-6)">' + rc(-52, -24, 98, 20, 9, '#a98bea') + '</g>' + el(-6, -66, 13, 13, '#a98bea'); }],
    sc: ['מטפחת', function () { return p('M-49-2C-58-66 58-66 49-2 40-26 20-32 0-32S-40-26-49-2Z', '#26a69a') + ln('M-44-16Q0-46 44-16', '#8ee0d6', 5) + p('M38-10q22 10 18 40-14-8-20-26Z', '#1f8f85'); }, function () { return p('M-50 20C-63-76 38-78 47-18 20-32 0-28-8-20-14 4-26 26-46 20Z', '#26a69a') + p('M-40 10q-28 16-22 44 18-8 26-34Z', '#1f8f85') + ln('M-46 0Q-20-46 38-28', '#8ee0d6', 5); }, function () { return p('M-50 0C-58-66 58-66 50 0 48 30 26 46 0 46S-48 30-50 0Z', '#26a69a') + ln('M-47-12Q0-46 47-12', '#8ee0d6', 5) + p('M-9 30Q-26 60-16 84 0 72 2 36ZM9 30Q26 60 16 84 0 72-2 36Z', '#1f8f85') + el(0, 32, 13, 9, '#26a69a'); }],
    cr: ['כתר', function () { return p('M-30-38L-36-70-16-56 0-78 16-56 36-70 30-38Q0-46-30-38Z', '#ffc93c', 'stroke="#e0a21e" stroke-width="3" stroke-linejoin="round"') + el(0, -54, 4.500, 4.500, '#ff5f8f'); }, function () { return '<g transform="translate(-4 2) rotate(-6)">' + p('M-30-38L-36-70-16-56 0-78 16-56 36-70 30-38Q0-46-30-38Z', '#ffc93c', 'stroke="#e0a21e" stroke-width="3" stroke-linejoin="round"') + '</g>'; }],
    bo: ['סרט', function () { return '<g transform="translate(26 -42) rotate(24)">' + p('M0 0L-20-12V12ZM0 0L20-12V12Z', '#ff5f8f', 'stroke="#ff5f8f" stroke-width="5" stroke-linejoin="round"') + el(0, 0, 6, 6, '#d63f6e') + '</g>'; }, function () { return '<g transform="translate(-6 -48) rotate(-6)">' + p('M0 0L-20-12V12ZM0 0L20-12V12Z', '#ff5f8f', 'stroke="#ff5f8f" stroke-width="5" stroke-linejoin="round"') + el(0, 0, 6, 6, '#d63f6e') + '</g>'; }]
  };
  var ONBODY = { br: ['זקן'], bg: ['ילקוט'], sf: ['צעיף'], dc: ['חלוק רופא'], ca: ['גלימת גיבור'], wh: ['כיסא גלגלים'] };
  var COVER = { cp: 1, wt: 1, sc: 1 };   /* these hide the top of the hair, so what stands up from it is not drawn */
  var has = function (l, k) { return (l.x || []).indexOf(k) >= 0; };
  var uid = 0;
  /* the face: everything that changes with a feeling. dx, dy = where one looks */
  var face = function (f, o) {
    var l = f.look || {}, an = actOf(f), c = f.face || faceDef, g = f.g || [0, 0], S = hex(l.s, '#f0c096'), H = hairOf(l), sd = isSide(f), tk = (f.tk || (an && an.mo == 'talk')) && !o.still, chew = an && an.mo == 'chew' && !o.still, dx = clamp(g[0] || 0, -1, 1) * (sd ? 0 : 9), dy = clamp(g[1] || 0, -1, 1) * 7;
    if (f.v == 'b' || (l.ph && o.pic && o.pic(l.ph))) return '';
    var B = light(H) > 560 ? mix(H, -.3) : light(S) < 230 && light(H) < 160 ? '#0c0706' : H, beard = has(l, 'br'), C = lips(S), M = sd ? SMOUTH : MOUTH, k = c.m;
    if (beard && light(H) < 460) C = { l: '#e59c86', p: '#c9655b', i: '#701f27', o: 1 };
    var G = ageOf(f), E0 = EYES[c.e] || EYES.open, E = G.k == 1 ? E0 : function (x, y, i) { return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + G.k + ')">' + E0(0, 0, i) + '</g>'; }, NC = light(S) < 420 ? tone(S, '#2e120a', .3) : tone(S, '#a4421c', .3), BR = c.b == 'none' && G.ad ? RB : BROWS[c.b] || BROWS.none, WR = tone(S, light(S) < 420 ? '#2e120a' : '#8a3b1e', .26), bl = !o.still && /^(open|wide|half)$/.test(c.e || 'open') ? ' class="pup-bl"' : '', small = tk && /^(smile|flat|sad|side|kiss|wave)$/.test(k || '');
    if (chew) k = 'happy'; else if (small) k = 'open';
    var m = (M[k] || M.happy)(C); if (small && !chew) m = '<g transform="translate(' + (sd ? 10 : 0) + ' 7) scale(.7)">' + m + '</g>';
    /* over a beard only a blush of anger or shame is seen */
    var red = c.x == 'red', dk = light(S) < 230, cheek = function (x, y, a) { return beard && !red ? '' : el(x, beard ? y - 7 : y, a, a * .74, dk ? '#d2453c' : '#f0806a', 'opacity="' + (red ? dk ? '.6' : '.72' : dk ? '.3' : '.34') + '"'); }, out = '';
    var tears = function (x) { return '<g' + (o.still ? '' : ' class="pup-te"') + '>' + p('M' + x + ' 6q7 10 0 16-7-6 0-16Z', '#4db5f5') + '</g>'; }, sick = c.x == 'sick' ? '<g transform="translate(' + (sd ? 33 : 9) + ' 21) rotate(24)">' + rc(0, -4, 30, 8, 4, '#fff', 'stroke="#b0bfcc" stroke-width="2"') + rc(16, -2, 11, 4, 2, '#ff5a4f') + '</g>' : '';
    /* the brows follow the eyes only a little, so that they do not go into the hair */
    var by = f1(dy < 0 ? dy * .3 : dy * .8), mo = '<g' + (tk ? (chew ? ' class="pup-ch"' : ' class="pup-tk"') : '') + '>' + m + '</g>';
    if (sd) {
      out = cheek(11.5, G.cy + 3, G.cr - 1.5) + (c.x == 'tear' ? tears(16) : '') + '<g transform="translate(0 ' + f1(dy) + ')"><g' + bl + '>' + E(25 + (g[0] || 0) * 3, -1 + G.y, 1) + '</g></g><g transform="translate(0 ' + f1(by + G.y) + ')">' + (c.b == 'none' && G.ad ? RB(B, 1) : (SBROW[c.b] || SBROW.none)(B)) + '</g>' + (G.ny ? '<g transform="translate(0 ' + G.ny * .6 + ')">' + mo + '</g>' : mo) + (G.ad ? ln('M50 14.500Q46.500 16 45 13', NC, 2.2) : '') + (G.old && !beard ? ln('M9-3l-5-2.500M9 1.500l-5.500 1M18 12Q14.500 18 17 25', WR, 2) : '') + sick;
    } else out = '<g transform="translate(' + f1(dx * .75) + ' ' + f1(dy * .5) + ')">' + cheek(-G.cx, G.cy, G.cr) + cheek(G.cx, G.cy, G.cr) + (G.old ? ln('M-34.500-3l-4.500-2M-34.500 1.500l-4.500 1.200M34.500-3l4.500-2M34.500 1.500l4.500 1.200' + (beard ? '' : 'M-20 12.500Q-24 19-20.500 26M20 12.500Q24 19 20.500 26'), WR, 2) : '') + '</g><g transform="translate(' + f1(dx) + ' ' + f1(dy) + ')"><g' + bl + '>' + E(-G.x, G.y, 0) + E(G.x, G.y, 1) + '</g>' + (c.x == 'tear' ? tears(-20) + tears(20) : '') + '</g><g transform="translate(' + f1(dx) + ' ' + f1(by + G.y) + ')">' + BR(B) + '</g>' + (G.ad ? '<g transform="translate(' + f1(dx * .9) + ' ' + f1(dy * .75) + ')">' + ln('M-4.500 8.500Q0 13 4.500 8.500', NC, 2.6) + '</g>' : '') + '<g transform="translate(' + f1(dx * .85) + ' ' + f1(dy * .6) + ')">' + (G.mk == 1 ? mo : '<g transform="translate(0 ' + G.m + ') scale(' + G.mk + ')">' + mo + '</g>') + sick + '</g>';
    return out;
  };
  var EAR = function (S) { return light(S) < 420 ? tone(S, '#4a2010', .16) : tone(S, '#a4421c', .2); }, EARI = function (S) { return light(S) < 420 ? tone(S, '#2e120a', .45) : tone(S, '#7d2f16', .42); };
  var ears = function (S, back) { return [-1, 1].map(function (d) { return el(d * 45, 5, 9, 11, EAR(S)) + (back ? '' : el(d * 47.5, 5, 4, 6, EARI(S))); }).join(''); };
  var earS = function (S) { return el(-12, 6, 9, 11, EAR(S)) + ln('M-15.500 1.500q7-2.500 7 3 0 4-3.500 5.500-1 1-1 2.500', EARI(S), 2.6); };
  /* a photo instead of a face. look.pc = [the point of the photo that is in the middle, across and down, how much it is enlarged (1 = it just fills the circle), its width divided by its height]; look.ps = how large the head is */
  var phBox = function (c) { if (!c) return [-47, -47, 94, 94]; var a = +c[3] || 1, z = clamp(+c[2] || 1, .3, 6), w = 94 * z * Math.max(a, 1), h = 94 * z * Math.max(1 / a, 1), at = function (m, s) { return s < 94 ? -s / 2 : clamp(-m * s, 47 - s, -47); }; return [at(+c[0], w), at(+c[1], h), w, h].map(f1); };
  var phHead = function (z) { return 'translate(0 ' + f1(44 * (1 - z)) + ') scale(' + z + ')'; };
  var head = function (f, o) {
    var l = f.look || {}, S = hex(l.s, '#f0c096'), H = hairOf(l), sd = isSide(f), hs = HAIR[l.hs] || HAIR.short, h = hs[sd ? 's' : 'f'](H), cov = (l.x || []).filter(function (k) { return COVER[k]; }).length, top = (l.x || []).map(function (k) { return ONHEAD[k] ? (k == 'gl' && ageOf(f).ny ? '<g transform="translate(0 ' + ageOf(f).ny + ')">' + ONHEAD.gl[sd ? 2 : 1]() + '</g>' : ONHEAD[k][sd ? 2 : 1]()) : ''; }), id;
    if (cov && l.hs == 'curl') h = sd ? [el(-48, 6, 21, 21, H) + el(-42, 32, 20, 20, H) + el(-24, 42, 14, 14, H), HAIR.short.s(H)[1]] : [[[-44, 6], [44, 6], [-38, 30], [38, 30]].map(function (a) { return el(a[0], a[1], 19, 19, H); }).join(''), f.v == 'b' ? '' : HAIR.short.f(H)[1]];
    else if (cov && /^(afro|bun|pig|spike)$/.test(l.hs || '')) h = l.hs == 'pig' || (sd && l.hs == 'bun') ? h : l.hs == 'spike' ? HAIR.short[sd ? 's' : 'f'](H) : [l.hs == 'afro' ? el(sd ? -14 : 0, 0, sd ? 46 : 56, 34, H) : '', sd ? HAIR.short.s(H)[1] : ''];
    var G = ageOf(f), skull = sd ? el(0, 0, 44, 44, S) + (G.ad ? p('M43 8Q43 30 36 41 29 50 14 48 2 46-6 40L10 6Z', S) + p('M41-8Q46 0 51 6.500 54.500 14 47 15L38 15Z', S) : el(44, 6 + (G.ny || 0) * .6, G.ny ? 6 : 7.5, G.ny ? 5.5 : 7, S)) : el(0, 0, 45, 44, S) + (G.ad ? p('M-45 0C-45 26-27 50 0 50S45 26 45 0Z', S) : '');
    var tuft = G == AGE.b && l.hs == 'bald' && !cov && f.v != 'b' ? '<g transform="translate(' + (sd ? 8 : 0) + ' 0)">' + ln('M-9-39Q-8-52 4-51 12-49 8-42 3-39 2-45M-2-41Q-14-54-19-46', H, 4.5) + '</g>' : '';
    var F = '<g data-f="1">' + face(f, o) + '</g>', beard = has(l, 'br') ? (sd ? p('M-14 14C-10 42 10 50 24 46 40 42 44 28 42 16 34 12 22 14 14 10 4 14-6 18-14 14Z', H) : p('M-43 6C-42 42-22 ' + (ageOf(f).ad ? 55 : 50) + ' 0 ' + (ageOf(f).ad ? 55 : 50) + 'S42 42 43 6C34 18 22 10 0 10S-34 18-43 6Z', H)) : '';
    if (l.ph && o.pic) { var u = o.pic(l.ph); if (u && f.v != 'b') { id = 'pupc' + (++uid); var q = phBox(l.pc), z = clamp(+l.ps || 1, .7, 1.6); return '<g data-ph="1" transform="' + phHead(z) + '">' + h[0] + '<clipPath id="' + id + '"><circle r="47"/></clipPath>' + el(0, 0, 50, 50, '#fff') + '<image href="' + esc(u) + '" x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" preserveAspectRatio="' + (l.pc ? 'none' : 'xMidYMid slice') + '" clip-path="url(#' + id + ')"' + (side1(f) < 0 ? ' transform="scale(-1 1)"' : '') + '/>' + '<g data-f="1"></g>' + top.join('') + '</g>'; } }
    if (f.v == 'b') return ears(S, 1) + el(0, 0, 45, 44, l.hs == 'bald' ? S : H) + (l.hs == 'pony' ? '' : h[0]) + (l.hs == 'pony' ? '<g transform="translate(0 0)">' + p('M-14-30C-24 0-20 40 0 58 20 40 24 0 14-30Z', mix(H, -.12)) + el(0, -28, 9, 8, '#ff5f8f') + '</g>' : l.hs == 'long' ? p('M-47-8C-54 30-52 56-42 70H42C52 56 54 30 47-8Z', H) : l.hs == 'bob' ? p('M-48-6C-54 22-52 38-46 46H46C52 38 54 22 48-6Z', H) : '') + (l.hs == 'pony' ? p('M-46 0C-52-58 52-60 46 0Z', H) : h[1]) + (l.x || []).filter(function (k) { return k != 'gl'; }).map(function (k) { return ONHEAD[k] ? (ONHEAD[k][3] || ONHEAD[k][1])() : ''; }).join('') + '<g data-f="1"></g>';
    if (sd) return h[0] + skull + beard + F + h[1] + (/^(long|bob)$/.test(l.hs || '') ? '' : earS(S)) + tuft + top.join('');
    return h[0] + ears(S) + skull + beard + F + h[1] + tuft + top.join('');
  };

  /* ---------- the body ---------- */
  var body = function (f) {
    var d = dim(f), l = f.look || {}, w = d.w, H = d.H, T = hex(l.t, '#38a9ea'), sd = isSide(f), bk = f.v == 'b', out = '', c2 = mix(T, .45), dress = l.bt == 'dress';
    if (sd) {
      out = p('M-29 ' + (-H + 24) + 'Q-28 ' + -H + ' -4 ' + -H + 'H6Q29 ' + -H + ' 29 ' + (-H + 26) + 'L27 14Q26 18 20 18H-22Q-28 18-28 12Z', T);
      if (l.ts == 'stripe') out += [30, 50, 70].map(function (y) { return y < H - 8 ? rc(-28.500, -H + y, 57, 9, 0, c2) : ''; }).join('');
      if (l.ts == 'dots') out += [[-14, 34], [10, 30], [-4, 52], [18, 54], [-16, 70], [6, 74]].map(function (q) { return q[1] < H - 4 ? el(q[0], -H + q[1], 4.500, 4.500, c2) : ''; }).join('');
      if (has(l, 'dc')) out += p('M-29 ' + (-H + 24) + 'Q-28 ' + -H + ' -4 ' + -H + 'H2L14 ' + (-H + 30) + 'V46H-30Z', '#fff', 'stroke="#d5e0e8" stroke-width="2.500"');
      if (dress) out += p('M-28 4H27L40 46Q4 56-38 46Z', T);
      if (has(l, 'sf')) out += rc(4, -H + 8, 16, 48, 7, '#e8692b') + rc(-26, -H - 4, 52, 25, 12, '#ff7f3f');
      return out;
    }
    out = p('M' + -w / 2 + ' ' + (-H + 26) + 'Q' + -w / 2 + ' ' + -H + ' ' + (-w / 2 + 24) + ' ' + -H + 'H' + (w / 2 - 24) + 'Q' + w / 2 + ' ' + -H + ' ' + w / 2 + ' ' + (-H + 26) + 'L' + (w / 2 + 2) + ' 12Q' + w / 2 + ' 18 ' + (w / 2 - 8) + ' 18H' + (-w / 2 + 8) + 'Q' + -w / 2 + ' 18 ' + (-w / 2 - 2) + ' 12Z', T);
    if (l.ts == 'stripe') out += [32, 52, 72].map(function (y) { return y < H - 8 ? rc(-w / 2 - .5, -H + y, w + 1, 9, 0, c2) : ''; }).join('');
    if (l.ts == 'dots') out += [[-24, 32], [0, 28], [24, 32], [-13, 50], [13, 50], [-26, 68], [0, 70], [26, 68]].map(function (q) { return q[1] < H - 4 ? el(q[0], -H + q[1], 4.500, 4.500, c2) : ''; }).join('');
    if (!bk && l.ts == 'heart') out += '<g transform="translate(0 ' + f1(-H * .5) + ')">' + p('M0 16C-24 0-21-19-9-19-3-19 0-15 0-12 0-15 3-19 9-19 21-19 24 0 0 16Z', '#fff') + '</g>';
    if (!bk && l.ts == 'star') out += '<g transform="translate(0 ' + f1(-H * .5) + ') scale(.42)">' + p('M0-50L14-17 50-15 22 8 32 43 0 23-32 43-22 8-50-15-14-17Z', '#ffe08a', 'stroke="#ffe08a" stroke-width="10" stroke-linejoin="round"') + '</g>';
    if (dress) out += p('M' + (-w / 2) + ' 0H' + w / 2 + 'L' + (w / 2 + 15) + ' 46Q0 58 ' + (-w / 2 - 15) + ' 46Z', T);
    if (has(l, 'dc')) out += bk ? p('M' + (-w / 2 - 1) + ' ' + (-H + 26) + 'Q' + (-w / 2) + ' ' + -H + ' ' + (-w / 2 + 24) + ' ' + -H + 'H' + (w / 2 - 24) + 'Q' + w / 2 + ' ' + -H + ' ' + (w / 2 + 1) + ' ' + (-H + 26) + 'L' + (w / 2 + 4) + ' 46H' + (-w / 2 - 4) + 'Z', '#fff', 'stroke="#d5e0e8" stroke-width="2.500"') : [-1, 1].map(function (s) { return p('M' + s * (w / 2 + 1) + ' ' + (-H + 26) + 'Q' + s * w / 2 + ' ' + -H + ' ' + s * (w / 2 - 24) + ' ' + -H + 'H' + s * 13 + 'L' + s * 7 + ' ' + (-H + 44) + 'V46H' + s * (w / 2 + 4) + 'Z', '#fff', 'stroke="#d5e0e8" stroke-width="2.500"'); }).join('') + ln('M-17 ' + (-H + 2) + 'Q-20 ' + (-H + 40) + ' 0 ' + (-H + 42) + 'M17 ' + (-H + 2) + 'Q22 ' + (-H + 26) + ' 20 ' + (-H + 48), '#3b4658', 3.500) + el(20, -H + 52, 6, 6, '#8a97a5');
    if (has(l, 'bg')) out += bk ? rc(-31, -H + 8, 62, 74, 17, '#e8504a') + rc(-23, -H + 42, 46, 30, 9, '#c23c37') + ln('M-10 ' + (-H + 8) + 'q10-14 20 0', '#c23c37', 5) : ln('M' + (-w / 2 + 17) + ' ' + (-H + 4) + 'V' + (-H + 58) + 'M' + (w / 2 - 17) + ' ' + (-H + 4) + 'V' + (-H + 58), '#e8504a', 9);
    if (has(l, 'ca') && bk) out += p('M-26 ' + (-H + 4) + 'H26L50 40Q0 56-50 40Z', '#e8504a');
    if (has(l, 'ca') && !bk) out += ln('M-24 ' + (-H + 5) + 'Q0 ' + (-H + 20) + ' 24 ' + (-H + 5), '#c23c37', 7);
    if (has(l, 'sf')) out += (bk ? '' : rc(5, -H + 8, 19, 52, 7, '#e8692b')) + rc(-32, -H - 4, 64, 26, 13, '#ff7f3f');
    return out;
  };
  var behind = function (f) { var d = dim(f), l = f.look || {}, H = d.H; return (has(l, 'ca') && f.v != 'b' ? '<g class="pup-ca">' + (isSide(f) ? p('M-8 ' + (-H + 4) + 'L-24 ' + (-H + 8) + 'Q-44-20-74 34-40 48-16 36Z', '#e8504a') : p('M-26 ' + (-H + 6) + 'H26L54 42Q0 56-54 42Z', '#e8504a')) + '</g>' : '') + (has(l, 'bg') && isSide(f) ? rc(-56, -H + 6, 42, 74, 16, '#e8504a') + rc(-60, -H + 40, 20, 30, 8, '#c23c37') : ''); };
  /* a joint: its place is one transform, and inside it a <g> that may keep moving */
  var J = function (id, tr, inner, lp) { return '<g data-j="' + id + '" style="transform:' + tr + '">' + (lp ? '<g class="' + lp + '">' + inner + '</g>' : inner) + '</g>'; };
  var tl = function (x, y) { return 'translate(' + f1(x) + 'px,' + f1(y) + 'px)'; }, ro = function (a) { return 'rotate(' + f1(a) + 'deg)'; };

  /* ---------- things ---------- */
  /* a close-up (m/puppet-close.js): in a round frame, or on the whole screen (o.full). o.c the colour of the skin, o.h of the hair, o.a what it does */
  var CU = {}, acts = function (n) { return Object.prototype.hasOwnProperty.call(CU, n) ? [].concat.apply([], CU[n].g.map(function (g) { return g[1]; })) : []; };
  var close = function (o, op) {
    var l = acts(o.n), a = l.filter(function (x) { return x[0] == o.a; })[0] || l[0], id; if (!a) return '';
    var mv = (!op.still || op.act) && !(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches), S = hex(o.c, '#f0c096'), d = CU[o.n].d(a[0], S, mv, { h: hairOf({ s: S, h: o.h }) });
    if (o.full) return '<g transform="scale(1.900)">' + d + '</g>'; id = 'pupu' + (++uid);
    return el(0, 6, 200, 200, '#1c2b3a', 'opacity=".14"') + el(0, 0, 200, 200, '#fff') + '<clipPath id="' + id + '"><circle r="188"/></clipPath><g clip-path="url(#' + id + ')">' + d + '</g>' + el(0, 0, 188, 188, 'none', 'stroke="#1c2b3a" stroke-opacity=".12" stroke-width="3"');
  };
  /* a thing or a place that can be painted: @k@ in its drawing is the chosen colour (or its own one), lighter or darker by k hundredths */
  var paintIn = function (d, c, own) { if (!own) return d; c = hex(c, own); var n = parseInt(c.slice(1), 16), pale = Math.min(n >> 16, n >> 8 & 255, n & 255) > 225; /* nothing is lighter than white, so there the light parts become a little darker */ return d.replace(/@(-?\d+)@/g, function (_, k) { return +k ? mix(c, (pale && k > 0 ? -k * .45 : +k) / 100) : c; }); };
  var CUB = { W: 400, H: 400, c: 1 };
  var thingIn = function (o, held, op) {
    if (o.k == 'pic') { var u = op.pic && op.pic(o.v), W = 200; return u ? '<image href="' + esc(u) + '" x="-100" y="-100" width="200" height="200" preserveAspectRatio="xMidYMid meet"/>' : o.v ? '<text x="0" y="4" text-anchor="middle" dominant-baseline="central" style="font-size:' + W * .8 + 'px">' + esc(o.v) + '</text>' : ''; }
    if (o.k == 'cu') return close(o, op);
    var t = A().T[o.n]; if (!t) return '';
    var g = t.h || [.5, .5], d = '<g transform="scale(' + t.z + ')">' + paintIn(t.d, o.cl, t.cl) + '</g>'; return held ? '<g transform="translate(' + f1(-(g[0] - .5) * t.W) + ' ' + f1(t.c ? -(g[1] - .5) * t.H : (1 - g[1]) * t.H) + ')">' + d + '</g>' : d;
  };
  var midUp = function (o) { if (o.k == 'pic' || o.k == 'cu') return 0; var t = A().T[o.n]; return !t || t.c ? 0 : t.H / 2 * (o.s || 1); };
  /* a thing that moves by itself (o.an), while nobody holds it: [name, seconds]. A ride goes on through the scene, to the side the thing looks at, and starts from where it stands */
  var OBJM = { jump: ['קופץ', 1.1], sway: ['מתנדנד', 2.4], spin: ['מסתובב', 5], pulse: ['גדל וקטן', 1.6], shake: ['רועד', .5], float: ['מרחף', 3.2], ride: ['נוסע לאורך התמונה', 0], fly: ['עף לאורך התמונה', 0] };
  var omOf = function (o) { return (o.k == 'obj' || o.k == 'pic') && !o.in && o.an && Object.prototype.hasOwnProperty.call(OBJM, o.an) ? OBJM[o.an] : null; };
  var moved = function (o, d) {
    var a = omOf(o); if (!a) return d; var t = o.k == 'pic' ? { W: 200, H: 200, c: 1 } : A().T[o.n]; if (!t) return d;
    var s = o.s || 1, w = t.W * s / 2 + 20, st = o.an, base = t.c ? t.H / 2 : 0, y = st == 'spin' ? base - t.H / 2 : base, g = function (c, st) { return '<g class="pup-om pup-o' + c + '" style="' + st + '">'; };
    if (st == 'ride' || st == 'fly') { var x0 = clamp(o.x, 0, 1200), l = -(o.f ? 1200 - x0 + w : x0 + w), r = o.f ? x0 + w : 1200 - x0 + w, T = f1((r - l) / (st == 'fly' ? 230 : 190)); return g('ride', '--a:' + f1(l / s) + 'px;--b:' + f1(r / s) + 'px;animation-duration:' + T + 's;animation-delay:' + f1(T * l / (r - l)) + 's') + (st == 'fly' ? g('float', '--h:-34px;animation-duration:2.2s') + d + '</g>' : d) + '</g>'; }
    return g(st, 'animation-duration:' + a[1] + 's;--h:' + f1(-clamp(t.H * .3, 26, 90)) + 'px;transform-origin:0 ' + f1(y) + 'px') + d + '</g>';
  };
  var thing = function (o, op) { if (o.k == 'cu' && o.full) return J(o.id, 'translate(600px,375px)', thingIn(o, 0, op), 'pup-in'); var s = o.s || 1, m = midUp(o); return J(o.id, tl(o.x, o.y) + ' ' + tl(0, -m) + ' ' + ro(o.r || 0) + ' ' + tl(0, m) + ' scale(' + (o.f ? -s : s) + ',' + s + ')', moved(o, thingIn(o, 0, op)), 'pup-in'); };

  /* ---------- a person ---------- */
  var NOP = { la: [12, -8], ra: [-12, 8], ll: [0, 0], rl: [0, 0], h: 0, b: 0, hip: 0 };
  var pose = function (f) { var q = actOf(f) ? frames(f)[0] : f.p || {}, r = {}; for (var k in NOP) r[k] = q[k] == null ? NOP[k] : q[k]; return r; };
  /* the ready movements (m/puppet-moves.js). A movement is a row of poses, and the browser itself moves every joint from one to the next */
  var ANIM = {}, AGROUPS = [], EX = ['hx', 'hy', 'ir', 'iy'], actOf = function (f) { return f && f.mv && Object.prototype.hasOwnProperty.call(ANIM, f.mv) ? ANIM[f.mv] : null; }, FLOW = /^(walk|run|rain|sad|blind)$/;
  var fill = function (r, sd) { for (var j in NOP) if (r[j] == null) r[j] = sd && j == 'ra' ? [4, -10] : sd && j == 'la' ? [-4, -10] : NOP[j]; return JSON.parse(JSON.stringify(r)); };
  var ctx = function (f) { var d = dim(f), sd = isSide(f), y = headY(d), hand = function (part) { return function (x, y) { var h = shoulder(f, part == 'ra' ? 1 : -1), o = {}; o[part] = solve(f, part, x - h[0], y - h[1]); return o; }; }; return { sd: sd, d: d, H: d.H, y: y, m: y + 20 * d.hd, R: hand('ra'), L: hand('la'), S: function (o) { return both(SIT(sd, d), o || {}); } }; };
  var fcache = {}, fcn = 0, frames = function (f) { var k = f.mv + '|' + ((f.look || {}).z || 'c') + '|' + (isSide(f) ? 's' : 'f'), c; if (!fcache[k]) { c = ctx(f); fcache[k] = ANIM[f.mv].fr(c).map(function (q) { return fill(q, c.sd); }); } return fcache[k]; };
  var same = function (a, b) { return !!a && !!b && Math.abs(a[0] - b[0]) < .2 && Math.abs(a[1] - b[1]) < .2; };
  /* the movement of one person, as rules of his own: each frame is drawn, and only the joints that differ are written */
  var person = function (f, op) {
    if (op.still && op.act && actOf(f)) { var o1 = {}, k1; for (k1 in op) o1[k1] = op[k1]; o1.still = 0; op = o1; }
    var an = op.still ? null : actOf(f), F = an && frames(f), id = f.id;
    if (op.still && op.mid && actOf(f)) { F = frames(f); return body1(f, op, F[F.length > 2 ? 2 : F.length - 1]); }
    /* turning around: the four sides one after another, each opening from a line */
    if (an && an.spin) { var V = ['f', 'r', 'b', 'l'], at = V.indexOf(f.v || 'f'), cut = function (s) { var i = s.indexOf('<g class="pup-in">') + 18; return [s.slice(0, i), s.slice(i, -8)]; }, base = cut(body1(f, op, F[0])); return base[0] + V.map(function (v, i) { var g = {}, k; for (k in f) g[k] = f[k]; g.v = V[(at + i) % 4]; return '<g class="pup-vw" style="animation-delay:' + f1((i - 4) * .55 * 100) / 100 + 's"><g transform="scale(' + side1(g) * side1(f) + ' 1)">' + cut(body1(g, op, fill({}, isSide(g))))[1].replace(/ data-j="[^"]*"/g, '') + '</g></g>'; }).join('') + '</g></g>'; }
    if (!an || F.length < 2 || !/^[\w-]+$/.test(id)) return body1(f, op, F && F[0]);
    var seen = F.map(function (q) { var m = {}; body1(f, op, q).replace(/data-j="([^"]+)" style="transform:([^"]+)"/g, function (a, j, t) { m[j] = t; }); return m; }), css = '', n = 0, key, dl = op.glide && !FLOW.test(f.mv) ? op.glide : 0, N = F.length;
    var K = [], j; for (j in seen[0]) if (seen.some(function (m) { return m[j] != seen[0][j]; })) K.push([j, seen.map(function (m, i) { return f1(i / N * 1000) / 10 + '%{transform:' + m[j] + '}'; }).join('') + '100%{transform:' + seen[0][j] + '}']);
    key = 'pa' + hash(JSON.stringify([id, f.mv, K])); K.forEach(function (k) { var a = key + '_' + n++; css += '@keyframes ' + a + '{' + k[1] + '}.' + key + ' [data-j="' + k[0] + '"]{animation:' + a + ' ' + an.t + 's ' + (an.ease || 'ease-in-out') + ' ' + dl + 's infinite}'; });
    return body1(f, op, F[0]).replace('class="', 'class="' + key + ' ').replace('>', '><style data-a="' + key + '">' + css + '</style>');
  };
  /* what flies from someone: foam, notes, hearts. Three of a kind, one after another */
  var GLY = { foam: function () { return ''; }, bubble: el(0, 0, 8, 8, '#fff', 'stroke="#9fd8f5" stroke-width="2.500"') + el(-2.500, -3, 2, 2, '#9fd8f5'), crumb: el(0, 0, 3.200, 3.200, '#d9a15c'), note: el(-4, 8, 6, 4.500, '#7b4fd6') + ln('M1.500 7V-11q7 1 9 7', '#7b4fd6', 3), heart: p('M0 9C-14 0-12-10-5.500-10-2-10 0-7.500 0-6 0-7.500 2-10 5.500-10 12-10 14 0 0 9Z', '#ff5a7a'), zz: ln('M-7-7H7L-7 7H7', '#5b8def', 4), puff: el(0, 0, 8, 6, '#dfe9f2', 'opacity=".9"'), spark: p('M0-10L2.500-2.500 10 0 2.500 2.500 0 10-2.500 2.500-10 0-2.500-2.500Z', '#ffb800'), drop: p('M0-8Q8 2 0 7-8 2 0-8Z', '#4db5f5') };
  var fxOf = function (an, at, x, y, fl) {
    var g = an && an.fx, i, out = ''; if (!g || (an.at || 'mouth') != at) return '';
    if (g == 'foam') return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ')">' + [[-9, 3, 5], [0, 7, 6.500], [9, 4, 5], [-4, 10, 4], [6, 11, 4]].map(function (q, i) { return '<g class="pup-fo" style="animation-delay:' + -i * .13 + 's">' + el(q[0], q[1], q[2], q[2], '#fff', 'stroke="#cfeaf8" stroke-width="1.500"') + '</g>'; }).join('') + '</g>';
    for (i = 0; i < 3; i++) out += '<g class="pup-fx' + (g == 'crumb' ? ' pup-fd' : at == 'mouth' ? ' pup-fs' : at == 'hand' ? ' pup-fh' : '') + '" style="--fy:' + [-18, 6, -34][i] + 'px;--fx:' + (g == 'crumb' ? [-13, 4, 15][i] : [14, 30, -6][i]) + 'px;animation-delay:' + -i * .8 + 's">' + (fl < 0 ? '<g transform="scale(-1 1)">' + GLY[g] + '</g>' : GLY[g]) + '</g>';
    return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ')">' + out + '</g>';
  };
  /* a sleeve or a trouser leg: round at the joint, and at its end a straight hem that is a little wider than what comes out of it. w0, w1 = the widths, y = where it ends */
  var tube = function (w0, w1, y, c, hem) { return el(0, 0, w0 / 2, w0 / 2, c) + p('M' + f1(-w0 / 2) + ' 0L' + f1(-w1 / 2) + ' ' + f1(y - 2) + 'Q' + f1(-w1 / 2) + ' ' + f1(y) + ' ' + f1(-w1 / 2 + 2.5) + ' ' + f1(y + .4) + 'Q0 ' + f1(y + 2.6) + ' ' + f1(w1 / 2 - 2.5) + ' ' + f1(y + .4) + 'Q' + f1(w1 / 2) + ' ' + f1(y) + ' ' + f1(w1 / 2) + ' ' + f1(y - 2) + 'L' + f1(w0 / 2) + ' 0Z', c) + (hem ? ln('M' + f1(-w1 / 2 + 1.4) + ' ' + f1(y - 5) + 'Q0 ' + f1(y - 2.6) + ' ' + f1(w1 / 2 - 1.4) + ' ' + f1(y - 5), mix(c, -.14), 2) : ''); };
  var body1 = function (f, op, fp) {
    var d = dim(f), l = f.look || {}, q = fp ? JSON.parse(JSON.stringify(fp)) : pose(f), S = hex(l.s, '#f0c096'), T = hex(l.t, '#38a9ea'), B = hex(l.b, '#46536b'), SH = hex(l.sh, '#ff8a4c'), sd = isSide(f), bk = f.v == 'b', s = f.s || 1.5, fl = side1(f), L = legL(d), id = f.id, wh = has(l, 'wh'), H = d.H;
    var an = actOf(f), fx = op.still ? null : an; EX.forEach(function (k) { q[k] = q[k] || (f.p || {})[k] || 0; });
    if (wh) { q.ll = sd ? [-84, 84] : [0, 0, .36]; q.rl = sd ? [-84, 84] : [0, 0, .36]; q.hip = d.th * .7; }
    var skin = l.bt == 'short' || l.bt == 'skirt' || l.bt == 'dress', sleeve = mix(T, -.08), coat = has(l, 'dc'), lsl = l.ls || coat;
    var held = {}; (op.sc.o || []).forEach(function (o) { if (o.in && o.in.f == id) held[o.in.h] = (held[o.in.h] || []).concat(o); });
    var leg = function (part, side) {
      var a = q[part], far = sd && side < 0, c = far ? mix(B, -.16) : side < 0 ? B : mix(B, -.1), sk = far ? mix(S, -.12) : S, ts = a[2] || 1, h = hip(f, side), fo = clamp(-(a[0] + a[1]), -40, 40), sh = far ? mix(SH, -.14) : SH, st = 'stroke="' + mix(SH, -.25) + '" stroke-width="2"', lw = d.lw, sh2 = d.sn - 14;
      var up = '<g data-j="' + id + '.' + part + 't" style="transform:scale(1,' + f1(ts * 10) / 10 + ')">' + ln('M0 0V' + d.th, skin ? sk : c, skin ? lw - 7 : lw) + (l.bt == 'short' ? tube(lw, lw + 4, d.th * .86, c, 1) : '') + '</g>';
      var low = (skin ? ln('M0 0V' + sh2, sk, lw - 7) + rc(-lw / 2 + 2.5, sh2 - 9, lw - 5, 15, 4, far ? '#dde5ec' : '#f4f8fb') : '') + J(id + '.' + part + '3', tl(0, d.sn - 8) + ' ' + ro(fo), sd ? p('M-13 8v-9q0-12 13-12 8 0 14 7l12 4q7 2 7 10Z', sh, st) : bk ? p('M-16 8v-9q0-13 16-13t16 13v9Z', sh, st) : p('M-17 8v-8q0-13 17-13t17 13v8q0 3-4 3h-26q-4 0-4-3Z', sh, st)) + (skin ? '' : tube(lw, lw + 1, d.sn - 12, c, 1));
      return J(id + '.' + part, tl(h[0], h[1]) + ' ' + ro(a[0]), up + J(id + '.' + part + '2', tl(0, d.th * ts) + ' ' + ro(a[1]), low, 'pk' + (side < 0 ? 1 : 2)), 'pl' + (side < 0 ? 1 : 2));
    };
    var arm = function (part, side) {
      var a = q[part], far = sd && side < 0, h = shoulder(f, side), sk = far ? mix(S, -.1) : S, edge = mix(S, light(S) < 230 ? -.3 : -.15) /* a thin edge, so that a hand is seen in front of the face */, sl = coat ? '#eef4f8' : far ? mix(sleeve, -.14) : sleeve, sum = a[0] + a[1] + q.b, hh = (held[side < 0 ? 'l' : 'r'] || []).map(function (o) {
        var os = o.s || 1; return J(o.id, ro(-sum) + ' ' + tl(0, q.iy) + ' scale(' + f1(fl * 1000 / s) / 1000 + ',' + f1(1000 / s) / 1000 + ') ' + ro((o.r || 0) - (f.r || 0) + q.ir * fl) + ' scale(' + (o.f ? -os : os) + ',' + os + ')', thingIn(o, 1, op), 'pup-in');
      }).join('');
      return J(id + '.' + part, tl(h[0], h[1]) + ' ' + ro(a[0]), (lsl ? ln('M0 0V' + d.a, sl, d.aw) : ln('M0 0V' + d.a, edge, d.aw - 2) + ln('M0 0V' + d.a, sk, d.aw - 5)) + J(id + '.' + part + '2', tl(0, d.a) + ' ' + ro(a[1]), rc(-d.aw / 2 + 1, 0, d.aw - 2, d.b, 0, edge) + el(0, d.b, d.aw * .52 + 1.5, d.aw * .52 + 1.5, edge) + ln('M0 0V' + (d.b - 2), sk, d.aw - 5) + (lsl ? tube(d.aw, d.aw, d.b - 8, sl, 1) : '') + '<g data-j="' + id + '.' + part + '3" style="transform:' + tl(0, d.b) + '">' + hh + el(0, 0, d.aw * .52, d.aw * .52, sk) + '</g>', 'pe' + (side < 0 ? 1 : 2)) + (lsl ? '' : tube(d.aw, d.aw + 3.5, d.a * .7, sl, 1)), 'pa' + (side < 0 ? 1 : 2));
    };
    var neck = rc(-11, -H - 10, 22, 22, 6, mix(S, -.12)), hd = J(id + '.h', tl((sd ? 2 : 0) + q.hx, -H + 2 + q.hy) + ' ' + ro(q.h), '<g transform="translate(0 ' + f1(-36 * d.hd) + ') scale(' + (/[ao]/.test(l.z) && !l.ph ? f1(d.hd * 950) / 1000 + ',' + f1(d.hd * 1030) / 1000 : d.hd) + ')">' + head(f, op) + (bk ? '' : fxOf(fx, 'mouth', sd ? 34 : 0, 20, fl)) + fxOf(fx, 'top', sd ? 34 : 46, -34, fl) + '</g>', 'ph1');
    var skirt = l.bt == 'skirt' ? (sd ? p('M-28 2H27L38 42Q4 52-36 42Z', B) : p('M' + (-d.w / 2 + 1) + ' 2H' + (d.w / 2 - 1) + 'L' + (d.w / 2 + 13) + ' 42Q0 54 ' + (-d.w / 2 - 13) + ' 42Z', B)) : '';
    var torso = J(id + '.b', ro(q.b), behind(f) + (sd ? arm('la', -1) : '') + neck + skirt + body(f) + (bk ? arm('la', -1) + arm('ra', 1) + hd : hd + (sd ? arm('ra', 1) : arm('la', -1) + arm('ra', 1))) + fxOf(fx, 'hand', sd ? 52 : 4, -H * .42, fl), 'pb1');
    var pel = -L + q.hip, W = wh ? wheel(f, d) : ['', ''], legs = leg('ll', -1) + leg('rl', 1) + (sd || (skin && l.bt != 'short') ? '' : /* the seat of the trousers joins the two legs; seated, each leg is by itself */ ((q.ll[2] || 1) < .55 || (q.rl[2] || 1) < .55) ? '' : p('M-17-6H0V' + f1(Math.min(18, d.th * .55)) + 'Q-9 ' + f1(Math.min(19, d.th * .58)) + '-17 ' + f1(Math.min(23, d.th * .7)) + 'Z', B) + p('M17-6H-.5V' + f1(Math.min(18, d.th * .55)) + 'Q9 ' + f1(Math.min(19, d.th * .58)) + ' 17 ' + f1(Math.min(23, d.th * .7)) + 'Z', mix(B, -.1))), in1 = legs + torso;
    /* seated in a wheelchair or on a chair, seen from the front: the thighs come towards us, in front of the shirt */
    if (!sd && !bk && ((q.ll[2] || 1) < .55 || (q.rl[2] || 1) < .55)) in1 = torso + legs;
    var mid = (L + H / 2) * s;
    return '<g data-j="' + id + '" data-p="1" class="" style="transform:' + tl(f.x, f.y) + ' ' + tl(0, -mid) + ' ' + ro(f.r || 0) + ' ' + tl(0, mid) + ' scale(' + f1(fl * s * 100) / 100 + ',' + f1(s * 100) / 100 + ')"><g class="pup-in">' + (Math.abs(f.r || 0) < 25 && !f.up ? el(0, 0, wh ? 66 : d.w * .66, 10, '#1c2b3a', 'opacity=".16"') : '') + W[0] + J(id + '.o', tl(0, pel), in1, 'po1') + W[1] + '</g></g>';
  };
  var wheel = function (f, d) {
    var sd = isSide(f), G = '#3f4c63', k = f.look && /[ao]/.test(f.look.z) ? 1.15 : f.look && f.look.z == 'b' ? .75 : 1, seat = -(d.sn + d.th * .3) + 16, g = function (x) { return '<g transform="scale(' + k + ')">' + x + '</g>'; };
    if (sd) return [ln('M-34 ' + (seat - 78) + 'V' + (seat + 4) + 'M-34 ' + (seat - 74) + 'H-52', G, 9) + rc(-38, seat - 4, 70, 12, 6, G) + ln('M30 ' + (seat + 4) + 'L44-12H64', G, 7), g(el(40, -11, 10, 10, 'none', 'stroke="#2b3340" stroke-width="6"') + el(-14, -38, 34, 34, 'none', 'stroke="#2b3340" stroke-width="7"') + ln('M-14-70V-6M-46-38H18M-37-61L9-15M-37-15L9-61', '#a9b5c0', 2.500) + el(-14, -38, 6, 6, '#5f6c7a'))];
    var b = rc(-46, seat - 84, 92, 96, 14, G); return f.v == 'b' ? ['', g(b + ln('M-40 ' + (seat - 84) + 'v-12M40 ' + (seat - 84) + 'v-12', G, 9) + el(-54, -42, 11, 42, 'none', 'stroke="#2b3340" stroke-width="9"') + el(54, -42, 11, 42, 'none', 'stroke="#2b3340" stroke-width="9"'))] : [g(b + el(-54, -42, 11, 42, 'none', 'stroke="#2b3340" stroke-width="9"') + el(54, -42, 11, 42, 'none', 'stroke="#2b3340" stroke-width="9"')), g(rc(-42, -4, 84, 9, 4, G))];
  };

  /* ---------- ready poses. to(part, x, y) = the hand goes there, measured in the body: 0,0 is between the hips and up is minus ---------- */
  var POSE = {}, POSES = [];
  var addP = function (k, n, fn, mv) { POSES.push([k, n]); POSE[k] = function (f) {
    var d = dim(f), sd = isSide(f), r = {}, to = function (part, x, y) { var h = shoulder(f, part.charAt(0) == 'r' ? 1 : -1); r[part] = solve(f, part, x - h[0], y - h[1]); }, o = fn(sd, d, to, r) || {}; for (var q in o) r[q] = o[q]; return fill(r, sd); }; };
  var headY = function (d) { return -d.H - 34 * d.hd; }, SIT = function (sd, d) { return sd ? { ll: [-88, 88], rl: [-86, 86], hip: d.th } : { ll: [6, -6, .36], rl: [-6, 6, .36], hip: f1(d.th * .64) }; }, both = function (a, b) { for (var k in b) a[k] = b[k]; return a; };
  addP('stand', 'עומד', function () { return {}; });
  addP('wave', 'מנופף', function (sd) { return sd ? { ra: [-130, -30] } : { ra: [-128, -32] }; });
  addP('up', 'ידיים למעלה', function (sd) { return sd ? { ra: [-160, -8], la: [-145, -10] } : { ra: [-150, -14], la: [150, 14] }; });
  addP('point', 'מצביע', function (sd) { return { ra: [-88, -4] }; });
  addP('think', 'חושב', function (sd, d, to) { if (sd) { to('ra', 30, headY(d) + 42); return { h: -4 }; } to('ra', 8, headY(d) + 42 * d.hd); to('la', 12, -d.H * .42); return { h: 6 }; });
  addP('talk', 'מסביר', function (sd) { return sd ? { ra: [-30, -70], la: [-46, -40] } : { ra: [-34, -76], la: [34, 76] }; });
  addP('hug', 'מחבק', function (sd) { return sd ? { ra: [-72, -18], la: [-88, -10] } : { ra: [-74, -14], la: [74, 14] }; });
  addP('stop', 'עצור', function (sd) { return sd ? { ra: [-84, -14] } : { ra: [-58, -112] }; });
  addP('hips', 'ידיים על המותניים', function (sd, d, to) { if (sd) { to('ra', -4, -12); return; } to('ra', d.w / 2 - 6, -14); to('la', -d.w / 2 + 6, -14); });
  addP('belly', 'יד על הבטן', function (sd, d, to) { if (sd) { to('ra', 24, -22); return { b: 14, h: 8 }; } to('ra', 8, -20); to('la', -12, -26); return { b: 0, h: 6 }; });
  addP('ears', 'מכסה אוזניים', function (sd, d, to) { var y = headY(d) + 6; if (sd) { to('ra', -8, y); to('la', 6, y); return; } to('ra', 46 * d.hd, y); to('la', -46 * d.hd, y); });
  addP('eyes', 'מסתיר עיניים', function (sd, d, to) { var y = headY(d) + 1; if (sd) { to('ra', 34, y); to('la', 38, y); return { h: 8 }; } to('ra', 17 * d.hd, y); to('la', -17 * d.hd, y); return { h: 0 }; });
  addP('eat', 'אוכל', function (sd, d, to) { var y = headY(d) + 27 * d.hd; if (sd) to('ra', 46, y); else to('ra', 20, y); });
  addP('clap', 'מוחא כפיים', function (sd, d, to) { var y = -d.H * .72; if (sd) { to('ra', 50, y); to('la', 54, y); return; } to('ra', 9, y); to('la', -9, y); });
  addP('sit', 'יושב', function (sd, d, to) { var o = SIT(sd, d); if (sd) { to('ra', 34, -6); to('la', 38, -8); } else { to('ra', 24, 4); to('la', -24, 4); } return o; });
  addP('floor', 'יושב על הרצפה', function (sd, d, to) { if (sd) { to('ra', 30, -12); to('la', 36, -14); return { ll: [-92, 6], rl: [-86, 0], hip: legL(d) - 15 }; } to('ra', 26, 0); to('la', -26, 0); return { ll: [66, -122], rl: [-66, 122], hip: legL(d) - 18 }; });
  addP('kneel', 'כורע', function (sd, d) { return sd ? { ll: [-86, 86], rl: [4, 84], hip: d.sn - 8, ra: [-30, -40] } : { ll: [0, 0, .5], rl: [-4, 4, .5], hip: f1(d.th * .5), ra: [-24, 30], la: [24, -30] }; });
  addP('walk', 'הולך', function (sd) { return sd ? { ll: [24, 8], rl: [-22, 6], ra: [24, -14], la: [-24, -18] } : { ll: [0, 0], rl: [-3, 6, .82], ra: [-16, 10], la: [16, -10] }; });
  addP('run', 'רץ', function (sd) { return sd ? { ll: [34, 52], rl: [-48, 42], ra: [40, -84], la: [-42, -80], b: 9 } : { ll: [0, 0], rl: [-6, 10, .6], ra: [-26, -100], la: [36, 76] }; });
  addP('jump', 'קופץ', function (sd) { return sd ? { ll: [-30, 74], rl: [-44, 80], ra: [-140, -14], la: [-128, -14], hip: -26 } : { ll: [28, -44], rl: [-28, 44], ra: [-146, -14], la: [146, 14], hip: -26 }; });
  addP('dance', 'רוקד', function (sd) { return sd ? { ll: [14, 0], rl: [-36, 40], ra: [-120, -40], la: [40, -60], b: -4 } : { ll: [8, 0], rl: [-34, 56], ra: [-140, -30], la: [56, 60], b: -5, h: 8 }; });
  addP('bend', 'מתכופף', function (sd, d) { return sd ? { b: 62, h: -24, ra: [-60, -8], la: [-70, -6], ll: [-8, 16], rl: [-4, 12], hip: 2 } : { b: 16, h: 6, ra: [-26, 18], la: [34, 0], ll: [0, 0, .85], rl: [0, 0, .85], hip: f1(d.th * .15) }; });
  addP('sad', 'שפוף', function (sd) { return sd ? { b: 12, h: 18, ra: [-14, -6], la: [-18, -6] } : { b: 0, h: 14, ra: [-3, 4], la: [3, -4] }; });
  addP('lie', 'שוכב', function (sd) { return sd ? { ra: [6, -6], la: [-4, -6], r: -90 } : { r: -90 }; });
  /* a ready pose, or a ready movement: either one takes the place of what was moved by hand. A movement brings its own face, and the face that was before comes back after it */
  var calm = function (f) { delete f.mv; if (f.fb) { f.face = f.fb; delete f.fb; } }, lay = function (f, r) { f.r = r == null ? 0 : side1(f) * r; };
  var setPose = function (f, k) { var was = f.k1 == 'lie' || (actOf(f) || {}).rot; calm(f); var q = (POSE[k] || POSE.stand)(f); if (q.r != null) { lay(f, q.r); delete q.r; } else if (was) lay(f); f.p = q; f.k1 = k; return f; };
  var setAct = function (f, k) { var was = f.k1 == 'lie' || (actOf(f) || {}).rot, a = ANIM[k]; if (!a) { if (f.mv) { f.p = JSON.parse(JSON.stringify(frames(f)[0])); calm(f); } return f; } calm(f); delete f.k1; f.mv = k; f.p = JSON.parse(JSON.stringify(frames(f)[0])); if (a.rot != null) lay(f, a.rot); else if (was) lay(f); if (a.face) { f.fb = f.face || faceDef; var c = {}, q; for (q in f.fb) if (q != 'x') c[q] = f.fb[q]; for (q in a.face) c[q] = a.face[q]; f.face = c; } return f; };

  /* how a thing is held for the movement: the hand, the turn and the size that fit it */
  var grip = function (f, o) { var a = actOf(f), h = a && (isSide(f) && a.hrs || a.hr) || {}, l = side1(f) < 0; o.in = { f: f.id, h: 'r' }; o.r = (h.r || 0) * (l ? -1 : 1); if (h.f ? !l : l) o.f = 1; else delete o.f; if (a && a.hs) o.s = Math.min(o.s || 1, a.hs); return o; };
  /* a thing that is simply held: its useful end points forward (from the side) or outward, and a long thin one also points up. arm = the arm bends to hold it; what is heavy or stands on the floor stays beside the body */
  var LONG = /^(brush|hbr|comb|pencil|spoon|fork|knife|scis|carrot|paste)$/, TALL = /^(umb|flagI|bunch)$/, LOW = /^(bucket|basket|sbag|bag|broom|mop|cane|wcane|kettle|lunch|hoop)$/;
  var hold = function (f, o, arm) { var t = A().T[o.n] || {}, lf = o.in.h == 'l', sd = isSide(f), D = sd ? side1(f) : lf ? -1 : 1, d = LONG.test(o.n) && !t.h ? 1 : t.h && Math.abs(t.h[0] - .5) > .09 ? (t.h[0] < .5 ? 1 : -1) : 0; if (d && !/^(grog|sofar|mic|guitar)$/.test(o.n)) { if (d * D < 0) o.f = 1; else delete o.f; } o.r = LONG.test(o.n) ? -52 * D : /^(balloon|bunch|kite|umb)$/.test(o.n) ? (sd ? 18 : 8) * D : 0; if (arm && !LOW.test(o.n)) { var q = pose(f), a = TALL.test(o.n) ? [-42, -98] : [-14, -64]; f.p = {}; for (var k in q) f.p[k] = q[k]; f.p[lf ? 'la' : 'ra'] = !sd && lf ? [-a[0], -a[1]] : a; } return o; };
  /* what the other hand holds in the same movement */
  var grip2 = function (f, o) { var a = actOf(f) || {}, l = side1(f) < 0; o.in = { f: f.id, h: 'l' }; o.s = a.wz || 1; o.r = ((isSide(f) && a.wrs != null ? a.wrs : a.wr) || 0) * (l ? -1 : 1); if (l) o.f = 1; else delete o.f; return o; };

  var css = function () {
    var k = function (n, a) { return '@keyframes ' + n + '{' + a + '}'; }, r = function (n, a, b) { return k(n, '0%,100%{transform:rotate(' + a + 'deg)}50%{transform:rotate(' + b + 'deg)}'); };
    var u = function (sel, n, t, dl) { return sel + '{animation:' + n + ' ' + t + 's ease-in-out ' + (dl || 0) + 's infinite}'; };
    return k('pupbl', '0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.08)}') + k('puptk', '0%,100%{transform:translateY(10px) scaleY(.45)}50%{transform:none}') + k('pupte', '0%{transform:none;opacity:0}25%{opacity:1}100%{transform:translateY(20px);opacity:0}') +
      r('pups', -22, 22) + r('pupS', 22, -22) + r('pupa', 18, -18) + r('pupA', -18, 18) + k('pupk', '0%,100%{transform:rotate(4deg)}60%{transform:rotate(34deg)}') + 
      k('pupb', '0%,100%{transform:none}50%{transform:translateY(-5px)}') + k('pupf1', '0%,50%,100%{transform:none}25%{transform:scaleY(.8)}') + k('pupf2', '0%,50%,100%{transform:none}75%{transform:scaleY(.8)}') + k('pupin', 'from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}') +
      '.pup{display:block;width:100%;height:100%;font-family:inherit}.pup text{font-family:inherit}.pup .pup-bl{animation:pupbl 4.6s linear infinite}.pup .pup-tk{animation:puptk .34s ease-in-out infinite}.pup .pup-te{animation:pupte 1.8s ease-in infinite}' +
      '.pup .pup-ch{animation:pupch .42s ease-in-out infinite}.pup .pup-fo{animation:pupfo .5s ease-in-out infinite}.pup .pup-fx{animation:pupfx 2.4s ease-out infinite}.pup .pup-fd{animation-name:pupfd}' + k('pupch', '0%,100%{transform:translateY(9px) scaleY(.5)}50%{transform:scaleX(.9)}') + k('pupfo', '0%,100%{transform:scale(.8)}50%{transform:scale(1.15) translateY(1px)}') + k('pupfx', '0%{transform:scale(.3);opacity:0}18%{opacity:1}70%{opacity:1}100%{transform:translate(var(--fx),-58px) scale(1.15);opacity:0}') + '.pup .pup-fh{animation-name:pupfh}' + k('pupfh', '0%{transform:scale(.4);opacity:0}18%{opacity:1}65%{opacity:1}100%{transform:translate(calc(var(--fx)*1.6),-26px);opacity:0}') +
      '.pup .pup-om{animation:puposway 2s ease-in-out infinite}.pup .pup-ojump{animation-name:pupojump}.pup .pup-ospin{animation-name:pupospin;animation-timing-function:linear}.pup .pup-opulse{animation-name:pupopulse}.pup .pup-oshake{animation-name:puposhake}.pup .pup-ofloat{animation-name:pupofloat}.pup .pup-oride{animation-name:puporide;animation-timing-function:linear}' +
      k('puposway', '0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}') + k('pupojump', '0%,100%{transform:scale(1.06,.92);animation-timing-function:cubic-bezier(.2,.7,.4,1)}12%{transform:none;animation-timing-function:cubic-bezier(.2,.7,.4,1)}50%{transform:translateY(var(--h));animation-timing-function:cubic-bezier(.6,0,.8,.3)}88%{transform:none}') + k('pupospin', 'to{transform:rotate(360deg)}') + k('pupopulse', '0%,100%{transform:none}50%{transform:scale(1.18)}') + k('puposhake', '0%,100%{transform:none}25%{transform:translateX(-4px) rotate(-3deg)}75%{transform:translateX(4px) rotate(3deg)}') + k('pupofloat', '0%,100%{transform:none}50%{transform:translateY(var(--h))}') + k('puporide', 'from{transform:translateX(var(--a))}to{transform:translateX(var(--b))}') + k('pupfd', '0%{transform:translateY(6px);opacity:0}15%{opacity:1}100%{transform:translate(var(--fx),60px);opacity:0}') +
      '.pup-vw{animation:pupvw 2.2s linear infinite}' + k('pupvw', '0%{opacity:1;transform:scaleX(.08)}5%{transform:scaleX(1)}20%{transform:scaleX(1)}24.900%{opacity:1;transform:scaleX(.08)}25%,100%{opacity:0;transform:scaleX(.08)}') + '.pup .pup-fs{animation-name:pupfs}' + k('pupfs', '0%{transform:scale(.3);opacity:0}18%{opacity:1}70%{opacity:.9}100%{transform:translate(66px,var(--fy)) scale(1.300);opacity:0}') + k('puptn', '0%{transform:scaleX(.12)}100%{transform:none}') + '.pup .pup-tn>.pup-in,.pup-still .pup-tn>.pup-in{animation:puptn .34s cubic-bezier(.2,.8,.3,1)!important;transform-origin:0 0}' +
      u('.pup-w[data-s] .pl1', 'pups', .9) + u('.pup-w[data-s] .pl2', 'pupS', .9) + u('.pup-w[data-s] .pa1', 'pupa', .9) + u('.pup-w[data-s] .pa2', 'pupA', .9) + u('.pup-w .po1', 'pupb', .45) + u('.pup-w[data-s] .pk1', 'pupk', .9) + u('.pup-w[data-s] .pk2', 'pupk', .9, -.45) + u('.pup-w:not([data-s]) .pl1', 'pupf1', .9) + u('.pup-w:not([data-s]) .pl2', 'pupf2', .9) +
      '.pup-gl [data-j]{transition:transform var(--pt,.9s) cubic-bezier(.45,.05,.3,1),opacity .4s}.pup-new>.pup-in,.pup-new.pup-sy>g{animation:pupin .45s cubic-bezier(.3,1.3,.5,1) backwards;transform-origin:0 0}.pup-out{opacity:0!important;transition:opacity .35s!important}' +
      '@media(prefers-reduced-motion:reduce){.pup *{animation:none!important;transition:none!important}}.pup-still [data-o]:not([data-act]) *{animation:none!important}';
  };

  /* ---------- where a part of a person is on the scene ---------- */
  var rot = function (v, a) { var c = Math.cos(a * RAD), s = Math.sin(a * RAD); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; }, add = function (a, b) { return [a[0] + b[0], a[1] + b[1]]; };
  var seat = function (f) { return -legL(dim(f)) + (has(f.look || {}, 'wh') ? dim(f).th * .7 : pose(f).hip); };
  var toScene = function (f, v) { var d = dim(f), s = f.s || 1.5, m = (legL(d) + d.H / 2) * s, q = [v[0] * s * side1(f), v[1] * s + m], w = rot(q, f.r || 0); return [f.x + w[0], f.y - m + w[1]]; };
  var fromScene = function (f, x, y) { var d = dim(f), s = f.s || 1.5, m = (legL(d) + d.H / 2) * s, w = rot([x - f.x, y - f.y + m], -(f.r || 0)); return [w[0] / s * side1(f), (w[1] - m) / s]; };
  var place = function (f, part) {
    var d = dim(f), q = pose(f), o = [0, seat(f)], v, h, a;
    if (part == 'mid') return toScene(f, [0, o[1] - d.H / 2]);
    if (part == 'seat') return toScene(f, o);
    if (part == 'chest') return toScene(f, add(o, rot([0, -d.H + 8], q.b)));
    if (part == 'head' || part == 'crown' || part == 'mouth') { v = rot([part == 'mouth' && isSide(f) ? 36 : 0, part == 'head' ? -36 * d.hd : part == 'mouth' ? -16 * d.hd : -92 * d.hd], q.h); return toScene(f, add(o, rot(add([isSide(f) ? 2 : 0, -d.H + 2], v), q.b))); }
    var side = part.charAt(0) == 'r' ? 1 : -1, arm = part.charAt(1) == 'a', end = part.length < 3; a = q[part.slice(0, 2)];
    if (has(f.look || {}, 'wh') && !arm) a = isSide(f) ? [-84, 84] : [0, 0, .36];
    if (arm) { h = shoulder(f, side); v = add([0, d.a], end ? rot([0, d.b], a[1]) : [0, 0]); return toScene(f, add(o, rot(add(h, rot(v, a[0])), q.b))); }
    h = hip(f, side); v = add([0, d.th * (a[2] || 1)], end ? rot([0, d.sn], a[1]) : [0, 0]); return toScene(f, add(o, add(h, rot(v, a[0]))));
  };
  /* the hand or the foot follows a point of the scene. The head turns to it, and the body leans to it */
  var pull = function (f, part, x, y) {
    var q = f.p = pose(f), v = fromScene(f, x, y), o = [0, seat(f)], h, a; v = [v[0], v[1] - o[1]]; delete f.k1; calm(f);
    if (part == 'crown') { v = rot(v, -q.b); a = Math.atan2(v[0], -(v[1] + dim(f).H)) / RAD; q.h = f1(clamp(a, -38, 38)); return; }
    if (part == 'chest') { a = Math.atan2(v[0], -v[1]) / RAD; q.b = f1(isSide(f) ? clamp(a, -40, 95) : clamp(a, -40, 40)); return; }
    if (part.charAt(1) == 'a') { v = rot(v, -q.b); h = shoulder(f, part.charAt(0) == 'r' ? 1 : -1); } else h = hip(f, part.charAt(0) == 'r' ? 1 : -1);
    q[part] = solve(f, part, v[0] - h[0], v[1] - h[1]);
  };
  /* the box of a thing on the scene, not turned: [middle x, middle y, width, height] */
  var box = function (o, sc) {
    var s = o.s || 1, t, q, d;
    if (o.k == 'kid') { d = dim(o); q = place(o, 'mid'); t = (legL(d) + d.H + 80) * (o.s || 1.5); return [q[0], (o.y + o.y - t) / 2, (d.w + 50) * (o.s || 1.5), t]; }
    if (o.k == 'cu' && o.full) return [600, 375, 1200, 750];
    if (o.k == 'say') { q = words(o); return [o.x, o.y, q.w, q.h]; }
    t = o.k == 'cu' ? CUB : o.k == 'pic' ? { W: 200, H: 200, c: 1 } : A().T[o.n] || { W: 100, H: 100, c: 1 };
    if (o.in) { d = byId(sc, o.in.f); if (d) { q = place(d, o.in.h + 'a'); var g = t.h || [.5, .5], w = rot([-(g[0] - .5) * t.W * s * (o.f ? -1 : 1), -(g[1] - .5) * t.H * s], o.r || 0); return [q[0] + w[0], q[1] + w[1], t.W * s, t.H * s]; } }
    return [o.x, t.c ? o.y : o.y - t.H * s / 2, t.W * s, t.H * s];
  };
  /* the smallest frame that holds everything in a scene, also while it moves: [x, y, width, height] */
  var fit = function (sc) {
    var X = [], Y = [], put = function (x, y, r) { X.push(x - r, x + r); Y.push(y - r, y + r); };
    (sc.o || []).forEach(function (o) {
      if (o.k == 'kid') { var s = o.s || 1.5, an = actOf(o); (an ? frames(o) : [o.p]).forEach(function (q) { var c = {}, k; for (k in o) c[k] = o[k]; delete c.mv; c.p = q; ['ra', 'la', 'rl', 'll'].forEach(function (k) { var a = place(c, k); put(a[0], a[1], 20 * s); }); k = place(c, 'head'); put(k[0], k[1], 58 * s * dim(o).hd);
          (sc.o || []).forEach(function (t) { if (t.in && t.in.f == o.id) { var b = box(t, { o: [c] }); put(b[0], b[1], Math.max(b[2], b[3]) / 2); } }); });
        if (an && an.fx) { var h = place(o, 'head'); put(h[0], h[1] - 40 * s, 62 * s); } put(o.x, o.y - 4, 12 * s); return; }
      if (o.in && byId(sc, o.in.f)) return;
      var b = box(o, sc), g = (o.r || 0) * RAD, w = Math.abs(b[2] * Math.cos(g)) + Math.abs(b[3] * Math.sin(g)), z = Math.abs(b[2] * Math.sin(g)) + Math.abs(b[3] * Math.cos(g)); X.push(b[0] - w / 2, b[0] + w / 2); Y.push(b[1] - z / 2, b[1] + z / 2); if (o.k == 'say') { var t = tip(o, sc); if (t) put(t[0], t[1], 4); }
    });
    if (!X.length) return [500, 275, 200, 200]; var x0 = Math.min.apply(0, X) - 12, y0 = Math.min.apply(0, Y) - 12; return [Math.round(x0), Math.round(y0), Math.round(Math.max.apply(0, X) + 12 - x0), Math.round(Math.max.apply(0, Y) + 12 - y0)];
  };
  var byId = function (sc, id) { return ((sc && sc.o) || []).filter(function (o) { return o.id == id; })[0]; };

  /* ---------- words in a bubble ---------- */
  var cv, wide = function (t, px) { try { cv = cv || document.createElement('canvas').getContext('2d'); cv.font = '700 ' + px + 'px ' + (getComputedStyle(document.body).fontFamily || 'sans-serif'); return cv.measureText(t).width; } catch (e) { return t.length * px * .52; } };
  var words = function (o) {
    var px = 36 * (o.s || 1), max = 380 * (o.s || 1), lines = [], t = String(o.t || '').trim(), mw = 0; if (!t) t = o.st == 'text' ? 'כאן כותבים' : '...';
    t.split('\n').forEach(function (par) { var cur = ''; par.split(/\s+/).forEach(function (w) { var n = cur ? cur + ' ' + w : w; if (cur && wide(n, px) > max) { lines.push(cur); cur = w; } else cur = n; }); lines.push(cur); });
    lines.forEach(function (l) { mw = Math.max(mw, wide(l, px)); });
    var pad = px * (o.st == 'text' ? .3 : .75); return { l: lines, px: px, w: Math.max(px * 2.2, mw + pad * 2), h: lines.length * px * 1.24 + pad * 1.3 };
  };
  /* the point the bubble comes from: beside the mouth of the one who speaks */
  var tip = function (o, sc) { var f = o.to && byId(sc, o.to), m; if (f) { m = place(f, 'mouth'); var c = place(f, 'head'), dx = o.x - c[0], dy = o.y - c[1], L = Math.hypot(dx, dy) || 1, r = 62 * (f.s || 1.5) * dim(f).hd; return [c[0] + dx / L * r, c[1] + dy / L * r]; } return o.tx != null ? [o.tx, o.ty] : null; };
  var say = function (o, op) {
    var q = words(o), w = q.w, h = q.h, st = o.st || 'say', tp = tip(o, op.sc), out = '', bg = '#fff', stroke = '#46536b', sw = 5, r = Math.min(h / 2, 44 * (o.s || 1)), tail = '';
    var dark = '#26364a';
    if (st == 'text') { var y1 = -(q.l.length - 1) * q.px * .62; out = q.l.map(function (l, i) { return '<text x="0" y="' + f1(y1 + i * q.px * 1.24) + '" text-anchor="middle" dominant-baseline="central" direction="rtl" style="font-size:' + f1(q.px) + 'px;font-weight:800;paint-order:stroke" stroke="#fff" stroke-width="' + f1(q.px * .22) + '" stroke-linejoin="round" fill="' + dark + '">' + esc(l) + '</text>'; }).join(''); return J(o.id, tl(o.x, o.y), out, 'pup-in'); }
    if (tp) {
      var tx = tp[0] - o.x, ty = tp[1] - o.y, L = Math.hypot(tx, ty) || 1;
      if (Math.abs(tx) > w / 2 + 4 || Math.abs(ty) > h / 2 + 4) {
        if (st == 'think') { var k = 1 / Math.max(Math.abs(tx) / (w / 2), Math.abs(ty) / (h / 2)); tail = [.25, .55, .85].map(function (v, i) { var e = k + (1 - k) * v; return el(tx * e, ty * e, 15 - i * 4, 13 - i * 3.500, bg, 'stroke="' + stroke + '" stroke-width="4"'); }).join(''); }
        else { var nx = -ty / L, ny = tx / L, b = Math.min(24, h * .3), bx = clamp(tx * .3, -w / 2 + r, w / 2 - r), by = clamp(ty * .3, -h / 2 + r * .6, h / 2 - r * .6); tail = [bx + nx * b, by + ny * b, tx, ty, bx - nx * b, by - ny * b].map(f1); }
      }
    }
    var shape = st == 'think' ? cloud(w, h) : st == 'shout' ? burst(w, h) : 'M' + f1(-w / 2 + r) + ' ' + f1(-h / 2) + 'H' + f1(w / 2 - r) + 'A' + f1(r) + ' ' + f1(r) + ' 0 0 1 ' + f1(w / 2) + ' ' + f1(-h / 2 + r) + 'V' + f1(h / 2 - r) + 'A' + f1(r) + ' ' + f1(r) + ' 0 0 1 ' + f1(w / 2 - r) + ' ' + f1(h / 2) + 'H' + f1(-w / 2 + r) + 'A' + f1(r) + ' ' + f1(r) + ' 0 0 1 ' + f1(-w / 2) + ' ' + f1(h / 2 - r) + 'V' + f1(-h / 2 + r) + 'A' + f1(r) + ' ' + f1(r) + ' 0 0 1 ' + f1(-w / 2 + r) + ' ' + f1(-h / 2) + 'Z';
    var td = Array.isArray(tail) ? 'M' + tail[0] + ' ' + tail[1] + 'L' + tail[2] + ' ' + tail[3] + 'L' + tail[4] + ' ' + tail[5] + 'Z' : '', so = 'stroke="' + stroke + '" stroke-width="' + sw * 2 + '" stroke-linejoin="round"';
    /* first all the lines, then all the white: the tail and the bubble are one shape */
    out = (st == 'think' ? '<g data-d="1">' + tail + '</g>' + p(shape, bg, so) + p(shape, bg) : '<g data-d="1">' + (td ? p(td, bg, so) : '') + p(shape, bg, so) + (td ? p(td, bg) : '') + p(shape, bg) + '</g>') +
      q.l.map(function (l, i) { return '<text x="0" y="' + f1((i - (q.l.length - 1) / 2) * q.px * 1.24) + '" text-anchor="middle" dominant-baseline="central" direction="rtl" style="font-size:' + f1(q.px) + 'px;font-weight:700" fill="' + dark + '">' + esc(l) + '</text>'; }).join('');
    return J(o.id, tl(o.x, o.y), out, 'pup-in');
  };
  var around = function (w, h, n, fn) { var a = [], i; for (i = 0; i < n; i++) { var t = i / n * Math.PI * 2; a.push(fn(Math.cos(t) * w / 2, Math.sin(t) * h / 2, i)); } return a; };
  var cloud = function (w, h) { var n = Math.max(8, Math.round((w + h) / 62)), a = around(w * 1.12, h * 1.22, n, function (x, y) { return [f1(x), f1(y)]; }), d = 'M' + a[0].join(' '), i; for (i = 1; i <= n; i++) { var q = a[i % n], z = a[i - 1], r = f1(Math.hypot(q[0] - z[0], q[1] - z[1]) * .56); d += 'A' + r + ' ' + r + ' 0 0 1 ' + q.join(' '); } return d + 'Z'; };
  var burst = function (w, h) { var n = 2 * Math.max(9, Math.round((w + h) / 56)); return 'M' + around(1, 1, n, function (x, y, i) { var k = i % 2 ? 1.16 : 1.42; return f1(x * w * k) + ' ' + f1(y * h * k * 1.08); }).join('L') + 'Z'; };

  /* ---------- the whole picture ---------- */
  /* what must be drawn again when it changes. Everything else only moves */
  var sig = function (o, sc) { if (o.k == 'kid') return JSON.stringify(['kid', o.look, isSide(o) ? 's' : o.v || 'f', (sc.o || []).filter(function (x) { return x.in && x.in.f == o.id; }).map(function (x) { return [x.id, x.k, x.n, x.v, x.in.h, x.cl]; }), Math.abs(o.r || 0) < 25, o.mi, (actOf(o) || {}).fx, (actOf(o) || {}).spin && o.mv, !!(pose(o).ll[2] < .55 || pose(o).rl[2] < .55)]); if (o.k == 'say') return JSON.stringify(['say', o.t, o.st, o.s]); return JSON.stringify([o.k, o.n, o.v, o.a, o.c, o.h, o.full, o.cl].concat(omOf(o) ? [o.an, /ride|fly/.test(o.an) ? [o.x, o.s, o.f] : 0] : [])); };
  var one = function (o, op) { var s = o.k == 'kid' ? person(o, op) : o.k == 'say' ? say(o, op) : thing(o, op); return s.replace('<g ', '<g ' + (op.act && (o.k == 'cu' || actOf(o) || omOf(o)) ? 'data-act="1" ' : '') + 'data-o="' + esc(o.id) + '" data-g="' + esc(hash(sig(o, op.sc))) + '" ' + (o.k == 'kid' ? 'data-v="' + (o.v || 'f') + '" ' + (isSide(o) ? 'data-s="1" ' : '') : '')); };
  var hash = function (s) { var h = 5381, i; for (i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + s.length; };
  var bgOf = function (sc) { var b = sc.bg, q = A().P[b]; return q ? paintIn(q[1], sc.bc, q[2]) : /^#[0-9a-f]{6}$/i.test(b || '') ? rc(0, 0, 1200, 750, 0, b) : A().P.c2 ? A().P.c2[1] : rc(0, 0, 1200, 750, 0, '#dff1ff'); };
  var bg = function (sc, op) { var u = sc.bp && op.pic && op.pic(sc.bp); return '<g data-bg="' + esc(sc.bp ? 'p' + hash(sc.bp) : (sc.bg || '') + (sc.bc || '')) + '">' + (u ? '<image href="' + esc(u) + '" x="0" y="0" width="1200" height="750" preserveAspectRatio="xMidYMid slice"/>' : bgOf(sc)) + '</g>'; };
  var opt = function (sc, o) { var q = {}, k; for (k in o || {}) q[k] = o[k]; q.sc = sc; return q; };
  var list = function (sc) { return (sc.o || []).filter(function (o) { return !(o.in && byId(sc, o.in.f)); }); };
  /* o.vb = only this part, o.nobg = without the place, o.bare = a small still one without the rules of movement (many on one page).
     o.still = nothing moves by itself; o.pic(v) = the address of a picture, or '' when it is an emoji; o.alt = what is said to a reader of screens */
  var P1 = function () { return window.PUP; };
  var svg = function (sc, o) { var op = opt(sc, o); return '<svg xmlns="http://www.w3.org/2000/svg" class="pup' + (op.still ? ' pup-still' : '') + '" viewBox="' + (op.vb || '0 0 1200 750') + '" preserveAspectRatio="xMidYMid ' + (op.vb ? 'meet' : 'slice') + '" ' + (op.alt != null ? 'role="img" aria-label="' + esc(op.alt) + '"' : 'aria-hidden="true"') + '>' + (op.bare ? '' : '<style>' + css() + (P1().cuCss || '') + '</style>') + (op.nobg ? '' : bg(sc, op)) + '<g data-all="1">' + list(sc).map(function (x) { return one(x, op); }).join('') + '</g></svg>'; };
  var frag = function (s) { var d = document.createElement('div'); d.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg">' + s + '</svg>'; return d.firstChild.firstChild; };
  /* from what is shown now to another scene. Who stays, moves there. o.glide = in how many seconds; without it, at once */
  var go = function (root, sc, o) {
    var op = opt(sc, o), all = root.querySelector('[data-all]'), ob = root.querySelector('[data-bg]'), nb = frag(bg(sc, op)), gl = op.glide && !(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) ? op.glide : 0, old = {}, sets = [], gone = [], turned = [];
    clearTimeout(root._pt); root.classList.remove('pup-gl'); [].forEach.call(root.querySelectorAll('.pup-out'), function (e) { e.remove(); }); [].forEach.call(root.querySelectorAll('.pup-w'), function (e) { e.classList.remove('pup-w'); }); [].forEach.call(root.querySelectorAll('.pup-new'), function (e) { e.classList.remove('pup-new'); });
    /* without the place (on a slide) there is no background to change */
    if (ob && nb.getAttribute('data-bg') != ob.getAttribute('data-bg')) { ob.parentNode.insertBefore(nb, ob); if (gl) { ob.style.transition = 'opacity .6s'; ob.removeAttribute('data-bg'); ob.classList.add('pup-ob'); gone.push(ob); } else ob.remove(); }
    [].forEach.call(all.children, function (e) { old[e.getAttribute('data-o')] = e; });
    var prev = null;
    list(sc).forEach(function (x) {
      var n = frag(one(x, op)), e = old[x.id];
      if (e && e.getAttribute('data-g') == n.getAttribute('data-g')) {
        sets.push([e, n, x]); delete old[x.id]; if (e.previousElementSibling != prev) all.insertBefore(e, prev ? prev.nextSibling : all.firstChild); prev = e;
      } else { if (e) { /* the same one, drawn again: it starts from where it was */ if (gl) { var t = n.style.transform; n.style.transform = e.style.transform; n._t = t; n.classList.add('pup-sw'); if (x.k == 'kid' && (e.getAttribute('data-v') || '') != (x.v || 'f')) { n.classList.add('pup-tn'); turned.push(n); } } else { delete old[x.id]; e.remove(); } } else if (gl) n.classList.add('pup-new'); all.insertBefore(n, prev ? prev.nextSibling : all.firstChild); prev = n; if (n._t) sets.push([n, null, x]); }
    });
    for (var k in old) { if (gl && !sets.some(function (q) { return q[0]._t && q[2].id == k; })) { gone.push(old[k]); } else old[k].remove(); }
    if (gl) { root.style.setProperty('--pt', gl + 's'); root.classList.add('pup-gl'); void root.getBoundingClientRect(); }
    gone.forEach(function (e) { e.removeAttribute('data-o'); e.classList.add('pup-out'); });
    sets.forEach(function (q) {
      var e = q[0], n = q[1]; if (!n) { e.style.transform = e._t; e._t = null; return; }
      var was = /translate\((-?[\d.]+)px/.exec(e.style.transform), now = /translate\((-?[\d.]+)px/.exec(n.style.transform), a = [e].concat([].slice.call(e.querySelectorAll('[data-j]'))), b = [n].concat([].slice.call(n.querySelectorAll('[data-j]')));
      a.forEach(function (g, i) { if (b[i] && g.style.transform != b[i].style.transform) g.style.transform = b[i].style.transform; });
      var sa = e.querySelector('[data-a]'), sb = n.querySelector('[data-a]'); if ((sa && sa.getAttribute('data-a')) != (sb && sb.getAttribute('data-a'))) { if (sa) sa.remove(); if (sb) e.insertBefore(sb, e.firstChild); }
      if (e.getAttribute('data-v') != n.getAttribute('data-v') && n.getAttribute('data-v')) { e.setAttribute('data-v', n.getAttribute('data-v')); if (gl) { e.classList.add('pup-tn'); turned.push(e); } }
      if (e.getAttribute('data-act') != n.getAttribute('data-act')) { if (n.getAttribute('data-act')) e.setAttribute('data-act', '1'); else e.removeAttribute('data-act'); }
      if (e.getAttribute('class') != n.getAttribute('class')) e.setAttribute('class', n.getAttribute('class') || '');
      ['[data-f]', '[data-d]'].forEach(function (s) { var x = e.querySelectorAll(s), y = n.querySelectorAll(s), i; for (i = 0; i < x.length; i++) if (y[i] && x[i].innerHTML != y[i].innerHTML) x[i].innerHTML = y[i].innerHTML; });
      /* someone who gets far walks there */
      if (gl && q[2].k == 'kid' && was && now && Math.abs(was[1] - now[1]) > 90 && Math.abs(q[2].r || 0) < 25 && !has(q[2].look || {}, 'wh') && pose(q[2]).hip < 12 && !(actOf(q[2]) && FLOW.test(q[2].mv))) e.classList.add('pup-w');
    });
    turned.forEach(function (e) { e.classList.add('pup-tn'); setTimeout(function () { e.classList.remove('pup-tn'); }, 380); });
    if (op.alt != null) root.setAttribute('aria-label', op.alt);
    if (gl) root._pt = setTimeout(function () { root.classList.remove('pup-gl'); [].forEach.call(root.querySelectorAll('.pup-w'), function (e) { e.classList.remove('pup-w'); }); [].forEach.call(root.querySelectorAll('.pup-new'), function (e) { e.classList.remove('pup-new'); }); gone.forEach(function (e) { e.remove(); }); }, gl * 1000 + 60);
  };

  /* ---------- ready people ---------- */
  var CAST = [
    ['ילד', { z: 'c', s: '#f0c096', h: '#54311e', hs: 'mop', t: '#38a9ea', b: '#46536b', sh: '#ff8a4c' }], ['ילדה', { z: 'c', s: '#f0c096', h: '#54311e', hs: 'pony', t: '#ff7f6e', b: '#4a5fa8', sh: '#ffd23f' }], ['נועה', { z: 'c', s: '#f3c49b', h: '#4a2c1d', hs: 'curl', t: '#ffc12e', b: '#3f6fd1', sh: '#e8504a' }], ['עומר', { z: 'c', s: '#e2ab7f', h: '#2b1d17', hs: 'short', t: '#35b77c', ts: 'stripe', b: '#46536b', bt: 'short', sh: '#ffffff' }],
    ['אדם', { z: 'c', s: '#8c5a3a', h: '#21160f', hs: 'afro', t: '#ff7f3f', b: '#2f6e8f', sh: '#ffd23f' }], ['מאיה', { z: 'c', s: '#fad7bb', h: '#b4622c', hs: 'braid', t: '#9b6bec', bt: 'dress', b: '#9b6bec', sh: '#ff8fb0', x: ['gl'] }], ['איתי', { z: 'c', s: '#f7ceaa', h: '#e0a548', hs: 'spike', t: '#e8504a', ts: 'star', b: '#3a4258', sh: '#46c08a', x: ['wh'] }], ['ליה', { z: 'c', s: '#8c5a3a', h: '#21160f', hs: 'pig', t: '#ff8fb0', ts: 'heart', b: '#6b4a8c', bt: 'skirt', sh: '#ffffff' }],
    ['אבא', { z: 'a', s: '#e2ab7f', h: '#2b1d17', hs: 'short', t: '#4a7bd8', b: '#3a4258', sh: '#5b4033', x: ['br'] }], ['אמא', { z: 'a', s: '#f3c49b', h: '#4a2c1d', hs: 'long', t: '#ef6f8f', b: '#3d4b6e', sh: '#7a4b3a' }], ['סבא', { z: 'o', s: '#fad7bb', h: '#c9cfd6', hs: 'short', t: '#7a9b6a', ls: 1, b: '#6b5a4a', sh: '#5b4033', x: ['gl', 'cp'] }], ['סבתא', { z: 'o', s: '#f3c49b', h: '#d5d9de', hs: 'bun', t: '#8a6bc4', ls: 1, bt: 'skirt', b: '#5a4a86', sh: '#7a4b3a', x: ['gl'] }],
    ['מורה', { z: 'a', s: '#8c5a3a', h: '#21160f', hs: 'bun', t: '#26a69a', b: '#51466e', sh: '#3b2f2a' }], ['רופאה', { z: 'a', s: '#e2ab7f', h: '#33241c', hs: 'bob', t: '#7fd0ea', b: '#4fb3a8', sh: '#ffffff', x: ['dc'] }], ['תינוק', { z: 'b', s: '#f7ceaa', h: '#7a4b2c', hs: 'bald', t: '#ffe08a', ls: 1, b: '#ffe08a', sh: '#ffffff' }], ['גיבור על', { z: 'c', s: '#e2ab7f', h: '#2b1d17', hs: 'spike', t: '#3f6fd1', ts: 'star', ls: 1, b: '#2c55a8', sh: '#e8504a', x: ['ca'] }]
  ];
  window.PUP = { CU: CU, cuActs: acts, kit: { el: el, rc: rc, p: p, ln: ln, mix: mix, lip: function (S) { var n = parseInt(S.slice(1), 16); return ((n >> 16) + (n >> 8 & 255) + (n & 255)) < 420 ? mix('#a8514e', -.08) : '#d9736c'; } }, paint: paintIn, phBox: phBox, phHead: phHead, svg: svg, go: go, one: one, place: place, pull: pull, box: box, fit: fit, byId: byId, pose: pose, setPose: setPose, setAct: setAct, grip: grip, grip2: grip2, hold: hold, side: side1, actOf: actOf, OBJM: OBJM, ANIM: ANIM, AGROUPS: AGROUPS, words: words, tip: tip, HAIRS: HAIRS, FACES: FACES, EYES: ['open', 'wide', 'joy', 'rest', 'half', 'wink', 'tight', 'love'], MOUTHS: ['happy', 'smile', 'laugh', 'open', 'flat', 'sad', 'cry', 'wow', 'grit', 'wave', 'side', 'tongue', 'kiss'], BROWS: ['none', 'calm', 'up', 'sad', 'mad', 'one'], POSES: POSES, CAST: CAST, ONHEAD: ONHEAD, ONBODY: ONBODY, css: css, dim: dim };
})();
