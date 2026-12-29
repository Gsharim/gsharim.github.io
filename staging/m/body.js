/* גוף ותנועה: movements to look at and to do, standing or seated, parts of the body, the senses, sport, and moving without getting hurt. The content of the topic: see m/sets.js.
   A picture '@body-x' is m/p/body-x.svg, drawn by tools/scenes/body.js. Plain old JavaScript, because legacy.js needs it too */
(function () {
  var P = function (k) { return '@body-' + k; };
  /* every situation is one place and one child, in four pictures: <key> not as it should be, <key>-hit what comes out of it, <key>-stop somebody reminds in time, <key>-ok the right way (and some have <key>-ask: before anything was done).
     key: [what we see, what to do instead and why, what happens, what happens (somebody reminds in time), the right way as we see it, why it is right] */
  var S = {
    warm: ['כולם מתחממים, והוא כבר רץ מהר', 'קודם מחממים את הגוף, ורק אז רצים מהר.', 'הרגל לא הייתה מוכנה, ועכשיו היא כואבת.', 'המורה הזכירה לו בזמן: קודם מתחממים.', 'מתחמם עם כולם לפני הריצה', 'הגוף חם ומוכן, ואפשר לרוץ.'],
    drink: ['קופץ בשמש חמה, והמים נשארו על הספסל', 'כשחם עושים הפסקה, ושותים מים.', 'הוא לא שתה. חם לו, והראש מסתובב.', 'המורה הזכירה לו בזמן: שותים מים.', 'יושב לנוח, ושותה מים', 'המים נותנים לגוף כוח.'],
    pass: ['מחזיקה את הכדור, ולא מוסרת לאף אחד', 'מוסרים את הכדור, וכולם משחקים.', 'החברים הלכו, והיא נשארה לבד עם הכדור.', 'המורה הזכירה לה בזמן: אפשר למסור.', 'מוסרת את הכדור לחבר', 'כולם משחקים, וכולם שמחים.'],
    space: ['מסובב ידיים קרוב מאוד לחברה', 'מתרחקים קצת, ואז מזיזים את הידיים.', 'היד שלו פגעה בה, וכואב לה.', 'המורה הזכירה להם בזמן: עומדים רחוק זה מזה.', 'כל אחד זז במקום שלו', 'יש מקום לידיים, ואף אחד לא נפגע.'],
    mat: ['רוצה לקפוץ למזרן, וחברה יושבת עליו', 'מחכים שהמזרן יהיה ריק, ורק אז קופצים.', 'הוא קפץ עליה, ושניהם קיבלו מכה.', 'המורה עצרה אותו בזמן: המזרן עוד לא ריק.', 'קופץ כשהמזרן ריק', 'החברה זזה הצידה, ואפשר לנחות בבטחה.'],
    tramp: ['קופצים שניים ביחד על טרמפולינה קטנה', 'על טרמפולינה קטנה קופצים אחד אחד, לפי התור.', 'הם התנגשו, והיא נפלה על הדשא.', 'המורה הזכירה להם בזמן: רק אחד קופץ.', 'אחת קופצת, והחבר מחכה לתור שלו', 'יש מקום לקפוץ, ואף אחד לא נופל.'],
    lift: ['מרים לבד קופסה כבדה, והגב כפוף', 'קופסה כבדה מרימים ביחד, ומכופפים ברכיים.', 'הקופסה כבדה מדי, ועכשיו כואב לו הגב.', 'אבא הזכיר לו בזמן: מרימים ביחד.', 'מרימים את הקופסה בשניים', 'ביחד זה קל יותר, והגב לא כואב.'],
    shoes: ['רצה בחצר עם כפכפים', 'לריצה נועלים נעלי ספורט סגורות.', 'הכפכף יצא מהרגל, והיא נפלה.', 'אמא הזכירה לה בזמן: נועלים נעלי ספורט.', 'רצה עם נעלי ספורט', 'הנעל מחזיקה את הרגל, ולא נופלים.'],
    pain: ['הברך כואבת לה, והיא ממשיכה לרוץ', 'כשכואב עוצרים, ואומרים למבוגר.', 'הברך כואבת עכשיו עוד יותר.', 'המורה ראתה בזמן: כואב? עוצרים ויושבים.', 'יושבת לנוח, והמורה עוזרת לה', 'שמו משהו קר על הברך, והכאב נרגע.'],
    sit: ['יושב כפוף מול המחשב, והשעות עוברות', 'קמים, או מתמתחים בכיסא, ואז ממשיכים.', 'הוא ישב הרבה זמן, והגב כואב.', 'אמא הזכירה לו בזמן: עושים הפסקה ומתמתחים.', 'עושה הפסקה ומתמתח', 'הגוף זז, והגב מרגיש טוב.'],
    stop: ['המורה מראה עצור, והוא ממשיך לרוץ', 'כשהמורה מראה עצור, כולם עוצרים.', 'הוא לא עצר, והתנגש בחברה.', 'הוא ראה את השלט, ועצר בזמן.', 'עוצרים כשהמורה מראה עצור', 'כולם עצרו, ואף אחד לא התנגש.'],
    friend: ['משחקים בכדור, ואיתי מחכה בצד', 'קוראים לאיתי, ומוסרים גם לו.', 'הם הלכו, ואיתי נשאר לבד ועצוב.', 'המורה הזכירה להם בזמן: גם איתי רוצה לשחק.', 'משחקים בכדור גם עם איתי', 'כולם משחקים ביחד, וכיף לכולם.'],
    loud: ['המוזיקה חזקה מאוד, ממש ליד האוזן', 'מנמיכים את המוזיקה, ועומדים רחוק מהרמקול.', 'הרעש חזק מדי, והאוזניים כואבות.', 'אמא הזכירה לה בזמן: מנמיכים את המוזיקה.', 'רוקדת עם מוזיקה נעימה', 'שומעים, רוקדים, והאוזניים לא כואבות.'],
    sunlook: ['מסתכלת ישר אל השמש', 'לא מסתכלים אל השמש. שמים כובע ומשקפי שמש.', 'האור חזק מדי, והעיניים כואבות.', 'אמא הזכירה לה בזמן: לא מסתכלים אל השמש.', 'עם כובע ומשקפי שמש, מסתכלת על פרפר', 'העיניים שמורות, ורואים דברים יפים.'],
    ball: ['משחק בכדור בסלון, קרוב למנורה', 'בכדור משחקים בחצר.', 'הכדור פגע במנורה, והיא נפלה.', 'אמא הזכירה לו בזמן: כדור לוקחים לחצר.', 'בועט בכדור בחצר', 'בחצר יש מקום, ושום דבר לא נשבר.'],
    near: ['רואה טלוויזיה קרוב מאוד למסך', 'יושבים רחוק מהמסך.', 'העיניים התעייפו, והראש כואב.', 'אמא הזכירה לה בזמן: יושבים על הכיסא.', 'יושבת רחוק מהטלוויזיה', 'ככה נוח לעיניים.']
  };
  /* a movement: [what all of us do, what the child in the picture does] */
  var V = {
    'm-clap': ['מוחאים כפיים', 'מוחאת כפיים'], 'm-up': ['ידיים למעלה', 'מרים ידיים'], 'm-jump': ['קופצים', 'קופץ'], 'm-jack': ['קופצים ופותחים רגליים', 'קופצת ופותחת רגליים'], 'm-squat': ['מכופפים ברכיים', 'מכופפת ברכיים'],
    'm-toes': ['נוגעים בנעליים', 'נוגע בנעליים'], 'm-onefoot': ['עומדים על רגל אחת', 'עומדת על רגל אחת'], 'm-march': ['צועדים במקום', 'צועד במקום'], 'm-run': ['רצים במקום', 'רץ במקום'], 'm-dance': ['רוקדים', 'רוקדת'], 'm-wave': ['מנופפים לשלום', 'מנופפת לשלום'],
    'm-circ': ['מסובבים ידיים', 'מסובב ידיים'], 'm-side': ['מתכופפים לצדדים', 'מתכופפת לצדדים'], 'm-stretch': ['מתמתחים', 'מתמתח'], 'm-pick': ['קוטפים תפוחים', 'קוטפת תפוחים'], 'm-kick': ['בועטים בכדור', 'בועט בכדור'], 'm-spin': ['מסתובבים', 'מסתובבת'], 'm-crawl': ['זוחלים', 'זוחל'],
    's-clap': ['מוחאים כפיים', 'מוחא כפיים'], 's-up': ['ידיים למעלה', 'מרימה ידיים'], 's-wave': ['מנופפים לשלום', 'מנופף לשלום'], 's-circ': ['מסובבים ידיים', 'מסובב ידיים'], 's-side': ['מתכופפים לצדדים', 'מתכופפת לצדדים'], 's-legs': ['מנענעים רגליים', 'מנענעת רגליים'], 's-knee': ['מרימים ברך', 'מרים ברך'],
    's-punch': ['אגרופים קדימה', 'שולח אגרופים קדימה'], 's-hug': ['מחבקים את עצמנו', 'מחבקת את עצמה'], 's-head': ['מטים את הראש', 'מטה את הראש'], 's-breath': ['נושמים לאט', 'נושם לאט'], 's-fly': ['עפים כמו ציפור', 'עפה כמו ציפור'], 's-roll': ['מגלגלים ידיים', 'מגלגלת ידיים'], 's-drum': ['מתופפים על הברכיים', 'מתופף על הברכיים'],
    's-open': ['פותחים ידיים', 'פותח ידיים'], 's-close': ['סוגרים ידיים', 'סוגר ידיים'], 'o-fast': ['רצים מהר', 'רץ מהר'], 'o-slow': ['הולכים לאט', 'הולך לאט'], 'o-up': ['למעלה', 'מתמתחת למעלה'], 'o-down': ['למטה', 'מתכופפת למטה'], 'o-big': ['נהיים גדולים', 'גדול'], 'o-small': ['נהיים קטנים', 'קטן'], 'o-move': ['זזים', 'זזה'], 'o-still': ['עומדים כמו פסל', 'עומדת כמו פסל'],
    'p-soccer': ['כדורגל', 'משחק כדורגל'], 'p-basket': ['כדורסל', 'זורק לסל'], 'p-wbasket': ['כדורסל בכיסא גלגלים', 'זורק לסל'], 'p-swim': ['שחייה', 'שוחה'], 'p-bike': ['רכיבה על אופניים', 'רוכב על אופניים'], 'p-race': ['ריצה', 'רצים'], 'p-boccia': ['בוצ׳ה', 'משחק בוצ׳ה'], 'p-rope': ['קפיצה בחבל', 'קופצת בחבל'], 'p-tramp': ['טרמפולינה', 'קופצת על טרמפולינה'], 'p-hoop': ['חישוק', 'מסובבת חישוק'],
    'p-bowl': ['באולינג', 'משחק באולינג'], 'p-catch': ['מסירות', 'מתמסרים בכדור'], 'p-slide': ['מגלשה', 'מתגלש'], 'p-swing': ['נדנדה', 'מתנדנדת']
  };
  /* parts of the body: [the part, where the child touches] */
  var B = { head: ['ראש', 'נוגע בראש'], eyes: ['עיניים', 'נוגעת ליד העיניים'], ears: ['אוזניים', 'נוגע באוזניים'], nose: ['אף', 'נוגע באף'], mouth: ['פה', 'נוגעת בפה'], cheek: ['לחי', 'נוגעת בלחי'], shoulder: ['כתף', 'נוגע בכתף'], belly: ['בטן', 'נוגע בבטן'], elbow: ['מרפק', 'נוגעת במרפק'], hand: ['כף יד', 'מרים כף יד'], knee: ['ברך', 'נוגעת בברך'], foot: ['כף רגל', 'נוגע בכף הרגל'] };
  /* the senses: [what we see, the sense] */
  var E = { 'see-bfly': ['רואה פרפר', 'see'], 'see-rain': ['רואה קשת בענן', 'see'], 'hear-drum': ['שומע תוף', 'hear'], 'hear-dog': ['שומעת כלב נובח', 'hear'], 'smell-flower': ['מריחה פרח', 'smell'], 'smell-trash': ['מריח פח אשפה', 'smell'], 'taste-ice': ['טועם גלידה', 'taste'], 'taste-lemon': ['טועם לימון חמוץ', 'taste'], 'touch-bunny': ['נוגעת בארנב רך', 'touch'], 'touch-cactus': ['נגע בקקטוס דוקרני', 'touch'], 'touch-ice': ['נוגעת בקרח קר', 'touch'] };
  var OR = { see: ['👀', 'עיניים'], hear: ['👂', 'אוזניים'], smell: ['👃', 'אף'], taste: ['👅', 'לשון'], touch: ['✋', 'ידיים'] };
  /* a few words for a small card */
  var N = { warm: 'רץ בלי חימום', drink: 'לא שותה', pass: 'לא מוסרת', space: 'קרוב מדי', mat: 'המזרן לא ריק', tramp: 'שניים ביחד', lift: 'מרים לבד', shoes: 'רצה בכפכפים', pain: 'רצה כשכואב', sit: 'יושב כפוף', stop: 'לא עוצר', friend: 'איתי בצד', loud: 'מוזיקה חזקה', sunlook: 'מסתכלת לשמש', ball: 'כדור בסלון', near: 'קרוב למסך',
    'warm-ok': 'מתחממים', 'drink-ok': 'שותה מים', 'pass-ok': 'מוסרת כדור', 'space-ok': 'יש מקום', 'mat-ok': 'המזרן ריק', 'tramp-ok': 'אחת קופצת', 'lift-ok': 'מרימים ביחד', 'shoes-ok': 'נעלי ספורט', 'pain-ok': 'נחה', 'sit-ok': 'מתמתח', 'stop-ok': 'עוצרים', 'friend-ok': 'גם איתי משחק', 'loud-ok': 'מוזיקה נעימה', 'sunlook-ok': 'משקפי שמש', 'ball-ok': 'כדור בחצר', 'near-ok': 'יושבת רחוק',
    w1: 'צועדים', w2: 'מסובבים ידיים', w3: 'לצדדים', w4: 'קופצים', w5: 'רצים', c1: 'רצים', c2: 'הולכים לאט', c3: 'שותים', c4: 'נושמים', t1: 'נושמים', t2: 'מטים ראש', t3: 'ידיים למעלה', t4: 'אגרופים', t5: 'מוחאים כפיים', g1: 'שוכב', g2: 'יושב', g3: 'זוחל', g4: 'עומד', g5: 'הולך', u1: 'שוכב', u2: 'יושב', u3: 'על ארבע', u4: 'ברך אחת', u5: 'עומד', k1: 'מנהרה', k2: 'חישוקים', k3: 'ספסל', k4: 'כדור לסל', k5: 'סיימנו', h1: 'לב רגוע', h2: 'לב מהיר', h3: 'הלב נרגע', cane: 'הולך עם מקל', 'r-rh': 'יד ימין', 'r-lh': 'יד שמאל', 'r-rf': 'רגל ימין', 'r-lf': 'רגל שמאל' };
  var k;
  for (k in V) N[k] = V[k][1];
  for (k in B) N['b-' + k] = B[k][0];
  for (k in E) N['n-' + k] = E[k][0];
  /* one situation as an item of the game "as it should be, or not": 'warm', or the right way 'warm-ok' */
  var J = function (k) {
    var ok = /-ok$/.test(k), a = k.replace('-ok', ''), s = S[a];
    return ok ? { text: s[4], img: P(k), ans: 1, yes: { text: s[5] }, no: { text: 'דווקא עשו כמו שצריך. ' + s[5] } }
      : { text: s[0], img: P(k), ans: 0, yes: { img: P(k + '-hit'), text: s[2], soft: { img: P(k + '-stop'), text: s[3] } }, no: { img: P(k + '-ok'), text: s[1] } };
  };
  /* a sentence about the picture: true, or not. 'm-jump' says what is there, 'm-jump:m-run' says something else, and then we see what that something looks like */
  var TR = function (x) {
    var c = x.split(':'), a = c[0], b = c[1], w = function (k) { return /^b-/.test(k) ? B[k.slice(2)][1] : N[k]; };
    return b ? { text: w(b), img: P(a), ans: 0, yes: { img: P(b), text: 'ככה נראה: ' + w(b) + '.' }, no: { text: 'נכון, זה לא מתאים. כאן רואים: ' + w(a) + '.' } }
      : { text: w(a), img: P(a), ans: 1, yes: { text: 'זה בדיוק מה שרואים.' }, no: { text: 'דווקא כן. כאן רואים: ' + w(a) + '.' } };
  };
  /* what to do, one step after the other */
  var ST = {
    warmup: [['w1', 'צועדים במקום'], ['w2', 'מסובבים את הידיים'], ['w3', 'מתכופפים לצדדים'], ['w4', 'קופצים ופותחים רגליים'], ['w5', 'עכשיו אפשר לרוץ']],
    calm: [['c1', 'סיימנו לרוץ, והגוף חם'], ['c2', 'הולכים לאט'], ['c3', 'שותים מים'], ['c4', 'יושבים ונושמים לאט']],
    seated: [['t1', 'נושמים לאט ועמוק'], ['t2', 'מטים את הראש לצדדים'], ['t3', 'מרימים ידיים למעלה'], ['t4', 'שולחים אגרופים קדימה'], ['t5', 'מוחאים כפיים. כל הכבוד!']],
    baby: [['g1', 'התינוק שוכב על הגב'], ['g2', 'הוא כבר יושב'], ['g3', 'הוא זוחל'], ['g4', 'הוא עומד ומחזיק בספה'], ['g5', 'הוא הולך לאמא!']],
    getup: [['u1', 'שוכבים על המזרן'], ['u2', 'מתיישבים'], ['u3', 'עוברים לעמידה על ארבע'], ['u4', 'שמים כף רגל אחת על הרצפה'], ['u5', 'קמים ועומדים']],
    course: [['k1', 'זוחלים בתוך המנהרה'], ['k2', 'קופצים מחישוק לחישוק'], ['k3', 'הולכים לאט על הספסל'], ['k4', 'זורקים כדור לסל'], ['k5', 'סיימנו את המסלול!']],
    heart: [['h1', 'יושבים. הלב דופק לאט'], ['h2', 'רצים. הלב דופק מהר'], ['h3', 'נחים ונושמים. הלב נרגע']]
  };
  var map = function (l, f) { return l.split(' ').map(f); }, mk = function (o, m) { for (var x in m || {}) o[x] = m[x]; return o; };
  var card = function (more) { return function (k) { return mk({ text: N[k], img: P(k) }, more); }; };
  /* a movement that everybody does: the word is for all of us */
  var all = function (k) { return { text: V[k][0], img: P(k) }; };
  /* a drawn emoji with its word */
  var e = function (s) { var m = /^([^א-ת\s]+)(.*)$/.exec(s); return { emoji: m[1], text: m[2].replace(/_/g, ' ') }; }, es = function (l, more) { return map(l, function (x) { return mk(e(x), more); }); };
  /* a question. The right answer is written first, and goes to place "at". An answer is a word, an emoji with a word, or a scene ('#warm-ok', '#warm-ok:words') */
  var qz = function (pic, text, opts, at) {
    var o = opts.map(function (x) { var c = x.split(':'); return x[0] == '#' ? { text: c[1] || '', img: P(c[0].slice(1)) } : /^[^א-ת\w"]/.test(x) ? e(x) : { text: x }; }), r = o.shift();
    opts.forEach(function (x, n) { var k = String(x).charAt(0) === '#' ? String(x).split(':')[0].slice(1) : ''; if (n && S[k] && S[k][2]) o[n - 1].why = S[k][2]; }); /* a wrong choice: what comes out of it */ o.splice(at || 0, 0, r);
    return mk(pic ? pic[0] == '#' ? { img: P(pic.slice(1)) } : { emoji: pic } : {}, { text: text, opts: o, ans: at || 0 });
  };
  /* lv: for whom, on the templates page (e very easy, m, h) */
  var g = function (id, lv, type, title, instr, items, more) { return mk({ id: 'b-body-' + id, lv: lv, type: type, title: title, instr: instr, bgArt: 'garden', theme: 'sky', items: items }, more); };
  var judge = function (id, lv, title, l, more) { return g(id, lv, 'tf', title, 'עשו כמו שצריך?', map(l, J), mk({ tfView: 'scene', tfYes: 'כמו שצריך', tfNo: 'לא כמו שצריך' }, more)); };
  var truth = function (id, lv, title, l, more) { return g(id, lv, 'tf', title, 'קוראים או שומעים את המשפט, ומסתכלים על התמונה. זה נכון?', map(l, TR), mk({ tfView: 'scene', tfYes: 'נכון', tfNo: 'לא נכון' }, more)); };
  var steps = function (id, lv, title, k, more) { return g(id, lv, 'order', title, 'מה קודם, ומה אחר כך?', ST[k].map(function (x) { return { text: x[1], img: P(x[0]) }; }), more); };
  /* what if: [what happened, its picture, the right choice, what comes out of it, the other choice, what comes out of it] */
  var wi = function (l) { return l.map(function (x) { return { text: x[0], img: P(x[1]), opts: [mk({ text: x[2][0], img: P(x[2][1]) }, { ok: 1 }), { text: x[3][0], img: P(x[3][1]) }, { text: x[4][0], img: P(x[4][1]) }, { text: x[5][0], img: P(x[5][1]) }] }; }); };
  var bin = function (id, title, emoji, color) { return { id: id, title: title, emoji: emoji, color: color }; }, GREEN = '#58cc02', ORANGE = '#ff7a59', BLUE = '#1cb0f6', PURPLE = '#7a6bf0';
  /* places in a picture: [question, x, y, size, what we say about it] */
  var spot = function (l) { return l.map(function (x) { return { text: x[4], col: 'sc', x: x[1], y: x[2], r: x[3], b: { text: x[0] } }; }); }, one = function (k) { return { cols: [{ id: 'sc', title: '', img: P(k) }], spotDots: 0 }; };
  var hear = function (f) { return function (k) { return { text: '', img: P(k), b: { text: f(k) } }; }; }, nm = function (k) { return N[k]; };
  /* "who ...?" two or three pictures, no word needed */
  var who = function (l) { return l.map(function (x) { return qz('', x[0], x[1].split(' ').map(function (k) { return '#' + k; }), x[2]); }); };
  var G = [
    /* very easy: press, see, listen, and do the same */
    g('hmove', 'e', 'flash', 'לוחצים ועושים כמוהם: תנועות', 'לחצו על תמונה, הסתכלו, ועשו כמו הילד', map('m-clap m-up m-jump m-wave m-march m-dance', hear(function (k) { return V[k][0]; }))),
    g('hsit', 'e', 'flash', 'לוחצים ועושים כמוהם: יושבים וזזים', 'לחצו על תמונה, ועשו כמו הילד. הכול בישיבה', map('s-clap s-up s-legs s-hug s-roll s-drum', hear(function (k) { return V[k][0]; })), { bgArt: 'home' }),
    g('hpart', 'e', 'flash', 'לוחצים ונוגעים: חלקי הגוף', 'לחצו על תמונה, ונגעו באותו מקום בגוף', map('b-head b-nose b-ears b-belly b-knee b-hand', hear(nm)), { bgArt: 'classroom' }),
    g('hplay', 'e', 'flash', 'לוחצים ושומעים: משחקים בחצר', 'לחצו על תמונה, ושמעו מה עושים', map('p-swing p-slide p-hoop p-soccer p-tramp p-rope', hear(nm))),
    g('who', 'e', 'quiz', 'מי קופץ? מי רוקד?', 'לחצו על התמונה המתאימה', who([['מי קופץ?', 'm-jump m-onefoot', 0], ['מי מוחאת כפיים?', 'm-clap m-side', 1], ['מי רוקדת?', 'm-dance m-squat', 0], ['מי בועט בכדור?', 'm-kick m-crawl', 1], ['מי מנופפת לשלום?', 'm-wave m-spin', 1], ['מי זוחל?', 'm-crawl m-up', 0]])),
    g('whoget', 'e', 'quiz', 'מי נוגע באף?', 'לחצו על התמונה המתאימה', who([['מי נוגע באף?', 'b-nose b-foot', 0], ['מי נוגע בבטן?', 'b-belly b-ears', 1], ['מי נוגעת בברך?', 'b-knee b-mouth', 1], ['מי נוגע באוזניים?', 'b-ears b-shoulder', 0], ['מי נוגע בראש?', 'b-head b-belly', 1], ['מי נוגעת במרפק?', 'b-elbow b-cheek', 0]]), { bgArt: 'classroom' }),
    g('mem3', 'e', 'memory', 'זיכרון קטן: תנועות', 'מצאו שתי תמונות אותו דבר', map('m-jump m-dance m-kick', card()), { memPair: 'same' }),
    g('pop', 'e', 'balloon', 'פוצצו את חלקי הגוף', 'פוצצו רק בלונים של חלקי גוף', es('👃אף 👂אוזן 🦶רגל ✋יד', { ok: 1 }).concat(es('🍎תפוח 🚗מכונית 🎈בלון')), { bgArt: 'sky' }),
    /* what we see: true, or not */
    truth('tmove', 'em', 'נכון או לא? מה הילדים עושים', 'm-jump m-clap:m-kick m-run m-onefoot:m-crawl m-toes m-spin:m-squat m-circ m-stretch:m-jump'),
    truth('tpart', 'em', 'נכון או לא? איפה הם נוגעים', 'b-nose b-ears:b-belly b-knee b-shoulder:b-foot b-elbow b-mouth:b-eyes b-head b-foot:b-ears', { bgArt: 'classroom' }),
    truth('tsense', 'em', 'נכון או לא? רואים, שומעים ומריחים', 'n-smell-flower n-hear-dog:n-taste-ice n-see-rain n-touch-bunny:n-hear-drum n-taste-lemon n-touch-ice:n-smell-trash'),
    /* what we see happens: as it should be, or not */
    judge('jsafe', 'emh', 'עשו כמו שצריך? זזים בלי להיפגע', 'warm shoes-ok mat lift-ok warm-ok lift mat-ok shoes', { bgArt: 'home' }),
    judge('jtog', 'emh', 'עשו כמו שצריך? זזים עם חברים', 'pass friend-ok space tramp-ok friend pass-ok tramp space-ok'),
    judge('jyard', 'emh', 'עשו כמו שצריך? בחצר ובמגרש', 'stop drink-ok pain ball-ok drink stop-ok ball pain-ok'),
    judge('jcare', 'emh', 'עשו כמו שצריך? עיניים, אוזניים וגב', 'loud near-ok sunlook sit-ok near loud-ok sit sunlook-ok', { bgArt: 'home' }),
    judge('all', 'mh', 'עשו כמו שצריך? שומרים על הגוף', Object.keys(S).map(function (k) { return k + ' ' + k + '-ok'; }).join(' '), { pick: 8 }),
    /* step by step */
    steps('owarm', 'emh', 'סדר פעולות: מחממים את הגוף', 'warmup'),
    steps('ocalm', 'em', 'סדר פעולות: נרגעים אחרי ספורט', 'calm'),
    steps('oseat', 'emh', 'סדר פעולות: התעמלות בישיבה', 'seated', { bgArt: 'home' }),
    steps('obaby', 'emh', 'סדר פעולות: התינוק לומד ללכת', 'baby', { bgArt: 'home' }),
    steps('ogetup', 'mh', 'סדר פעולות: קמים מהרצפה', 'getup', { bgArt: 'home' }),
    steps('ocourse', 'mh', 'סדר פעולות: מסלול מכשולים', 'course'),
    steps('oheart', 'em', 'סדר פעולות: הלב שלי עובד', 'heart'),
    /* and what then */
    g('wsafe', 'mh', 'whatif', 'מה יקרה אם? זזים בבטחה', '', wi([
      ['כולם מתחממים. מה כדאי לעשות?', 'warm-ask', ['להתחמם עם כולם', 'warm-ok'], ['הגוף מוכן, ואפשר לרוץ', 'w5'], ['לרוץ מיד מהר', 'warm'], ['השריר לא מוכן, והרגל כואבת', 'warm-hit']],
      ['חם מאוד בחוץ, ואני מזיע.', 'drink-ask', ['לשבת ולשתות מים', 'drink-ok'], ['הגוף מתקרר, ויש שוב כוח', 'drink-ok'], ['להמשיך לקפוץ', 'drink'], ['הראש מסתובב', 'drink-hit']],
      ['חברה יושבת על המזרן, ואני רוצה לקפוץ.', 'mat-ask', ['לחכות שהמזרן יהיה ריק', 'mat-ok'], ['נוחתים על מזרן ריק ורך', 'mat-ok'], ['לקפוץ עכשיו', 'mat'], ['נופלים עליה, וכואב לשניהם', 'mat-hit']],
      ['צריך להזיז קופסה כבדה.', 'lift-ask', ['לקרוא לחבר, ולהרים ביחד', 'lift-ok'], ['ביחד זה קל', 'lift-ok'], ['להרים לבד', 'lift'], ['הגב כואב', 'lift-hit']],
      ['הברך שלי כואבת באמצע המשחק.', 'pain-ask', ['לעצור, ולומר למורה', 'pain-ok'], ['נחים, והכאב נרגע', 'pain-ok'], ['להמשיך לרוץ', 'pain'], ['הברך כואבת עוד יותר', 'pain-hit']]]), { bgArt: 'sky' }),
    g('wtog', 'mh', 'whatif', 'מה יקרה אם? בחצר עם חברים', '', wi([
      ['הכדור אצלי, והחברים מחכים.', 'pass-ask', ['למסור את הכדור', 'pass-ok'], ['כולם משחקים ביחד', 'pass-ok'], ['לשמור את הכדור אצלי', 'pass'], ['החברים הולכים, ואני לבד', 'pass-hit']],
      ['איתי מסתכל עלינו משחקים.', 'friend-ask', ['להזמין אותו לשחק', 'friend-ok'], ['כיף לכולם', 'friend-ok'], ['להמשיך בלעדיו', 'friend'], ['איתי נשאר לבד ועצוב', 'friend-hit']],
      ['חברה קופצת על הטרמפולינה, וגם אני רוצה.', 'tramp-ask', ['לחכות לתור שלי', 'tramp-ok'], ['קופצים אחד אחד, ואף אחד לא נופל', 'tramp-ok'], ['לעלות ולקפוץ איתה', 'tramp'], ['מתנגשים ונופלים', 'tramp-hit']],
      ['אני רוצה לסובב ידיים, וחברה עומדת קרוב.', 'space-ask', ['להתרחק קצת', 'space-ok'], ['יש מקום לכולם', 'space-ok'], ['לסובב ידיים כאן', 'space'], ['היד פוגעת בחברה', 'space-hit']],
      ['המורה מראה את השלט עצור.', 'stop-ask', ['לעצור מיד', 'stop-ok'], ['כולם עומדים, ואף אחד לא נפגע', 'stop-ok'], ['לרוץ עוד קצת', 'stop'], ['מתנגשים בחברה', 'stop-hit']]]), { bgArt: 'sky' }),
    /* sorting, matching, finding */
    g('ssit', 'em', 'sort', 'יושבים או עומדים?', 'הסתכלו על הילד, וגררו למקום', map('s-clap s-legs s-fly s-punch', card({ col: 'c1' })).concat(map('m-clap m-onefoot m-up m-toes', card({ col: 'c2' }))), { cols: [bin('c1', 'יושבים', '🪑', BLUE), bin('c2', 'עומדים', '🧍', ORANGE)] }),
    g('sfast', 'em', 'sort', 'מהר או לאט?', 'איך זזים? גררו למקום', map('o-fast p-bike m-run', card({ col: 'c1' })).concat(map('o-slow c2', card({ col: 'c2' })), es('🐇ארנבת 🚀חללית', { col: 'c1' }), es('🐢צב 🐌חילזון', { col: 'c2' })), { cols: [bin('c1', 'מהר', '⚡', ORANGE), bin('c2', 'לאט', '🐢', GREEN)] }),
    g('sgood', 'emh', 'sort', 'כמו שצריך, או לא? זזים ומשחקים', 'גררו כל תמונה למקום שלה', map('drink-ok lift-ok pass-ok near-ok', card({ col: 'c1' })).concat(map('shoes ball sit loud', card({ col: 'c2' }))), { cols: [bin('c1', 'כמו שצריך', '👍', GREEN), bin('c2', 'לא כמו שצריך', '👎', ORANGE)] }),
    g('sface', 'em', 'sort', 'על הפנים, או לא?', 'איפה נמצא חלק הגוף? גררו למקום', map('b-nose b-mouth b-eyes b-cheek', card({ col: 'c1' })).concat(map('b-knee b-foot b-belly b-elbow', card({ col: 'c2' }))), { cols: [bin('c1', 'על הפנים', '🙂', BLUE), bin('c2', 'לא על הפנים', '👕', PURPLE)], bgArt: 'classroom' }),
    g('ssense', 'mh', 'sort', 'רואים, שומעים או מריחים?', 'באיזה חוש מרגישים את זה? גררו למקום', es('🌈קשת 🌙ירח 🖼️תמונה', { col: 'c1' }).concat(es('🥁תוף 🔔פעמון 🎵מוזיקה', { col: 'c2' }), es('🌸ריח_של_פרח 🧴בושם 🍞לחם_חם', { col: 'c3' })), { cols: [bin('c1', 'רואים', '👀', BLUE), bin('c2', 'שומעים', '👂', PURPLE), bin('c3', 'מריחים', '👃', GREEN)] }),
    g('mopp', 'mh', 'match', 'תנועות הפוכות', 'חברו כל תנועה להפך שלה', [['o-fast', 'מהר', 'לאט'], ['o-up', 'למעלה', 'למטה'], ['o-big', 'גדול', 'קטן'], ['s-open', 'פתוח', 'סגור'], ['o-move', 'זזה', 'עומדת']].map(function (x) { return { text: x[1], img: P(x[0]), b: { text: x[2] } }; })),
    g('mdo', 'emh', 'match', 'מה עושים עם זה? חלקי הגוף', 'חברו כל חלק בגוף למה שהוא עושה', [['👀', 'עיניים', 'רואות'], ['👂', 'אוזניים', 'שומעות'], ['👃', 'אף', 'מריח'], ['🦷', 'שיניים', 'לועסות'], ['🦶', 'רגליים', 'הולכות']].map(function (x) { return { emoji: x[0], text: x[1], b: { text: x[2] } }; }), { bgArt: 'classroom' }),
    g('msense', 'emh', 'match', 'באיזה חלק בגוף מרגישים?', 'חברו כל תמונה לחלק הגוף שמרגיש', ['see-bfly', 'hear-drum', 'smell-flower', 'taste-ice', 'touch-bunny'].map(function (k) { var o = OR[E[k][1]]; return { text: E[k][0], img: P('n-' + k), b: { emoji: o[0], text: o[1] } }; })),
    g('mgear', 'emh', 'match', 'מה צריך לכל ספורט?', 'חברו כל ספורט למה שצריך', [['p-soccer', '⚽', 'כדור'], ['p-swim', '🥽', 'משקפי שחייה'], ['p-bike', '⛑️', 'קסדה'], ['p-race', '👟', 'נעלי ספורט'], ['p-bowl', '🎳', 'כדור ופינים']].map(function (x) { return { text: V[x[0]][0], img: P(x[0]), b: { emoji: x[1], text: x[2] } }; })),
    g('fsit', 'em', 'find', 'מצאו את כל מי שיושב', 'לחצו על כל מי שזז בישיבה', map('s-up m-jump s-drum m-dance s-knee m-side s-wave m-march', function (k) { return card({ ok: k[0] == 's' ? 1 : 0 })(k); })),
    g('fgood', 'emh', 'find', 'מצאו את מי ששומר על הגוף', 'לחצו על כל מי שעושה כמו שצריך', map('warm-ok sunlook drink-ok lift shoes-ok near sit-ok mat', function (k) { return card({ ok: /-ok$/.test(k) ? 1 : 0 })(k); })),
    g('fbag', 'emh', 'find', 'מה לוקחים לשיעור ספורט?', 'לחצו על כל מה שצריך', es('👟נעלי_ספורט 💧מים 🧢כובע 👕חולצה_נוחה', { ok: 1 }).concat(es('🩴כפכפים 🍰עוגה 📺טלוויזיה 🛏️מיטה', { ok: 0 })), { bgArt: 'classroom' }),
    g('yard', 'emh', 'spot', 'מי עושה מה בחצר?', 'הסתכלו על החצר ומצאו', spot([['מי קופץ על הטרמפולינה?', 42, 58, 14, 'הוא קופץ על הטרמפולינה'], ['מי מסובבת חישוק?', 63.5, 55, 11, 'היא מסובבת חישוק'], ['מי משחק בכדור בכיסא גלגלים?', 16, 76, 13, 'הוא מקפיץ כדור'], ['מי בועטת בכדור?', 77, 78, 12, 'היא בועטת בכדור'], ['מי נח על הספסל?', 87.5, 53, 11, 'הוא יושב ונח'], ['איפה המגלשה?', 15, 43, 12, 'מתגלשים אחד אחד']]), one('yard')),
    g('bigb', 'em', 'spot', 'איפה בגוף של נועה?', 'הסתכלו על נועה, ולחצו על המקום', spot([['איפה האף?', 50, 27.5, 3, 'זה האף'], ['איפה הפה?', 50, 33.5, 4, 'זה הפה'], ['איפה העיניים?', 50, 24, 6, 'אלה העיניים'], ['איפה הבטן?', 50, 58, 8, 'זאת הבטן'], ['איפה השיער?', 50, 9, 7, 'זה השיער'], ['איפה היד שמחזיקה בלון?', 32.5, 62, 6, 'זאת היד עם הבלון'], ['איפה הברך עם הפלסטר?', 46.3, 81, 4.5, 'זאת הברך'], ['איפה הנעליים?', 50, 92, 7, 'הנעליים על כפות הרגליים']]), mk(one('big'), { bgArt: 'classroom' })),
    g('odd', 'emh', 'odd', 'מה לא שייך? דברים לספורט', '', es('⚽כדורגל 🏀כדורסל 🎾טניס 🏓פינג_פונג 🎳באולינג', { ok: 1 }).concat(es('🍕פיצה 📚ספרים 🛏️מיטה 🧸דובי')), { rounds: 5 }),
    g('shadow', 'em', 'shadow', 'צללים: זזים ומשחקים', 'גררו כל דבר לצל שלו', es('🚲אופניים ⚽כדור 👟נעל 🛴קורקינט 🪁עפיפון')),
    g('vanish', 'mh', 'vanish', 'מה נעלם מתיק הספורט?', 'הסתכלו טוב, ומשהו ייעלם', es('👟נעליים 💧מים ⚽כדור 🧢כובע 🍌בננה 👕חולצה 🧦גרביים'), { vshow: 4, vsec: 5, rounds: 5, bgArt: 'classroom' }),
    g('pat', 'emh', 'pattern', 'כפיים, רגליים, כפיים. ומה עכשיו?', 'עשו את התנועות לפי הסדר, ומצאו מה חסר', es('👏כפיים 🦶רגליים'), { pkinds: ['AB'], rounds: 5, bgArt: 'party' }),
    g('patm', 'mh', 'pattern', 'מה התנועה הבאה?', 'עשו את התנועות לפי הסדר, ומצאו מה חסר', [all('m-up'), all('m-clap'), all('m-jump')], { pkinds: ['ABC', 'AAB', 'ABB'], rounds: 5, bgArt: 'party' }),
    g('puz', 'em', 'puzzle', 'פאזל: רוכב, שוחה וקופצת', 'גררו כל חלק למקום שלו', [['p-bike', '#cfeaff'], ['p-swim', '#bfe7ff'], ['p-tramp', '#d9f2c9']].map(function (x) { return { text: N[x[0]], img: P(x[0]), color: x[1] }; }), { pieces: 4, ghost: true }),
    /* questions */
    g('says', 'emh', 'quiz', 'המורה אמרה! מי עשה את זה?', 'הקשיבו למה שהמורה אמרה, ובחרו', [['ידיים למעלה!', 'm-up m-squat m-side', 1], ['לעמוד על רגל אחת!', 'm-onefoot m-clap m-jack', 0], ['לגעת בנעליים!', 'm-toes m-circ m-wave', 2], ['לגעת באף!', 'b-nose b-ears b-knee', 1], ['לעמוד כמו פסל!', 'o-still o-move m-jump', 0], ['לזחול על המזרן!', 'm-crawl m-run m-spin', 2]].map(function (x) { return qz('', 'המורה אמרה: ' + x[0], x[1].split(' ').map(function (k) { return '#' + k; }), x[2]); })),
    g('qsense', 'emh', 'quiz', 'באיזה חוש הם משתמשים?', 'הסתכלו על התמונה, ובחרו', [['see-rain', 'הוא רואה קשת. במה רואים?', 'see', 'taste', 0], ['hear-dog', 'הכלב נובח. במה שומעים?', 'hear', 'touch', 1], ['smell-trash', 'איכס, איזה ריח! במה מריחים?', 'smell', 'see', 0], ['taste-lemon', 'הלימון חמוץ! במה טועמים?', 'taste', 'hear', 1], ['touch-cactus', 'איי, זה דוקר! במה הוא נגע?', 'touch', 'smell', 0]].map(function (x) { return qz('#n-' + x[0], x[1], [OR[x[2]].join(''), OR[x[3]].join('')], x[4]); })),
    g('feel', 'emh', 'quiz', 'רך, קר או דוקר?', 'הסתכלו על התמונה, ובחרו איך זה מרגיש', [qz('#n-touch-bunny', 'איך מרגיש הארנב?', ['רך', 'דוקר', 'רטוב']), qz('#n-touch-ice', 'איך מרגיש הקרח?', ['קר', 'חם', 'רך'], 1), qz('#n-touch-cactus', 'איך מרגיש הקקטוס?', ['דוקר', 'חלק', 'קר'], 2), qz('#n-taste-lemon', 'איזה טעם יש ללימון?', ['חמוץ', 'מתוק', 'מלוח'], 1), qz('#n-taste-ice', 'איזה טעם יש לגלידה?', ['מתוק', 'חמוץ', 'מר'])]),
    g('rl', 'mh', 'quiz', 'ימין או שמאל?', 'רואים את הילדים מהגב. הימין שלהם הוא הימין שלכם', [['מי מרימה יד ימין?', 'r-rh', 'r-lh', 0], ['מי מרימה יד שמאל?', 'r-lh', 'r-rh', 0], ['מי מרים רגל ימין?', 'r-rf', 'r-lf', 1], ['מי מרים רגל שמאל?', 'r-lf', 'r-rf', 1]].map(function (x) { return qz('', x[0], ['#' + x[1], '#' + x[2]], x[3]); }), { bgArt: 'classroom' }),
    g('sport', 'emh', 'quiz', 'איזה ספורט רואים?', 'הסתכלו על התמונה, ובחרו', [['p-soccer', 'p-swim', 'p-bowl', 0], ['p-swim', 'p-bike', 'p-basket', 1], ['p-wbasket', 'p-race', 'p-soccer', 2], ['p-bowl', 'p-rope', 'p-swim', 0], ['p-boccia', 'p-bike', 'p-rope', 1], ['p-bike', 'p-soccer', 'p-race', 2]].map(function (x) { return qz('#' + x[0], 'איזה ספורט זה?', [V[x[0]][0], V[x[1]][0], V[x[2]][0]], x[3]); })),
    g('why', 'mh', 'quiz', 'למה הגוף צריך את זה?', 'הסתכלו על התמונה, ובחרו תשובה', [qz('#warm-ok', 'למה מתחממים לפני ריצה?', ['כדי שהגוף יהיה מוכן', 'כדי לישון', 'כדי להתלבש']), qz('#drink-ok', 'למה שותים כשחם?', ['הגוף מאבד מים כשמזיעים', 'כדי שיהיה רעש', 'כי הבקבוק כחול'], 1), qz('#h2', 'למה הלב דופק מהר כשרצים?', ['הגוף עובד חזק', 'הלב כועס', 'הלב ישן'], 2), qz('#c4', 'למה נושמים לאט אחרי ספורט?', ['כדי להירגע', 'כדי לרוץ מהר', 'כדי לצעוק'], 0), qz('#sit-ok', 'למה עושים הפסקה ומתמתחים?', ['כדי שהגב לא יכאב', 'כדי לשבור את הכיסא', 'כדי להיות עייפים'], 1)]),
    g('riddle', 'mh', 'quiz', 'חידות על הגוף שלי', 'הקשיבו לחידה, ובחרו', [qz('', 'אנחנו שתיים, ואיתנו רואים. מי אנחנו?', ['👀עיניים', '👂אוזניים', '🦶רגליים'], 1), qz('', 'אני באמצע הפנים, ומריח פרחים. מי אני?', ['👃אף', '✋יד', '🦷שן']), qz('', 'יש לי חמש אצבעות, ואני מנופפת לשלום. מי אני?', ['✋יד', '👃אף', '👄פה'], 2), qz('', 'אנחנו לבנות, ולועסות תפוח. מי אנחנו?', ['🦷שיניים', '👀עיניים', '🦶רגליים']), qz('', 'אני בתוך הגוף, ודופק מהר כשרצים. מי אני?', ['🫀לב', '👂אוזן', '👄פה'], 1)], { bgArt: 'classroom' }),
    g('mem', 'emh', 'memory', 'זיכרון: מילים של תנועה', 'מצאו לכל תמונה את המילים שלה', map('m-jump m-clap m-toes m-spin m-crawl m-stretch', card()), { memPair: 'split' }),
    g('lmove', 'mh', 'listen', 'שומעים ומוצאים: תנועות', 'הקשיבו, ולחצו על התמונה', map('m-jump m-clap m-onefoot m-kick m-crawl m-dance s-legs s-hug s-punch p-swim', card())),
    g('lpart', 'mh', 'listen', 'שומעים ומוצאים: חלקי הגוף', 'הקשיבו, ולחצו על התמונה', map('b-head b-ears b-nose b-mouth b-shoulder b-belly b-elbow b-knee b-foot b-hand', card()), { bgArt: 'classroom' }),
    g('spell', 'mh', 'spell', 'בונים מילים: הגוף שלי', 'הסתכלו על התמונה ובנו את המילה', [['b-head', 'ראש'], ['b-belly', 'בטן'], ['b-knee', 'ברך'], ['b-mouth', 'פה'], ['b-shoulder', 'כתף']].map(function (x) { return { text: x[1], img: P(x[0]) }; }), { ghost: true, bgArt: 'classroom' }),
    g('snake', 'mh', 'snakes', 'מסע בגוף: סולמות ונחשים', 'לחצו על הקובייה והתקדמו', [qz('👀', 'במה רואים?', ['בעיניים', 'בידיים', 'באף'], 1), qz('🖐️', 'כמה אצבעות יש ביד אחת?', ['5', '3', '10']), qz('👂', 'כמה אוזניים יש לנו?', ['2', '1', '4'], 1), qz('💧', 'מה שותים אחרי ספורט?', ['מים', 'מרק', 'קטשופ'], 2), qz('🦵', 'איפה נמצאת הברך?', ['ברגל', 'בראש', 'ביד']), qz('👃', 'מה עושה האף?', ['מריח', 'רואה', 'הולך'], 1)]),
    /* to do together */
    g('wheel', 'emh', 'wheel', 'גלגל תנועה: רואים ועושים', 'סובבו את הגלגל, ועשו כמו הילד', map('m-jump m-circ m-march m-onefoot m-squat m-spin m-toes', all), { sticker: '', bgArt: 'rainbow' }),
    g('wheels', 'emh', 'wheel', 'גלגל תנועה בישיבה', 'סובבו את הגלגל, ועשו כמו הילד. הכול בישיבה', map('s-up s-clap s-knee s-roll s-punch s-fly s-breath', all), { sticker: '', bgArt: 'rainbow' }),
    g('wheelt', 'e', 'wheel', 'גלגל: נוגעים בגוף', 'סובבו את הגלגל, ונגעו באותו מקום', [['b-head', 'נוגעים בראש'], ['b-nose', 'נוגעים באף'], ['b-belly', 'נוגעים בבטן'], ['b-knee', 'נוגעים בברך'], ['b-shoulder', 'נוגעים בכתף'], ['b-ears', 'נוגעים באוזניים']].map(function (x) { return { text: x[1], img: P(x[0]) }; }), { sticker: '', bgArt: 'rainbow' })
  ];
  window.BODY = WSET('body', { tp: 'move', sg: ['body', '🤸', 'גוף ותנועה'], jb: 'b-body-all', S: S, N: N, V: V, B: B, E: E, J: J, TR: TR, G: G, ST: ST });
})();
