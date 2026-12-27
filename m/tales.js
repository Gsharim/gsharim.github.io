/* The social stories (סיפורים חברתיים), in one place: the deck engine (m/deck.html) and the pages (app.js) both read them here. Loaded after m/lang-decks.js.
   A story is told by the child, so it knows who the child is: k = {n name, g 'b' boy or 'g' girl, p photo}. Everything may be missing: then it is a boy without a name.
   In a sentence [הולך|הולכת] is what a boy says and what a girl says. A picture '@dn-go' is m/p/tale-dn-go-b.svg or -g.svg (tools/scenes/tale.js).
   TALE.DK: like ROAD.DK, told by a child without a name. TALE.make(id, k) gives the slides for one child. TALE.retell(slides, id, was, now, url) moves a story, also one that a teacher changed, to another child.
   How a story is written (Carol Gray's rules, read before changing): it describes calmly what happens and why, in the first person, never "you" and never "must". At most ONE sentence says what the child will try ("אני אנסה").
   What helps is a choice where every answer is good. The end is always something to be proud of. The name stands only in three sentences: a name is read only by the voice of the device, never by the one from the cloud */
(function () {
  var S = function (t, e) { return { type: 'story', items: [{ t: t, e: '@' + e }] }; };
  var H = {
    breathe: ['לנשום לאט', '🌬️', 'breathe', 'אני [נושם|נושמת] לאט, פנימה והחוצה. זה עוזר לגוף להירגע.'],
    phones: ['לשים אוזניות', '🎧', 'phones', 'עם אוזניות הרעש חלש יותר.'],
    ask: ['לבקש עזרה', '🙋', 'ask', 'אני [מבקש|מבקשת] עזרה, ומבוגר עוזר לי.'],
    corner: ['לנוח בפינה שקטה', '🧸', 'corner', 'אני [נח|נחה] קצת, ואחר כך [חוזר|חוזרת].'],
    hand: ['לתת יד למבוגר', '🤝', 'hand', 'אני [נותן|נותנת] יד, ואנחנו ביחד.'],
    count: ['לספור עד שלוש', '🔢', 'count', 'אחת, שתיים, שלוש. אני [סופר|סופרת] לאט.']
  };
  var help = function (l, t) { return { type: 'judge', title: t || 'מה יכול לעזור לי?', emoji: '@me', opts: l.map(function (o) { o = H[o] || o; return { t: o[0], e: o[1], img: '@' + o[2], say: o[3] }; }) }; };
  /* n name, e the picture of the first slide, c ground of the card, th background, w words for the search, s the pages, h what helps (ht its question), ok the last page */
  var L = [
    { n: 'אצל רופאת השיניים', e: 'dn-go', c: '#4cc9d9 #c2f1f5', th: 'mint', w: 'רופא שיניים מרפאה טיפול בדיקה כיסא פחד', s: [
      S('היום אני [הולך|הולכת] לרופאת השיניים. מבוגר בא איתי.', 'dn-go'), S('אני [יושב|יושבת] על כיסא גדול. הכיסא יכול לעלות ולרדת.', 'dn-chair'), S('הרופאה מסתכלת על השיניים שלי עם מראה קטנה.', 'dn-look'),
      S('לפעמים שומעים רעש של מכשיר. בסוף הטיפול הרעש נגמר.', 'dn-noise'), S('אם אני [צריך|צריכה] הפסקה, אני אנסה להרים יד.', 'dn-hand')], h: ['breathe', 'phones', 'hand'], ok: ['הבדיקה נגמרה. השמירה על השיניים חשובה לי!', 'dn-end'] },
    { n: 'מסתפרים', e: 'hr-snip', c: '#ff94b8 #ffe1ec', th: 'rose', w: 'מספרה ספר תספורת שיער מכונה מספריים', s: [
      S('השיער שלי גדל, והיום מסתפרים. אני [יושב|יושבת] על כיסא, ושמים עליי גלימה.', 'hr-go'), S('הספר גוזר את השיער במספריים. שערות קטנות נופלות על הגלימה.', 'hr-snip'), S('לפעמים הספר עובד עם מכונה. היא עושה רעש ויכולה לדגדג.', 'hr-buzz'),
      S('בזמן התספורת אני אנסה להחזיק משהו שאני [אוהב|אוהבת].', 'hr-toy')], h: ['breathe', 'count', ['להחזיק בובה', '🧸', 'hr-toy', 'אני [מחזיק|מחזיקה] משהו שאני [אוהב|אוהבת], וזה נעים.']], ok: ['סיימנו! במראה אני רואה תספורת חדשה.', 'hr-end'] },
    { n: 'אצל הרופאה', e: 'dr-ear', c: '#ff8f7a #ffdcd3', th: 'sky', w: 'רופא חיסון זריקה מרפאה בדיקה קופת חולים אחות', s: [
      S('היום יש לי בדיקה אצל הרופאה. קודם מחכים קצת בחדר ההמתנה.', 'dr-wait'), S('הרופאה מקשיבה ללב שלי. המכשיר יכול להיות קר.', 'dr-ear'), S('לפעמים צריך גם חיסון. מרגישים דקירה קטנה, והיא נגמרת מהר.', 'dr-shot'),
      S('אני אנסה לנשום לאט עד שמסיימים.', 'breathe')], h: ['count', 'hand', 'breathe'], ok: ['שמו לי פלסטר, וסיימנו. החיסון עוזר לגוף שלי לשמור על עצמו.', 'dr-end'] },
    { n: 'מחכים לתור שלי', e: 'tr-line', c: '#8fce5a #e0f5c9', th: 'park', w: 'תור לחכות סבלנות מגלשה גן שעשועים המתנה', s: [
      S('יש הרבה ילדים שרוצים להתגלש, אז עומדים בתור.', 'tr-line'), S('לפעמים נראה לי שמחכים המון זמן. גם ילדים אחרים מרגישים ככה.', 'tr-wait'), S('כל ילד שמתגלש מקרב אותי למגלשה. אני אנסה לחכות במקום שלי בתור.', 'tr-near')],
      h: ['count', 'breathe', ['להסתכל כמה נשארו', '👀', 'tr-near', 'אני [רואה|רואה] שהתור מתקדם.']], ok: ['הגיע התור שלי! חיכיתי, ועכשיו אני [מתגלש|מתגלשת].', 'tr-my'] },
    { n: 'כשיש רעש חזק', e: 'nz-loud', c: '#a893f0 #e5dcff', th: 'class', w: 'רעש צלצול צעקות אוזניות שמיעה חושי רגישות', s: [
      S('לפעמים יש בכיתה רעש חזק. הרעש יכול להציק לי באוזניים.', 'nz-loud'), S('המורה מראה לי מאיפה הרעש. הפעם זה הצלצול.', 'nz-what'), S('הצלצול נגמר מהר, ואחריו שוב שקט יותר בכיתה.', 'nz-over'), S('כשהרעש חזק לי, אני אנסה להגיד או להראות למורה.', 'ask')],
      h: ['phones', 'corner', 'breathe'], ok: ['אני [יודע|יודעת] מה עוזר לי כשיש רעש.', 'phones'] },
    { n: 'כשאני [כועס|כועסת]', e: 'an-red', c: '#ff9a5c #ffe0c8', th: 'home', w: 'כעס כועס כועסת עצבים להירגע רגשות התפרצות', s: [
      S('בניתי מגדל, והוא נפל. לפעמים דברים כאלה מכעיסים אותי.', 'an-why'), S('כשאני [כועס|כועסת], חם לי והגוף שלי מתכווץ. כל אחד כועס לפעמים.', 'an-red'), S('אני אנסה לעצור ולנשום לאט, שלוש פעמים.', 'breathe'), S('אחר כך אני [יכול|יכולה] לספר למבוגר מה קרה.', 'an-talk')],
      h: ['breathe', 'corner', 'count'], ok: ['הכעס נחלש, ואני [יכול|יכולה] לבנות שוב.', 'an-ok'] },
    { n: 'היום יש שינוי', e: 'ch-new', c: '#ffb84d #ffe2ab', th: 'class', w: 'שינוי תוכנית סדר יום הפתעה ביטול גמישות', s: [
      S('בכיתה יש לוח של סדר היום. הוא מראה לי מה נעשה.', 'ch-plan'), S('היום יורד גשם, ולכן לא יוצאים לחצר. לפעמים התוכנית משתנה.', 'ch-rain'), S('המורה מחליפה את התמונה בלוח. במקום החצר יש ציור.', 'ch-new'), S('אני אנסה להסתכל בלוח ולראות מה עושים עכשיו.', 'own-think')],
      h: ['ask', 'breathe', ['לבדוק בלוח', '🗓️', 'ch-new', 'בלוח אני רואה מה יהיה עכשיו ומה יהיה אחר כך.']], ok: ['התוכנית השתנתה, והצלחתי לעשות משהו אחר.', 'ch-do'] },
    { n: 'מצטרפים למשחק', e: 'jn-ask', c: '#4fc08a #cdf2df', th: 'spring', w: 'חברים לשחק יחד הפסקה לשאול חצר חברות', s: [
      S('ילדים משחקים בכדור, ואני רוצה לשחק איתם.', 'jn-see'), S('אני אנסה לשאול: "אפשר לשחק איתכם?"', 'jn-ask'), S('הרבה פעמים עונים לי "כן", ואנחנו משחקים ביחד.', 'jn-yes'), S('לפעמים עונים "לא עכשיו". אז יש לי משחק אחר, ואפשר לשאול שוב אחר כך.', 'jn-later')],
      h: [['לשאול את הילדים', '💬', 'jn-ask', 'אני [שואל|שואלת], והילדים יודעים שאני רוצה לשחק.'], ['לבקש עזרה מהמורה', '🙋', 'ask', 'המורה עוזרת לי לשאול.'], ['לבחור משחק אחר', '🧱', 'jn-later', 'גם במשחק אחר יכול להיות לי כיף.']], ok: ['שאלתי בעצמי. זה אומץ!', 'proud'] },
    { n: 'לא ניצחתי, וזה בסדר', e: 'ls-play', c: '#ffc46b #ffeccb', th: 'home', w: 'להפסיד הפסד ניצחון משחק קופסה אכזבה', s: [
      S('אני [משחק|משחקת] עם חבר במשחק קופסה. במשחק כזה מישהו אחד מנצח.', 'ls-play'), S('הפעם החבר ניצח. אני [יכול|יכולה] להרגיש אכזבה, וזה בסדר.', 'ls-lost'), S('אני אנסה לתת לו יד ולהגיד: "שיחקת יפה".', 'ls-hand'), S('אפשר לשחק שוב. בכל משחק מישהו אחר יכול לנצח.', 'ls-again')],
      h: ['breathe', ['להגיד "עוד פעם?"', '🎲', 'ls-again', 'מתחילים משחק חדש, ולכל אחד יש סיכוי.'], 'corner'], ok: ['שיחקתי עד הסוף, גם כשהיה לי קשה.', 'proud'] },
    { n: 'נוסעים בהסעה', e: 'bs-stop', c: '#f0c040 #fff0c0', th: 'city', w: 'הסעה אוטובוס נסיעה בוקר חגורה מלווה', s: [
      S('בבוקר אני [מחכה|מחכה] להסעה. מבוגר מחכה איתי.', 'bs-stop'), S('בהסעה יש לי מקום לשבת, וחוגרים חגורה. החגורה שומרת עליי.', 'bs-belt'), S('בדרך אני רואה מהחלון עצים ובתים.', 'bs-win'), S('אם רועש לי, אני אנסה לשים אוזניות.', 'bs-toy')],
      h: [['להסתכל מהחלון', '🪟', 'bs-win', 'בחלון יש תמיד משהו לראות.'], ['לשים אוזניות', '🎧', 'bs-toy', 'עם אוזניות שקט לי יותר.'], 'breathe'], ok: ['ההסעה הגיעה לבית הספר, והמורה מחכה לי.', 'bs-come'] },
    { n: 'היום הראשון בכיתה', e: 'fd-gate', c: '#7fb8ff #dcecff', th: 'class', w: 'כיתה חדשה בית ספר חדש התחלה ספטמבר גן מעבר', s: [
      S('היום אני [מתחיל|מתחילה] בכיתה חדשה. מבוגר בא איתי עד השער.', 'fd-gate'), S('המורה מחכה לי ואומרת שלום.', 'fd-hi'), S('בכיתה יש ילדים שעוד לא הכרתי. עם הזמן מכירים.', 'fd-kids'), S('לתיק שלי יש מקום עם סמל. ככה אני [יודע|יודעת] איפה הוא.', 'fd-bag'), S('אם אני [מתגעגע|מתגעגעת] הביתה, אני אנסה להסתכל בתמונה של המשפחה.', 'fd-pic')],
      h: [['להסתכל בתמונה', '🖼️', 'fd-pic', 'אני רואה את המשפחה שלי, וזה נעים לי.'], 'ask', 'breathe'], ok: ['היום נגמר, ובאו לקחת אותי הביתה. עבר לי היום הראשון!', 'fd-home'] },
    { n: 'הולכים לשירותים', e: 'tl-door', c: '#6fd3c8 #d3f5f0', th: 'mint', w: 'שירותים פיפי גמילה עצמאות היגיינה', s: [
      S('לפעמים הבטן שלי מרגישה מלאה. ככה הגוף אומר לי: צריך לשירותים.', 'tl-feel'), S('אני אנסה להגיד או להראות למורה: "שירותים".', 'tl-ask'), S('אני [הולך|הולכת] לשירותים, והדלת סגורה. זה זמן פרטי שלי.', 'tl-door'), S('בסוף מורידים את המים ושוטפים ידיים עם סבון.', 'tl-wash')],
      h: [['להגיד למורה', '🙋', 'tl-ask', 'המורה יודעת, ואני [הולך|הולכת] בזמן.'], ['ללכת לשירותים', '🚪', 'tl-door', 'אני [מקשיב|מקשיבה] לגוף שלי.'], ['לשטוף ידיים', '🧼', 'tl-wash', 'הידיים שלי נקיות.']], ht: 'מה אפשר לעשות כשצריך לשירותים?', ok: ['הקשבתי לגוף שלי!', 'proud'] },
    { n: 'נגמר הזמן בטאבלט', e: 'tb-time', c: '#8d7bf0 #dcd5ff', th: 'home', w: 'מסך טאבלט טלפון טיימר להפסיק מעבר', s: [
      S('אני [אוהב|אוהבת] לשחק בטאבלט. זה כיף לי.', 'tb-play'), S('הטיימר מראה לי כמה זמן נשאר.', 'tb-time'), S('כשהטיימר מצלצל, אני אנסה לתת את הטאבלט.', 'tb-give'), S('אחר כך אני [בוחר|בוחרת] משהו אחר: כדור, ציור או ספר.', 'tb-pick')],
      h: [['להסתכל בטיימר', '⏲️', 'tb-time', 'אני רואה שהזמן עומד להיגמר, וזאת לא הפתעה.'], ['לבחור מה הלאה', '🎨', 'tb-pick', 'יש לי משהו אחר שאני [אוהב|אוהבת].'], 'breathe'], ok: ['מצאתי משהו אחר לעשות. הטאבלט יחכה לפעם הבאה.', 'tb-next'] },
    { n: 'קרוב, רחוק ונעים', e: 'sp-arm', c: '#5fa8e8 #d3e8ff', th: 'yard', w: 'מרחק מרחב אישי חיבוק גבולות גוף לגעת חברים', s: [
      S('לפעמים אני [עומד|עומדת] קרוב מאוד לחברים. להרבה אנשים לא נעים כשקרוב מדי.', 'sp-close'), S('כשיש בינינו מרחק של יד, לרוב האנשים נעים לדבר.', 'sp-arm'), S('לפני שמחבקים, אני אנסה לשאול: "אפשר חיבוק?"', 'sp-ask'), S('לפעמים חבר מעדיף כיף ביד. גם ככה מראים חברות.', 'sp-five')],
      h: [['למדוד מרחק של יד', '✋', 'sp-arm', 'היד עוזרת לי לראות כמה רחוק לעמוד.'], ['לשאול "אפשר חיבוק?"', '💬', 'sp-ask', 'אני [שואל|שואלת], והחברה עונה מה נעים לה.'], ['לתת כיף', '🙌', 'sp-five', 'כיף ביד משמח את שנינו.']], ok: ['גם לי וגם לחברים שלי נעים ביחד.', 'proud'] },
    { n: 'יום הולדת של חבר', e: 'bd-cake', c: '#c06bf0 #ecd3ff', th: 'party', w: 'יום הולדת מסיבה חגיגה עוגה מתנה נרות', s: [
      S('היום יום ההולדת של חבר. יש עוגה, נרות וקישוטים.', 'bd-cake'), S('כולם שרים לו. אפשר לשיר, ואפשר גם רק להקשיב.', 'bd-song'), S('החבר מכבה את הנרות, כי היום זה היום שלו. גם לי יש יום הולדת.', 'bd-blow'), S('אני אנסה להגיד לו: "מזל טוב!"', 'bd-gift')],
      h: ['phones', 'corner', 'hand'], ht: 'ואם רועש לי במסיבה?', ok: ['שימחתי את החבר שלי ביום ההולדת.', 'proud'] },
    { n: 'אני [עוזר|עוזרת]', e: 'hp-pick', c: '#ff7fa8 #ffdbe6', th: 'spring', w: 'עזרה עוזר עוזרת חבר טוב ערך עצמי הצלחה חיזוק', s: [
      S('הצבעים נפלו, ואני [עוזר|עוזרת] לאסוף אותם.', 'hp-pick'), S('בבית אני [שם|שמה] על השולחן צלחות וכוסות.', 'hp-table'), S('כשחבר היה עצוב, הבאתי לו ממחטה.', 'hp-calm'), S('המורה אמרה לי תודה. העזרה שלי חשובה.', 'hp-thanks')],
      h: [['לאסוף צבעים', '🖍️', 'hp-pick', 'הצבעים חוזרים למקום, ולכולם נוח.'], ['לערוך שולחן', '🍽️', 'hp-table', 'השולחן מוכן, ואפשר לאכול ביחד.'], ['לעזור לחבר', '💛', 'hp-calm', 'חבר רואה שאכפת לי ממנו.']], ht: 'איך אני רוצה לעזור היום?', ok: ['אני [עוזר|עוזרת], וטוב שיש אותי.', 'proud'] },
    { n: 'כשיש אזעקה', e: 'al-walk', c: '#7a86e8 #d0d6ff', th: 'calm', w: 'אזעקה ממד מקלט מרחב מוגן צבע אדום תרגיל פחד', s: [
      S('לפעמים שומעים אזעקה. הצליל חזק, כדי שכולם ישמעו אותו.', 'al-hear'), S('כשיש אזעקה, הולכים ביחד עם מבוגר למקום מוגן.', 'al-walk'), S('במקום המוגן יושבים ביחד. המבוגרים נשארים איתנו.', 'al-room'), S('מותר לי לפחד. אני אנסה לנשום לאט.', 'breathe')],
      h: ['breathe', 'hand', 'phones'], ok: ['המבוגרים אומרים מתי אפשר לצאת. אז חוזרים למה שעשינו.', 'al-out'] },
    { n: 'הסיפור שלי', e: 'own-think', c: '#6fd3a8 #d2f5e5', th: 'sand', w: 'סיפור משלי לכתוב לבד מקום חדש ריק תבנית', s: [
      S('בקרוב אני [הולך|הולכת] למקום חדש.', 'own-go'), S('אני עוד לא [יודע|יודעת] איך יהיה שם. אפשר לשאול.', 'own-think'), S('מבוגר שאני [מכיר|מכירה] יהיה איתי.', 'hand'), S('אם יהיה לי קשה, אני אנסה לנשום לאט.', 'breathe')],
      h: ['ask', 'breathe', 'hand'], ok: ['היה לי אומץ לנסות משהו חדש!', 'proud'] }
  ];
  var FIRST = 47, NO = { n: '', g: 'b', p: '' }, cp = function (o) { return JSON.parse(JSON.stringify(o)); };
  var by = function (g) { return function (t) { return t.replace(/\[([^|\]]*)\|([^\]]*)\]/g, g === 'g' ? '$2' : '$1'); }; };
  var walk = function (o, f) { if (typeof o === 'string') return f(o); if (Array.isArray(o)) return o.map(function (x) { return walk(x, f); }); if (o && typeof o === 'object') { var r = {}, k; for (k in o) r[k] = walk(o[k], f); return r; } return o; };
  var kid = function (k) { k = k || NO; return { n: String(k.n || '').trim().slice(0, 24), g: k.g === 'g' ? 'g' : 'b', p: k.p || '' }; };
  var name = function (id, k) { return by(kid(k).g)(L[id - FIRST].n); };
  /* me on a slide or on a page = this picture is the child's own photo, when there is one. who = the photo in the corner of a page */
  var make = function (id, k) {
    k = kid(k); var d = L[id - FIRST], pg = function (p) { p = cp(p); if (k.p) p.who = k.p; return p; };
    var s = [{ type: 'title', title: d.n, sub: k.n ? 'הסיפור של ' + k.n : 'סיפור עליי', emoji: k.p || '@' + d.e, me: d.e }, { type: 'story', items: [{ t: k.n ? 'קוראים לי ' + k.n : '[זה|זאת] אני', e: k.p || '@me', me: 'me' }] }]
      .concat(d.s.map(pg), [help(d.h, d.ht), pg(S(d.ok[0], d.ok[1])), { type: 'feel', title: 'איך אני [מרגיש|מרגישה] עכשיו?', opts: [{ t: '[שמח|שמחה]', e: '😀' }, { t: '[רגוע|רגועה]', e: '😌' }, { t: '[מודאג|מודאגת]', e: '😟' }] }, { type: 'done', title: k.n ? 'כל הכבוד, ' + k.n + '!' : 'כל הכבוד!', emoji: '🌟' }]);
    var g = by(k.g);
    return walk(s, function (v) { return v === k.p ? v : v[0] === '@' ? '@tale-' + v.slice(1) + '-' + k.g : g(v); });
  };
  /* the same story, told by another child. What the teacher wrote stays: only the name in it changes. url turns 'tale-x' into an address */
  var esc = function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  var swapName = function (t, a, b) { return a && b && a !== b ? t.replace(new RegExp('(^|[^\u05d0-\u05eaA-Za-z])([\u05d5\u05e9\u05d4\u05dc\u05d1\u05db\u05de]{0,2})' + esc(a) + '(?=$|[^\u05d0-\u05eaA-Za-z])', 'g'), function (_, x, y) { return x + y + b; }) : t; };
  var retell = function (slides, id, was, now, url) {
    was = kid(was); now = kid(now); var map = {}, scene = function (k) { return url('tale-' + k + '-' + now.g); };
    var pair = function (x, y) { if (typeof x === 'string') { if (typeof y === 'string' && x[0] !== '@' && x !== was.p && x !== y) map[x] = y; } else if (x && y && typeof x === 'object') for (var k in x) pair(x[k], y[k]); };
    if (L[id - FIRST]) pair(make(id, was), make(id, now));
    /* a sentence that the teacher changed: "I sit" still has to turn from a girl's word to a boy's, so the words of our sentences are changed one by one where the child says "I" */
    var words = {}; if (was.g !== now.g) Object.keys(map).forEach(function (a) { var x = a.split(/[\s.,!?:"]+/), y = map[a].split(/[\s.,!?:"]+/); if (x.length === y.length) x.forEach(function (w, i) { if (w !== y[i] && w !== was.n && /^[\u05d0-\u05ea]{2,}$/.test(w)) words[w] = y[i]; }); });
    var mine1 = function (t) { return was.g === now.g ? t : t.replace(/(^|[^\u05d0-\u05ea])((?:[\u05d5\u05e9\u05db]{0,2})\u05d0\u05e0\u05d9)((?: [\u05d0-\u05ea]+){1,3})/g, function (_, a, b, c) { return a + b + c.split(' ').map(function (w) { return Object.prototype.hasOwnProperty.call(words, w) ? words[w] : w; }).join(' '); }); };
    var out = walk(slides, function (v) {
      if (was.p && v === was.p || now.p && v === now.p) return v;
      if (Object.prototype.hasOwnProperty.call(map, v)) return map[v];
      var m = /(?:^|\/)tale-([\w-]+)-[bg]\.svg(?:#still)?$/.exec(v); if (m) return scene(m[1]);
      return /^(data:|https?:|\/_blob\/|m\/)/.test(v) ? v : mine1(swapName(v, was.n, now.n));
    });
    var mine = function (o, k) { if (o && o.me && (was.p && o[k] === was.p || /\/tale-[\w-]+-[bg]\.svg(?:#still)?$/.test(o[k] || ''))) o[k] = now.p || scene(o.me); };
    out.forEach(function (s) {
      if (!s) return;
      if (s.type === 'title') mine(s, 'emoji');
      if (s.type === 'story') { var me = false; (s.items || []).forEach(function (o) { if (o && o.me) me = true; mine(o, 'e'); }); if (!me) { if (now.p) s.who = now.p; else delete s.who; } }
    });
    return out;
  };
  window.TALE = { kid: kid, name: name, make: make, retell: retell, swapName: swapName, is: function (id) { return !!L[id - FIRST]; }, OWN: FIRST + L.length - 1,
    full: function (id, k) { k = kid(k); return name(id, k) + (k.n ? ': הסיפור של ' + k.n : ''); } };
  TALE.DK = L.map(function (d, i) { var id = FIRST + i, n = d.s.length; return { id: id, n: name(id, NO), g: 'tale', c: d.c, th: d.th, w: d.w + ' סיפור חברתי סיפורים חברתיים', p: [0, 2, 3, n], s: make(id, NO) }; });
})();
