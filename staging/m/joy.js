/* כיף על כל המסך: the touch games of cause and effect, a whole screen each. Here are only their names and words. The scenes are in m/joy-play.js (written in tools/joy/), and it is loaded only when one of them is played.
     JOY_AT      the address of the folder m/, for whoever loads the scenes and the pictures (m/p/joy-<key>.webp)
     JOYS        [the name of a group, [[key, name, what happens when it is touched, the name of the ready game], ...]]
   A game is {type:'touch', act:'<key>'}. Plain old JavaScript, because legacy.js needs it too */
(function () {
  var home = (document.currentScript && document.currentScript.src || location.href).replace(/[^\/]*$/, '');
  window.JOY_AT = home + (/\/m\/$/.test(home) ? '' : 'm/') /* it is also a part of app.js, one folder up */;
  window.JOYS = [
    ['חיות', [
      ['ducks', 'ברווזים', 'הברווזים מגעגעים וצוללים', 'ברווזים באגם'],
      ['frogs', 'צפרדעים', 'הצפרדע מקרקרת וקופצת', 'צפרדעים קופצות'],
      ['kitten', 'חתולים', 'זורקים צמר, והחתול רץ אליו', 'חתולים וצמר'],
      ['birds', 'ציפורים', 'כל ציפור שרה צליל אחר', 'ציפורים שרות'],
      ['penguins', 'פינגווינים', 'פינגווין מחליק על הקרח', 'פינגווינים מחליקים'],
      ['eggs', 'ביצים', 'הביצה נסדקת, ומישהו יוצא', 'מי יוצא מהביצה?'],
      ['peek', 'קוקו', 'חיה מציצה מהמחבוא', 'מי מתחבא כאן?'],
      ['caterpillar', 'זחל', 'הזחל בא לאכול את העלה', 'הזחל הרעב'],
      ['jellyfish', 'מדוזות', 'המדוזה מאירה ושטה', 'מדוזות זוהרות'],
      ['monsters', 'מפלצות', 'כל מפלצת שרה בקול אחר', 'מקהלת מפלצות']]],
    ['מים וטבע', [
      ['garden', 'גינה', 'פרח צומח, ופרפר בא', 'מגדלים גינה'],
      ['puddles', 'שלוליות', 'המגפיים קופצים לשלולית', 'קופצים בשלוליות'],
      ['sand', 'חול', 'מציירים בחול, והגל מוחק', 'מציירים בחול'],
      ['leaves', 'עלים', 'העלים עפים ברוח', 'עלים ברוח'],
      ['snowballs', 'כדורי שלג', 'זורקים כדור שלג', 'כדורי שלג'],
      ['fireflies', 'גחליליות', 'הגחליליות באות אל האצבע', 'גחליליות בלילה'],
      ['bubbles', 'בועות סבון', 'עושים בועות ומפוצצים', 'בועות סבון'],
      ['fountains', 'מזרקות', 'מים קופצים, ולפעמים גם דולפין', 'מזרקות ודולפין']]],
    ['צלילים ואורות', [
      ['piano', 'פסנתר', 'כל צבע מנגן צליל', 'פסנתר חיות'],
      ['chimes', 'פעמוני רוח', 'מעבירים יד, והפעמונים מצלצלים', 'פעמוני רוח'],
      ['band', 'תזמורת', 'שמונה כלים, צליל לכל כלי', 'התזמורת שלי'],
      ['stars', 'כוכבים', 'כוכב נדלק ומתחבר לכוכב הקודם', 'מדליקים כוכבים'],
      ['cake', 'עוגה', 'מדליקים נרות, ואז מכבים', 'עוגת יום הולדת'],
      ['city', 'חלונות בעיר', 'אור נדלק, ומישהו מציץ מהחלון', 'מדליקים אור בעיר'],
      ['aurora', 'אורות בשמיים', 'האצבע מציירת וילון של אור', 'אורות בשמיים'],
      ['kaleido', 'קליידוסקופ', 'הציור חוזר מסביב בצבעים', 'קליידוסקופ']]],
    ['הפתעות ומשחק', [
      ['gifts', 'מתנות', 'הקופסה נפתחת, ומשהו קופץ', 'מה יש במתנה?'],
      ['pinata', 'פיניאטה', 'נוגעים, וסוכריות עפות', 'פיניאטה'],
      ['popcorn', 'פופקורן', 'הגרעינים קופצים', 'פופקורן קופץ'],
      ['balls', 'כדורים', 'הכדורים קופצים ומתנגשים', 'כדורים קופצים'],
      ['jelly', 'ג׳לי', 'הג׳לי רועד', 'ג׳לי רועד'],
      ['domino', 'דומינו', 'אבן אחת מפילה את כולן', 'דומינו נופל'],
      ['popit', 'פופ איט', 'לוחצים, ועושה פופ', 'פופ איט'],
      ['splat', 'צבע', 'כתמי צבע נוזלים על הדף', 'משפריצים צבע'],
      ['cars', 'מכוניות', 'כל מכונית צופרת בקול אחר', 'מכוניות צופרות'],
      ['rockets', 'חלליות', 'חללית ממריאה לכוכבים', 'חלליות ממריאות'],
      ['window', 'חלון עם אדים', 'מנגבים, ורואים מה בחוץ', 'מנגבים את החלון'],
      ['pinwheels', 'שבשבות', 'השבשבות מסתובבות ברוח', 'שבשבות ברוח']]]
  ];
  var G = [];
  window.JOYS.forEach(function (g) { g[1].forEach(function (j) { G.push({ id: 'b-joy-' + j[0], type: 'touch', act: j[0], title: j[3], items: [] }); }); });
  window.WSET('joy', { tp: 'sense', G: G });
  /* run and jump (type run, the scene is tools/joy/5-run.js): [id, name, what the teacher sees on the card, the settings]. One for every place it can start at (runAt), each with another child */
  window.RUNP = [['park', 'פארק'], ['sea', 'ים'], ['water', 'מתחת למים'], ['farm', 'חווה'], ['candy', 'ממתקים'], ['snow', 'שלג'], ['dino', 'דינוזאורים'], ['desert', 'מדבר'], ['castle', 'ארמון'], ['fair', 'לונה פארק'], ['night', 'יער בלילה'], ['space', 'חלל']];
  window.RUNS = [
    ['b-run', 'רצים בפארק', { runWho: 'g1', runAt: 'park' }],
    ['b-run-sea', 'ריצה על החוף', { runWho: 'b2', runAt: 'sea' }],
    ['b-run-space', 'ריצה בחלל', { runWho: 'g2', runAt: 'space', runPace: 'up' }],
    ['b-run-snow', 'קופצים בשלג, בקצב שלי', { runWho: 'b1', runAt: 'snow', runMode: 'wait', runSpd: 'slow' }],
    ['b-run-night', 'ריצה ביער בלילה', { runWho: 'b1', runAt: 'night' }],
    ['b-run-candy', 'אתגר הממתקים, שלושה לבבות', { runWho: 'g2', runAt: 'candy', runMode: 'hard', runPace: 'up' }],
    ['b-run-dino', 'ריצה מהירה עם הדינוזאורים', { runWho: 'b1', runAt: 'dino', runSpd: 'fast' }],
    ['b-run-water', 'רצים מתחת למים', { runWho: 'b2', runAt: 'water' }],
    ['b-run-farm', 'רצים בחווה, לאט', { runWho: 'g1', runAt: 'farm', runSpd: 'slow' }],
    ['b-run-fair', 'ריצה בלונה פארק', { runWho: 'g2', runAt: 'fair', runPace: 'up' }],
    ['b-run-castle', 'ריצה בארמון', { runWho: 'g1', runAt: 'castle' }],
    ['b-run-desert', 'אתגר המדבר, מהר מאוד', { runWho: 'b2', runAt: 'desert', runSpd: 'max', runMode: 'hard', runPace: 'up' }],
    ['b-run-ask', 'קופצים אל התשובה: פירות', { runWho: 'g1', runAt: 'farm', runTask: 'answer', runTopic: 'fruit' }],
    ['b-run-letters', 'אוספים אותיות: בעלי חיים', { runWho: 'b1', runAt: 'candy', runTask: 'name', runTopic: 'animal' }]
  ];
  window.WSET('run', { tp: 'move', G: window.RUNS.map(function (r) { var g = { id: r[0], type: 'run', title: r[1], items: [] }, k; for (k in r[2]) g[k] = r[2][k]; return g; }) });
})();
