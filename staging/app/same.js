/* One game, one card (the owner, Jan 1 2027). Ready games that are the same game with other numbers, another situation or other drawings show as ONE card, and the choice is inside: in the window that opens, in the maker and in the editor.
   No ready game was removed: each keeps its id, so a saved copy, a link, a lesson and "לאחרונה" go on working. Only the lists (the templates page, the games page, the topics in the maker) show the card in place of its games.
   A search that finds the name of one game inside shows that game, and its window opens already chosen.
   A new ready game that only changes the situation or the level joins a line here and does not become a card of its own. All the games of a card are of one type */
const SAME=[],SAMEOF={};
/* sm(name, [question, [label, id]...], ...)   the first one is what opens. Its topics are the topics of its games */
const sm=(n,q,o)=>{o=o.map(([l,i])=>[l,'b-'+i]).filter(([,i])=>TBY[i]&&!SAMEOF[i]);if(o.length<2)return;const k=TBY[o[0][1]].k;o=o.filter(([,i])=>TBY[i].k==k);const G={n,k,ids:o.map(x=>x[1]),d:[{q,o}],from:id=>[id],of:([id])=>({id})};SAME.push(G);G.ids.forEach(i=>SAMEOF[i]=G);return G};
/* "was it done right?" and "what happens if?": one card for every topic, and inside it the situations */
{const J={rd:'בדרך',sf:'בבית ובחוץ',feel:'רגשות וחברים',buy:'קניות וכסף',care:'נקיים ועצמאיים',when:'הכול בזמן שלו',zoo:'חיות וטבע',hue:'צבעים וצורות',cook:'מטבח ואוכל',fest:'חגים ועונות',town:'אנשים ומקומות',body:'שומרים על הגוף',school:'בבית הספר',mind:'זיכרון וחשיבה',sense:'מוזיקה וחושים',home:'בית ומשפחה',trip:'טיולים ונסיעות',net:'מסכים ואינטרנט',sci:'מדע וחלל'},OLD={sf:'wi-safe',feel:'wi-friends',school:'wi-class'},tail=t=>t.n.replace(/^[^?]*\?\s*/,'');
 for(const p in J){const all=TPL.filter(t=>t.id.startsWith(`b-${p}-`)),j=all.filter(t=>t.k=='tf'&&/^זה בסדר\?/.test(t.n)),big=j.find(t=>t.id==`b-${p}-all`||t.id=='b-fest-all-ok'),w=all.filter(t=>t.k=='whatif'&&/^מה יקרה אם\?/.test(t.n)),o=t=>[tail(t),t.id.slice(2)];
  if(big)sm('זה בסדר? '+J[p],'באיזה נושא?',[['הכול ביחד',big.id.slice(2)],...j.filter(t=>t!=big).map(o)]);
  sm('מה יקרה אם? '+J[p],'באיזה נושא?',[...w.map(o),...(OLD[p]&&TBY['b-'+OLD[p]]?[[tail(TBY['b-'+OLD[p]])+', עם סמלים',OLD[p]]]:[])])}}
