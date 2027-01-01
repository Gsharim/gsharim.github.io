/* finding a word, and not only a board (the owner, Dec 29 2026: "the search is what will solve it"). One search for the boards page and for a board on the whole screen.
   It gives the words themselves, every one can be pressed and is said, and under them the boards that hold them. What fits is decided by picfind.js: any form of an action, a topic, another spelling.
     BF.find(q)        {w:[words], b:[boards and situations, as bcard wants them]}
     BF.html(q, n)     the results; n words are shown first
     BF.topics()       the twelve topics as large tiles
     BF.on(root, o)    presses inside root. o.word(x) a word was pressed, o.board(id, at), o.topic(g), o.more() */
const BF=(()=>{
 /* what people say when they look for a thing, and its name on the boards says it in other words. word: other ways to say it */
 const SAY=`להוריד מכנסיים:להפשיט,לפשוט,הפשטה,להפשיל,להוריד בגדים,להוריד תחתונים,להחליף מכנסיים,בלי מכנסיים
|להרים מכנסיים:ללבוש מכנסיים,לשים מכנסיים,להעלות מכנסיים,להרים תחתונים
|להתפשט:להוריד בגדים,להפשיט,לפשוט,להוריד חולצה,להוריד מעיל,להוריד נעליים,להחליף בגדים
|להתלבש:לשים בגדים,ללבוש,להלביש,לשים חולצה,להחליף בגדים
|לנעול נעליים:לשים נעליים,לקשור שרוכים,שרוכים
|שירותים:בית שימוש,נוחיות,אסלה,סיר,להתפנות,לעשות צרכים,צריך לשירותים,ללכת לשירותים
|פיפי:להשתין,שתן|קקי:צואה,יציאה|להוריד מים:הדחה,להדיח,ניאגרה
|נייר טואלט:לנגב טוסיק,לנגב ישבן,נייר|חיתול:להחליף חיתול,טיטול,חיתולים
|נרטבתי:ברח לי פיפי,רטוב,הרטבתי,פספסתי,להחליף בגדים|ברח לי:פספסתי,ברח לי פיפי,רטוב
|לאכול:להאכיל,תאכילו אותי|אני רעב:רעבה,רעב,לאכול,אוכל,בא לי לאכול|אני צמא:צמאה,לשתות,בא לי לשתות,מים
|אני רוצה:רוצה,בא לי,תן לי,תביא לי,אפשר לקבל|אני לא רוצה:לא רוצה,לא בא לי,מסרב
|די:מספיק,להפסיק,תפסיק,סטופ,לא עוד|להפסיק:מספיק,תפסיק,סטופ
|עזרה:תעזרי לי,תעזרו לי,תעזור לי,הצילו,צריך עזרה|סיימתי:גמרתי,נגמר,זהו
|כואב לי:כאב,אאוץ,אייה,מכה,פצע|נפלתי:מעדתי,החלקתי,קיבלתי מכה|יורד לי דם:דימום,פצע,נחתכתי,דם
|פלסטר:פצע,לחבוש|לא מרגיש טוב:חולה,רע לי,בחילה|להקיא:הקאה,בחילה
|קר לי:קפוא,רועד|חם לי:מזיע,חום|מגרד לי:להתגרד,גירוד,עקצוץ,עקיצה,יתוש|לקנח אף:נזלת,ממחטה,טישו,אף מלוכלך
|רועש לי:רעש,להנמיך,יותר מדי רעש|שקט:להיות בשקט,שששש,להנמיך|צריך מקום שקט:פינה שקטה,להתרחק,חדר שקט
|צריך הפסקה:הפסקה,לנוח,לצאת רגע|להירגע:רגיעה,להרגיע,תרגיעו אותי
|אני לבד:בודד,אין לי חברים|להיות לבד:עזבו אותי,תעזבו אותי,לבד
|תתרחק ממני:עזוב אותי,תעזוב אותי,לך מפה,להתרחק,לזוז|אל תיגע בי:לא לגעת,לא נעים לי,אל תגע בי
|מרביצים לי:מכות,הרביצו לי,מכים|קיללו אותי:מקללים,קללות,העליבו אותי|לקחו לי:גנבו לי,חטפו לי,תחזיר לי
|איבדתי משהו:נעלם,אבד לי,לא מוצא,איפה זה|הלכתי לאיבוד:אבוד,איפה אמא
|הולכים הביתה:הביתה,רוצה הביתה,ללכת הביתה|לצאת:החוצה,לצאת החוצה|לבחור:בחירה,לבחור לבד
|לחכות:סבלנות,רגע,חכה|עוד:שוב,עוד פעם,תוספת|כן:נכון,בסדר,אוקיי,מסכים|לא:אסור,לא נכון,ממש לא
|אני לא מבין:לא הבנתי,מה זה,לא ברור|לא יודע:אין לי מושג|קשה לי:קשה,לא מצליח,לא יכול
|להתקשר:טלפון,לצלצל,להתקשר לאמא|טלפון:פלאפון,נייד,סלולרי|טאבלט:אייפד,איפד|מחשב:לפטופ
|טלוויזיה:טלויזיה,סרטון,יוטיוב|לשמוע מוזיקה:שירים,מוסיקה|אוזניות נגד רעש:אוזניות,מחסום רעש
|כיסא גלגלים:כסא גלגלים,עגלה|הליכון:לעמוד עם הליכון|קלינאית תקשורת:קלינאית,דיבור|פיזיותרפיה:פיזיו,פיזיותרפיסט
|מחזור:וסת,פד,טמפון,תחבושת|תחבושת היגיינית:פד,מחזור|אמא:אימא,אמא שלי|אבא:אבא שלי|מורה:המורה,גננת,מחנכת
|לישון:עייף,ללכת לישון,מיטה|לשטוף ידיים:ידיים מלוכלכות,לרחוץ ידיים|להתקלח:מקלחת,לרחוץ|תרופה:כדור,תרופות,סירופ
|לצחצח שיניים:מברשת,לנקות שיניים|סוכריות גומי:סוכריה,סוכריות|ממתקים:ממתק,משהו מתוק,שוקולד
|לפתוח לי בבקשה:תפתח לי,לפתוח|זה נתקע:לא עובד,תקוע,מקולקל|נגמרה הסוללה:סוללה,להטעין,אין בטרייה|נשבר:מקולקל,שבור,הרוס
|עוגיות:עוגיה,עוגייה,ביסקוויט|חטיף:במבה,ביסלי,צ׳יטוס|סופרמרקט:סופר,מכולת|שיניים:שן|רגל:רגליים|צבעים:טושים,טוש,עפרונות צבעוניים
|משאף:אידוי,אינהלציה,אסטמה|אני צריך עזרה עכשיו:התקף,אפילפסיה,פרכוס,דחוף|אמבולנס:התקף,מד״א|אני צריך מבוגר:סייעת,סייע,מבוגר|מטפל:מטפלת,מלווה|נדנדה:להתנדנד,מתנדנד
|אני מפחד:פחד,מפחדת,פוחד,מבהיל|כועס:עצבים,עצבני,מעצבן|משועמם:משעמם,אין מה לעשות|מתגעגע:געגוע,חסר לי`.split('|').map(x=>{const[w,a]=x.trim().split(':');return[w,a.split(',')]});
 let W=null;const at=x=>OWN.pic(cardImg(...x.pic));
 /* every word of the ready boards and of the situations, and after them our symbols and the drawings of the ready games that no board has */
 const words=()=>{if(W)return W;const m=new Map,al=new Map(SAY),by=new Map(OWN.list.map(s=>[OWN.at(s.id),s.w])),url=new Set;
  const add=(w,o)=>{if(!w||m.has(w))return;m.set(w,{w,say:w,...o})};
  for(const b of BOARDS)b.w.forEach((_,i)=>{const w=wordOf(b,i),u=OWN.pic(cardImg(b.id,i));url.add(u);add(w,{pic:[b.id,i],a:(by.get(u)||[]).filter(x=>x!=w),say:b.items?.[i]?.speech||w})});
  for(const x of MOM)BBY['m-'+x.id].w.forEach((w,i)=>{const b=BBY['m-'+x.id];i&&add(w,{pic:b.from[i],a:[],say:b.items[i].speech||w})});
  for(const s of OWN.list){const u=OWN.at(s.id);if(s.w.length&&!url.has(u)){url.add(u);add(s.w[0],{pic:{photo:u},a:s.w.slice(1)})}}
  for(const s of PFIND.scenes)add(s.w,{pic:{photo:`m/p/${s.k}.svg#still`},a:s.a,far:1});
  for(const[w,l]of al){const x=m.get(w);if(x)x.a=[...x.a||[],...l]}
  return W=[...m.values()]};
 /* the teacher's own boards, and those of the pupils: looked at anew each time, for they change */
 const own=()=>{const o=[],on=new Set;for(const b of[...MINE_B,...KIDS.flatMap(k=>k.bs.map(i=>BBY[i]))])if(b)b.w.forEach((_,i)=>{const w=wordOf(b,i);if(w&&!on.has(w)){on.add(w);o.push({w,a:[],own:1,pic:b.from?b.from[i]:[b.id,i],say:b.items?.[i]?.speech||w})}});return o};
 const all=()=>[...new Set([...BOARDS,...MINE_B])].filter(b=>!b.off),moms=()=>MOM.map(m=>BBY['m-'+m.id]);
 const BN=new Map,nameOf=b=>{let x=BN.get(b.id);if(!x||x.w!=b.n)BN.set(b.id,x={w:b.n,a:[],b});return x};
 /* how close a name is to what was typed. PFIND brings everything that belongs, and here the word itself comes before what only goes with it:
    0 the very words, .5 another way to say it, .8 every word that matters is in it, 1 it is a part of what was typed (מים in "אני רוצה מים"), 3 it begins with the same letters */
 const SM=new Set('אני את אתה לי של על עמ זה יש רוצה צריכ בבקשה'.split(' ')),PRE=/^[הבלמכוש]/,bare=t=>[t,...(t.length>3&&PRE.test(t)?[t.slice(1)]:[])],twin=(a,b)=>a==b||a.length>2&&b.length>2&&PFIND.fold(a)==PFIND.fold(b)&&Math.abs(a.length-b.length)<2&&a.replace(/[וי]/g,'')==b.replace(/[וי]/g,''),like=(a,b)=>twin(a,b)||bare(a).some(x=>bare(b).some(y=>x==y&&(x==a||y==b)));/* a letter that was taken off the start needs the very same word after it: שמיים is not מים */
 const NM=new WeakMap,names=x=>{let k=NM.get(x);if(!k)NM.set(x,k=[x.w,...x.a||[]].map(PFIND.norm));return k};
 const near=(x,q,T,M)=>{const N=names(x),n=N[0];if(n==q)return 0;if(N.includes(q))return.5;const t=n.split(' ');if(M.length&&M.every(m=>t.some(y=>like(m,y))))return.8+t.length/100;if(N.some((a,i)=>i&&a.split(' ').length>1&&M.length&&M.every(m=>a.split(' ').some(y=>like(m,y)))))return.95;
  if(T.length>1){if((' '+q+' ').includes(' '+n+' ')&&!(t.length==1&&SM.has(n)))return 1.2-t.length/20;if(t.length==1&&M.some(m=>like(m,n)))return 1.3}
  return q.length>1&&t.some(y=>PFIND.st(y,q))?3:9};
 const find=raw=>{const sy=saysOf(raw);if(sy)raw=sy[1];if(!raw)return{w:[],b:[]};const q=PFIND.norm(raw),T=q.split(' '),M0=T.filter(t=>!SM.has(t)),M=M0.length?M0:T,O=own(),nm=[...all(),...moms()].map(nameOf),L=[...O,...words()],num=/\d/.test(q)||/^(מספר|לספור|חשבון|מתמטיקה)/.test(q),[B0,S0,E]=PFIND.find([nm,L,EMOL().flatMap(g=>g.l)],raw);
  const sort=(L,P)=>{const at=new Map(P.map((x,i)=>[x,i])),o=[];for(const x of L){const s=near(x,q,T,M);if(s<9||at.has(x))o.push([s,at.get(x)??1e3,x])}return o.sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
  const S=sort(L,S0).filter(x=>num||!/^\d+$/.test(x[2].w)).map(x=>x[2]),B=sort(nm,B0).filter((x,i,l)=>x[0]<3||l[0][0]>=3&&i<4).map(x=>x[2]);
  const seen=new Set,pics=new Set,w=S.filter(x=>!seen.has(x.w)&&seen.add(x.w));/* the same drawing under two names is shown once, under the name that fits better */
  const w2=w.filter(x=>{const k=x.own?x.w:Array.isArray(x.pic)?at(x):x.pic?.photo||x.pic?.emoji;if(pics.has(k))return false;pics.add(k);return true});
  if(w2.length<6)for(const e of E){if(w2.length>=6)break;if(!seen.has(e.w)&&!/WC|^סמל /.test(e.w)){seen.add(e.w);w2.push({w:e.w,say:e.w,pic:{emoji:e.em}})}}
  /* the boards: first by their name, then those with the best words in them */
  const rank=new Map(w.slice(0,14).map((x,i)=>[x.w,i])),hit=b=>{let r=99,at=null;b.w.forEach((_,i)=>{const k=rank.get(wordOf(b,i));if(k<r){r=k;at=i}});return[r,at]};
  const l=[],on=new Set,put=(b,i)=>{if(on.has(b.id))return;on.add(b.id);l.push([b,i==null?null:[i,...BW[b.id][3].filter(x=>x!=i)].slice(0,3)])};
  for(const x of B)put(x.b,hit(x.b)[1]);[...all(),...moms()].map(b=>[b,...hit(b)]).filter(x=>x[1]<99).sort((a,b)=>a[1]-b[1]).forEach(x=>put(x[0],x[2]));
  return{w:w2,b:l}};
 let last=[];const tile=(x,i)=>`<li><button data-wd="${i}">${symI({from:[x.pic]},0)}<span>${escT(x.w)}</span></button></li>`;
 /* the words that were typed can be said also when no picture fits them */
 const exact=q=>last.some(x=>PFIND.norm(x.w)==PFIND.norm(q));
 const html=(q,n)=>{const r=find(q);last=r.w;const l=r.w.slice(0,n),B=r.b.slice(0,n>12?99:8);
  return`<div class="bfh"><h2>${last.length?'מילים':'לא מצאנו תמונה'}</h2>${exact(q)?'':`<button class="go wt" data-wq="${escT(q)}">${spk}<span>להשמיע ״${escT(q)}״</span></button>`}</div>${l.length?`<ul class="bfw">${l.map(tile).join('')}</ul>`:''}${r.w.length>n?`<div class="mr0"><button class="go wt" data-wm>עוד מילים</button></div>`:''}${B.length?`<div class="bfh"><h2>לוחות</h2></div><ul class="tg">${B.map(x=>bcard(x)).join('')}</ul>`:''}`};
 const TC=['#ffecb0','#ffd9cf','#cfe9ff','#d9f4c8','#ffe3b8','#e7dcff','#ffd6e2','#c9f1ee','#ffd0cb','#ffe9a8','#d5e6ff','#daf2d0'];
 const topics=()=>`<ul class="tpx">${BTOPIC.map((t,i)=>`<li><button data-tg="${i}" style="--tc:${TC[i%12]}"><i aria-hidden="true">${t.e}</i><b>${t.n}</b></button></li>`).join('')}</ul>`;
 const pop=k=>mstill()||k.animate([{transform:'scale(.93)'},{transform:'none'}],{duration:260,easing:SP});
 const on=(root,o)=>root.addEventListener('click',e=>{const k=e.target.closest('button');if(!k)return;const d=k.dataset;
  if(d.wd!=null){root.querySelector('.bfw .on')?.classList.remove('on');k.classList.add('on');pop(k);o.word(last[+d.wd],k)}
  else if(d.wq!=null)o.word({w:d.wq,say:d.wq,my:1},k);else if('wm'in d)o.more();else if(d.tg!=null)o.topic(+d.tg);
  else if(d.board){e.stopPropagation();o.board(d.board,d.at===''||d.at==null?null:+d.at)}});
 /* what is typed in the language of the board: the words whose translation begins with it, or has a word that does */
 const TN=s=>s.toLowerCase().replace(/[\u064b-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ё/g,'е').replace(/[^a-zа-я\u0621-\u064a0-9 ]/g,' ').replace(/\s+/g,' ').trim();
 const by=(raw,l)=>{const q=TN(raw),e=q.split(' ').at(-1),o=[];if(!q)return o;for(const x of[...own(),...words()]){const t=trW(x.w,l);if(t==x.w)continue;const n=TN(t),w=n.split(' ').map(y=>l=='ar'?y.replace(/^ال/,''):y),r=n==q?0:n.startsWith(q)?1:e.length>1&&w.some(y=>y==e)?2:e.length>1&&(w.some(y=>y.startsWith(e))||n.startsWith(e))?3:9;if(r<9)o.push([r+n.length/100,x])}const on=new Set;return o.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).filter(x=>!on.has(x.w)&&on.add(x.w))};
 return{find,by,html,topics,on,words}})();
