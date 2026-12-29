/* Language and words, in one place. The engine (core.html), the player (h/m/play.html) and the pages (app.js) all read it from here, like m/road.js.
   A picture '@lang-x' is m/p/lang-x.svg, drawn by tools/scenes/lang.js. LANG.S: what each picture shows. LANG.G: the ready games. Plain old JavaScript, because legacy.js needs it too */
(function () {
  var P = function (k) { return '@lang-' + k; };
  /* a picture and the one sentence that is true about it */
  var S = {
    'p-on': 'הכדור על השולחן', 'p-under': 'הכדור מתחת לשולחן', 'p-next': 'הכדור ליד השולחן', 'p-in': 'הכדור בתוך הקופסה', 'p-behind': 'הכדור מאחורי הקופסה', 'p-front': 'הכדור לפני הקופסה', 'p-between': 'הכדור בין הכיסאות', 'p-above': 'הבלון מעל השולחן',
    'w-dogcat': 'הכלב רודף אחרי החתול', 'w-catdog': 'החתול רודף אחרי הכלב', 'w-girlgive': 'הילדה נותנת כדור לילד', 'w-boygive': 'הילד נותן כדור לילדה', 'w-dadread': 'אבא קורא לילדה סיפור', 'w-girlread': 'הילדה קוראת לאבא סיפור', 'w-boypull': 'הילד מושך את הילדה בעגלה', 'w-girlpull': 'הילדה מושכת את הילד בעגלה', 'w-one': 'ילד אחד קופץ', 'w-many': 'הרבה ילדים קופצים',
    'v-eat': 'הילד אוכל', 'v-drink': 'הילדה שותה מים', 'v-sleep': 'הילד ישן', 'v-read': 'הילדה קוראת ספר', 'v-run': 'הילד רץ', 'v-draw': 'הילדה מציירת', 'v-dance': 'הילדה רוקדת', 'v-open': 'הילד פותח את הדלת', 'v-close': 'הילד סוגר את הדלת', 'v-cry': 'הילד עצוב', 'v-wash': 'הילדה שוטפת ידיים'
  };
  /* one word for a small card */
  var N = { 'v-eat': 'אוכל', 'v-drink': 'שותה', 'v-sleep': 'ישן', 'v-read': 'קוראת', 'v-run': 'רץ', 'v-draw': 'מציירת', 'v-dance': 'רוקדת', 'v-open': 'פותח', 'v-close': 'סוגר', 'v-cry': 'עצוב', 'v-wash': 'שוטפת',
    'p-on': 'על השולחן', 'p-under': 'מתחת לשולחן', 'p-next': 'ליד השולחן', 'p-in': 'בתוך הקופסה', 'p-behind': 'מאחורי הקופסה', 'p-front': 'לפני הקופסה', 'p-between': 'בין הכיסאות', 'p-above': 'מעל השולחן' };
  /* does the sentence fit the picture? 'p-on' = the true sentence. 'p-under:p-on' = the picture shows under, the sentence says on.
     The pupil always gets to see what the wrong sentence looks like: the words change, and the picture changes with them */
  var J = function (k) {
    var a = k.split(':'), t = S[a[0]], c = S[a[1]];
    if (!c) return { text: t, img: P(a[0]), ans: 1, yes: { text: 'המשפט והתמונה מתאימים.' }, no: { text: 'דווקא מתאים. ' + t + '.' } };
    return { text: c, img: P(a[0]), ans: 0, yes: { img: P(a[1]), text: 'ככה נראה "' + c + '". בתמונה שלנו ' + t + '.' }, no: { img: P(a[1]), text: 'ככה נראה "' + c + '". זו תמונה אחרת.' } };
  };
  /* asking with words, or with a board: [what happens, what the child says, and then, what the child does instead, and then] */
  var A = {
    water: ['נועה צמאה. מה היא תעשה?', 'אומרת: "מים, בבקשה"', 'אמא הבינה מיד, ונועה קיבלה מים.', 'רק עושה "אהה"', 'אמא לא הבינה, והביאה תפוח. אפשר לומר "מים", או להראות בלוח.'],
    ball: ['טל רוצה לשחק עם עומר. מה הוא יעשה?', 'שואל: "אפשר לשחק איתך?"', 'עומר שמח, והם משחקים ביחד.', 'חוטף את הכדור', 'עומר עצוב, והמשחק נגמר. שואלים "אפשר לשחק איתך?"'],
    again: ['אדם לא הבין את המורה. מה הוא יעשה?', 'אומר: "לא הבנתי, אפשר שוב?"', 'המורה הסבירה בדרך אחרת, ועכשיו זה ברור.', 'שותק', 'המורה לא יודעת שאדם לא הבין. אפשר להרים יד ולבקש "שוב, בבקשה".'],
    hurt: ['למאיה כואבת הרגל. מה היא תעשה?', 'אומרת: "כואבת לי הרגל"', 'המורה יודעת איפה כואב, ושמה פלסטר.', 'בוכה ולא מראה איפה', 'המורה רוצה לעזור, ולא יודעת מה כואב. אומרים או מראים איפה כואב.'],
    rest: ['לטל רועש מדי בכיתה. מה הוא יעשה?', 'אומר: "אני צריך הפסקה"', 'טל יושב בפינה שקטה, ונעים לו.', 'זורק את הספר', 'הספר נפל, ועדיין רועש. אומרים "אני צריך הפסקה", או מראים כרטיס.'],
    hello: ['אדם פוגש את נועה בבוקר. מה הוא יעשה?', 'אומר: "בוקר טוב!"', 'נועה שמחה, ואומרת גם היא "בוקר טוב".', 'עובר ולא אומר כלום', 'נועה חיכתה לשלום, והיא קצת עצובה. אפשר גם רק לנופף.']
  };
  var map = function (l, f) { return l.split(' ').map(f); }, mk = function (o, m) { for (var x in m || {}) o[x] = m[x]; return o; };
  /* the same moments as a true or false game: were they understood? */
  var U = { water: ['נועה צמאה. היא אומרת: "מים, בבקשה"', 'נועה צמאה. היא רק עושה "אהה"'], again: ['המורה הסבירה, ואדם לא הבין. הוא אומר: "אפשר שוב?"', 'המורה הסבירה, ואדם לא הבין. הוא שותק'], hurt: ['מאיה קיבלה מכה. היא אומרת: "כואבת לי הרגל"', 'מאיה קיבלה מכה. היא בוכה, ולא מראה איפה כואב'], rest: ['רועש בכיתה, וקשה לטל. הוא אומר: "אני צריך הפסקה"', 'רועש בכיתה, וקשה לטל. הוא זורק את הספר'] };
  var UJ = function (k) {
    var a = k.split(':'), t = A[a[0]], no = a[1] == 'no', img = P('t-' + a[0]), out = { img: P('t-' + a[0] + (no ? '-no' : '-yes')), text: no ? t[4] : t[2] };
    return { text: U[a[0]][no ? 1 : 0], img: img, ans: no ? 0 : 1, yes: out, no: no ? out : { img: out.img, text: 'דווקא הבינו. ' + t[2] } };
  };
  UJ.has = function (k) { return !!U[k]; };
  /* one item: a drawn emoji with its word, or one of our scenes */
  var e = function (s) { var m = /^([^א-ת\s]+)(.*)$/.exec(s); return { emoji: m[1], text: m[2].replace(/_/g, ' ') }; }, es = function (l, more) { return map(l, function (x) { return mk(e(x), more); }); };
  var opt = function (t, k, ok) { var o = { text: t, img: P(k) }; if (ok) o.ok = 1; return o; }, card = function (T) { return function (k) { return { text: T[k], img: P(k) }; }; };
  /* a question. The right answer is written first, and goes to place "at". An answer is a word, an emoji with a word, or a scene ('#v-eat') */
  var qz = function (pic, text, opts, at) {
    var o = opts.map(function (x) { return x[0] == '#' ? { text: '', img: P(x.slice(1)) } : /^[^א-ת\w"]/.test(x) ? e(x) : { text: x }; }), r = o.shift();
    opts.forEach(function (x, n) { var k = String(x).charAt(0) === '#' ? String(x).split(':')[0].slice(1) : ''; if (n && S[k] && S[k][2]) o[n - 1].why = S[k][2]; }); /* a wrong choice: what comes out of it */ o.splice(at || 0, 0, r);
    return mk(pic ? pic[0] == '#' ? { img: P(pic.slice(1)) } : { emoji: pic } : {}, { text: text, opts: o, ans: at || 0 });
  };
  /* two things that go together, both with a picture. And: a picture, and the word that is dragged to it */
  var pr = function (l) { return map(l, function (x) { var a = x.split('|'); return mk(e(a[0]), { b: e(a[1]) }); }); }, wd = function (l) { return l.map(function (x) { return { emoji: x[0], text: x[2] || '', b: { text: x[1] } }; }); };
  var st = function (l) { return l.map(function (x) { return { text: x[1], img: P(x[0]) }; }); };
  var g = function (id, lv, type, title, instr, items, more) { return mk({ id: 'b-lg-' + id, lv: lv, type: type, title: title, instr: instr, bgArt: 'class', theme: 'sun', items: items }, more); };
  var fit = function (id, lv, title, l, art) { return g(id, lv, 'tf', title, 'המשפט מתאים לתמונה?', map(l, J), { tfView: 'scene', tfYes: 'מתאים', tfNo: 'לא מתאים', bgArt: art || 'home' }); };
  var wi = function (k) { var a = A[k]; return { text: a[0], img: P('t-' + k), opts: [opt(a[1], 't-' + k + '-yes', 1), opt(a[2], 't-' + k + '-yes'), opt(a[3], 't-' + k + '-no'), opt(a[4], 't-' + k + '-no')] }; };
  var W = function (s) { return s.split(' ').map(function (t) { return { text: t }; }); }, line = { showNums: false, colorMode: 'none' };
  var bin = function (id, title, emoji, color) { return { id: id, title: title, emoji: emoji, color: color }; }, BLUE = '#1cb0f6', GREEN = '#58cc02', ORANGE = '#ff9600';
  var BALLOON = [['s-1', 'אבא נותן לנועה בלון'], ['s-2', 'הרוח לוקחת את הבלון'], ['s-3', 'הבלון נתקע בעץ'], ['s-4', 'אבא עולה בסולם'], ['s-5', 'נועה שמחה, והבלון ביד']], DOG = [['d-1', 'טל מטייל עם הכלב'], ['d-2', 'הכלב רץ אחרי חתול'], ['d-3', 'טל לא רואה את הכלב'], ['d-4', 'הכלב יוצא מהשיח'], ['d-5', 'טל מחבק את הכלב']];
  var CATS = [['g-1', 'חתול'], ['g-2', 'חתול ישן'], ['g-3', 'חתול ישן על הספה']], GIRL = [['g-4', 'ילדה'], ['g-5', 'ילדה מציירת'], ['g-6', 'ילדה מציירת פרח']];

  /* talking and understanding, from the easiest */
  var talk = [
    g('two', 'e', 'quiz', 'מילה ושתי תמונות', 'הקשיבו למילה, ולחצו על התמונה', [qz('', 'איפה הכלב?', ['🐶', '🚗']), qz('', 'איפה הכדור?', ['⚽', '🍌'], 1), qz('', 'איפה התפוח?', ['🍎', '👟'], 1), qz('', 'איפה הבית?', ['🏠', '🐟']), qz('', 'איפה החתול?', ['🐱', '🎈'], 1), qz('', 'איפה המכונית?', ['🚗', '🍞'])], { bgArt: 'park' }),
    g('hear', 'e', 'flash', 'לוחצים ושומעים משפט', 'לחצו על התמונה, ושמעו מה קורה בה', map('v-eat v-drink v-sleep v-run v-dance v-wash', function (k) { return { text: '', img: P(k), b: { text: S[k] } }; }), { bgArt: 'home' }),
    g('who2', 'e', 'quiz', 'מי ישן? מי אוכל?', 'הקשיבו, ולחצו על התמונה', [qz('', 'מי אוכל?', ['#v-eat', '#v-sleep']), qz('', 'מי ישן?', ['#v-sleep', '#v-run'], 1), qz('', 'מי שותה?', ['#v-drink', '#v-dance']), qz('', 'מי רץ?', ['#v-run', '#v-eat'], 1), qz('', 'מי קוראת ספר?', ['#v-read', '#v-wash']), qz('', 'מי רוקדת?', ['#v-dance', '#v-draw'], 1)], { bgArt: 'home' }),
    g('mem3', 'e', 'memory', 'זיכרון קטן: שלוש מילים', 'מצאו שתי תמונות אותו דבר', map('v-eat v-sleep v-run', card(N)), { memPair: 'same', bgArt: 'spring' }),
    g('first', 'e', 'listen', 'מילים ראשונות', 'הקשיבו למילה, ולחצו על התמונה', es('👩אמא 👨אבא 💧מים ⚽כדור 🍞לחם 🐶כלב'), { bgArt: 'spring' }),
    g('wear', 'em', 'sort', 'אוכלים או לובשים?', 'גררו כל תמונה למקום שלה', es('🍎תפוח 🍞לחם 🍌בננה', { col: 'c1' }).concat(es('👕חולצה 🧦גרביים 🧢כובע', { col: 'c2' })), { cols: [bin('c1', 'אוכלים', '😋', GREEN), bin('c2', 'לובשים', '👕', BLUE)], bgArt: 'home' }),
    fit('where', 'emh', 'איפה הכדור? מתאים או לא', 'p-on p-under:p-on p-in p-next:p-in p-under p-behind:p-front p-between p-above:p-on'),
    fit('does', 'emh', 'מה הם עושים? מתאים או לא', 'v-sleep v-eat:v-sleep v-drink v-draw:v-read v-run v-open:v-close v-wash v-dance:v-cry'),
    fit('whom', 'mh', 'מי עושה למי? מתאים או לא', 'w-dogcat w-dogcat:w-catdog w-girlgive w-boygive:w-girlgive w-boypull w-girlpull:w-boypull w-dadread w-girlread:w-dadread', 'park'),
    g('und', 'emh', 'tf', 'הבינו אותם?', 'הבינו מה הם רוצים?', map('water:no water again hurt:no rest again:no hurt rest:no', UJ), { tfView: 'scene', tfYes: 'הבינו', tfNo: 'לא הבינו' }),
    g('what', 'mh', 'whatif', 'מה יקרה אם? מבקשים במילים', '', map('water ball again hurt rest hello', wi)),
    g('lverb', 'em', 'listen', 'שומעים משפט ומוצאים', 'הקשיבו למשפט, ולחצו על התמונה', map('v-eat v-drink v-sleep v-read v-run v-draw v-open v-wash', card(S)), { bgArt: 'home' }),
    g('lplace', 'mh', 'listen', 'איפה הכדור? שומעים ומוצאים', 'הקשיבו, ולחצו על התמונה', map('p-on p-under p-in p-next p-behind p-front p-between', card(S)), { bgArt: 'home' }),
    g('room', 'emh', 'spot', 'מה קורה בחדר?', 'הסתכלו על החדר ומצאו', [['מי קוראת ספר?', 72, 56, 9, 'יושבת על הספה וקוראת'], ['מי נמצא מתחת לשולחן?', 28, 78, 10, 'הכלב מתחת לשולחן'], ['מי ישן על הספה?', 87, 60, 8, 'החתול ישן'], ['איפה הכדור?', 33, 52, 6, 'הכדור על השולחן'], ['מי אוכל תפוח?', 51, 78, 9, 'הילד מחזיק תפוח'], ['מה נמצא בתוך הקופסה?', 93, 80, 9, 'ארנב בתוך הקופסה'], ['מי מנופפת לשלום?', 10, 84, 10, 'הילדה אומרת שלום']].map(function (x) { return { text: x[4], col: 'sc', x: x[1], y: x[2], r: x[3], b: { text: x[0] } }; }), { cols: [{ id: 'sc', title: '', img: P('room') }], spotDots: 0, bgArt: 'home' }),
    g('memv', 'em', 'memory', 'זיכרון: מה הם עושים?', 'מצאו לכל תמונה את המילה שלה', map('v-eat v-drink v-sleep v-draw v-dance v-open', card(N)), { memPair: 'split' }),
    g('grow', 'em', 'order', 'המשפט גדל: חתול ישן', 'סדרו מהמשפט הקצר למשפט הארוך', st(CATS), { bgArt: 'home' }),
    g('grow2', 'em', 'order', 'המשפט גדל: ילדה מציירת', 'סדרו מהמשפט הקצר למשפט הארוך', st(GIRL)),
    g('uses', 'mh', 'quiz', 'במה משתמשים?', 'בחרו במה משתמשים', [qz('🌧️', 'יורד גשם. מה לוקחים?', ['☂️מטרייה', '🕶️משקפי_שמש', '✂️מספריים']), qz('🚪', 'הדלת נעולה. במה פותחים?', ['🔑מפתח', '🥄כף', '🖍️צבע'], 1), qz('🍲', 'במה אוכלים מרק?', ['🥄כף', '🪥מברשת_שיניים', '🔑מפתח'], 2), qz('📄', 'במה גוזרים נייר?', ['✂️מספריים', '🧦גרביים', '🥄כף']), qz('🦷', 'במה מצחצחים שיניים?', ['🪥מברשת_שיניים', '✏️עיפרון', '☂️מטרייה'], 1), qz('🌙', 'במה מאירים בחושך?', ['🔦פנס', '⚽כדור', '🧢כובע'], 2)]),
    g('pairs', 'em', 'memory', 'מה הולך ביחד?', 'מצאו שני דברים שהולכים ביחד', pr('🔑מפתח|🚪דלת 🐝דבורה|🍯דבש 🐶כלב|🦴עצם 🌧️גשם|☂️מטרייה 🦶רגל|🧦גרביים 🌙לילה|🛏️מיטה'), { memPair: 'custom' }),
    g('fam', 'em', 'odd', 'מה לא שייך? כלי אוכל', '', es('🥄כף 🍴מזלג 🍽️צלחת 🥛כוס 🥣קערה', { ok: 1 }).concat(es('🐱חתול 👟נעל 🚗מכונית 🎈בלון')), { rounds: 5, bgArt: 'kitchen' }),
    g('fam3', 'emh', 'sort', 'חיות, בגדים או פירות?', 'גררו כל מילה למשפחה שלה', es('🐶כלב 🐮פרה 🐰ארנב', { col: 'c1' }).concat(es('👕חולצה 👖מכנסיים 🧥מעיל', { col: 'c2' }), es('🍌בננה 🍇ענבים 🍓תות', { col: 'c3' })), { cols: [bin('c1', 'חיות', '🐾', GREEN), bin('c2', 'בגדים', '👕', BLUE), bin('c3', 'פירות', '🍓', ORANGE)] }),
    g('opp2', 'emh', 'memory', 'זיכרון הפכים', 'מצאו שני הפכים', pr('🐘גדול|🐜קטן ☀️יום|🌙לילה 🔥חם|🧊קר 🐇מהר|🐢לאט 😀שמח|😢עצוב 🔊רועש|🤫שקט'), { memPair: 'custom' }),
    g('opp3', 'mh', 'match', 'עוד הפכים', 'גררו את המילה ההפוכה', wd([['🦒', 'נמוך', 'גבוה'], ['🐢', 'מהר', 'לאט'], ['🌧️', 'יבש', 'רטוב'], ['🪶', 'כבד', 'קל'], ['👵', 'צעיר', 'זקן']])),
    g('riddle', 'mh', 'quiz', 'חידות: מי אני?', 'הקשיבו לחידה, ובחרו', [qz('', 'אני צהובה, ומקלפים אותי. מי אני?', ['🍌בננה', '🍎תפוח', '🍇ענבים'], 1), qz('', 'יש לי חדק ארוך. מי אני?', ['🐘פיל', '🐱חתול', '🐟דג']), qz('', 'אני עגול, ובועטים בי. מי אני?', ['⚽כדור', '📖ספר', '🧦גרביים'], 2), qz('', 'יש לי ארבעה גלגלים, ואני נוסעת. מי אני?', ['🚗מכונית', '✈️מטוס', '🪑כיסא'], 1), qz('', 'אני מאיר בלילה, בשמיים. מי אני?', ['🌙ירח', '🌳עץ', '🍞לחם']), qz('', 'פותחים אותי כשיורד גשם. מי אני?', ['☂️מטרייה', '🧢כובע', '🎈בלון'], 2)]),
    g('wh', 'mh', 'quiz', 'מי? מה? איפה?', 'הסתכלו על התמונה, ובחרו תשובה', [qz('#v-sleep', 'מי ישן?', ['הילד', 'הכלב', 'אמא']), qz('#v-eat', 'מה הילד עושה?', ['אוכל', 'רץ', 'ישן'], 1), qz('#p-under', 'איפה הכדור?', ['מתחת לשולחן', 'על השולחן', 'בתוך הקופסה'], 2), qz('#w-dogcat', 'אחרי מי הכלב רודף?', ['אחרי החתול', 'אחרי הילד', 'אחרי הכדור']), qz('#v-wash', 'למה הילדה שוטפת ידיים?', ['כדי שיהיו נקיות', 'כדי לישון', 'כדי לצייר'], 1), qz('#v-sleep', 'מתי ישנים?', ['בלילה', 'בהפסקה', 'בארוחה'], 2)]),
    g('many', 'mh', 'quiz', 'אחד או הרבה?', 'בחרו את המילה שמתאימה', [qz('#w-one', 'מי קופץ?', ['ילד', 'ילדים']), qz('#w-many', 'מי קופצים?', ['ילדים', 'ילד'], 1), qz('🐱', 'חתול אחד, הרבה ___', ['חתולים', 'חתול'], 1), qz('🌸', 'פרח אחד, הרבה ___', ['פרחים', 'פרח']), qz('🚗', 'מכונית אחת, הרבה ___', ['מכוניות', 'מכונית'], 1), qz('⭐', 'כוכב אחד, הרבה ___', ['כוכבים', 'כוכב'])]),
    g('heshe', 'mh', 'quiz', 'הוא או היא?', 'בחרו את המילה שמתאימה לתמונה', [qz('#v-eat', 'הילד ___', ['אוכל', 'אוכלת']), qz('#v-dance', 'הילדה ___', ['רוקדת', 'רוקד'], 1), qz('#v-run', 'הילד ___', ['רץ', 'רצה'], 1), qz('#v-read', 'הילדה ___ ספר', ['קוראת', 'קורא']), qz('#v-sleep', 'הילד ___', ['ישן', 'ישנה'], 1), qz('#v-draw', 'הילדה ___', ['מציירת', 'מצייר'])]),
    g('st1', 'emh', 'order', 'סיפור: הבלון של נועה', 'סדרו את הסיפור', st(BALLOON), { bgArt: 'park' }),
    g('st1q', 'mh', 'quiz', 'הבלון של נועה: מה קרה?', 'ענו על שאלות על הסיפור', [qz('#s-1', 'מה נועה קיבלה?', ['🎈בלון', '⚽כדור', '🍎תפוח']), qz('#s-2', 'מי לקח את הבלון?', ['הרוח', 'הכלב', 'אמא'], 1), qz('#s-3', 'איפה הבלון נתקע?', ['בעץ', 'בבית', 'במים'], 2), qz('#s-3', 'איך נועה מרגישה?', ['עצובה', 'שמחה'], 1), qz('#s-4', 'מי עזר לנועה?', ['אבא', 'המורה', 'חבר']), qz('#s-5', 'ומה קרה בסוף?', ['הבלון חזר לנועה', 'הבלון התפוצץ'], 1)], { bgArt: 'park', shuffle: false }),
    g('st2', 'emh', 'order', 'סיפור: איפה הכלב?', 'סדרו את הסיפור', st(DOG), { bgArt: 'park' }),
    g('st2q', 'mh', 'quiz', 'איפה הכלב? מה קרה?', 'ענו על שאלות על הסיפור', [qz('#d-1', 'עם מי טל מטייל?', ['🐶הכלב', '🐱החתול', '🐰הארנב']), qz('#d-2', 'אחרי מי הכלב רץ?', ['אחרי החתול', 'אחרי הכדור', 'אחרי טל'], 1), qz('#d-3', 'איפה הכלב התחבא?', ['מאחורי השיח', 'בבית', 'על העץ'], 2), qz('#d-3', 'איך טל מרגיש?', ['עצוב', 'שמח']), qz('#d-5', 'ומה קרה בסוף?', ['טל מצא את הכלב', 'טל הלך לישון'], 1)], { bgArt: 'park', shuffle: false })
  ];
  /* letters, sounds, words and sentences to read */
  var letters = [
    g('clap', 'em', 'quiz', 'כמה מחיאות כפיים?', 'אמרו את המילה לאט, ומחאו כף לכל חלק', [qz('🐟', 'דג', ['1', '2', '3']), qz('🎈', 'בלון', ['2', '1', '3'], 1), qz('🍌', 'בננה', ['3', '1', '2'], 2), qz('🌳', 'עץ', ['1', '2', '3']), qz('🐱', 'חתול', ['2', '1', '3'], 1), qz('☂️', 'מטרייה', ['3', '1', '2'], 2)], { shuffle: false }),
    g('rhyme', 'em', 'memory', 'זיכרון חרוזים', 'מצאו שתי מילים שמתחרזות', pr('🏠בית|🫒זית 🎈בלון|🪟חלון 🐒קוף|🥁תוף ✈️מטוס|🥛כוס 🌸פרח|🧊קרח 🔑מפתח|🍉אבטיח'), { memPair: 'custom' }),
    g('rhymeq', 'emh', 'quiz', 'מה מתחרז?', 'בחרו את המילה שנגמרת באותו צליל', [qz('🏠', 'מה מתחרז עם בית?', ['🫒זית', '🐶כלב', '🍎תפוח']), qz('🎈', 'מה מתחרז עם בלון?', ['🪟חלון', '🌳עץ', '🐟דג'], 1), qz('🐒', 'מה מתחרז עם קוף?', ['🥁תוף', '🚗מכונית', '🍞לחם'], 2), qz('✈️', 'מה מתחרז עם מטוס?', ['🥛כוס', '🐱חתול', '⚽כדור']), qz('🌸', 'מה מתחרז עם פרח?', ['🧊קרח', '🍌בננה', '🎁מתנה'], 1), qz('🔑', 'מה מתחרז עם מפתח?', ['🍉אבטיח', '🐟דג', '👟נעל'], 2)]),
    g('open2', 'mh', 'quiz', 'באיזו אות מתחיל? עוד מילים', 'בחרו את האות הראשונה', [qz('🐱', 'חתול', ['ח', 'ל', 'ת']), qz('🎈', 'בלון', ['ב', 'נ', 'ל'], 1), qz('🚗', 'מכונית', ['מ', 'כ', 'ת'], 2), qz('🥕', 'גזר', ['ג', 'ז', 'ר']), qz('🐘', 'פיל', ['פ', 'ל', 'י'], 1), qz('🍋', 'לימון', ['ל', 'מ', 'נ'], 2)]),
    g('mem', 'mh', 'find', 'מה מתחיל באות מ?', 'לחצו על כל מה שמתחיל באות מ', es('🔑מפתח ☂️מטרייה ✈️מטוס 💧מים', { ok: 1 }).concat(es('🐶כלב 🍌בננה 🏠בית 🐟דג'))),
    g('bsh', 'mh', 'sort', 'ב או ש?', 'באיזו אות המילה מתחילה?', es('🏠בית 🎈בלון 🍌בננה', { col: 'c1' }).concat(es('☀️שמש 🕐שעון 🦷שן', { col: 'c2' })), { cols: [bin('c1', 'ב', '', GREEN), bin('c2', 'ש', '', BLUE)] }),
    g('last', 'h', 'quiz', 'באיזו אות נגמר?', 'בחרו את האות האחרונה', [qz('🐶', 'כלב', ['ב', 'כ', 'ל'], 1), qz('🐘', 'פיל', ['ל', 'פ', 'י']), qz('⚽', 'כדור', ['ר', 'כ', 'ד'], 2), qz('🍓', 'תות', ['ת', 'ו', 'ט']), qz('🏠', 'בית', ['ת', 'ב', 'י'], 1), qz('🐟', 'דג', ['ג', 'ד', 'ב'], 2)]),
    g('abc', 'mh', 'order', 'סדר האותיות: א עד ו', 'סדרו את האותיות לפי הסדר', W('א ב ג ד ה ו'), line),
    g('fin', 'h', 'match', 'אותיות סופיות', 'גררו לכל אות את האות הסופית שלה', ['כך', 'מם', 'נן', 'פף', 'צץ'].map(function (x) { return { text: x[0], b: { text: x[1] } }; })),
    g('sp3', 'mh', 'spell', 'בונים מילים קצרות', 'הסתכלו על התמונה ובנו את המילה', es('🌳עץ 🕯️נר 🐻דוב 🦷שן 🐒קוף'), { ghost: true }),
    g('spf', 'h', 'spell', 'בונים מילים של אוכל', 'הסתכלו על התמונה ובנו את המילה', es('🥕גזר 🍞לחם 🍎תפוח 🍌בננה 🥛חלב'), { ghost: true, bgArt: 'kitchen' }),
    g('read', 'mh', 'match', 'קוראים מילה ומתאימים', 'גררו את המילה לתמונה הנכונה', wd([['🏠', 'בית'], ['⚽', 'כדור'], ['🍞', 'לחם'], ['☀️', 'שמש'], ['🐻', 'דוב']])),
    g('reads', 'h', 'quiz', 'קוראים משפט ומוצאים תמונה', 'קראו את המשפט, ולחצו על התמונה', [qz('', 'הילדה שותה מים', ['#v-drink', '#v-wash', '#v-dance']), qz('', 'הכדור בתוך הקופסה', ['#p-in', '#p-on', '#p-front'], 1), qz('', 'החתול רודף אחרי הכלב', ['#w-catdog', '#w-dogcat'], 1), qz('', 'הילד פותח את הדלת', ['#v-open', '#v-close', '#v-run']), qz('', 'הילד נותן כדור לילדה', ['#w-boygive', '#w-girlgive'], 1), qz('', 'הכדור ליד השולחן', ['#p-next', '#p-under', '#p-on'], 2)], { speak: false }),
    g('fill', 'mh', 'quiz', 'משלימים: איפה הכדור?', 'בחרו את המילה שחסרה', [qz('#p-on', 'הכדור ___ השולחן', ['על', 'ליד']), qz('#p-in', 'הכדור ___ הקופסה', ['בתוך', 'מאחורי'], 1), qz('#p-next', 'הכדור ___ השולחן', ['ליד', 'על'], 1), qz('#p-behind', 'הכדור ___ הקופסה', ['מאחורי', 'לפני']), qz('#p-between', 'הכדור ___ הכיסאות', ['בין', 'על'], 1), qz('#p-above', 'הבלון ___ השולחן', ['מעל', 'ליד'])], { bgArt: 'home' }),
    g('fill2', 'mh', 'quiz', 'משלימים: מה הם עושים?', 'בחרו את המילה שחסרה', [qz('#v-drink', 'הילדה ___ מים', ['שותה', 'קוראת', 'רצה']), qz('#v-open', 'הילד ___ את הדלת', ['פותח', 'סוגר', 'אוכל'], 1), qz('#v-wash', 'הילדה ___ ידיים', ['שוטפת', 'מציירת', 'ישנה'], 2), qz('#v-read', 'הילדה קוראת ___', ['ספר', 'מים', 'כדור']), qz('#w-girlpull', 'הילדה ___ את הילד בעגלה', ['מושכת', 'אוכלת', 'מציירת'], 1), qz('#w-dogcat', 'הכלב רודף אחרי ___', ['החתול', 'הבית', 'השולחן'], 2)], { bgArt: 'home' }),
    g('sen3', 'mh', 'order', 'בונים משפט: שלוש מילים', 'סדרו את המילים למשפט', W('הילדה שותה מים'), line),
    g('sen4', 'h', 'order', 'בונים משפט: הכלב והחתול', 'סדרו את המילים למשפט', W('הכלב רודף אחרי החתול'), line),
    g('sen5', 'h', 'order', 'בונים משפט: אבא קורא', 'סדרו את המילים למשפט', W('אבא קורא סיפור לילדה'), line)
  ];
  var ids = function (l) { return l.map(function (x) { return x.id; }); }, T1 = ids(talk);
  window.LANG = {
    S: S, N: N, A: A, J: J, U: UJ, G: talk.concat(letters), ST: { balloon: BALLOON, dog: DOG, cat: CATS, girl: GIRL },
    /* the two topics of the ready games. They took over the old topic of language and reading */
    TP: [{ id: 'lang', n: 'שפה ומילים', e: '💬', t: T1.slice(0, 6).concat(['b-match', 'b-listen2'], T1.slice(6), ['b-opp']) }, { id: 'read', n: 'אותיות וקריאה', e: '📖', t: ['b-letters', 'b-spell', 'b-family', 'b-sent', 'b-sent2'].concat(ids(letters)) }]
  };
})();