/* a small memory game beside the same game in full */
for(const[p,b]of[['lg','memv'],...'sf feel buy care zoo hue cook town body school mind sense home trip net sci'.split(' ').map(p=>[p,'mem']),['fest-all','mem']]){const t=TBY[`b-${p}-${b}`];if(t)sm(t.n,'איזה זיכרון?',[['תמונה ומילה',`${p}-${b}`],['קטן, 3 זוגות של תמונות',`${p}-mem3`]])}
/* the same thing made twice, with drawings and with symbols */
for(const[n,a,b]of[['מדליקים נרות חנוכה','fest-hanukkah-light','hol-hanukkah-order'],['שותלים עץ בט״ו בשבט','fest-tubishvat-plant','hol-tubishvat-order'],['שוטפים ידיים','care-ohands','hands'],['מכינים כריך','care-osandwich','sandwich']])sm('סדר פעולות: '+n,'איך ייראו התמונות?',[['ציורים',a],['סמלים',b]]);
sm('סדר פעולות: הבוקר שלי','איזה בוקר?',[['עד שיוצאים עם התיק','care-omorning'],['עד הלימודים בכיתה','when-omorn'],['עם סמלים','ord']]);
sm('סדר פעולות: הערב שלי','איזה ערב?',[['פיג׳מה, שיניים וסיפור','care-oevening'],['מקלחת, ארוחה וסיפור','when-oeve'],['סיפור ולילה טוב','home-onit']]);
sm('סדר פעולות: שיחת וידאו עם סבתא','כמה שלבים?',[['4 שלבים','home-ovid'],['5 שלבים','net-ocall']]);
sm('לאיזה מספר מתקשרים?','אילו שאלות?',[['מספרי חירום','sf-call'],['מספרים, ומה אומרים','town-num'],['למי מתקשרים','emerg']]);
sm('לחורף או לקיץ?','איך ייראו התמונות?',[['ציורים','fest-all-two'],['אימוג׳י','seasons']]);
sm('כבד או קל?','מה שואלים?',[['כבד או קל','num-heavy'],['מה קשה להרים','mind-weigh']]);
sm('באיזו אות מתחיל?','אילו מילים?',[['מילים ראשונות','letters'],['עוד מילים','lg-open2']]);
/* the same game in parts or in levels */
sm('כמה כסף יש כאן?','איזה שלב?',[['שלב ראשון','buy-sum'],['שלב שני','buy-sum2']]);
sm('קונים ומחשבים','מה מחשבים?',[['כמה ביחד','buy-two'],['כמה נשאר','buy-left']]);
sm('כמה יש?','עד כמה סופרים?',[['עד 5','num-cnt5'],['עד 10','num-cnt10']]);
sm('בואו נספור','עד כמה סופרים?',[['עד 5','count'],['עד 10','count2'],['עד 15','num-count15']]);
sm('איפה יש יותר, ואיפה פחות?','מה מחפשים?',[['יש יותר','more'],['יש פחות','less']]);
sm('משלמים במטבעות ובשטרות','במה משלמים?',[['רק מטבעות של שקל','buy-ones'],['בקיוסק, מטבעות קטנים','buy-kiosk'],['במכולת, עד 10 ₪','money'],['עד 20 ₪','money2'],['עד 50 ₪','money3'],['מתנה, בשטרות','buy-gift']]);
sm('מה השעה?','אילו שעות?',[['שעות שלמות','when-full'],['עוד שעות שלמות','clock2'],['שעה וחצי','when-half'],['רבע ושלושת רבעי','when-quar'],['היום של נועה','when-noa'],['היום שלי','clock']]);
sm('צף או שוקע?','מה בודקים?',[['ניחושים ראשונים','sci-float'],['דברים מהבית','sci-float2'],['הפתעות','sci-floatx']]);
sm('מגנטים','מה בודקים?',[['מה המגנט מושך','sci-magnet'],['נמשכים או בורחים','sci-magnet2']]);
sm('ניסויים מפתיעים','אילו ניחושים?',[['ניחושים ראשונים','sci-lab'],['עוד ניחושים','sci-lab2']]);
sm('מה יקרה לאוכל?','אילו ניחושים?',[['ניחושים ראשונים','cook-become'],['עוד ניחושים','cook-become2']]);
sm('ציור מצורות','מה מציירים?',[['בית','hue-ohouse'],['איש שלג','hue-osnow'],['דג','hue-ofish'],['סירה','hue-oboat'],['קטר','hue-otrain'],['גלידה','hue-oice'],['חללית','hue-orocket'],['חתול','hue-ocat'],['פרח','hue-oflower']]);
sm('המשפט גדל','איזה משפט?',[['חתול ישן','lg-grow'],['ילדה מציירת','lg-grow2']]);
sm('בונים משפט','איזה משפט?',[['שלוש מילים','lg-sen3'],['הכלב והחתול','lg-sen4'],['אבא קורא','lg-sen5']]);
sm('חודשי השנה לפי הסדר','אילו חודשים?',[['מינואר עד יוני','when-mon1'],['מיולי עד דצמבר','when-mon2'],['מתשרי עד אדר','when-heb1'],['מניסן עד אלול','when-heb2']]);
sm('חגי השנה לפי הסדר','מאיפה מתחילים?',[['מראש השנה','fest-all-year1'],['מפורים','fest-all-year2']]);
sm('גלגל תנועה','איך זזים?',[['בעמידה','body-wheel'],['בישיבה','body-wheels']]);
/* games with no content of their own: what is chosen is their settings (set), on top of the nearest ready game */
{const M={'+5':'num-plus5','-5':'num-minus5','+10':'math','-10':'math2','both20':'num-both20'},W={'+':'חיבור','-':'חיסור',both:'חיבור וחיסור'},G=sm('חיבור וחיסור','',[['','math'],['','math2'],['','num-plus5'],['','num-minus5'],['','num-both20']]);
 if(G)Object.assign(G,{say:'3 סוגי תרגילים',d:[{q:'מה עושים?',o:[['חיבור','+'],['חיסור','-'],['גם וגם','both']]},{q:'עד כמה?',o:[['עד 5','5'],['עד 10','10'],['עד 20','20']]}],from:id=>{const k=Object.keys(M).find(k=>'b-'+M[k]==id)||'+10';return[k.replace(/\d+$/,''),k.match(/\d+$/)[0]]},
  of:([o,m])=>({id:'b-'+(M[o+m]||(m=='20'?'num-both20':o=='both'?'math':M[o+'10'])),set:{op:o,max:+m,levels:false,title:`${W[o]} עד ${m}`}})})}
{const P={park:'run',sea:'run-sea',water:'run-water',farm:'run-farm',candy:'run-candy',snow:'run-snow',dino:'run-dino',desert:'run-desert',castle:'run-castle',fair:'run-fair',night:'run-night',space:'run-space'},N={park:'בפארק',sea:'על החוף',water:'מתחת למים',farm:'בחווה',candy:'בארץ הממתקים',snow:'בשלג',dino:'עם הדינוזאורים',desert:'במדבר',castle:'בארמון',fair:'בלונה פארק',night:'ביער בלילה',space:'בחלל'},
 H={slow:{runSpd:'slow',runPace:'same',runMode:'wait'},mid:{runSpd:'mid',runPace:'same',runMode:'go'},fast:{runSpd:'fast',runPace:'same',runMode:'go'},hard:{runSpd:'mid',runPace:'up',runMode:'hard'}},L={snow:'slow',farm:'slow',dino:'fast',candy:'hard',desert:'hard'},G=sm('רצים וקופצים','',Object.values(P).map(i=>['',i]));
 if(G)Object.assign(G,{say:'12 מקומות',d:[{q:'איפה רצים?',o:Object.entries(N).map(([k,n])=>[n,k])},{q:'איך רצים?',o:[['לאט, ומחכים לקפיצה','slow'],['בקצב רגיל','mid'],['מהר','fast'],['אתגר, 3 לבבות','hard']]}],from:id=>{const k=Object.keys(P).find(k=>'b-'+P[k]==id)||'park';return[k,L[k]||'mid']},
  /* as the ready game is, when nothing was changed in how they run */
  of:([p,h],keep)=>({id:'b-'+P[p],set:keep&&h==(L[p]||'mid')?null:{...H[h],title:'רצים '+N[p]}})})}
