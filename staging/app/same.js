/* One game, one card (the owner, Jan 1 2027). Ready games that are the same game with other numbers, another situation or other drawings show as ONE card, and the choice is inside: in the window that opens, in the maker and in the editor.
   No ready game was removed: each keeps its id, so a saved copy, a link, a lesson and "לאחרונה" go on working. Only the lists (the templates page, the games page, the topics in the maker) show the card in place of its games.
   A search that finds the name of one game inside shows that game, and its window opens already chosen.
   A new ready game that only changes the situation or the level joins a line here and does not become a card of its own. All the games of a card are of one type */
const SAME=[],SAMEOF={};
/* sm(name, [question, [label, id]...], ...)   the first one is what opens. Its topics are the topics of its games */
const sm=(n,q,o)=>{o=o.map(([l,i])=>[l,'b-'+i]).filter(([,i])=>TBY[i]&&!SAMEOF[i]);if(o.length<2)return;const k=TBY[o[0][1]].k;o=o.filter(([,i])=>TBY[i].k==k);const G={n,k,ids:o.map(x=>x[1]),d:[{q,o}],from:id=>[id],of:([id])=>({id})};SAME.push(G);G.ids.forEach(i=>SAMEOF[i]=G);return G};
/* "was it done right?" and "what happens if?": one card for every topic, and inside it the situations */
{const J={rd:'בדרך',sf:'בבית ובחוץ',feel:'רגשות וחברים',buy:'קניות וכסף',care:'נקיים ועצמאיים',when:'הכול בזמן שלו',zoo:'חיות וטבע',hue:'צבעים וצורות',cook:'מטבח ואוכל',fest:'חגים ועונות',town:'אנשים ומקומות',body:'שומרים על הגוף',school:'בבית הספר',mind:'זיכרון וחשיבה',sense:'מוזיקה וחושים',home:'בית ומשפחה',trip:'טיולים ונסיעות',net:'מסכים ואינטרנט',sci:'מדע וחלל'},OLD={sf:'wi-safe',feel:'wi-friends',school:'wi-class'},tail=t=>t.n.replace(/^[^?]*\?\s*/,'');
 for(const p in J){const all=TPL.filter(t=>t.id.startsWith(`b-${p}-`)),j=all.filter(t=>t.k=='tf'&&/^עשו כמו שצריך\?/.test(t.n)),big=j.find(t=>t.id==`b-${p}-all`||t.id=='b-fest-all-ok'),w=all.filter(t=>t.k=='whatif'&&/^מה יקרה אם\?/.test(t.n)),o=t=>[tail(t),t.id.slice(2)];
  if(big)sm('עשו כמו שצריך? '+J[p],'איזה מצב?',[['הכול ביחד',big.id.slice(2)],...j.filter(t=>t!=big).map(o)]);
  sm('מה יקרה אם? '+J[p],'איזה מצב?',[...w.map(o),...(OLD[p]&&TBY['b-'+OLD[p]]?[[tail(TBY['b-'+OLD[p]])+', עם סמלים',OLD[p]]]:[])])}}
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
 if(G)Object.assign(G,{d:[{q:'מה עושים?',o:[['חיבור','+'],['חיסור','-'],['גם וגם','both']]},{q:'עד כמה?',o:[['עד 5','5'],['עד 10','10'],['עד 20','20']]}],from:id=>{const k=Object.keys(M).find(k=>'b-'+M[k]==id)||'+10';return[k.replace(/\d+$/,''),k.match(/\d+$/)[0]]},
  of:([o,m])=>({id:'b-'+(M[o+m]||(m=='20'?'num-both20':o=='both'?'math':M[o+'10'])),set:{op:o,max:+m,levels:false,title:`${W[o]} עד ${m}`}})})}
{const P={park:'run',sea:'run-sea',water:'run-water',farm:'run-farm',candy:'run-candy',snow:'run-snow',dino:'run-dino',desert:'run-desert',castle:'run-castle',fair:'run-fair',night:'run-night',space:'run-space'},N={park:'בפארק',sea:'על החוף',water:'מתחת למים',farm:'בחווה',candy:'בארץ הממתקים',snow:'בשלג',dino:'עם הדינוזאורים',desert:'במדבר',castle:'בארמון',fair:'בלונה פארק',night:'ביער בלילה',space:'בחלל'},
 H={slow:{runSpd:'slow',runPace:'same',runMode:'wait'},mid:{runSpd:'mid',runPace:'same',runMode:'go'},fast:{runSpd:'fast',runPace:'same',runMode:'go'},hard:{runSpd:'mid',runPace:'up',runMode:'hard'}},L={snow:'slow',farm:'slow',dino:'fast',candy:'hard',desert:'hard'},G=sm('רצים וקופצים','',Object.values(P).map(i=>['',i]));
 if(G)Object.assign(G,{d:[{q:'איפה רצים?',o:Object.entries(N).map(([k,n])=>[n,k])},{q:'איך רצים?',o:[['לאט, ומחכים לקפיצה','slow'],['בקצב רגיל','mid'],['מהר','fast'],['אתגר, 3 לבבות','hard']]}],from:id=>{const k=Object.keys(P).find(k=>'b-'+P[k]==id)||'park';return[k,L[k]||'mid']},
  /* as the ready game is, when nothing was changed in how they run */
  of:([p,h],keep)=>({id:'b-'+P[p],set:keep&&h==(L[p]||'mid')?null:{...H[h],title:'רצים '+N[p]}})})}
/* the cards of the lists. CARD[id] is the card where a ready game is found, CARDS are all of them */
const CARD={},CARDS=[];
for(const t of TPL){const G=SAMEOF[t.id];if(!G){CARDS.push(CARD[t.id]=t);continue}if(!G.card){const l=G.ids.map(i=>TBY[i]);G.card={...TBY[G.ids[0]],n:G.n,lv:[...new Set(l.flatMap(x=>[...x.lv]))].join(''),G};CARDS.push(G.card)}CARD[t.id]=G.card}
/* the cards of a list of ids, each one once. In a topic that has only some of the games of a card, it opens on one that belongs there */
const cardsOf=(ids,here)=>{const o=[],was=new Set;for(const i of ids){const c=CARD[i];if(!c||was.has(c))continue;was.add(c);if(!c.G||!here||here.includes(c.id)){o.push(c);continue}const H=c.G.here??={};o.push(H[i]??={...TBY[i],n:c.n,lv:c.lv,G:c.G})}return o};
/* rows of choices. v = what is chosen, a = the attribute of their buttons */
const sameRows=(G,v,a)=>G.d.map((d,i)=>`<div class="smr" role="group" aria-label="${d.q}"><b>${d.q}</b><span>${d.o.map(([l,x])=>`<button class="wz-o" ${a} data-r="${i}" data-v="${x}" aria-pressed="${v[i]==x}">${l}</button>`).join('')}</span></div>`).join('');
/* a ready game with other settings, as the player gets it */
const sameG=(id,set)=>({...gout(gnew(WG[id].type,id)),...set});
