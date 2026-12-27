/* Road safety: what happens in every scene, in one place. The engine (core.html), the player (h/m/play.html) and the pages (app.js) all read it from here.
   A picture '@road-x' is m/p/road-x.svg, drawn by tools/scenes. ROAD.S: the situations. ROAD.G: the ready games. Plain old JavaScript, because legacy.js needs it too */
(function () {
  var P = function (k) { return '@road-' + k; };
  /* every situation that is not as it should be has <key>-ok: the right way, in the same place and with the same child, so the answer never shows another street.
     key: [what we see, is it as it should be, why, the right way instead (a key), what happens (hurt), what happens (the car stops in time)] */
  var S = {
    zebra: ['חוצים במעבר חצייה', 1, 'במעבר חצייה הנהגים רואים אותנו ועוצרים.'],
    nozebra: ['חוצה בלי מעבר חצייה', 0, 'חוצים רק במעבר חצייה.', 'zebra', 'הרכב לא הספיק לעצור, והילד נפגע.', 'הנהג עצר ממש ברגע האחרון. זה היה מסוכן מאוד.'],
    green: ['חוצים באור ירוק', 1, 'באור ירוק המכוניות עומדות, ואפשר לחצות.'],
    red: ['חוצה באור אדום', 0, 'באור אדום מחכים על המדרכה.', 'green', 'באור אדום המכוניות נוסעות. הילדה נפגעה.', 'הנהג עצר ברגע האחרון. באור אדום המכוניות נוסעות.'],
    look: ['מסתכלת לשני הצדדים לפני שחוצים', 1, 'כשמסתכלים לכל הצדדים, רואים אם מגיע רכב.'],
    phone: ['חוצה עם טלפון ואוזניות', 0, 'לפני שחוצים שמים את הטלפון בתיק ומסתכלים.', 'look', 'הילד הסתכל בטלפון ולא ראה את הרכב. הילד נפגע.', 'הילד לא ראה ולא שמע את הרכב. הנהג עצר ברגע האחרון.'],
    hand: ['הולך יד ביד עם מבוגר', 1, 'כשנותנים יד למבוגר, הולכים ביחד ובטוח.'],
    pull: ['עוזבת את היד ורצה לכביש', 0, 'ליד הכביש נותנים יד למבוגר כל הזמן.', 'hand', 'הילדה רצה לבד לכביש, ורכב פגע בה.', 'הנהג עצר ברגע האחרון. אבא נבהל מאוד.'],
    parked: ['חוצה בין מכוניות חונות', 0, 'בין מכוניות חונות הנהגים לא רואים אותנו. הולכים עד מעבר החצייה.', 'zebra', 'הנהג לא ראה את הילד בין המכוניות. הילד נפגע.', 'הנהג ראה את הילד רק ברגע האחרון.'],
    wheel: ['חוצים עם כיסא גלגלים במעבר חצייה', 1, 'במעבר חצייה יש מקום לכולם, והמכוניות עוצרות.'],
    sidewalk: ['הולכים על המדרכה', 1, 'המדרכה היא המקום של הולכי הרגל.'],
    onroad: ['הולך על הכביש', 0, 'הכביש הוא של המכוניות. הולכים על המדרכה.', 'sidewalk', 'הילד הלך על הכביש, ורכב פגע בו.', 'הנהג עצר מאחורי הילד ברגע האחרון.'],
    ballwait: ['הכדור בכביש, והילדה קוראת למבוגר', 1, 'לא רצים אחרי כדור. מבוגר מביא אותו.'],
    ballrun: ['רץ לכביש אחרי הכדור', 0, 'כדור אפשר לקנות חדש. עוצרים וקוראים למבוגר.', 'ballwait', 'הילד רץ אחרי הכדור ולא הסתכל. רכב פגע בו.', 'הנהג עצר ברגע האחרון. הכדור לא חשוב כמו הילד.'],
    playyard: ['משחקים בכדור בחצר', 1, 'בחצר אין מכוניות, ואפשר לרוץ בכיף.'],
    playroad: ['משחקים בכדור על הכביש', 0, 'משחקים בחצר או בפארק, רחוק מהכביש.', 'playyard', 'בכביש נוסעות מכוניות. הילדה נפגעה.', 'הנהג עצר ברגע האחרון. כביש הוא לא מגרש משחקים.'],
    vest: ['הולכים בחושך עם אפוד זוהר', 1, 'האפוד מאיר בחושך, והנהג רואה אותנו מרחוק.'],
    dark: ['חוצה בחושך בבגדים כהים', 0, 'בחושך לובשים אפוד זוהר או בגדים בהירים, והולכים עם מבוגר.', 'vest', 'הנהג לא ראה את הילד בחושך. הילד נפגע.', 'הנהג ראה את הילד רק ברגע האחרון.'],
    helmet: ['רוכבת על אופניים עם קסדה', 1, 'הקסדה שומרת על הראש אם נופלים.'],
    nohelmet: ['רוכב על אופניים בלי קסדה', 0, 'חובשים קסדה וסוגרים את הרצועה, ורק אז רוכבים.', 'helmet', 'הילד נפל וקיבל מכה בראש. קסדה הייתה שומרת עליו.', 'אם נופלים בלי קסדה, הראש נפגע.'],
    walkbike: ['יורדים מהאופניים וחוצים ברגל', 1, 'במעבר חצייה יורדים והולכים ליד האופניים.'],
    ridecross: ['רוכב על האופניים לתוך הכביש', 0, 'לפני הכביש עוצרים, יורדים והולכים ליד האופניים.', 'walkbike', 'האופניים מהירים, והנהג לא הספיק לעצור. הילד נפגע.', 'הנהג עצר ברגע האחרון.'],
    scooter: ['נוסע לבד על הקורקינט, עם קסדה', 1, 'אחד על כל קורקינט, ותמיד עם קסדה.'],
    two: ['שני ילדים על קורקינט אחד, בלי קסדה', 0, 'על קורקינט נוסע רק ילד אחד, עם קסדה.', 'scooter', 'הקורקינט התהפך, ושני הילדים נפגעו.', 'כששניים על קורקינט אחד, קשה לשמור על שיווי משקל ונופלים.'],
    belt: ['יושבים במושב וחגורים', 1, 'החגורה מחזיקה אותנו במקום כשהרכב עוצר.'],
    nobelt: ['קופץ במכונית בלי חגורה', 0, 'יושבים במושב, חוגרים, ורק אז נוסעים.', 'belt', 'הרכב עצר פתאום, והילד קיבל מכה.', 'כשהרכב עוצר פתאום, מי שלא חגור נזרק קדימה.'],
    window: ['הידיים בתוך המכונית', 1, 'הידיים והראש נשארים בפנים, וזה בטוח.'],
    handout: ['מוציא יד מהחלון', 0, 'הידיים נשארות בתוך המכונית.', 'window', 'ענף פגע ביד של הילד.', 'בחוץ יש ענפים ומכוניות. היד יכולה להיפגע.'],
    exitsafe: ['יוצא מהמכונית לצד המדרכה', 1, 'בצד של המדרכה אין מכוניות.'],
    exitroad: ['יוצא מהמכונית לצד הכביש', 0, 'מחכים למבוגר, ויוצאים לצד המדרכה.', 'exitsafe', 'רכב עבר ליד הדלת, והילד נפגע.', 'רכב עבר קרוב מאוד. הנהג עצר ברגע האחרון.'],
    buswait: ['מחכים לאוטובוס רחוק מהכביש', 1, 'עומדים אחרי הקו הצהוב, עד שהאוטובוס עוצר.'],
    busedge: ['עומד על הכביש ומחכה לאוטובוס', 0, 'מחכים על המדרכה, אחרי הקו הצהוב.', 'buswait', 'האוטובוס עצר ממש ליד הילד. עוד קצת, והוא היה נפגע.', 'האוטובוס עצר ממש ליד הילד. זה היה מסוכן.'],
    busgone: ['מחכים שהאוטובוס ייסע, ורק אז חוצים', 1, 'אחרי שהאוטובוס נסע, רואים את כל הכביש.'],
    busfront: ['חוצה לפני האוטובוס', 0, 'האוטובוס מסתיר את הכביש. מחכים שייסע.', 'busgone', 'האוטובוס הסתיר את הרכב, והילדה נפגעה.', 'האוטובוס הסתיר את הרכב. הנהג עצר ברגע האחרון.']
  };
  var SOLO = { busedge: 'stop', nohelmet: 'hit', two: 'hit', nobelt: 'hit', handout: 'hit' };
  var both = function (k, hurt, stop) {
    var only = SOLO[k], y = { img: P(k + '-' + (only || 'hit')), text: hurt };
    y.soft = { img: only ? only == 'stop' ? y.img : P(k) : P(k + '-stop'), text: stop }; return y;
  };
  /* one situation as an item of the game "as it should be, or not" */
  var J = function (k) {
    var s = S[k];
    return s[1] ? { text: s[0], img: P(k), ans: 1, yes: { text: s[2] }, no: { text: 'דווקא עשו כמו שצריך. ' + s[2] } }
      : { text: s[0], img: P(k), ans: 0, yes: both(k, s[4], s[5]), no: { img: P(k + '-ok'), text: s[2] } };
  };
  /* to cross now, or to wait? key: [what we see, may we cross, crossing (hurt, or it went well), crossing (stops in time), waiting] */
  var C = {
    red: ['אור אדום', 0, 'באור אדום המכוניות נוסעות. הילדה נפגעה.', 'באור אדום המכוניות נוסעות. הנהג עצר ברגע האחרון.', 'חיכינו לאור ירוק, המכוניות עצרו, ואז חצינו.'],
    green: ['אור ירוק, והמכוניות עומדות', 1, 'אור ירוק, המכוניות עומדות, וחצינו בבטחה.', '', 'עכשיו היה מותר לחצות. האור התחלף, ומחכים לירוק הבא.'],
    car: ['מכונית מתקרבת למעבר החצייה', 0, 'הרכב היה קרוב ולא הספיק לעצור. הילדה נפגעה.', 'הרכב היה קרוב מדי. הנהג עצר ברגע האחרון.', 'חיכינו שהרכב יעבור, ראינו שהכביש פנוי, וחצינו.'],
    free: ['מעבר חצייה, והכביש פנוי', 1, 'הסתכלנו לשני הצדדים, הכביש פנוי, וחצינו.', '', 'הכביש פנוי משני הצדדים. עכשיו אפשר לחצות.'],
    stopcar: ['המכוניות עצרו לפני מעבר החצייה', 1, 'המכוניות עצרו, ראינו את הנהגים, וחצינו.', '', 'המכוניות עצרו בשבילנו, והיה אפשר לחצות.'],
    nozebra: ['כאן אין מעבר חצייה', 0, 'כאן הנהגים לא מחכים להולכי רגל. הילדה נפגעה.', 'כאן הנהגים לא מחכים להולכי רגל. הנהג עצר ברגע האחרון.', 'הלכנו עד מעבר החצייה, וחצינו שם.'],
    ball: ['הכדור התגלגל לכביש', 0, 'רצנו אחרי הכדור, ורכב הגיע. הילדה נפגעה.', 'רצנו אחרי הכדור, ורכב הגיע. הנהג עצר ברגע האחרון.', 'חיכינו על המדרכה, ומבוגרת הביאה את הכדור.'],
    bus: ['אוטובוס עומד ומסתיר את הכביש', 0, 'האוטובוס הסתיר את הרכב, והילדה נפגעה.', 'האוטובוס הסתיר את הרכב. הנהג עצר ברגע האחרון.', 'האוטובוס נסע, ראינו את כל הכביש, ואז חצינו.']
  };
  var Q = function (k) {
    var c = C[k], a = 'c-' + k;
    return { text: c[0], img: P(a), ans: c[1], yes: c[1] ? { img: P(a + '-go'), text: c[2] } : both(a, c[2], c[3]), no: { img: P(a + '-wait'), text: c[4] } };
  };
  /* two or three words for a small card */
  var N = { zebra: 'במעבר חצייה', nozebra: 'בלי מעבר חצייה', helmet: 'עם קסדה', two: 'שניים יחד', belt: 'חגורים', handout: 'יד בחלון', sidewalk: 'על המדרכה', playroad: 'כדור בכביש', onroad: 'על הכביש', walkbike: 'יורדים וחוצים', hand: 'יד ביד', vest: 'אפוד זוהר', buswait: 'מחכים רחוק' };
  var ord = [['s1', 'עוצרים לפני הכביש'], ['s5', 'נותנים יד למבוגר'], ['s2', 'מסתכלים לשני הצדדים'], ['s3', 'רואים שהמכוניות עצרו'], ['s4', 'חוצים במעבר החצייה']];
  var map = function (l, f) { return l.split(' ').map(f); }, it = function (k, more) { var o = { text: N[k] || S[k][0], img: P(k) }, x; for (x in more || {}) o[x] = more[x]; return o; };
  var judge = function (id, title, l, more) { var g = { id: id, type: 'tf', tfView: 'scene', title: title, instr: 'עשו כמו שצריך?', tfYes: 'כמו שצריך', tfNo: 'לא כמו שצריך', bgArt: 'city', theme: 'sun', items: map(l, J) }, x; for (x in more || {}) g[x] = more[x]; return g; };
  var opt = function (t, k, ok) { var o = { text: t, img: P(k) }; if (ok) o.ok = 1; return o; };
  var G = [
    { id: 'b-rd-go', type: 'tf', tfView: 'scene', title: 'לחצות עכשיו?', instr: 'חוצים עכשיו, או מחכים?', tfYes: '🚶 חוצים', tfNo: '✋ מחכים', shuffle: false, bgArt: 'city', theme: 'sun', items: map('red green car nozebra stopcar ball free bus', Q) },
    judge('b-rd-cross', 'עשו כמו שצריך? חוצים כביש', 'nozebra zebra red green pull hand phone look parked wheel'),
    judge('b-rd-near', 'עשו כמו שצריך? ליד הכביש', 'ballrun sidewalk playroad ballwait onroad playyard dark vest'),
    judge('b-rd-bike', 'עשו כמו שצריך? אופניים וקורקינט', 'nohelmet helmet ridecross walkbike two scooter'),
    judge('b-rd-car', 'עשו כמו שצריך? במכונית', 'nobelt belt handout window exitroad exitsafe'),
    judge('b-rd-bus', 'עשו כמו שצריך? באוטובוס', 'busedge buswait busfront busgone'),
    judge('b-rd-all', 'עשו כמו שצריך? הכול יחד', 'nozebra zebra red green pull hand phone look parked ballrun sidewalk onroad playyard playroad dark vest nohelmet helmet ridecross walkbike two scooter nobelt belt handout exitroad exitsafe busfront busgone buswait', { pick: 8 }),
    { id: 'b-rd-order', type: 'order', title: 'סדר פעולות: חציית כביש', instr: 'מה עושים קודם, ומה אחר כך?', bgArt: 'city', theme: 'sun', items: ord.map(function (o) { return { text: o[1], img: P(o[0]) }; }) },
    { id: 'b-rd-sort', type: 'sort', title: 'זהיר או מסוכן?', instr: 'גררו כל תמונה למקום שלה', bgArt: 'city', theme: 'sun', cols: [{ id: 'c1', title: 'זהיר', emoji: '👍', color: '#58cc02' }, { id: 'c2', title: 'מסוכן', emoji: '⚠️', color: '#ff7a59' }], items: map('zebra helmet belt', function (k) { return it(k, { col: 'c1' }); }).concat(map('nozebra two playroad', function (k) { return it(k, { col: 'c2' }); })) },
    { id: 'b-rd-match', type: 'match', title: 'ומה עושים במקום?', instr: 'לכל מעשה מסוכן, מצאו את הדרך הנכונה', bgArt: 'city', theme: 'sun', items: [['nozebra', 'חוצים במעבר חצייה'], ['nohelmet', 'חובשים קסדה'], ['nobelt', 'יושבים וחוגרים'], ['playroad', 'משחקים בחצר'], ['onroad', 'הולכים על המדרכה']].map(function (x) { return { text: '', img: P(x[0]), b: { text: x[1] } }; }) },
    { id: 'b-rd-find', type: 'find', title: 'מצאו את מי שנזהר', instr: 'לחצו על כל מי שנזהר', bgArt: 'city', theme: 'sun', items: map('zebra handout helmet onroad belt nozebra walkbike two', function (k) { return it(k, { ok: S[k][1] }); }) },
    { id: 'b-rd-street', type: 'spot', title: 'מי נזהר ברחוב?', instr: 'הסתכלו על הרחוב ומצאו', bgArt: 'city', theme: 'sun', cols: [{ id: 'sc', title: '', img: P('street') }], spotDots: 0, items: [['מי חוצות במעבר החצייה?', 39, 53, 10, 'אמא והילדה, יד ביד'], ['מי רוכב עם קסדה?', 11, 75, 10, 'עם קסדה הראש מוגן'], ['מי מחכה על המדרכה?', 28, 81, 9, 'מחכה רחוק מהכביש'], ['מי רץ אחרי הכדור? זה מסוכן.', 71, 58, 9, 'עוצרים וקוראים למבוגר'], ['איפה הרמזור?', 58, 62, 7, 'אור ירוק'], ['איפה השלט של מעבר החצייה?', 25, 30, 7, 'כאן חוצים']].map(function (x) { return { text: x[4], col: 'sc', x: x[1], y: x[2], r: x[3], b: { text: x[0] } }; }) },
    { id: 'b-rd-quiz', type: 'quiz', title: 'מה הכי בטוח?', instr: 'בחרו את הדרך הבטוחה', bgArt: 'city', theme: 'sun', items: [['איפה חוצים?', 'zebra parked nozebra'], ['הכדור בכביש. מה עושים?', 'ballwait ballrun'], ['איך רוכבים?', 'helmet nohelmet'], ['איך יושבים במכונית?', 'belt nobelt'], ['ירדנו מהאוטובוס. מתי חוצים?', 'busgone busfront'], ['איפה משחקים בכדור?', 'playyard playroad']].map(function (q) { return { text: q[0], opts: map(q[1], function (k) { return { text: S[k][0], img: P(k) }; }), ans: 0 }; }) },
    { id: 'b-rd-what', type: 'whatif', title: 'מה יקרה אם? בדרך', bgArt: 'city', theme: 'sun', items: [
      { text: 'חבר קורא לי מהצד השני של הכביש.', img: P('c-nozebra'), opts: [opt('הולכים למעבר החצייה', 'c-nozebra-wait', 1), opt('חוצים בבטחה ומגיעים לחבר', 'c-nozebra-wait'), opt('רצים ישר אליו', 'c-nozebra-stop'), opt('רכב לא מספיק לעצור', 'c-nozebra-hit')] },
      { text: 'הכדור התגלגל לכביש.', img: P('c-ball'), opts: [opt('קוראים למבוגר', 'ballwait', 1), opt('המבוגרת מביאה את הכדור', 'c-ball-wait'), opt('רצים אחריו', 'ballrun'), opt('רכב מגיע, והילד נפגע', 'ballrun-hit')] },
      { text: 'רוצים לצאת לסיבוב באופניים.', img: P('nohelmet-ok'), opts: [opt('חובשים קסדה', 'nohelmet-ok', 1), opt('רוכבים בכיף ובבטחה', 'nohelmet-ok'), opt('רוכבים בלי קסדה', 'nohelmet'), opt('נופלים, והראש כואב', 'nohelmet-hit')] },
      { text: 'ירדנו מהאוטובוס, וצריך לחצות.', img: P('busgone'), opts: [opt('מחכים שהאוטובוס ייסע', 'busgone', 1), opt('רואים את כל הכביש וחוצים', 'busfront-ok'), opt('חוצים לפני האוטובוס', 'busfront'), opt('לא רואים את הרכב שמגיע', 'busfront-hit')] }] },
    { id: 'b-rd-mem', type: 'memory', title: 'זיכרון: נזהרים בדרך', bgArt: 'city', theme: 'sun', items: map('zebra helmet belt hand vest buswait', function (k) { return it(k); }) }
  ];
  window.ROAD = { S: S, N: N, C: C, J: J, Q: Q, G: G, steps: ord.map(function (o) { return [P(o[0]), o[1]]; }) };
})();