/* the same way to play on another subject (the owner, Jan 1 2027: "if there are more like these, join them"). fam(name, question, "id label|id label|...") */
const fam=(n,q,s)=>sm(n,q,s.split('|').map(x=>{const i=x.indexOf(' ');return[x.slice(i+1),x.slice(0,i)]}));
fam('מה לא שייך?','באיזה נושא?','odd פירות|odd2 בגדים|nodd אוכל בריא|sf-fam דברים חמים|lg-fam כלי אוכל|feel-odd דברים שמרגיעים|buy-odd דברים מהסופר|care-odd דברים מהאמבטיה|when-oddt דברים שמראים זמן|when-odds דברים של קיץ|zoo-odd חיות|hue-oddc צבע ירוק|hue-odds דברים עגולים|cook-odd כלי מטבח|fest-all-odd דברים של חגים|town-odd דברים מהמרפאה|body-odd דברים לספורט|school-odd דברים לכיתה|mind-odd דברים שעוזרים לזכור|sense-odd כלי נגינה|home-odd דברים לבית|trip-odd כלי תחבורה|trip-oddp דברים למזוודה|net-odd מכשירים|sci-odd דברים בחלל');
fam('צללים','הצל של מה?','shadow חיות|shadow2 דברים מהבית|home-shadow עוד דברים מהבית|care-shadow דברים לבוקר|hue-shadow צורות|cook-shadow פירות|body-shadow זזים ומשחקים|school-shadow דברים לבית הספר|mind-shadow דברים שפותרים בעיות|sense-shadow כלי נגינה|net-shadow מכשירים|sci-shadow בחלל');
fam('פאזל','איזו תמונה?','puzzle חיות|transpz תחבורה|when-pz בוקר, צהריים ולילה|zoo-puz חווה, ים ויער|hue-puz צבעים וצורות|fest-rosh-pz ראש השנה|fest-independence-pz יום העצמאות|fest-shavuot-pz שבועות|body-puz רוכב, שוחה וקופצת|school-puzzle חצר, כיתה והסעה|mind-puzzle מצאנו אוצר|sense-puz מתופף, מנגנת ושר|home-puz המשפחה|net-puzzle סבתא, כדור ותמונה');
fam('מה נעלם?','מאיפה זה נעלם?','vanish פירות ודברים|mind-vanish דברים מהבית|mind-vanish2 חמש תמונות|care-vanish מהתיק|when-van דברים של זמן|cook-vanish מהשולחן באוכל|fest-all-van דברים של חג|body-vanish מתיק הספורט|school-vanish מהשולחן בכיתה|sense-vanish מחדר המוזיקה|home-vanish מהסלון|trip-van מהמזוודה|net-vanish ממגירת המכשירים|sci-vanish מהמעבדה');
fam('בונים מילים','אילו מילים?','spell מילים ראשונות|lg-sp3 מילים קצרות|family מילים מהבית|home-spell המשפחה|lg-spf אוכל|cook-spell עוד אוכל|zoo-spell חיות|care-spell נקי ומסודר|when-spell זמן ועונות|fest-all-spell חגים ועונות|body-spell הגוף שלי|school-spell בית ספר|mind-spell חושבים וזוכרים|sense-spell כלי נגינה|net-spell מכשירים|sci-spell שמיים וחלל');
fam('פוצצו את הבלונים','מה מפוצצים?','balloon חיות|mind-pop רק חיות|nballoon אוכל בריא|cook-pop מה שאוכלים|balloon2 צבע אדום|hue-pop לבבות|num-pop מספרים גדולים|care-clean2 מה שמנקה אותנו|when-sun1 מה יש ביום|fest-all-ball דברים של חג|body-pop חלקי הגוף|school-pop דברים לקלמר|sense-pop כלי נגינה|home-pop מה שיש בבית|net-pop מה שיש לו מסך|sci-pop מה שיש בחלל');
fam('כמה יש? סופרים דברים','מה סופרים?','ncount פירות|buy-count מוצרים בעגלה|zoo-count חיות|hue-count צורות|when-sleep לילות עד יום ההולדת|fest-hanukkah-count דברים של חנוכה|town-count באוטובוס ובעיר|mind-count לאט, אחד אחד|home-count דברים בבית|trip-count דברים בדרך');
fam('סולמות ונחשים','באיזה נושא?','snakes שאלות שונות|num-snakes מספרים|when-board מסע בשנה|fest-all-board מסע בחגים|body-snake מסע בגוף|mind-snakes חושבים ומתקדמים|sense-snake מסע הצלילים|home-snake מסע בבית');
fam('הולכים לקניות','באיזו חנות?','buy-first הקנייה הראשונה שלי|shop-super בסופר|shop-veg אצל הירקן|shop-bakery במאפייה|shop-toys מתנה לחבר|buy-clothes בגדים לחורף|buy-pharm בבית המרקחת|buy-cake מצרכים לעוגה|buy-words קוראים את הרשימה');
fam('מה בא אחרי?','איזו דוגמה?','pattern צבעים|pattern2 חיות|hue-pat2 אחד ואחד|hue-pats צורות|when-patt יום ולילה|when-patt4 עונות|fest-sukkot-patt שרשרת לסוכה|body-pat כפיים ורגליים|body-patm תנועות|mind-pat איזו חיה באה|mind-pat2 דוגמה ארוכה|sense-pat כף ותוף|sense-patm כלי נגינה');
fam('זיכרון: חגים','איזה חג?','hol-rosh-memory ראש השנה|hol-sukkot-memory סוכות|hol-hanukkah-memory חנוכה|fest-hanukkah-mem חנוכייה ומספר|hol-tubishvat-memory ט״ו בשבט|hol-purim-memory פורים|hol-pesach-memory פסח|hol-independence-memory יום העצמאות|hol-shavuot-memory שבועות|hol-shabbat-memory שבת|hol-birthday-memory יום הולדת');
fam('זיכרון: תמונות','אילו תמונות?','mem פירות|nmem ירקות|animem בעלי חיים|colors צבעים|hue-memc דבר והצבע שלו|feelmem רגשות');
fam('זיכרון: מקומות','אילו מקומות?','town-memb בעיר|school-mempl בבית הספר|home-memr חדרים בבית|trip-memb בדרך');
fam('זיכרון: מילים','אילו מילים?','lg-pairs הולכות ביחד|lg-opp2 הפכים|lg-rhyme חרוזים');
fam('ומה עושים במקום?','איפה זה קרה?','rd-match בדרך|sf-match בבית ובחוץ|feel-instead עם חברים|buy-match בחנות|care-match נקיים ומסודרים|hue-fix בשיעור ציור|cook-match במטבח|town-match בעיר|school-match בבית הספר|mind-match חושבים קודם|home-match בבית|trip-match בטיול|net-match ליד המסך|sci-match במעבדה');
fam('הפכים','אילו הפכים?','opp הפכים ראשונים|lg-opp3 עוד הפכים|body-mopp תנועות הפוכות|sense-mopp חזק וחלש, מהר ולאט');
fam('חידות','על מה החידות?','lg-riddle מי אני?|sf-riddle ממה נזהרים|feel-riddle רגשות|buy-riddle מהחנות|care-riddle דברים שעוזרים לי|num-riddle מספרים|when-ridd שעונים, ימים ועונות|zoo-riddle חיות|hue-riddle צבעים וצורות|cook-riddle מה יש במטבח|fest-all-ridd חגים ועונות|town-riddle בעלי מקצוע|town-places מקומות בעיר|body-riddle הגוף שלי|school-riddle דברים מבית הספר|mind-riddle על מה חשבתי|sense-riddle כלי נגינה|home-riddle מי אני במשפחה|home-roomr באיזה חדר אני|trip-riddle כלי תחבורה|trip-places מקומות בדרך|net-riddle מכשירים וסימנים|sci-riddle מדע וחלל');
fam('מה הכי נכון לעשות?','באיזה נושא?','rd-quiz בדרך|sf-quiz בבית ובחוץ|feel-quiz עם חברים|buy-quiz בחנות|care-quiz נקיים ועצמאיים|cook-quiz במטבח|town-quiz בעיר|school-quiz בבית הספר|mind-quiz חושבים קודם|trip-quiz בטיול|net-quiz מסכים ואינטרנט|sci-quiz במעבדה');
fam('למה עושים את זה?','על מה שואלים?','sf-why מה מסוכן|buy-why בקניות|care-why נקיים ועצמאיים|hue-why צבעים וצורות|cook-why במטבח|town-why בעיר|body-why הגוף שלי|school-why בבית הספר|mind-why למה זה קרה|home-why בבית|trip-why בטיול|net-why מסכים|sci-why מדע');
fam('מה אומרים?','למי ומתי?','sf-say כשצריך עזרה|feel-say לחבר|buy-say למוכרת|care-ask מבקשים עזרה|cook-say ליד השולחן|town-say בעיר|school-say מבקשים בכיתה|home-say בבית|trip-say בדרך|net-say בטלפון|net-tell מספרים למבוגר');
fam('מי עושה כמו שצריך?','באיזה נושא?','sf-who נזהרים|feel-nice חבר טוב|buy-who קונים יפה|care-who נקיים|when-who לבושים נכון|zoo-nice נחמדים לחיות|cook-who סביב השולחן|town-who בעיר|school-who בכיתה|mind-who חושבים קודם|home-who בבית|trip-who בטיול|net-who ליד המסך|sci-who במעבדה');
fam('חידון חגים','איזה חג?','fest-rosh-quiz ראש השנה|fest-tubishvat-quiz ט״ו בשבט|fest-pesach-quiz פסח|fest-lag-quiz ל״ג בעומר|fest-shavuot-quiz שבועות');
fam('מה עושים אחר כך?','באיזה נושא?','when-next ביום שלי|school-next בבית הספר|net-next ליד המסך|mind-next חושבים קדימה');
fam('איך זה מרגיש?','מה בודקים?','body-feel רך, קר או דוקר|sense-qtouch רך, דביק או דוקר|sense-qtaste טעמים');
fam('בסדר או לא?','באיזה נושא?','rd-sort בדרך|sf-sort בבית ובחוץ|feel-sortgood עם חברים|buy-sort בקניות|care-sort נקיים|zoo-good טוב לטבע|cook-sort סביב השולחן|town-sort בעיר|body-sgood זזים ומשחקים|school-sort בכיתה|mind-sort חושבים קודם|home-sort בבית|trip-sort בטיול|net-sort מסכים|sci-sort במעבדה');
fam('יום או לילה?','מה ממיינים?','when-dn מה עושים ביום ובלילה|care-daynight בבוקר או בערב|when-me הבוקר והערב שלי|sci-sday מה רואים בשמיים');
fam('לאן זה הולך?','מה מסדרים?','care-tidy את החדר|school-where את הכיתה|buy-fridge את הקניות|cook-store מקרר או ארון|care-where אמבטיה או מטבח|home-rsort עוד אמבטיה ומטבח');
fam('ביבשה, בים או באוויר?','איזה משחק?','trans כלי תחבורה|trip-ground עוד כלי תחבורה');
fam('צף או שוקע? ממיינים','איזה משחק?','sci-sfloat מה צף ומה שוקע|mind-float קודם מנחשים');
fam('קול שקט או קול חזק?','מה ממיינים?','school-voice בבית הספר|sense-sloud צלילים|town-quiet מקומות');
fam('מילים נעימות','איפה?','feel-sortword עם חברים|net-nice בהודעות');
fam('מצאו את מי שעושה כמו שצריך','באיזה נושא?','rd-find נזהרים בדרך|sf-find נזהרים בבית ובחוץ|feel-find חברים טובים|buy-find קונים|care-find שומרים על ניקיון|when-oktime הכול בזמן|zoo-find נחמדים לחיות|cook-find אוכלים|town-find בעיר|body-fgood שומרים על הגוף|school-find שומרים על הכללים|mind-find חושבים קודם|sense-fgood שומעים ומנגנים|home-find עוזרים בבית|trip-find בטיול|net-find מבקשים עזרה|sci-find במעבדה');
fam('מה שייך לחג?','איזה חג?','hol-rosh-find ראש השנה|hol-sukkot-find סוכות|hol-purim-find פורים|hol-independence-find יום העצמאות|hol-shavuot-find מאכלי חלב לשבועות|fest-shavuot-bask הסל של שבועות|hol-shabbat-find שולחן שבת');
fam('מה לוקחים?','לאן הולכים?','bag מסדרים את התיק|school לבית הספר|care-bagf מה שמים בתיק|school-tools לשיעור|body-fbag לשיעור ספורט|sf-summer לים|trip-beach ליום בים|fest-summer-bag לים בקיץ|mind-pack לבריכה|sci-fpack לחלל');
fam('מה לובשים?','מתי?','care-cold כשקר|when-winter בחורף');
fam('מצאו את כל...','מה מחפשים?','find פירות|veg ירקות|nfind מקורות לחלבון|hue-find דברים אדומים|hue-round דברים עגולים');
fam('מה שמעת?','מה שומעים?','listen פירות|nlisten ירקות|listen2 דברים מהבית|hol-rosh-listen ראש השנה|hol-hanukkah-listen חנוכה|hol-purim-listen פורים|hol-pesach-listen פסח');
fam('מי עושה את הקול?','אילו קולות?','sense-lanim חיות|sense-linst כלי נגינה|sense-lhome בבית|sense-lout בחוץ|sense-lppl אנשים|sense-lhard צלילים קרובים');
fam('שומעים ומוצאים','על מה שומעים?','lg-first מילים ראשונות|lg-lverb משפטים|lg-lplace איפה הכדור|sf-listen נזהרים|feel-listen מי מרגיש|feel-listenf חברים טובים|buy-listen בחנות|buy-listenc כסף|care-listen אני עושה לבד|num-listen כמה יש|when-listen היום שלי|when-lseas עונות וזמנים|zoo-seen חיות|hue-listen צורות|hue-both צבע וצורה|hue-say מה עושים בתמונה|cook-listen במטבח ובשולחן|fest-all-listen דברים של חג|fest-all-slis דברים של עונות|town-listen בעלי מקצוע|town-listen2 מה עושים בעבודה|body-lmove תנועות|body-lpart חלקי הגוף|school-listen בבית הספר|school-listenw אנשים בבית הספר|mind-listen מה קרה|mind-listen2 מה הילדים עושים|home-listen המשפחה|home-listen2 איזו משפחה|home-jobl עוזרים בבית|home-hil אומרים שלום|trip-listen כלי תחבורה|trip-listen2 משפטים על הדרך|trip-listen3 מקומות בדרך|net-listen ליד המסך|net-listend מכשירים|sci-listen מדענים בפעולה');
fam('לוחצים ושומעים','על מה לוחצים?','lg-hear משפטים|flash פרצופים של רגשות|feel-hear רגשות|sf-hear ככה נזהרים|buy-hear ככה קונים|care-hear שומרים על ניקיון|care-hearme אני עושה לבד|num-hear מאחד עד חמש|when-hear היום שלי|zoo-hear קולות של חיות|shapes צורות|hue-hear עוד צורות|cook-hear מבשלים|cook-hearx מה נהיה מהאוכל|fest-all-hear חגים|town-hear מה עושים בעבודה|town-hearb מקומות|body-hmove תנועות|body-hsit יושבים וזזים|body-hpart חלקי הגוף|body-hplay משחקים בחצר|school-hear בכיתה|school-hearb בהפסקה|school-places המקומות בבית הספר|mind-hear מה יקרה|sense-hanim חיות|sense-hinst כלי נגינה|sense-hhome קולות בבית|sense-hout קולות בחוץ|sense-hppl אנשים|sense-hopp חזק וחלש, מהר ולאט|home-hear המשפחה|home-hearf כל משפחה היא משפחה|home-hearr חדרים בבית|trip-hear במה נוסעים|trip-hearb מקומות בדרך|net-hear מכשירים בבית|net-hearok שומרים על עצמנו|net-hearfr נעים לחברים|sci-hear מה יש בחלל|sci-hearx איזה ניסוי');
fam('מחפשים בתמונה','איפה מחפשים?','buy-room בחנות|town-street בעיר|town-room אצל הרופאה|town-rroom במסעדה|home-house בבית|mind-room בחדר המשחקים|trip-sair בשדה התעופה|trip-sbeach בחוף הים|trip-srail בתחנת הרכבת|spot-class בכיתה|cook-room במטבח|care-bath באמבטיה|sci-lab-pic במעבדה|sci-sky-pic בחלל');
fam('מי נמצא בתמונה?','איפה?','zoo-sfarm בחווה|zoo-ssea בים|zoo-swood ביער');
fam('בלשים: מה מסוכן?','איפה?','sf-room בחדר|cook-risk במטבח|sci-risk במעבדה|rd-street ברחוב');
fam('מה צריך לסדר?','איפה?','care-mess בחדר|home-mess בבית|school-room בכיתה');
fam('מה יש על השולחן?','איזה שולחן?','cook-table ארוחה|fest-shabbat-spot שולחן השבת|fest-pesach-spot ליל הסדר|home-dinner ארוחה עם כל המשפחה');
fam('מה קורה בחצר?','מה מחפשים?','school-yard מה קורה בחצר|body-yard מי עושה מה|feel-yard מי מרגיש מה');
fam('שני חדרים: מה שונה?','מה מחפשים?','mind-diff מה חסר|mind-diff2 מה השתנה');
fam('איפה בגוף?','איזו תמונה?','spot-body הגוף שלי|body-bigb הגוף של נועה');
fam('אמיתי או מצחיק?','באיזה נושא?','zoo-real חיות|hue-real צבעים וצורות|fest-all-funny חגים ועונות|town-funny בעיר|mind-silly יכול להיות, או לא|home-funny בבית|trip-funny כלי תחבורה');
fam('נכון או לא?','מה בודקים?','body-tmove מה הילדים עושים|body-tpart איפה הם נוגעים|body-tsense רואים, שומעים ומריחים|sense-tplay מי מנגן במה|sense-tfeel איך זה מרגיש|sense-ttaste טעם וריח|home-true משפחות|lg-where איפה הכדור|lg-does מה הם עושים|lg-whom מי עושה למי|feeltf רגשות|ntf אוכל ובריאות');
fam('חיבור וחיסור בסיפורים','מה בודקים?','num-add כמה יש ביחד|num-take כמה נשאר');
fam('גלגל: מצאו בכיתה','מה מחפשים?','hue-hunt צבעים|hue-huntsh צורות|sense-wheels חושים');
fam('גלגל: זזים כמו...','כמו מה זזים?','animoves חיות|zoo-move חיות, רואים ועושים|fest-all-wheel חגים|sense-wheel מנגנים בתזמורת|sense-wheela קולות של חיות');
fam('גלגל: במה אעזור היום?','איפה?','home-wheel בבית|cook-wheel במטבח|school-duty בכיתה|care-wheel אני עושה לבד');
fam('גלגל: מה עושים?','מתי?','wheel בהפסקה|school-play משחקים בהפסקה|move הפסקת תנועה|net-break במקום מסך|home-fun עם המשפחה');
fam('סדר פעולות: מכינים אוכל','מה מכינים?','cook-osalad סלט|cook-opizza פיצה|cook-oomelette חביתה|cook-ocookies עוגיות|cook-oshake שייק|fest-hanukkah-donut סופגניות|when-ocake עוגה');
fam('איך זה גדל?','מה גדל?','zoo-obut פרפר|zoo-ochick אפרוח|zoo-ofrog צפרדע|zoo-oflow פרח|zoo-oapple תפוח|when-oseed הזרע|home-opla פרח בבית|when-ogrow מתינוק לסבא');
fam('סדר פעולות: נוסעים','במה נוסעים?','town-obus אוטובוס|school-oride הסעה|trip-otrain רכבת|trip-oplane מטוס|trip-oboat סירה|sci-orocket חללית לירח');
fam('סדר פעולות: יוצאים למקום','לאן הולכים?','town-odoc לרופאה|town-odds לרופאת השיניים|town-ohair להסתפר|town-olib לספרייה|town-orest למסעדה|sense-oshow להופעה|trip-obeach לים|trip-oclass לטיול כיתה|trip-ogran לישון אצל סבתא');
fam('סדר פעולות: כועסים, ונרגעים','איך ייראו התמונות?','feel-ocalm ציורים|calm סמלים');
fam('צלחת וארוחה בריאה','איזו ארוחה?','plate צלחת בריאה|plate2 ארוחת בוקר|plate3 קופסת אוכל לבית הספר');
/* the cards of the lists. CARD[id] is the card where a ready game is found, CARDS are all of them */
const CARD={},CARDS=[];
for(const t of TPL){const G=SAMEOF[t.id];if(!G){CARDS.push(CARD[t.id]=t);continue}if(!G.card){const l=G.ids.map(i=>TBY[i]);G.card={...TBY[G.ids[0]],n:G.n,lv:[...new Set(l.flatMap(x=>[...x.lv]))].join(''),G};CARDS.push(G.card)}CARD[t.id]=G.card}
/* the cards of a list of ids, each one once. here = the games of the topic that was chosen: the card shows only its games from there (mem), and opens on one of them.
   A card that has just one game there carries the name of that game */
