/* Colours and shapes, in one place. The engine (core.html), the player (h/m/play.html) and the pages (app.js) all read it from here: see m/sets.js.
   A picture '@hue-x' is m/p/hue-x.svg, drawn by tools/scenes/hue.js. HUE.S: the situations. HUE.G: the ready games. Plain old JavaScript, because legacy.js needs it too */
(function () {
  var P = function (k) { return '@hue-' + k; };
  /* one place and one child, in three pictures: <key> not as it should be, <key>-hit what comes out of it, <key>-ok the right way (and some have <key>-ask: before anything was done).
     key: [what we see, what to do instead and why, what happens, the right way as we see it, why it is right] */
  var S = {
    wheel: ['מושכת עגלה עם גלגלים מרובעים', 'גלגלים צריכים להיות עגולים. עיגול מתגלגל.', 'העגלה קפצה, והדובי נפל. ריבוע לא מתגלגל.', 'מושכת עגלה עם גלגלים עגולים', 'לעיגול אין פינות, ולכן הוא מתגלגל בקלות.'],
    hole: ['מכניס קובייה מרובעת לחור עגול', 'מחפשים חור באותה צורה: ריבוע נכנס לריבוע.', 'הקובייה לא נכנסה, ונפלה. לריבוע יש פינות.', 'מכניס קובייה מרובעת לחור מרובע', 'הקובייה והחור באותה צורה, ולכן היא נכנסת.'],
    tower: ['בונה מגדל על כדור', 'למטה שמים קובייה. היא ישרה ועומדת יציב.', 'הכדור התגלגל, והמגדל נפל.', 'בונה מגדל על קובייה', 'הקובייה ישרה למטה, ולכן המגדל עומד.'],
    lid: ['סוגרת קופסה עגולה במכסה מרובע', 'לקופסה עגולה צריך מכסה עגול.', 'המכסה נפל, והעוגיות נשארו פתוחות.', 'סוגרת קופסה עגולה במכסה עגול', 'המכסה והקופסה באותה צורה, ולכן היא נסגרת.'],
    bowl: ['מגלגל קובייה אל הבקבוקים', 'צריך משהו עגול שמתגלגל, כמו כדור.', 'הקובייה נתקעה באמצע הדרך. היא לא מתגלגלת.', 'מגלגל כדור אל הבקבוקים', 'הכדור עגול. הוא התגלגל והפיל את כולם.'],
    piece: ['שם בפאזל חלק עם דג', 'מחפשים חלק שמתאים בצורה וגם בתמונה.', 'החלק לא נכנס. בשמיים לא שוחה דג.', 'שם בפאזל חלק עם שמש', 'החלק מתאים בצורה וגם בתמונה.'],
    mix: ['רוצה צפרדע ירוקה, ומערבבת אדום וכחול', 'בשביל ירוק מערבבים צהוב וכחול.', 'יצא סגול. מאדום וכחול לא יוצא ירוק.', 'רוצה צפרדע ירוקה, ומערבבת צהוב וכחול', 'מצהוב וכחול יוצא ירוק, כמו הצפרדע.'],
    brush: ['טובלת מכחול כחול בצבע צהוב', 'קודם שוטפים את המכחול במים.', 'הצהוב התלכלך, והשמש כבר לא צהובה.', 'שוטפת את המכחול לפני צבע חדש', 'המכחול נקי, והצהוב נשאר צהוב.'],
    cap: ['הולך לשחק, והטוש פתוח', 'סוגרים את הטוש במכסה, ורק אז הולכים.', 'הטוש התייבש, וכבר לא מצייר.', 'סוגר את הטוש במכסה', 'טוש סגור לא מתייבש, ומחר אפשר שוב לצייר.'],
    apron: ['צובע בלי סינר', 'לובשים סינר לפני שצובעים.', 'הצבע נזל, והחולצה הלבנה התלכלכה.', 'צובע עם סינר', 'הצבע נשאר על הסינר, והחולצה נקייה.'],
    wall: ['מציירת על הקיר', 'מציירים על דף.', 'הקיר מקושקש, ועכשיו צריך לנקות.', 'מציירת על דף', 'הקיר נקי, והציור יפה.'],
    ripe: ['אוכל תות ירוק', 'מחכים שהתות יהיה אדום.', 'התות עוד לא בשל. הוא חמוץ וקשה.', 'אוכל תות אדום', 'תות אדום הוא תות בשל, מתוק וטעים.'],
    tap: ['רוצה לשטוף ידיים, ופותחת לצד האדום', 'אדום בברז אומר חם. פותחים לצד הכחול.', 'יצאו מים חמים מאוד, והיד כואבת.', 'פותחת את הברז לצד הכחול', 'כחול בברז אומר קר, והמים נעימים.'],
    bins: ['זורק נייר לפח הכתום', 'נייר זורקים לפח הכחול.', 'הפח הכתום הוא לאריזות. מהנייר לא יהיה דף חדש.', 'זורק נייר לפח הכחול', 'הפח הכחול הוא לנייר, ומהנייר יעשו מחברת חדשה.'],
    give: ['ביקשו ממנו צבע כחול, והוא נותן אדום', 'מקשיבים לשם של הצבע, ונותנים כחול.', 'הים יצא אדום. היא ביקשה כחול.', 'ביקשו ממנו צבע כחול, והוא נותן כחול', 'הוא הקשיב, והים יצא כחול.'],
    next: ['אדום, צהוב, אדום, צהוב, אדום, ושמה עוד אדום', 'אחרי אדום בא צהוב.', 'שני אדומים ביחד. הדוגמה התבלבלה.', 'אדום, צהוב, אדום, צהוב, אדום, ושמה צהוב', 'הצבעים מתחלפים כל הזמן, והשרשרת יפה.']
  };
  /* two or three words for a small card */
  var N = { wheel: 'גלגלים מרובעים', hole: 'ריבוע בעיגול', tower: 'מגדל על כדור', lid: 'מכסה מרובע', bowl: 'מגלגל קובייה', piece: 'חלק לא מתאים', mix: 'אדום וכחול', brush: 'מכחול מלוכלך', cap: 'טוש פתוח', apron: 'בלי סינר', wall: 'מציירת על הקיר', ripe: 'תות ירוק', tap: 'צד אדום', bins: 'נייר לפח כתום', give: 'נותן אדום', next: 'שני אדומים',
    'wheel-ok': 'גלגלים עגולים', 'hole-ok': 'ריבוע בריבוע', 'tower-ok': 'מגדל על קובייה', 'lid-ok': 'מכסה עגול', 'bowl-ok': 'מגלגל כדור', 'piece-ok': 'חלק מתאים', 'mix-ok': 'צהוב וכחול', 'brush-ok': 'שוטפת מכחול', 'cap-ok': 'סוגר את הטוש', 'apron-ok': 'עם סינר', 'wall-ok': 'מציירת על דף', 'ripe-ok': 'תות אדום', 'tap-ok': 'צד כחול', 'bins-ok': 'נייר לפח כחול', 'give-ok': 'נותן כחול', 'next-ok': 'אדום ואז צהוב' };
  /* one situation as an item of the game "as it should be, or not": 'hole', or the right way 'hole-ok' */
  var J = function (k) {
    var ok = /-ok$/.test(k), s = S[k.replace('-ok', '')];
    return ok ? { text: s[3], img: P(k), ans: 1, yes: { text: s[4] }, no: { text: 'דווקא עשו כמו שצריך. ' + s[4] } }
      : { text: s[0], img: P(k), ans: 0, yes: { img: P(k + '-hit'), text: s[2] }, no: { img: P(k + '-ok'), text: s[1] } };
  };
  /* real colour or a funny one: key: [the thing in its real colour, in the funny colour, what the real colour is] */
  var C = {
    banana: ['בננה צהובה', 'בננה כחולה', 'הבננה צהובה.'], sun: ['שמש צהובה', 'שמש ירוקה', 'את השמש מציירים בצהוב.'], berry: ['תות אדום', 'תות כחול', 'תות בשל הוא אדום.'], elephant: ['פיל אפור', 'פיל ורוד', 'הפיל אפור.'],
    leaf: ['עץ עם עלים ירוקים', 'עץ עם עלים סגולים', 'בדרך כלל העלים ירוקים.'], cucumber: ['מלפפון ירוק', 'מלפפון אדום', 'המלפפון ירוק.'], snow: ['איש שלג לבן', 'איש שלג כתום', 'השלג לבן.'], sea: ['ים כחול', 'ים אדום', 'את הים מציירים בכחול.']
  };
  /* two colours together: key: [the two, what comes out, its emoji, "from the two"] */
  var M = { yb: ['צהוב וכחול', 'ירוק', '🟢', 'מצהוב ומכחול'], ry: ['אדום וצהוב', 'כתום', '🟠', 'מאדום ומצהוב'], rb: ['אדום וכחול', 'סגול', '🟣', 'מאדום ומכחול'], rw: ['אדום ולבן', 'ורוד', '🩷', 'מאדום ומלבן'], bw: ['כחול ולבן', 'תכלת', '🩵', 'מכחול ומלבן'] };
  /* what is built out of shapes: key: [its name, "comes out" in the right form, the four steps] */
  var B = {
    house: ['בית', 'יוצא', ['ריבוע גדול: הקירות', 'משולש: הגג', 'מלבן: הדלת', 'עיגול: החלון']],
    snow: ['איש שלג', 'יוצא', ['עיגול גדול למטה', 'עיגול בינוני באמצע', 'עיגול קטן: הראש', 'משולש כתום: האף']],
    fish: ['דג', 'יוצא', ['אליפסה: הגוף', 'משולש אדום: הזנב', 'משולש צהוב: הסנפיר', 'עיגול קטן: העין']],
    boat: ['סירה', 'יוצאת', ['צורה חומה: הסירה', 'מלבן דק: התורן', 'משולש: המפרש', 'עיגול: השמש']],
    train: ['קטר', 'יוצא', ['מלבן כחול: הקטר', 'מלבן אדום: תא הנהג', 'שני עיגולים: הגלגלים', 'מלבן קטן: הארובה']],
    ice: ['גלידה', 'יוצאת', ['משולש: הגביע', 'עיגול ורוד: כדור ראשון', 'עיגול חום: כדור שני', 'עיגול קטן: הדובדבן']],
    rocket: ['חללית', 'יוצאת', ['מלבן: הגוף', 'משולש אדום: הקצה', 'שני משולשים: הכנפיים', 'עיגול: החלון']],
    cat: ['חתול', 'יוצא', ['עיגול גדול: הראש', 'שני משולשים: האוזניים', 'שני עיגולים: העיניים', 'משולש קטן: האף']],
    flower: ['פרח', 'יוצא', ['מלבן ירוק: הגבעול', 'חמישה עיגולים מסביב', 'עיגול צהוב: האמצע', 'אליפסה ירוקה: העלה']]
  };
  var BE = { house: '🏠', snow: '⛄', fish: '🐟', boat: '⛵', train: '🚂', ice: '🍦', rocket: '🚀', cat: '🐱', flower: '🌸' };
  var RB = ['אדום', 'כתום', 'צהוב', 'ירוק', 'כחול', 'סגול'];
  /* the shapes. '0' is the card without the numbers on the sides */
  var SH = { circle: 'עיגול', square0: 'ריבוע', triangle0: 'משולש', rect0: 'מלבן', star: 'כוכב', heart: 'לב', oval: 'אליפסה', rhombus0: 'מעוין', hexagon0: 'משושה' };
  var map = function (l, f) { return l.split(' ').map(f); }, mk = function (o, m) { for (var x in m || {}) o[x] = m[x]; return o; };
  var card = function (more) { return function (k) { return mk({ text: N[k], img: P(k) }, more); }; };
  var sh = function (k, more) { return mk({ text: SH[k], img: P('s-' + k) }, more); }, shs = function (l, more) { return map(l, function (k) { return sh(k, more); }); };
  /* a drawn emoji with its word */
  var e = function (s) { var m = /^([^א-ת\s]+)(.*)$/.exec(s); return { emoji: m[1], text: m[2].replace(/_/g, ' ') }; }, es = function (l, more) { return map(l, function (x) { return mk(e(x), more); }); };
  /* a question. The right answer is written first, and goes to place "at". An answer is a word, an emoji with a word, or a drawing ('#hole-ok', '#hole-ok:words') */
  var qz = function (pic, text, opts, at) {
    var o = opts.map(function (x) { var c = x.split(':'); return x[0] == '#' ? { text: c[1] || '', img: P(c[0].slice(1)) } : /^[^א-ת\w"]/.test(x) ? e(x) : { text: x }; }), r = o.shift();
    opts.forEach(function (x, n) { var k = String(x).charAt(0) === '#' ? String(x).split(':')[0].slice(1) : ''; if (n && S[k] && S[k][2]) o[n - 1].why = S[k][2]; }); /* a wrong choice: what comes out of it */ o.splice(at || 0, 0, r);
    return mk(pic ? pic[0] == '#' ? { img: P(pic.slice(1)) } : { emoji: pic } : {}, { text: text, opts: o, ans: at || 0 });
  };
  var g = function (id, type, title, instr, items, more) { return mk({ id: 'b-hue-' + id, type: type, title: title, instr: instr, bgArt: 'rainbow', theme: 'sun', items: items }, more); };
  var judge = function (id, title, l, more) { return g(id, 'tf', title, 'עשו כמו שצריך?', map(l, J), mk({ tfView: 'scene', tfYes: 'כמו שצריך', tfNo: 'לא כמו שצריך' }, more)); };
  var steps = function (id, title, k, more) { return g(id, 'order', title, 'מה מציירים קודם, ומה אחר כך?', B[k][2].map(function (x, i) { return { text: x, img: P('b-' + k + (i + 1)) }; }), more); };
  /* what if: [what happened, its picture, the right choice, what comes out of it, the other choice, what comes out of it] */
  var wi = function (l) { return l.map(function (x) { return { text: x[0], img: P(x[1]), opts: [mk({ text: x[2][0], img: P(x[2][1]) }, { ok: 1 }), { text: x[3][0], img: P(x[3][1]) }, { text: x[4][0], img: P(x[4][1]) }, { text: x[5][0], img: P(x[5][1]) }] }; }); };
  var bin = function (id, title, emoji, color) { return { id: id, title: title, emoji: emoji, color: color }; }, GREEN = '#58cc02', ORANGE = '#ff7a59', BLUE = '#1cb0f6', RED = '#ff4b4b', YEL = '#ffc800', PUR = '#a560e8';
  /* two colours in the bowl: does this colour come out? */
  var mx = function (k, c) { var m = M[k], ok = m[1] == c, t = m[3] + ' יוצא ' + m[1] + '.', go = P('m-' + k + '-go'); return { text: m[0] + ' ביחד. יוצא ' + c + '?', img: P('m-' + k + '-ask'), ans: ok ? 1 : 0, yes: { img: go, text: ok ? t : 'לא יצא ' + c + '. ' + t }, no: { img: go, text: ok ? 'דווקא כן. ' + t : t } }; };
  /* these shapes: does this come out? */
  var bd = function (k, w) { var b = B[k], c = B[w || k], ok = !w, t = b[1] + ' ' + b[0] + '!', go = P('b-' + k + '-go'); return { text: 'מהצורות האלה ' + c[1] + ' ' + c[0] + '?', img: P('b-' + k + '-ask'), ans: ok ? 1 : 0, yes: { img: go, text: ok ? t : 'לא ' + c[0] + '. ' + t }, no: { img: go, text: ok ? 'דווקא כן, ' + t : 'לא ' + c[0] + '. ' + t } }; };
  /* the real colour or the funny one ('-x') */
  var fn = function (k) { var a = k.replace('-x', ''), c = C[a], go = P('c-' + a + '-go'); return a != k ? { text: c[1], img: P('c-' + k), ans: 0, yes: { img: go, text: 'זה היה ציור מצחיק. ' + c[2] }, no: { img: go, text: 'איזה ציור מצחיק! ' + c[2] } } : { text: c[0], img: P('c-' + k), ans: 1, yes: { text: c[2] }, no: { text: 'דווקא ככה זה באמת. ' + c[2] } }; };
  var spot = function (id, title, instr, img, l) { return g(id, 'spot', title, instr, l.map(function (x) { return { text: x[4], col: 'sc', x: x[1], y: x[2], r: x[3], b: { text: x[0] } }; }), { cols: [{ id: 'sc', title: '', img: P(img) }], spotDots: 0 }); };
  var G = [
    /* very easy: two pictures, one colour or one shape */
    g('col2', 'quiz', 'איפה הצבע?', 'לחצו על הצבע שאומרים', [qz('', 'מה אדום?', ['🍓תות', '🍌בננה']), qz('', 'מה צהוב?', ['🍋לימון', '🥒מלפפון'], 1), qz('', 'מה ירוק?', ['🥦ברוקולי', '🍅עגבנייה'], 1), qz('', 'מה כתום?', ['🥕גזר', '🍇ענבים']), qz('', 'מה כחול?', ['🐳לווייתן', '🍎תפוח'], 1)], { bgArt: 'garden' }),
    g('sh2', 'quiz', 'איפה הצורה?', 'לחצו על הצורה שאומרים', [qz('', 'איפה העיגול?', ['#s-circle', '#s-square0']), qz('', 'איפה הריבוע?', ['#s-square0', '#s-triangle0'], 1), qz('', 'איפה המשולש?', ['#s-triangle0', '#s-circle'], 1), qz('', 'איפה הכוכב?', ['#s-star', '#s-heart']), qz('', 'איפה הלב?', ['#s-heart', '#s-rect0'], 1)]),
    g('hear', 'flash', 'לוחצים ושומעים: צורות', 'לחצו על הצורה, ושמעו איך קוראים לה', map('circle square0 triangle0 rect0 star heart', function (k) { return { text: '', img: P('s-' + k), b: { text: SH[k] } }; })),
    g('mem3', 'memory', 'זיכרון קטן: צורות', 'מצאו שתי צורות אותו דבר', shs('circle square0 triangle0'), { memPair: 'same' }),
    g('who', 'quiz', 'מי הצליח?', 'לחצו על מי שהצליח', [['lid', 0], ['tower', 1], ['wheel', 1], ['hole', 0], ['ripe', 1], ['wall', 0]].map(function (x) { return qz('', 'מי הצליח?', ['#' + x[0] + '-ok', '#' + x[0] + '-hit'], x[1]); }), { bgArt: 'classroom' }),
    /* what we see happens: as it should be, or not */
    judge('fit', 'הצורה מתאימה, או לא?', 'hole lid-ok wheel tower-ok bowl piece-ok hole-ok wheel-ok lid tower bowl-ok piece', { instr: 'הצורה מתאימה?', tfYes: 'מתאימה', tfNo: 'לא מתאימה', pick: 8, bgArt: 'home' }),
    judge('art', 'עשו כמו שצריך? בשיעור ציור', 'brush cap-ok apron wall-ok cap brush-ok wall apron-ok', { bgArt: 'classroom' }),
    judge('tell', 'הצבע מספר לי: מה עושים?', 'ripe tap-ok bins give-ok tap ripe-ok give bins-ok', { bgArt: 'garden' }),
    judge('all', 'עשו כמו שצריך? צבעים וצורות', Object.keys(S).map(function (k) { return k + ' ' + k + '-ok'; }).join(' '), { pick: 8 }),
    g('real', 'tf', 'אמיתי או מצחיק?', 'ככה זה באמת, או שזה ציור מצחיק?', map('banana elephant-x sun berry-x cucumber snow-x sea banana-x leaf sun-x elephant cucumber-x snow leaf-x berry sea-x', fn), { tfView: 'scene', tfYes: 'אמיתי', tfNo: 'מצחיק', pick: 8, bgArt: 'garden' }),
    /* two colours, and what comes out */
    g('mixtf', 'tf', 'מערבבים צבעים: מה יוצא?', 'מה יקרה כשמערבבים?', [mx('yb', 'ירוק'), mx('rb', 'צהוב'), mx('ry', 'כתום'), mx('yb', 'אדום'), mx('rw', 'ורוד'), mx('ry', 'כחול'), mx('rb', 'סגול'), mx('bw', 'שחור')], { tfView: 'scene', tfYes: 'כן', tfNo: 'לא', pick: 6, bgArt: 'classroom' }),
    g('mixq', 'quiz', 'איזה צבע יצא?', 'הסתכלו על שני הצבעים, ובחרו מה יוצא', [qz('#m-yb-ask', 'צהוב וכחול ביחד. מה יוצא?', ['🟢ירוק', '🔴אדום', '🟣סגול'], 1), qz('#m-ry-ask', 'אדום וצהוב ביחד. מה יוצא?', ['🟠כתום', '🔵כחול', '🟢ירוק']), qz('#m-rb-ask', 'אדום וכחול ביחד. מה יוצא?', ['🟣סגול', '🟡צהוב', '🟠כתום'], 2), qz('🐸', 'מה מערבבים כדי לקבל ירוק?', ['צהוב וכחול', 'אדום ולבן', 'אדום וצהוב']), qz('🌸', 'מה מערבבים כדי לקבל ורוד?', ['אדום ולבן', 'צהוב וכחול', 'שחור וכחול'], 1)], { bgArt: 'classroom' }),
    g('mixm', 'match', 'שני צבעים, וצבע חדש', 'לכל שני צבעים, מצאו את הצבע שיוצא', map('yb ry rb rw bw', function (k) { return { text: M[k][0], img: P('m-' + k + '-ask'), b: { emoji: M[k][2], text: M[k][1] } }; }), { bgArt: 'classroom' }),
    /* shapes that become a picture */
    g('build', 'tf', 'מה בונים מהצורות?', 'הסתכלו על הצורות. מה יוצא מהן?', [bd('house'), bd('snow', 'boat'), bd('fish'), bd('ice', 'house'), bd('rocket'), bd('train', 'flower'), bd('cat'), bd('boat', 'cat'), bd('flower'), bd('house', 'ice'), bd('snow'), bd('fish', 'rocket')], { tfView: 'scene', tfYes: 'כן', tfNo: 'לא', pick: 8, bgArt: 'sky' }),
    g('buildq', 'quiz', 'הצורות מתחברות. מה יוצא?', 'הסתכלו על הצורות, ובחרו מה יוצא', [['house', 'fish', 'ice', 0], ['snow', 'train', 'boat', 1], ['ice', 'cat', 'flower', 2], ['rocket', 'house', 'fish', 1], ['cat', 'boat', 'train', 0], ['boat', 'snow', 'rocket', 2]].map(function (x) { return qz('#b-' + x[0] + '-ask', 'מה יוצא מהצורות האלה?', x.slice(0, 3).map(function (k) { return BE[k] + B[k][0].replace(' ', '_'); }), x[3]); }), { bgArt: 'sky' }),
    steps('ohouse', 'ציור מצורות: בית', 'house', { bgArt: 'sky' }), steps('osnow', 'ציור מצורות: איש שלג', 'snow', { bgArt: 'snow' }), steps('ofish', 'ציור מצורות: דג', 'fish', { bgArt: 'sea' }), steps('oboat', 'ציור מצורות: סירה', 'boat', { bgArt: 'beach' }), steps('otrain', 'ציור מצורות: קטר', 'train', { bgArt: 'city' }),
    steps('oice', 'ציור מצורות: גלידה', 'ice', { bgArt: 'party' }), steps('orocket', 'ציור מצורות: חללית', 'rocket', { bgArt: 'space' }), steps('ocat', 'ציור מצורות: חתול', 'cat', { bgArt: 'home' }), steps('oflower', 'ציור מצורות: פרח', 'flower', { bgArt: 'garden' }),
    g('orain', 'order', 'הקשת בענן: צבע אחרי צבע', 'איזה צבע מצטרף עכשיו?', RB.map(function (x, i) { return { text: x, img: P('r' + (i + 1)) }; }), { bgArt: 'sky' }),
    g('olight', 'order', 'מהבהיר לכהה', 'סדרו מהטיפה הכי בהירה לטיפה הכי כהה', ['הכי בהיר', 'בהיר', 'באמצע', 'כהה', 'הכי כהה'].map(function (x, i) { return { text: x, img: P('d' + (i + 1)) }; }), { bgArt: 'sea' }),
    /* what comes next */
    g('pat2', 'pattern', 'מה בא אחרי? אחד ואחד', 'הסתכלו על הדוגמה. מה בא עכשיו?', es('🔴אדום 🟡צהוב 🔵כחול'), { pkinds: ['AB'] }),
    g('pats', 'pattern', 'מה בא אחרי? דוגמה בצורות', 'הסתכלו על הדוגמה. מה בא עכשיו?', shs('circle square0 triangle0 star')),
    /* sorting */
    g('scol', 'sort', 'ממיינים לפי צבע', 'גררו כל דבר לצבע שלו', es('🍓תות 🍅עגבנייה 🚒כבאית', { col: 'c1' }).concat(es('🍌בננה 🍋לימון 🐥אפרוח', { col: 'c2' }), es('🥒מלפפון 🐸צפרדע 🥦ברוקולי', { col: 'c3' })), { cols: [bin('c1', 'אדום', '🍎', RED), bin('c2', 'צהוב', '☀️', YEL), bin('c3', 'ירוק', '🍃', GREEN)], bgArt: 'garden' }),
    g('sshape', 'sort', 'לאיזו צורה זה דומה?', 'גררו כל דבר לצורה שהוא דומה לה', es('🍪עוגייה ⚽כדור 🍊תפוז', { col: 'c1' }).concat(es('🍕פיצה ⛺אוהל 📐סרגל', { col: 'c2' }), es('🎁מתנה 🖼️תמונה 🧇ופל', { col: 'c3' })), { cols: [bin('c1', 'עיגול', '🔴', RED), bin('c2', 'משולש', '🔺', ORANGE), bin('c3', 'ריבוע', '🟦', BLUE)] }),
    g('roll', 'sort', 'מתגלגל, או עומד במקום?', 'מה מתגלגל, ומה לא?', es('⚽כדור 🍊תפוז 🛞גלגל 🏀כדורסל', { col: 'c1' }).concat(es('📦קופסה 📚ספרים 🧱לבנה 🎁מתנה', { col: 'c2' })), { cols: [bin('c1', 'מתגלגל', '⚽', ORANGE), bin('c2', 'עומד במקום', '📦', BLUE)], bgArt: 'home' }),
    g('corner', 'sort', 'יש פינות, או אין?', 'לאילו צורות יש פינות?', shs('square0 triangle0 rect0 hexagon0', { col: 'c1' }).concat(shs('circle oval', { col: 'c2' })), { cols: [bin('c1', 'יש פינות', '🟦', BLUE), bin('c2', 'אין פינות', '🔴', RED)] }),
    g('bins', 'sort', 'לאיזה פח זורקים?', 'הצבע של הפח מספר מה זורקים בו', es('📰עיתון ✉️מעטפה 📄דף', { col: 'c1' }).concat(es('🧴פלסטיק 🥫קופסה 🧃קרטון', { col: 'c2' }), es('🫙צנצנת 🍾זכוכית', { col: 'c3' })), { cols: [bin('c1', 'כחול: נייר', '📄', BLUE), bin('c2', 'כתום: אריזות', '🧴', ORANGE), bin('c3', 'סגול: זכוכית', '🫙', PUR)], bgArt: 'city' }),
    g('do', 'sort', 'מתאים, או לא מתאים?', 'גררו כל תמונה למקום שלה', [['lid-ok', 'מכסה', 1], ['tower-ok', 'מגדל', 1], ['wheel-ok', 'עגלה', 1], ['hole', 'קובייה', 2], ['bowl', 'כדורת', 2], ['piece', 'פאזל', 2]].map(function (x) { return { text: x[1], img: P(x[0]), col: 'c' + x[2] }; }), { cols: [bin('c1', 'מתאים', '👍', GREEN), bin('c2', 'לא מתאים', '👎', ORANGE)], bgArt: 'home' }),
    /* matching and memory */
    g('match', 'match', 'למה זה דומה?', 'לכל צורה, מצאו דבר שדומה לה', [['circle', '🍪עוגייה'], ['triangle0', '🍕פיצה'], ['square0', '🎁מתנה'], ['rect0', '🚪דלת'], ['oval', '🥚ביצה']].map(function (x) { return sh(x[0], { b: e(x[1]) }); })),
    g('fix', 'match', 'ומה עושים במקום? בשיעור ציור', 'מצאו מה כדאי לעשות', [['brush', 'שוטפים את המכחול'], ['cap', 'סוגרים את הטוש'], ['apron', 'לובשים סינר'], ['wall', 'מציירים על דף'], ['give', 'נותנים צבע כחול']].map(function (x) { return { text: '', img: P(x[0]), b: { text: x[1] } }; }), { bgArt: 'classroom' }),
    g('mem', 'memory', 'זיכרון: צורה ושם', 'מצאו לכל צורה את השם שלה', shs('circle square0 triangle0 rect0 star heart'), { memPair: 'split' }),
    g('memc', 'memory', 'זיכרון: דבר והצבע שלו', 'מצאו לכל דבר את הצבע שלו', [['🍓תות', '🔴אדום'], ['🍌בננה', '🟡צהוב'], ['🐸צפרדע', '🟢ירוק'], ['🥕גזר', '🟠כתום'], ['🍇ענבים', '🟣סגול'], ['🐳לווייתן', '🔵כחול']].map(function (x) { return mk(e(x[0]), { b: e(x[1]) }); }), { memPair: 'custom', bgArt: 'garden' }),
    /* hearing, finding */
    g('listen', 'listen', 'שומעים ומוצאים: צורות', 'הקשיבו לשם, ולחצו על הצורה', shs('circle square0 triangle0 rect0 star heart oval rhombus0')),
    g('both', 'listen', 'שומעים ומוצאים: צבע וצורה', 'הקשיבו טוב: גם לצורה וגם לצבע', es('🔴עיגול_אדום 🔵עיגול_כחול 🟢עיגול_ירוק 🟥ריבוע_אדום 🟦ריבוע_כחול 🟩ריבוע_ירוק ❤️לב_אדום 💙לב_כחול 💚לב_ירוק')),
    g('say', 'listen', 'שומעים ומוצאים: מה עושים בתמונה?', 'הקשיבו למשפט, ולחצו על התמונה', map('lid-ok brush-ok cap-ok apron-ok ripe-ok wheel-ok tower-ok wall-ok', function (k) { return { text: S[k.replace('-ok', '')][3], img: P(k) }; }), { bgArt: 'classroom' }),
    g('find', 'find', 'מצאו את כל האדומים', 'לחצו על כל מה שאדום', es('🍓תות 🍎תפוח 🚒כבאית 🍅עגבנייה 🐞חיפושית', { ok: 1 }).concat(es('🍌בננה 🥒מלפפון 🐳לווייתן 🥕גזר', { ok: 0 })), { bgArt: 'garden' }),
    g('round', 'find', 'מצאו את כל העגולים', 'לחצו על כל מה שעגול', es('⚽כדור 🍪עוגייה 🍊תפוז 🪙מטבע 🍩סופגנייה', { ok: 1 }).concat(es('📚ספרים 🎁מתנה 🍕פיצה 🚪דלת', { ok: 0 })), { bgArt: 'party' }),
    g('pop', 'balloon', 'פוצצו את הלבבות', 'פוצצו רק בלונים עם לב', es('❤️לב_אדום 💛לב_צהוב 💚לב_ירוק 💙לב_כחול 💜לב_סגול', { ok: 1 }).concat(es('⭐כוכב 🟦ריבוע 🔴עיגול 🔺משולש')), { bgArt: 'sky' }),
    spot('town', 'צורות מסתתרות בעיר', 'הסתכלו על העיר, ומצאו את הצורה', 'town', [['איפה המשולש האדום?', 18.3, 36, 11, 'הגג של הבית הוא משולש'], ['איפה השעון העגול?', 47, 41.5, 8, 'השעון הוא עיגול'], ['איפה המעוין הכתום?', 80, 33, 9, 'העפיפון הוא מעוין'], ['איפה הלב הוורוד?', 93, 53, 8, 'הבלון הוא לב'], ['איפה המלבן החום?', 18.5, 75, 9, 'הדלת היא מלבן'], ['איפה הכוכב הצהוב?', 66.6, 41, 6, 'הכוכב על העץ'], ['איפה העיגול הצהוב?', 90, 14.7, 9, 'השמש היא עיגול']]),
    spot('kids', 'צבעים בכיתה', 'הסתכלו על הכיתה, ומצאו את הצבע', 'kids', [['איפה הילד עם החולצה הצהובה?', 49, 72, 11, 'חולצה צהובה'], ['איפה הילדה עם החולצה הירוקה?', 69, 72, 11, 'חולצה ירוקה'], ['איפה הילד עם החולצה הסגולה?', 88, 72, 11, 'חולצה סגולה'], ['איפה הכדור האדום?', 20, 92, 7, 'כדור אדום'], ['איפה הכדור הכחול?', 78.8, 92, 7, 'כדור כחול'], ['איפה הקובייה הכתומה?', 59.5, 92.5, 7, 'קובייה כתומה'], ['איפה הלב הוורוד?', 86, 19.5, 9, 'לב ורוד']]),
    g('oddc', 'odd', 'מה לא ירוק?', 'כולם ירוקים, ורק אחד לא. מי הוא?', es('🥒מלפפון 🐸צפרדע 🥦ברוקולי 🌲עץ 🐊תנין', { ok: 1 }).concat(es('🍓תות 🍌בננה 🥕גזר 🐳לווייתן')), { rounds: 5, bgArt: 'garden' }),
    g('odds', 'odd', 'מה לא עגול?', 'כולם עגולים, ורק אחד לא. מי הוא?', es('⚽כדור 🍪עוגייה 🍊תפוז 🪙מטבע 🍩סופגנייה', { ok: 1 }).concat(es('🎁מתנה 🍕פיצה 📚ספרים 🚪דלת')), { rounds: 5, bgArt: 'party' }),
    /* questions */
    g('sides', 'quiz', 'כמה צלעות יש?', 'ספרו את הצלעות, ובחרו מספר', [qz('#s-triangle0', 'כמה צלעות יש למשולש?', ['3', '4', '5'], 1), qz('#s-square0', 'כמה צלעות יש לריבוע?', ['4', '3', '6']), qz('#s-circle', 'כמה צלעות יש לעיגול?', ['אין לו צלעות', '3', '4'], 2), qz('#s-rect0', 'כמה צלעות יש למלבן?', ['4', '2', '3'], 1), qz('#s-hexagon0', 'כמה צלעות יש למשושה?', ['6', '4', '3'])]),
    g('count', 'count', 'כמה צורות יש?', 'לחצו על כל צורה כדי לספור, ואז בחרו מספר', [mk(e('🔴כמה_עיגולים?'), { n: 3 }), mk(e('🟦כמה_ריבועים?'), { n: 5 }), mk(e('🔺כמה_משולשים?'), { n: 4 }), mk(e('⭐כמה_כוכבים?'), { n: 6 }), mk(e('💜כמה_לבבות?'), { n: 2 })]),
    g('why', 'quiz', 'למה זה לא הצליח?', 'הסתכלו על התמונה, ובחרו תשובה', [qz('#wheel-hit', 'למה הדובי נפל מהעגלה?', ['הגלגלים מרובעים', 'העגלה כחולה', 'הדובי ישן'], 1), qz('#tower-hit', 'למה המגדל נפל?', ['הכדור התגלגל', 'הקוביות צהובות', 'החלון סגור']), qz('#lid-hit', 'למה הקופסה לא נסגרה?', ['המכסה מרובע', 'המכסה כחול', 'העוגיות מתוקות'], 2), qz('#brush-hit', 'למה השמש כבר לא צהובה?', ['המכחול היה מלוכלך', 'כבר לילה', 'הדף קטן']), qz('#cap-hit', 'למה הטוש לא מצייר?', ['הוא נשאר פתוח', 'הוא כחול', 'הדף לבן'], 1), qz('#ripe-hit', 'למה התות חמוץ?', ['הוא עוד ירוק', 'הוא קטן', 'יש שמש'])]),
    g('riddle', 'quiz', 'חידות: צבעים וצורות', 'הקשיבו לחידה, ובחרו', [qz('', 'יש לי שלוש צלעות, ואני דומה לגג של בית. מי אני?', ['#s-triangle0:משולש', '#s-circle:עיגול', '#s-square0:ריבוע'], 1), qz('', 'אין לי פינות, ואני דומה לגלגל. מי אני?', ['#s-circle:עיגול', '#s-rect0:מלבן', '#s-triangle0:משולש']), qz('', 'אני הצבע של הדשא ושל הצפרדע. מי אני?', ['🟢ירוק', '🔴אדום', '🟡צהוב'], 2), qz('', 'יש לי הרבה צבעים, ואני באה כשיש גם גשם וגם שמש. מי אני?', ['🌈קשת_בענן', '☁️ענן', '🌙ירח']), qz('', 'אני הצבע של המים הקרים בברז. מי אני?', ['🔵כחול', '🔴אדום', '🟢ירוק'], 1)]),
    g('whif', 'whatif', 'מה יקרה אם? צבעים וצורות', '', wi([
      ['הקובייה מרובעת. לאן היא נכנסת?', 'hole-ask', ['לחור המרובע', 'hole-ok'], ['היא נכנסת בקלות', 'hole-ok'], ['לחור העגול', 'hole'], ['היא נתקעת ונופלת', 'hole-hit']],
      ['רוצים לסגור קופסה עגולה.', 'lid-ask', ['לוקחים מכסה עגול', 'lid-ok'], ['הקופסה סגורה היטב', 'lid-ok'], ['לוקחים מכסה מרובע', 'lid'], ['המכסה נופל', 'lid-hit']],
      ['רוצים צבע ירוק.', 'mix-ask', ['מערבבים צהוב וכחול', 'mix-ok'], ['יוצא ירוק, כמו צפרדע', 'mix-ok'], ['מערבבים אדום וכחול', 'mix'], ['יוצא סגול', 'mix-hit']],
      ['רוצים לאכול תות.', 'ripe-ask', ['בוחרים תות אדום', 'ripe-ok'], ['הוא מתוק וטעים', 'ripe-ok'], ['בוחרים תות ירוק', 'ripe'], ['הוא חמוץ וקשה', 'ripe-hit']],
      ['רוצים לשטוף ידיים.', 'tap-ask', ['פותחים לצד הכחול', 'tap-ok'], ['המים קרים ונעימים', 'tap-ok'], ['פותחים לצד האדום', 'tap'], ['המים חמים מאוד', 'tap-hit']],
      ['יש לנו נייר לזרוק.', 'bins-ask', ['זורקים לפח הכחול', 'bins-ok'], ['מהנייר יעשו מחברת חדשה', 'bins-ok'], ['זורקים לפח הכתום', 'bins'], ['לא יהיה ממנו דף חדש', 'bins-hit']],
      ['אדום, צהוב, אדום, צהוב, אדום. ומה עכשיו?', 'next-ask', ['שמים צהוב', 'next-ok'], ['הדוגמה ממשיכה יפה', 'next-ok'], ['שמים עוד אדום', 'next'], ['שני אדומים ביחד, והדוגמה התבלבלה', 'next-hit']]]), { bgArt: 'classroom' }),
    /* and more ways to play with them */
    g('shadow', 'shadow', 'לאיזו צורה הצל?', 'גררו כל צורה לצל שלה', es('❤️לב ⭐כוכב 🔺משולש 🔴עיגול 🟦ריבוע 🌙ירח')),
    g('puz', 'puzzle', 'פאזל: תמונות עם צבעים וצורות', '', [['town', 'עיר', '#c9ecff'], ['b-house4', 'בית', '#c9ecff'], ['r6', 'קשת בענן', '#c9ecff']].map(function (x) { return { text: x[1], img: P(x[0]), color: x[2] }; }), { ghost: true }),
    g('hunt', 'wheel', 'גלגל הצבעים: מצאו בכיתה', 'מסובבים, ומחפשים בכיתה משהו בצבע שיצא', [['🔴אדום', '#f04437'], ['🔵כחול', '#2f8de8'], ['🟡צהוב', '#ffd23f'], ['🟢ירוק', '#40b55d'], ['🟠כתום', '#ff9a3c'], ['⚪לבן', '#f7f8fa']].map(function (x) { return mk(e(x[0]), { color: x[1] }); }), { colorMode: 'item', bgArt: 'classroom' }),
    g('huntsh', 'wheel', 'גלגל הצורות: מצאו בכיתה', 'מסובבים, ומחפשים בכיתה משהו בצורה שיצאה', shs('circle square0 triangle0 rect0 star heart'), { bgArt: 'classroom' })
  ];
  window.HUE = window.WSET('hue', { tp: 'colors', sg: ['hue', '🎨', 'צבעים וצורות'], jb: 'b-hue-all', S: S, N: N, C: C, M: M, B: B, SH: SH, RB: RB, J: J, mx: mx, bd: bd, fn: fn, G: G });
})();
