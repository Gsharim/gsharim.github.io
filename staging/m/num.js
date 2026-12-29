/* חשבון ומספרים. The content of the topic: see m/sets.js. Pictures: tools/scenes/num.js, '@num-x' is m/p/num-x.svg.
   Every question is yes or no about a picture, and the answer picture shows how we check: counting one by one, one against one, one part on the other.
   J('c5') asks what is true, J('c5:4') asks with another number. J('e-plate') not enough for everyone, J('e-plate-ok') enough; the same with f- (sharing), l- (a number in real life) and h- (a half) */
(function () {
  var P = function (k) { return '@num-' + k; }, map = function (l, f) { return l.split(' ').map(f); }, mk = function (o, m) { for (var x in m || {}) o[x] = m[x]; return o; };
  /* numbers beside a word: שלושה דגים, שלוש ציפורים */
  var M = ['', 'אחד', 'שני', 'שלושה', 'ארבעה', 'חמישה', 'שישה', 'שבעה', 'שמונה', 'תשעה', 'עשרה'], W = ['', 'אחת', 'שתי', 'שלוש', 'ארבע', 'חמש', 'שש', 'שבע', 'שמונה', 'תשע', 'עשר'], CN = ['', 'אחת', 'שתיים'].concat(W.slice(3));
  var cnt = function (n, w) { var f = w[2]; return n == 1 ? w[0] + ' ' + (f ? 'אחת' : 'אחד') : (f ? W : M)[n] + ' ' + w[1]; }, upTo = function (n) { return CN.slice(1, n + 1).join(', '); };
  /* one to ten: the thing in each picture */
  var T = [0, ['כלב', 'כלבים'], ['ארנב', 'ארנבים'], ['ברווז', 'ברווזים'], ['בלון', 'בלונים'], ['תפוח', 'תפוחים'], ['דג', 'דגים'], ['ציפור', 'ציפורים', 1], ['כוכב', 'כוכבים'], ['תות', 'תותים'], ['פרח', 'פרחים']];
  /* stories of adding and taking away: [the story, the question with X, how many, the thing] */
  var A = {
    'a-birds': ['שלוש ציפורים על ענף, ועוד שתיים באות.', 5, ['ציפור', 'ציפורים', 1], '3 ועוד 2'],
    'a-kids': ['שני ילדים בפארק, ועוד ילדה באה.', 3, ['ילד', 'ילדים'], '2 ועוד 1'],
    'a-cars': ['שתי מכוניות בחניה, ועוד שתיים מגיעות.', 4, ['מכונית', 'מכוניות', 1], '2 ועוד 2'],
    'a-ducks': ['שלושה ברווזים במים, ועוד שלושה באים.', 6, ['ברווז', 'ברווזים'], '3 ועוד 3'],
    'a-berry': ['ארבעה תותים בצלחת, ומאיה מוסיפה עוד אחד.', 5, ['תות', 'תותים'], '4 ועוד 1'],
    'b-balloon': ['היו חמישה בלונים, ואחד עף.', 4, ['בלון', 'בלונים'], '5 פחות 1'],
    'b-frogs': ['היו חמש צפרדעים, ושתיים קפצו למים.', 3, ['צפרדע', 'צפרדעים', 1], '5 פחות 2'],
    'b-cookie': ['היו ארבע עוגיות, ואדם אכל שתיים.', 2, ['עוגייה', 'עוגיות', 1], '4 פחות 2'],
    'b-candle': ['דלקו שישה נרות, וטל כיבה שלושה.', 3, ['נר', 'נרות'], '6 פחות 3'],
    'b-kids': ['היו שלושה ילדים, ואדם הלך הביתה.', 2, ['ילד', 'ילדים'], '3 פחות 1']
  };
  /* is there enough, is it the same: [the question, what is missing and what we do, why it is right, two or three words for a card (not, yes)] */
  var S = {
    'e-plate': ['יש צלחת לכל ילד?', 'חסרה צלחת אחת. מביאים עוד אחת, ויש לכולם.', 'שלושה ילדים ושלוש צלחות. יש לכולם.', 'חסרה צלחת', 'צלחת לכולם'],
    'e-chair': ['יש כיסא לכל ילד?', 'חסר כיסא אחד. מביאים עוד אחד, וכולם יושבים.', 'שלושה ילדים ושלושה כיסאות. יש לכולם.', 'חסר כיסא', 'כיסא לכולם'],
    'e-carrot': ['יש גזר לכל ארנב?', 'חסר גזר אחד. מביאים עוד אחד, ויש לכולם.', 'ארבעה ארנבים וארבעה גזרים. יש לכולם.', 'חסר גזר', 'גזר לכולם'],
    'e-hat': ['יש כובע לכל ילד?', 'חסר כובע אחד. מביאים עוד אחד, ויש לכולם.', 'שלושה ילדים ושלושה כובעים. יש לכולם.', 'חסר כובע', 'כובע לכולם'],
    'f-cookie': ['חילקו את העוגיות שווה?', 'לעומר שלוש, ולנועה רק אחת. מעבירים אחת, ועכשיו זה שווה.', 'לכל אחד שתי עוגיות. זה שווה.', 'שלוש ואחת', 'שתיים ושתיים'],
    'f-berry': ['חילקו את התותים שווה?', 'למאיה ארבעה, ולטל שניים. מעבירים אחד, ועכשיו זה שווה.', 'לכל אחד שלושה תותים. זה שווה.', 'ארבעה ושניים', 'שלושה ושלושה'],
    'f-cube': ['חילקו את הקוביות שווה?', 'לאדם חמש, ולמאיה רק אחת. מעבירים שתיים, ועכשיו זה שווה.', 'לכל אחד שלוש קוביות. זה שווה.', 'חמש ואחת', 'שלוש ושלוש'],
    /* a number in real life: [the question, what happened with the other number, what happened with the right one, …, before anything was done] */
    'l-lift': ['סבתא גרה בקומה 3. עומר לחץ נכון?', 'עומר לחץ על 5, והגיע לקומה אחרת. סבתא לא שם.', 'קומה 3! סבתא מחכה לעומר.', 'לחץ על 5', 'לחץ על 3'],
    'l-bus': ['לבית הספר נוסעים בקו 5. זה האוטובוס של מאיה?', 'זה קו 8, והוא נסע לים. מאיה לא הגיעה לבית הספר.', 'קו 5! מאיה הגיעה לבית הספר.', 'עולה על קו 8', 'עולה על קו 5'],
    'l-eggs': ['במתכון כתוב 2 ביצים. טל שם נכון?', 'טל שם 5 ביצים. הבלילה עלתה ונשפכה.', '2 ביצים, כמו במתכון. יצאה עוגה טובה.', 'שם 5 ביצים', 'שם 2 ביצים'],
    'l-house': ['אדם גר בבית מספר 4. נועה דופקת בדלת הנכונה?', 'זה בית מספר 5, ומישהו אחר פתח את הדלת.', 'בית מספר 4! אדם פתח, וקיבל מתנה.', 'דופקת ב־5', 'דופקת ב־4'],
    'l-shoe': ['המידה של אדם היא 30. הוא בחר נכון?', 'מידה 40 גדולה מדי. הנעל עפה, ואדם נפל.', 'מידה 30 בדיוק טובה. אפשר לרוץ!', 'מידה 40', 'מידה 30'],
    /* is it a half */
    'h-pizza': ['חתכו את הפיצה לשני חצאים?', '', 'שמים חלק על חלק. הם אותו גודל, וזה חצי.', '', 'חצי פיצה'],
    'h-pizzan': ['חתכו את הפיצה לשני חצאים?', 'שמים חלק על חלק. אחד גדול יותר, וזה לא חצי.', '', 'לא חצי', ''],
    'h-bread': ['חתכו את הלחם לשני חצאים?', '', 'שמים חלק על חלק. הם אותו גודל, וזה חצי.', '', 'חצי לחם'],
    'h-breadn': ['חתכו את הלחם לשני חצאים?', 'שמים חלק על חלק. אחד קטן יותר, וזה לא חצי.', '', 'לא חצי', ''],
    /* how we count */
    'k-ok': ['ספרו את הקוביות נכון?', '', 'לכל קובייה מספר אחד. יש ארבע קוביות.', '', 'ספרו נכון'],
    'k-skip': ['ספרו את הקוביות נכון?', 'דילגו על הקובייה הצהובה. סופרים כל אחת, ויש ארבע.', '', 'דילגו על אחת', ''],
    'k-twice': ['ספרו את הקוביות נכון?', 'ספרו את הקובייה הכחולה פעמיים. סופרים כל אחת פעם אחת, ויש ארבע.', '', 'ספרו פעמיים', '']
  };
  /* who has more: [the true sentence, the other one, how we see it] */
  var C = {
    'm-balloon': ['לנועה יש יותר בלונים?', 'לעומר יש יותר בלונים?', 'שמים בלון מול בלון. לנועה נשארו שניים בלי זוג, ולכן יש לה יותר.'],
    'm-tower': ['המגדל של מאיה גבוה יותר?', 'המגדל של אדם גבוה יותר?', 'שמים קובייה מול קובייה. למאיה חמש, ולאדם רק שלוש.'],
    'm-same': ['לטל ולנועה יש אותו מספר תפוחים?', 'לטל יש יותר תפוחים?', 'שמים תפוח מול תפוח. לכל אחד יש זוג, וזה שווה.'],
    'm-tall': ['הג׳ירפה גבוהה מהארנב?', 'הארנב גבוה מהג׳ירפה?', 'מסתכלים איפה הראש. הג׳ירפה גבוהה יותר.'],
    'm-long': ['הנחש הירוק ארוך יותר?', 'הנחש הכתום ארוך יותר?', 'שמים את שניהם מאותו קו. הירוק ארוך יותר.'],
    'm-heavy': ['הפיל כבד מהעכבר?', 'העכבר כבד מהפיל?', 'הצד של הפיל ירד, כי הפיל כבד יותר.'],
    'm-full': ['יש יותר מיץ כתום ממיץ סגול?', 'יש יותר מיץ סגול ממיץ כתום?', 'מסתכלים עד איפה המיץ מגיע. הכתום גבוה יותר.']
  };
  /* jumps on the path: [who, stands, jumps, where to, forward or back, a girl] */
  var JP = { 'j-32': ['נועה', 3, 2, 5, 1, 1], 'j-14': ['עומר', 1, 4, 5, 1, 0], 'j-62': ['מאיה', 6, 2, 8, 1, 1], 'j-52': ['טל', 5, 2, 3, 0, 0], 'j-73': ['אדם', 7, 3, 4, 0, 0], 'j-91': ['נועה', 9, 1, 8, 0, 1] };
  var jt = function (o) { return o[0] + (o[5] ? ' עומדת' : ' עומד') + ' על ' + o[1] + (o[5] ? ' וקופצת ' : ' וקופץ ') + o[2] + (o[4] ? ' קדימה.' : ' אחורה.'); };
  var both = function (text, img, ans, o) { return { text: text, img: P(img), ans: ans ? 1 : 0, yes: o, no: { img: o.img, text: o.text } }; };
  /* one situation as an item of the yes or no game */
  var J = function (k) {
    var a = k.split(':'), b = a[0], x = a[1], m = /^c(\d+)$/.exec(b), ok = /-ok$/.test(b), key = ok && b != 'k-ok' ? b.slice(0, -3) : b, n;
    if (m) { n = +m[1]; return both('יש כאן ' + cnt(+(x || n), T[n]) + '?', b, !x, { img: P(b + '-cnt'), text: 'סופרים: ' + upTo(n) + '. יש ' + cnt(n, T[n]) + '.' }); }
    if (A[b]) { n = A[b]; return both(n[0] + (b[0] == 'a' ? ' ביחד יש ' : b == 'b-candle' ? ' עדיין דולקים ' : ' נשארו ') + cnt(+(x || n[1]), n[2]) + '?', b, !x, { img: P(b + '-cnt'), text: n[3] + ' זה ' + n[1] + '. ' + (b[0] == 'a' ? 'יש ' : b == 'b-candle' ? 'דולקים ' : 'נשארו ') + cnt(n[1], n[2]) + '.' }); }
    if (C[b]) return both(C[b][x ? 1 : 0], b, !x, { img: P(b + '-see'), text: C[b][2] });
    if (JP[b]) { n = JP[b]; return both(jt(n) + (n[5] ? ' היא' : ' הוא') + ' מגיע' + (n[5] ? 'ה' : '') + ' ל־' + (x || n[3]) + '?', b, !x, { img: P(b + '-go'), text: n[1] + (n[4] ? ' ועוד ' : ' פחות ') + n[2] + ' זה ' + n[3] + '.' }); }
    var s = S[key], g = b[0];
    if (g == 'h') return both(s[0], b, !s[1], { img: P(b + '-see'), text: s[1] || s[2] });
    if (g == 'k') return both(s[0], b, b == 'k-ok', { img: P('k-see'), text: s[1] || s[2] });
    if (g == 'l') return both(s[0], b, ok, { img: P(key + (ok ? '-done' : '-hit')), text: ok ? s[2] : s[1] });
    return ok ? { text: s[0], img: P(b), ans: 1, yes: { text: s[2] }, no: { text: 'דווקא כן. ' + s[2] } } : both(s[0], b, 0, { img: P(b + '-fix'), text: s[1] });
  };
  /* how long the answer picture needs before the words come */
  var film = function (k) {
    k = k.replace(/^num-/, ''); var m = /^c(\d+)-cnt/.exec(k), n = m && +m[1];
    if (m) return 900 + n * (n > 7 ? 420 : 550); if (/^b-candle/.test(k)) return 3000; if (/-cnt$/.test(k)) return 1500 + A[k.slice(0, -4)][1] * 500; if (/-go$/.test(k)) return 1400 + JP[k.slice(0, -3)][2] * 800;
    return { 'm-balloon-see': 3700, 'm-tower-see': 4100, 'm-same-see': 4000, 'm-long-see': 3200, 'k-see': 4100, 'f-cube-fix': 4300, 'l-shoe-done': 3600 }[k] || (/^f-.*-fix$/.test(k) ? 3500 : /^h-.*-see$/.test(k) ? 3400 : /-(fix|see|hit|done)$/.test(k) ? 2500 : 0);
  };
  /* the steps: counting, sharing, adding */
  var ST = {
    count: [['s-row', 'מסדרים הכול בשורה'], ['s-touch', 'נוגעים בכל אחד, ואומרים מספר'], ['s-last', 'המספר האחרון אומר כמה יש']],
    share: [['s-one', 'אחת לי ואחת לך'], ['s-two', 'עוד אחת לי ועוד אחת לך'], ['s-same', 'בודקים שיש לשנינו אותו מספר']],
    add: [['s-a1', 'סופרים את הראשונים'], ['s-a2', 'מוסיפים עוד'], ['s-a3', 'סופרים את כולם ביחד']]
  };
  var e = function (s) { var m = /^([^א-ת\d\s]+)(.*)$/.exec(s); return { emoji: m[1], text: m[2].replace(/_/g, ' ') }; }, es = function (l, more) { return map(l, function (x) { return mk(e(x), more); }); };
  /* a question. The right answer is written first, and goes to place "at". An answer is words or a number, an emoji with a word, or a picture ('#c3', '#c3:words') */
  var qz = function (pic, text, opts, at) {
    var o = opts.map(function (x) { x = String(x); var c = x.split(':'); return x[0] == '#' ? { text: c[1] || '', img: P(c[0].slice(1)) } : /^[^א-ת\w"+−]/.test(x) ? e(x) : { text: x }; }), r = o.shift();
    opts.forEach(function (x, n) { var k = String(x).charAt(0) === '#' ? String(x).split(':')[0].slice(1) : ''; if (n && S[k] && S[k][2]) o[n - 1].why = S[k][2]; }); /* a wrong choice: what comes out of it */ o.splice(at || 0, 0, r);
    return mk(pic ? pic[0] == '#' ? { img: P(pic.slice(1)) } : { emoji: pic } : {}, { text: text, opts: o, ans: at || 0 });
  };
  var g = function (id, type, title, instr, items, more) { return mk({ id: 'b-num-' + id, type: type, title: title, instr: instr, bgArt: 'classroom', theme: 'sun', items: items }, more); };
  var yn = function (id, title, l, more) { return g(id, 'tf', title, 'מסתכלים, סופרים ועונים', map(l, J), mk({ tfView: 'scene', tfYes: 'כן', tfNo: 'לא' }, more)); };
  var steps = function (id, title, k, more) { return g(id, 'order', title, 'מה עושים קודם, ומה אחר כך?', ST[k].map(function (x) { return { text: x[1], img: P(x[0]) }; }), more); };
  var wi = function (l) { return l.map(function (x) { return { text: x[0], img: P(x[1]), opts: [mk({ text: x[2][0], img: P(x[2][1]) }, { ok: 1 }), { text: x[3][0], img: P(x[3][1]) }, { text: x[4][0], img: P(x[4][1]) }, { text: x[5][0], img: P(x[5][1]) }] }; }); };
  var bin = function (id, title, emoji, color) { return { id: id, title: title, emoji: emoji, color: color }; }, GREEN = '#58cc02', ORANGE = '#ff7a59', BLUE = '#1cb0f6';
  var RT = function (l, more) { return l.map(function (x, i) { return mk({ text: String(x) }, typeof more == 'function' ? more(x, i) : more); }); };
  var near = function (n, i) { var a = i % 2 ? n + 1 : Math.max(1, n - 1) == n ? n + 2 : n - 1, b = i % 3 ? n + 2 : n > 2 ? n - 2 : n + 3; if (b === a) b = a + 1; return [n, a, b]; };
  var spots = function (pic, l) { return l.map(function (x) { return { text: x[4], col: pic, x: x[1], y: x[2], r: x[3], b: { text: x[0] } }; }); };
  var G = [
    /* very easy: one press, one picture */
    g('one', 'quiz', 'אחד או הרבה?', 'הקשיבו, ולחצו על התמונה', [qz('', 'איפה יש תפוח אחד?', ['#q1', '#q8']), qz('', 'איפה יש הרבה תפוחים?', ['#q9', '#q1'], 1), qz('', 'איפה יש אחד?', ['#t1', '#t10'], 1), qz('', 'איפה יש הרבה?', ['#t10', '#t1']), qz('', 'איפה יש אצבע אחת?', ['#n1', '#n5'], 1)], { bgArt: 'garden' }),
    g('hear', 'flash', 'לוחצים ושומעים: מאחד עד חמש', 'לחצו על התמונה, ושמעו כמה יש', [1, 2, 3, 4, 5].map(function (n) { return { text: '', img: P('c' + n), b: { text: upTo(n) + '. ' + cnt(n, T[n]) } }; }), { shuffle: false }),
    g('mem3', 'memory', 'זיכרון קטן: אצבעות', 'מצאו שתי ידיים אותו דבר', [1, 3, 5].map(function (n) { return { text: String(n), img: P('n' + n) }; }), { memPair: 'same' }),
    g('big', 'quiz', 'מה גדול ומה קטן?', 'הקשיבו, ולחצו', [qz('', 'מה גדול?', ['🐘פיל', '🐭עכבר']), qz('', 'מה קטן?', ['🐜נמלה', '🐎סוס'], 1), qz('', 'מה גדול?', ['🏠בית', '🔑מפתח'], 1), qz('', 'מה קטן?', ['🐞חיפושית', '🐳לווייתן']), qz('', 'מה גדול?', ['🚌אוטובוס', '🚲אופניים'], 1)], { bgArt: 'jungle' }),
    g('see', 'quiz', 'איפה המספר?', 'הקשיבו, ולחצו על המספר', [[2, 5, 0], [1, 4, 1], [3, 8, 1], [5, 7, 0], [4, 9, 1], [7, 2, 0], [10, 6, 0]].map(function (x) { return qz('', 'איפה המספר ' + x[0] + '?', [x[0], x[1]], x[2]); }), { bgArt: 'rainbow' }),
    /* counting */
    yn('cnt5', 'כמה יש? סופרים עד 5', 'c2 c3:4 c1 c5:4 c4 c2:3 c5 c3', { bgArt: 'garden' }),
    yn('cnt10', 'כמה יש? סופרים עד 10', 'c6 c8:7 c7 c9:10 c10 c6:5 c8 c7:9 c9 c10:8', { pick: 8, bgArt: 'garden' }),
    yn('right', 'ספרו נכון?', 'k-ok k-skip k-twice', { rep: 2 }),
    steps('ocount', 'סדר פעולות: איך סופרים', 'count'),
    g('many', 'quiz', 'כמה יש בתמונה?', 'ספרו, ולחצו על המספר', [3, 1, 5, 2, 4, 6, 8, 7, 10, 9].map(function (n, i) { return qz('#c' + n, 'כמה ' + T[n][1] + ' יש?', near(n, i), i % 3); }), { pick: 8, bgArt: 'garden' }),
    g('fing', 'quiz', 'כמה אצבעות?', 'ספרו את האצבעות', [2, 5, 1, 3, 4, 7, 10, 6].map(function (n, i) { return qz('#n' + n, 'כמה אצבעות?', near(n, i), (i + 1) % 3); })),
    g('pair', 'match', 'כל מספר והתפוחים שלו', 'ספרו, והתאימו לכל תמונה את המספר', [1, 2, 3, 4, 5].map(function (n) { return { img: P('q' + n), b: { text: String(n) } }; }), { bgArt: 'garden' }),
    g('dice', 'memory', 'זיכרון: קובייה ומספר', 'מצאו לכל קובייה את המספר שלה', [1, 2, 3, 4, 5, 6].map(function (n) { return { img: P('d' + n), b: { text: String(n) } }; }), { memPair: 'custom', bgArt: 'party' }),
    g('listen', 'listen', 'שומעים ומוצאים: כמה יש?', 'הקשיבו, ולחצו על התמונה', [2, 3, 4, 5, 6, 7, 8, 10].map(function (n) { return { text: cnt(n, T[n]), img: P('c' + n) }; }), { bgArt: 'sky' }),
    g('count15', 'count', 'סופרים הרבה: עד 15', 'לחצו על כל אחד כדי לספור, ואז בחרו מספר', [['🐥', 'כמה אפרוחים?', 11], ['🍓', 'כמה תותים?', 12], ['🚗', 'כמה מכוניות?', 13], ['⭐', 'כמה כוכבים?', 15]].map(function (x) { return { emoji: x[0], text: x[1], n: x[2] }; }), { countOpts: 3, bgArt: 'garden' }),
    g('teens', 'quiz', 'עשר ועוד כמה?', 'עיגולים כחולים: עשרה. ספרו את הכתומים', [11, 13, 15, 12, 14, 18, 16, 20].map(function (n, i) { return qz('#t' + n, 'כמה עיגולים יש?', [n, n + (i % 2 ? 1 : -1), i % 3 ? n - 2 : n + 2], i % 3); }), { pick: 6 }),
    g('room', 'spot', 'כמה יש? מחפשים בחדר ובחצר', 'הסתכלו על התמונה ומצאו', spots('r', [['איפה יש שלושה?', 37.5, 53, 14, 'שלושה תפוחים'], ['איפה יש חמישה?', 75, 21, 15, 'חמישה ספרים'], ['איפה יש אחד?', 80, 82, 9, 'ארנב אחד'], ['איפה יש שתי מכוניות?', 74, 43, 13, 'שתי מכוניות'], ['איפה יש שישה?', 24, 91, 18, 'שישה כדורים']]).concat(spots('y', [['איפה יש ארבע ציפורים?', 71, 40, 15, 'ארבע ציפורים'], ['איפה יש חמישה?', 42, 90, 13, 'חמישה פרחים'], ['איפה יש שני ברווזים?', 71, 86, 14, 'שני ברווזים'], ['איפה יש שלושה?', 37.5, 27, 14, 'שלושה בלונים'], ['איפה יש כלב אחד?', 11, 82, 12, 'כלב אחד']])), { cols: [{ id: 'r', title: 'בחדר', img: P('room') }, { id: 'y', title: 'בחצר', img: P('yard') }], spotDots: 0, bgArt: 'home' }),
    /* the row of numbers */
    g('line5', 'order', 'מהמעט להרבה', 'סדרו: קודם הכי מעט, בסוף הכי הרבה', [1, 2, 3, 4, 5].map(function (n) { return { text: String(n), img: P('q' + n) }; }), { showNums: false, bgArt: 'garden' }),
    g('tens', 'order', 'סופרים בקפיצות של 10', 'סדרו מהקטן לגדול', RT([10, 20, 30, 40, 50]), { showNums: false, bgArt: 'rainbow' }),
    g('next', 'quiz', 'מה בא אחרי ומה בא לפני?', 'חשבו על שורת המספרים, ובחרו', [qz('', 'מה בא אחרי 3?', [4, 2, 6]), qz('', 'מה בא אחרי 5?', [6, 4, 9], 1), qz('', 'מה בא לפני 4?', [3, 5, 1], 2), qz('', 'מה בא אחרי 9?', [10, 8, 6]), qz('', 'מה בא לפני 8?', [7, 9, 5], 1), qz('', 'מה בא בין 5 ל־7?', [6, 8, 4], 2)], { bgArt: 'rainbow' }),
    g('miss', 'quiz', 'איזה מספר חסר?', 'הסתכלו על השורה, ומצאו מה חסר', [qz('', '1, 2, 3, ?', [4, 6, 2]), qz('', '3, 4, ?, 6', [5, 7, 2], 1), qz('', '?, 7, 8, 9', [6, 10, 5], 2), qz('', '10, 9, 8, ?', [7, 11, 6], 1), qz('', '2, 4, 6, ?', [8, 7, 9]), qz('', '10, 20, ?, 40', [30, 21, 50], 2)], { bgArt: 'rainbow' }),
    g('pop', 'balloon', 'פוצצו את המספרים הגדולים', 'פוצצו רק מספרים גדולים מ־5', RT([6, 7, 8, 9, 10], { ok: 1 }).concat(RT([1, 2, 3, 4, 5], { ok: 0 })), { bgArt: 'sky' }),
    g('letter', 'sort', 'מספר או אות?', 'גררו כל אחד למקום שלו', RT([3, 7, 5, 8], { col: 'c1' }).concat(RT(['א', 'מ', 'ש', 'ל'], { col: 'c2' })), { cols: [bin('c1', 'מספרים', '🔢', BLUE), bin('c2', 'אותיות', '🔤', ORANGE)] }),
    yn('jump', 'קופצים על שביל המספרים', 'j-32 j-52:4 j-14 j-62:7 j-73 j-91:7', { bgArt: 'garden' }),
    /* adding and taking away */
    steps('oadd', 'סדר פעולות: איך מחברים', 'add', { bgArt: 'garden' }),
    yn('add', 'כמה יש ביחד?', 'a-kids a-cars:3 a-birds a-berry:4 a-ducks', { bgArt: 'garden' }),
    yn('take', 'כמה נשאר?', 'b-kids b-balloon:3 b-cookie b-frogs:2 b-candle', { bgArt: 'garden' }),
    g('story', 'quiz', 'סיפורי חשבון', 'הקשיבו לסיפור, ובחרו מספר', ['a-kids', 'b-balloon', 'a-cars', 'b-frogs', 'a-birds', 'b-cookie', 'a-ducks', 'b-candle'].map(function (k, i) { var o = A[k]; return qz('#' + k, o[0] + (k[0] == 'a' ? ' כמה ביחד?' : ' כמה נשארו?'), [o[1], o[1] + 1, o[1] - 1], i % 3); }), { bgArt: 'garden' }),
    g('plus5', 'math', 'חיבור עד 5', 'כמה יש ביחד?', [], { op: '+', max: 5, rounds: 6, mathEmoji: '🐥', bgArt: 'farm' }),
    g('minus5', 'math', 'חיסור עד 5', 'כמה נשאר?', [], { op: '-', max: 5, rounds: 6, mathEmoji: '🍪', bgArt: 'kitchen' }),
    g('both20', 'math', 'חיבור וחיסור עד 20', 'פתרו את התרגיל', [], { op: 'both', max: 20, rounds: 8, mathVis: false, bgArt: 'rainbow' }),
    g('sums', 'match', 'תרגיל והתשובה שלו', 'התאימו לכל תרגיל את התשובה', [['2 + 1', 3], ['2 + 2', 4], ['3 + 2', 5], ['5 + 1', 6], ['5 + 5', 10]].map(function (x) { return { text: '\u2066' + x[0] + '\u2069', b: { text: String(x[1]) } }; }), { bgArt: 'rainbow' }),
    g('ten', 'quiz', 'כמה חסר עד 10?', 'ספרו את המשבצות הריקות', [9, 5, 8, 7, 6, 4].map(function (n, i) { return qz('#t' + n, 'כמה חסר עד 10?', [10 - n, 10 - n + 1, n == 9 ? 3 : 10 - n - 1], i % 3); })),
    g('snakes', 'snakes', 'סולמות ונחשים עם מספרים', 'לחצו על הקובייה והתקדמו', [['כמה זה 2 ועוד 1?', [3, 4, 2], 0], ['מה בא אחרי 7?', [8, 6, 9], 1], ['כמה זה 5 פחות 1?', [4, 5, 3], 2], ['מה גדול יותר?', [9, 3], 0], ['כמה אצבעות ביד אחת?', [5, 4, 10], 1], ['כמה זה 3 ועוד 3?', [6, 5, 7], 0]].map(function (x) { return qz('', x[0], x[1], x[2]); }), { board: 30, players: 2, bgArt: 'party' }),
    /* enough, the same, more, a half */
    yn('enough', 'יש מספיק לכולם?', 'e-plate e-hat-ok e-carrot e-chair e-plate-ok e-carrot-ok e-hat e-chair-ok', { bgArt: 'party' }),
    yn('share', 'חילקו שווה?', 'f-cookie f-berry-ok f-cube f-cookie-ok f-berry f-cube-ok', { bgArt: 'kitchen' }),
    steps('oshare', 'סדר פעולות: איך מתחלקים שווה', 'share', { bgArt: 'kitchen' }),
    g('wshare', 'whatif', 'מה עושים כשאין מספיק?', '', wi([
      ['למאיה אין צלחת.', 'e-plate', ['מביאים עוד צלחת', 'e-plate-fix'], ['לכולם יש, וכולם אוכלים', 'e-plate-ok'], ['לא עושים כלום', 'e-plate'], ['מאיה נשארת בלי אוכל', 'e-plate']],
      ['למאיה אין כיסא.', 'e-chair', ['מביאים עוד כיסא', 'e-chair-fix'], ['כולם יושבים ביחד', 'e-chair-ok'], ['לא עושים כלום', 'e-chair'], ['מאיה נשארת עומדת', 'e-chair']],
      ['לעומר שלוש עוגיות, ולנועה אחת.', 'f-cookie', ['עומר נותן אחת לנועה', 'f-cookie-fix'], ['לשניהם שתיים, ושניהם שמחים', 'f-cookie-ok'], ['עומר שומר הכול', 'f-cookie'], ['נועה עצובה', 'f-cookie']],
      ['לאדם חמש קוביות, ולמאיה אחת.', 'f-cube', ['אדם נותן שתיים למאיה', 'f-cube-fix'], ['לכל אחד שלוש, ובונים ביחד', 'f-cube-ok'], ['אדם שומר הכול', 'f-cube'], ['מאיה לא יכולה לבנות', 'f-cube']]]), { bgArt: 'home' }),
    yn('more', 'למי יש יותר?', 'm-balloon m-tower:no m-same m-balloon:no m-tower m-same:no', { bgArt: 'garden' }),
    yn('size', 'גבוה, ארוך, כבד ומלא', 'm-tall m-long:no m-heavy m-full m-tall:no m-long m-heavy:no m-full:no', { bgArt: 'garden' }),
    yn('half', 'זה חצי?', 'h-pizza h-breadn h-bread h-pizzan', { bgArt: 'kitchen' }),
    g('grow', 'order', 'מהקטן לגדול', 'סדרו: קודם הכי קטן, בסוף הכי גדול', es('🐜נמלה 🐭עכבר 🐶כלב 🐎סוס 🐳לווייתן'), { showNums: false, bgArt: 'jungle' }),
    g('heavy', 'sort', 'כבד או קל?', 'גררו כל דבר למקום שלו', es('🐘פיל 🚗מכונית 🛋️ספה 🚌אוטובוס', { col: 'c1' }).concat(es('🪶נוצה 🎈בלון 🍃עלה ✉️מכתב', { col: 'c2' })), { cols: [bin('c1', 'כבד', '🏋️', ORANGE), bin('c2', 'קל', '🎈', BLUE)] }),
    g('first', 'spot', 'מי ראשון ומי אחרון?', 'הסתכלו על התור ועל המרוץ', spots('l', [['מי ראשון בתור?', 55, 82, 6, 'ראשון'], ['מי שני בתור?', 43.5, 82, 6, 'שני'], ['מי באמצע התור?', 32, 82, 6, 'באמצע'], ['מי אחרון בתור?', 8.5, 82, 6, 'אחרון']]).concat(spots('c', [['מי ראשון במרוץ?', 72, 73, 10, 'ראשון'], ['מי שני במרוץ?', 48.5, 73, 10, 'שני'], ['מי אחרון במרוץ?', 25, 73, 10, 'אחרון']])), { cols: [{ id: 'l', title: 'בתור למגלשה', img: P('line') }, { id: 'c', title: 'במרוץ', img: P('race') }], spotDots: 0, bgArt: 'garden' }),
    /* numbers in real life */
    yn('life', 'המספר הנכון: מעלית, אוטובוס ובית', 'l-lift l-bus-ok l-house l-eggs-ok l-shoe l-lift-ok l-bus l-house-ok l-eggs l-shoe-ok', { pick: 8, bgArt: 'city' }),
    g('wlife', 'whatif', 'מה יקרה אם? מספרים בחיים', '', wi([
      ['סבתא גרה בקומה 3.', 'l-lift-ask', ['לוחצים על 3', 'l-lift-ok'], ['סבתא מחכה לנו', 'l-lift-done'], ['לוחצים על 5', 'l-lift'], ['מגיעים לקומה אחרת', 'l-lift-hit']],
      ['לבית הספר נוסעים בקו 5.', 'l-bus-ask', ['עולים על קו 5', 'l-bus-ok'], ['מגיעים לבית הספר', 'l-bus-done'], ['עולים על קו 8', 'l-bus'], ['מגיעים לים', 'l-bus-hit']],
      ['במתכון כתוב 2 ביצים.', 'l-eggs-ask', ['שמים 2 ביצים', 'l-eggs-ok'], ['יוצאת עוגה טובה', 'l-eggs-done'], ['שמים 5 ביצים', 'l-eggs'], ['הבלילה נשפכת', 'l-eggs-hit']],
      ['אדם גר בבית מספר 4.', 'l-house-ask', ['דופקים בבית 4', 'l-house-ok'], ['אדם פותח את הדלת', 'l-house-done'], ['דופקים בבית 5', 'l-house'], ['מישהו אחר פותח', 'l-house-hit']],
      ['המידה של אדם היא 30.', 'l-shoe-ask', ['לוקחים מידה 30', 'l-shoe-ok'], ['אפשר לרוץ', 'l-shoe-done'], ['לוקחים מידה 40', 'l-shoe'], ['הנעל עפה, ונופלים', 'l-shoe-hit']]]), { bgArt: 'city' }),
    g('where', 'find', 'איפה רואים מספרים?', 'לחצו על כל דבר שיש עליו מספרים', es('📞טלפון 🕐שעון 📅לוח_שנה 📏סרגל 🧮חשבונייה', { ok: 1 }).concat(es('🍎תפוח 🌳עץ 🧸דובי ☁️ענן', { ok: 0 }))),
    g('riddle', 'quiz', 'חידות מספרים', 'הקשיבו לחידה, ובחרו', [qz('', 'אני בא אחרי 4 ולפני 6. מי אני?', [5, 3, 7], 1), qz('', 'אני מספר האצבעות בשתי ידיים. מי אני?', [10, 5, 8]), qz('', 'אני מספר הגלגלים במכונית. מי אני?', [4, 2, 6], 2), qz('', 'אני 2 ועוד 2 ועוד 2. מי אני?', [6, 4, 8]), qz('', 'אני הכי קטן מכולם. מי אני?', [1, 9, 5], 1)], { bgArt: 'rainbow' }),
    g('moves', 'wheel', 'גלגל תנועה: כמה פעמים?', 'סובבו, ועשו את זה ביחד', es('👏מוחאים_כף_3_פעמים 🦘קופצים_5_פעמים 🦶רוקעים_4_פעמים 🙆מתמתחים_2_פעמים 🌀מסתובבים_פעם_אחת 👋מנופפים_6_פעמים'), { sticker: '', bgArt: 'party' })
  ];
  window.NUM = WSET('num', { tp: 'math', sg: ['num', '🔢', 'חשבון ומספרים'], jb: 'b-num-cnt5', S: S, J: J, G: G, ST: ST, C: C, A: A, T: T, JP: JP, cnt: cnt, film: film });
})();