const HC=new WeakMap,cardsOf=(ids,here)=>{const o=[],was=new Set;let H=here&&HC.get(here);if(here&&!H)HC.set(here,H=new Map);for(const i of ids){const c=CARD[i];if(!c||was.has(c))continue;was.add(c);if(!c.G||!here){o.push(c);continue}if(!H.has(c)){const mem=c.G.ids.filter(x=>here.includes(x)),id=mem.includes(c.id)?c.id:mem[0]||i,one=mem.length<2;H.set(c,{...TBY[id],one,mem,n:one?TBY[id].n:c.n,lv:c.lv,G:c.G})}o.push(H.get(c))}return o};
/* what the card says from outside (the owner, Jan 1 2027: "how clear is it that there are several topics?"): edges of more cards behind the picture, and how many there are inside.
   A card that carries the name of one game (a topic that has only it, a search) does not say it */
const smMem=g=>g.mem||g.G.ids,smN=g=>{const G=g.G,all=smMem(g).length==G.ids.length;return all&&G.say||(all?G.d.reduce((n,d)=>n*d.o.length,1):smMem(g).length)+' '+smW(G.d[0],G)},
 smIc='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l8 4.500-8 4.500-8-4.500ZM4.500 12.500 12 16.700l7.500-4.200M4.500 16.300 12 20.500l7.500-4.200" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>',
 smL=i=>{const G=SAMEOF[i],v=G.from(i)[0];return G.d[0].o.find(x=>x[1]==v)[0]},smMany=g=>!!g.G&&!g.one,
 smSay=g=>smMany(g)?`<small class="sms">${smIc}<span>${smN(g)}</span></small><i class="smt" aria-hidden="true">${smL(g.id)}</i>`:'',smAt=g=>smMany(g)?` data-mem="${smMem(g).join(' ')}"`:'';
/* the picture of such a card goes through its topics, with the name of each (his idea, same day). One card at a time, the one that waited longest; after a few topics it rests on the first.
   Under the pointer it goes faster. A press opens the topic that is seen. With motion turned off nothing moves. Only what is on the screen (seen, page.js) */
const SMT={step:1800,max:7,at:0,
 async swap(c,to){const s=c.querySelector('.sn'),t=TBY[to];if(!s||!t||c._sw)return;c._sw=1;const d=document.createElement('div');d.innerHTML=tworld(t);const n=d.firstElementChild;
  await Promise.race([Promise.all([...n.querySelectorAll('img,image')].map(x=>{const i=new Image;i.src=x.currentSrc||x.src||x.getAttribute('href')||x.getAttribute('xlink:href')||'';return i.decode().catch(()=>0)})),new Promise(r=>setTimeout(r,2500))]);
  c._sw=0;if(!s.isConnected||s!=c.querySelector('.sn'))return;const on=s._on;io.unobserve(s);seen.delete(s);n._done=s._done;
  /* the card turns over: the old picture closes, and only then the new one opens. Never two pictures one over the other (he saw the old one half clear on the new, Jan 1 2027) */
  const l=c.querySelector('.smt'),T=(e,a,b,o)=>e.animate([{transform:`perspective(900px) rotateY(${a}deg)`},{transform:`perspective(900px) rotateY(${b}deg)`}],o).finished.catch(()=>0);c._sw=1;
  l.animate([{opacity:1},{opacity:0}],{duration:170,fill:'forwards'});await T(s,0,90,{duration:210,easing:'ease-in',fill:'forwards'});c._sw=0;l.getAnimations().forEach(a=>a.cancel());if(!s.isConnected)return;
  /* what moved in the old picture goes on moving until it is closed: stopping it earlier made it jump */
  s.replaceWith(n);(s._p||[]).forEach(a=>a.cancel());if(solo==s)solo=null;c.dataset.tpl=to;l.textContent=smL(to);l.animate([{opacity:0},{opacity:1}],{duration:260});T(n,-90,0,{duration:280,easing:'cubic-bezier(.2,.8,.3,1)'}).then(()=>{if(!n.isConnected)return;io.observe(n);if(n._on&&!n._p)play(n)});n._on=s._on||on;s._on=false},
 tick(){if(document.hidden||mstill()||document.querySelector('dialog[open]'))return;const now=Date.now(),l=[...seen].filter(s=>s.isConnected).map(s=>s.closest('.card[data-mem]')).filter(c=>c&&!c._sw);
  for(const c of SMT.was||[])if(!l.includes(c)&&!c._sw)c._n=0;SMT.was=new Set(l);
  const go=c=>{const m=c.dataset.mem.split(' '),i=m.indexOf(c.dataset.tpl);c._t=now;c._n=(c._n||0)+1;SMT.swap(c,c._n>=Math.min(SMT.max,m.length)?m[0]:m[(i+1)%m.length])};
  const h=l.find(c=>c.querySelector('.sn')._on);if(h){if(h._n>=SMT.max)h._n=0;if(now-(h._t||0)>1500)go(h);return}
  const c=l.filter(c=>(c._n||0)<Math.min(SMT.max,c.dataset.mem.split(' ').length)&&!c.querySelector('.sn')._p).sort((a,b)=>(a._t||0)-(b._t||0)||(a.compareDocumentPosition(b)&4?-1:1))[0];if(c&&now-(c._t||0)>3600)go(c)}};
setInterval(()=>SMT.tick(),SMT.step/2|0);
/* what the choices of a row are called, on the card and on the button of the rest. Always a word that says what they ARE (Jan 1 2027: he did not understand "13 מצבים" and "14 אפשרויות").
   Anything with no word of its own is "משחקים": that many games are in the card. By the name of the group where the question is not enough */
const SMWD=[[/זיכרון\?|איך זזים/,'דרכים לשחק'],[/ייראו/,'סוגי תמונות'],[/איזו תמונה/,'תמונות'],[/אילו מילים/,'קבוצות מילים'],[/עד כמה|איזה שלב/,'רמות'],[/איזו דוגמה/,'דוגמאות'],[/איזה משפט/,'משפטים'],[/איזו ארוחה/,'ארוחות'],[/איזו חנות/,'חנויות'],[/במה נוסעים/,'נסיעות'],[/מה מכינים/,'מאכלים'],[/מה מציירים/,'ציורים'],[/אילו קולות/,'סוגי קולות'],
 [/^איפה( מחפשים| רצים)?\?|אילו מקומות/,'מקומות'],[/נושא|על מה|חג\?|אילו תמונות|איפה זה קרה|לאן|הצל של|כמו מה|למי ומתי|מאיפה זה|מה (בודקים|גדל|ממיינים|מסדרים|מפוצצים|סופרים|שומעים)|מתי/,'נושאים']],
 smW=(d,G)=>G?.n=='מילים נעימות'?'נושאים':G?.n=='סדר פעולות: יוצאים למקום'?'מקומות':(SMWD.find(x=>x[0].test(d.q))||[,'משחקים'])[1],smDn='<svg class="d" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9.500 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* rows of choices. v = what is chosen, a = the attribute of their buttons, ed = the choices that the teacher changed (they carry a pencil).
   A long row shows what is chosen, what is close to it (the same topic) and the first ones, and "עוד" opens all of it */
const SMX=new Set,smPen='<svg class="smp" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19l1-4L16 5l3 3L9 18Z" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round"/></svg><span class="vh">, ערכתם כאן</span>';
const sameRows=(G,v,a,ed={})=>G.d.map((d,i)=>{const l=d.o,pre=x=>x.split('-').slice(0,2).join('-'),near=pre(String(v[i])),max=l.length>10&&!SMX.has(G)?8:99,on=new Set;if(max<99){for(const f of[x=>x==v[i],x=>ed[x],x=>/^b-.+-/.test(x)&&pre(x)==near,()=>1])for(const[,x]of l)if(on.size<max&&f(x))on.add(x)}
 return`<div class="smr" role="group" aria-label="${d.q}"><b>${d.q}</b><span>${l.map(([t,x])=>`<button class="wz-o" ${a} data-r="${i}" data-v="${x}" aria-pressed="${v[i]==x}"${max<99&&!on.has(x)?' hidden':''}>${t}${ed[x]?smPen:''}</button>`).join('')}${max<99?`<button class="smm" data-smm="${SAME.indexOf(G)}">${smIc}<span>עוד ${l.length-on.size} ${smW(d,G)}</span>${smDn}</button>`:''}</span></div>`}).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-smm]');if(!b)return;e.stopPropagation();SMX.add(SAME[+b.dataset.smm]);const h=[...b.parentNode.querySelectorAll('[hidden]')];h.forEach(x=>x.hidden=false);b.remove();h[0]?.focus({preventScroll:true})},true);
/* moving between the choices of one card while making or editing (the owner, Jan 1 2027: "what stays, what is kept").
   Each choice keeps its own content: pictures, words, groups, the instruction. What was changed in one waits for it in g.smk[id], and is saved with the game, so coming back finds it. Everything else (background, sound, hints, level) is of the whole game and does not change.
   g.sm = the ready game that the content came from. smk never goes out in a shared copy (private.js game()) and not to the player (gout) */
/* and what makes the choice what it is goes with the content: which shop, adding or taking away, how the pairs of a memory game are made. Any other setting in which the ready games of the card differ moves along only while the teacher did not touch it */
const SMF=['items','cols','src','bank','tfYes','tfNo','instr','coins','pick'],SMQ=['place','op','cmode'],SML=new Set([...SMF,...SMQ,'type','sm','title','theme','bgArt','design','levels','lvFix']),smIs=(g,i)=>i&&SAMEOF[i]&&WG[i]?.type==g.type;
const smKey=g=>{const f=o=>o?[o.text||'',o.emoji||'',o.img||'']:['','',''],c=(g.cols||[]).map(x=>x.id),q=inPic(outPic(cp1({items:g.items||[],cols:g.cols||[]})));return JSON.stringify([q.items.map(i=>[...f(i),...f(i.b),(i.opts||[]).map(f).filter(o=>o.join('')),+i.ok||0,+i.ans||0,c.indexOf(i.col),...['n','price','time','x','y','r'].map(k=>({count:['n'],money:['price'],shop:['price'],clock:['time'],spot:['x','y','r']}[g.type]||[]).includes(k)?i[k]:0)]),q.cols.map(x=>[x.title||'',...f(x)]),g.instr||''])};
const smId=g=>g.sm===''?'':[g.sm,g.src,g.bank].find(i=>smIs(g,i))||Object.keys(SAMEOF).find(i=>smIs(g,i)&&g.items?.length&&smKey(gnew(g.type,i))==smKey(g));
const smNew=(g,id)=>{const n=gnew(g.type,id);n.instr||=WD.T[g.type].i;return n},smEd=(g,id)=>!!g.items&&smKey({...g,instr:g.instr||WD.T[g.type].i})!=smKey(smNew(g,id));
const smPack=g=>{const o={};for(const k of[...SMF,'memPair'])if(k!='src'&&g[k]!==undefined)o[k]=cp1(g[k]);if(g.type=='wheel')o.items.forEach(i=>{if(KIDS.some(k=>k.n==i.text||k.key==i.text))i.stu=1});return o};
const smSets=(g,was,id,n)=>{const f=gnew(g.type,id),o=smIs(g,was)?gnew(g.type,was):{},put=(k,v)=>{if(v===undefined)delete g[k];else g[k]=cp1(v)},q=(x,k)=>JSON.stringify(x[k]??GED0[k]);
 for(const k of SMQ)if(k in f||k in o)put(k,f[k]);for(const k of new Set([...Object.keys(o),...Object.keys(f)]))if(!SML.has(k)&&q(o,k)!=q(f,k)&&q(g,k)==q(o,k))put(k,f[k]);
 if(g.type=='memory'&&(g.memPair=='custom'||n.memPair=='custom'||f.memPair=='custom'))put('memPair',n.memPair)};
/* the content of g becomes that of id. fresh: as the ready game is, without what was changed there */
const smTake=(g,was,id,fresh)=>{const k={...(g.smk||{})};if(was&&was!=id){if(smEd(g,was))k[was]=smPack(g);else delete k[was]}const n=!fresh&&k[id]||gnew(g.type,id),T=[...new Set([was,id])].map(i=>WG[i]?.title).filter(Boolean);for(const f of SMF)if(n[f]!==undefined)g[f]=cp1(n[f]);else delete g[f];smSets(g,was,id,n);g.sm=id;delete k[id];if(Object.keys(k).length)g.smk=k;else delete g.smk;if(!g.title||T.some(t=>g.title==t||g.title.startsWith(t+', ')))g.title=WG[id].title;return g};
/* the row in the maker and in the editor, with a way back to the ready content when this choice was changed */
const smRow=(g,id,a)=>{const G=SAMEOF[id];if(!G||g.type=='more'||G.of(G.from(id)).set)return'';const me=smEd(g,id),ed=Object.fromEntries([...Object.keys(g.smk||{}),...(me?[id]:[])].map(i=>[i,1]));return sameRows(G,G.from(id),`data-${a}="sam"`,ed).replace(/<\/div>$/,'')+(me||g.smk?`<p class="smkp">מה ששיניתם נשמר בכל אפשרות לחוד.${me?` <button class="lk" data-${a}="smo">להחזיר את התוכן המקורי</button>`:''}</p>`:'')+'</div>'};
/* a ready game with other settings, as the player gets it */
const sameG=(id,set)=>({...gout(gnew(WG[id].type,id)),...set});
