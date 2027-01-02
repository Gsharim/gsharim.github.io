/* the small "?" of the presentations: a press shows a short explanation, another press (anywhere) closes it.
   qB(name) = the button, HINT[name] = the words. An option of a slide has the name kind.option (or *.option for every kind) and gets its "?" by itself: qO(kind, option).
   Only what cannot be understood from the screen gets one */
const PPLQ={fmt:'כרטיסים גדולים עם תמונות, או רשימה שמסמנים בה V ליד מי שהגיע.',tap:'דולק: בזמן ההצגה לוחצים על כל מי שהגיע.\nכבוי: כולם מופיעים בהירים מההתחלה, ואין מה ללחוץ.',fx:'לבבות וכוכבים קטנים כשמסמנים מישהו, וזיקוקים כשכולם הגיעו.'};
const HINT={
 row:'לוחצים על שקופית ברשימה כדי לפתוח אותה.\nבשלוש הנקודות שעליה: שכפול, העתקה, הזזה ומחיקה.\n״מנסים״ מראה איך השקופית עובדת בכיתה.',
 when:'״בכל הימים״: השקופית מופיעה תמיד.\n״רק ביום״: היא מופיעה רק כשמציגים את היום הזה.',
 days:'בהצגה בוחרים יום, ורואים את השקופיות שלו ואת אלה שמופיעות בכל הימים.\nאם ממשיכים בלי לבחור, מוצג היום של היום.',
 dany:'דולק: אפשר לפתוח את יום חמישי גם ביום רביעי.\nכבוי: רק היום הנכון נפתח, ויום אחר מבקש לבדוק שוב.',
 adds:'כל מה שמוסיפים אפשר לגרור, להגדיל ולצבוע.\nאפשר גם לבחור מה יקרה כשלוחצים עליו.',
 press:'הפעולה קורית בזמן ההצגה, כשלוחצים על הפריט.\nלמשל: להשמיע מילה, או לעבור לשקופית אחרת.',
 deck:'מה שבוחרים כאן משתנה בכל השקופיות יחד.\nשקופית אחת משנים ב״המראה״.',
 ground:'הרקע הזה הוא רק לשקופית שפתוחה עכשיו.\n״כמו כולן״ מחזיר אותה לרקע של כל המצגת.',
 link:'ביוטיוב לוחצים על ״שיתוף״ ואז על ״העתקה״.\nחוזרים לכאן ומדביקים.',
 events:'יום הולדת חוזר בכל שנה.\nאירוע מופיע פעם אחת.',
 sort:'בכיתה גוררים כל תמונה לקבוצה שלה.\nכאן בוחרים לאיזו קבוצה היא שייכת.',
 judge:'לכל בחירה יש תמונה ומשפט שמראים מה קורה אחריה.\nב־V מסמנים את הבחירה הנכונה.',
 '*.seq':'בזמן ההצגה כל לחיצה, או החץ קדימה, מוסיפה עוד אחד.\nכאן בעריכה רואים את כולם.',
 'wheel.once':'מי שנבחר יוצא מהגלגל ועובר לרשימה בצד.\n״כולם מהתחלה״ מחזיר את כולם.',
 'day.play':'״מסמנים עכשיו״: לוחצים על הפעילות שקורית עכשיו.\n״משחק סידור״: הילדים גוררים כל פעילות למקום שלה ביום.',
 'month.off':'״החודש״ הוא תמיד החודש של היום. הלוח מתחלף לבד.',
 'season.auto':'כשהעונה לא מסומנת, התלמידים מחפשים אותה בעצמם.',
 'weather.auto':'כשהיום לא מסומן, התלמידים מחפשים אותו בעצמם, ומקבלים ״נכון!״ כשהם מוצאים.',
 'weather.dots':'ליום ראשון נקודה אחת, לשני שתיים, לשלישי שלוש.\nעוזר למי שעוד לא קורא.',
 ...Object.fromEntries(['staffin','kidsin','class'].flatMap(t=>Object.entries(PPLQ).map(([k,v])=>[t+'.'+k,v]))),
 '*.mk':'עיגול ריק מתחת לכל כרטיס.\nכשמציגים על לוח, הילדים מסמנים בו בטוש.',
 'flow.fx':'״בלחיצה״: לוחצים על צעד והוא בולט.\n״לבד״: ההדגשה עוברת לצעד הבא כל כמה שניות.\n״בלי״: כל הצעדים נשארים שווים.',
 'album.lay':'״שורה אחת״ מסדרת את התמונות זו ליד זו.\n״ערימה״ נראית כמו תמונות שמפוזרות על שולחן.',
 'music.fmt':'״תמונת הסרטון״: רואים את התמונה מיוטיוב, ולחיצה מנגנת אותו בתוך השקופית.',
 'stars.total':'כשהלוח מתמלא יש חגיגה קטנה.\nלכיתה צעירה מתחילים ממעט.'};
const qB=k=>HINT[k]?`<button type="button" class="qh" data-qh="${k}" aria-label="הסבר" title="הסבר"><i aria-hidden="true">?</i></button>`:'',qO=(t,k)=>qB(HINT[t+'.'+k]?t+'.'+k:'*.'+k);
/* a switch is a button itself, so its "?" stands on it from outside */
const qS=(h,q)=>q?`<div class="qh-s">${h}${q}</div>`:h;
{let b,on=null;const shut=back=>{if(!on)return;on.removeAttribute('aria-expanded');const o=on;on=null;b.classList.remove('on');if(back&&o.isConnected)o.focus({preventScroll:true})};
 const show=q=>{b=b||Object.assign(document.createElement('div'),{className:'qh-b',id:'qhb'});b.setAttribute('role','status');(q.closest('dialog')||document.body).append(b);b.innerHTML=HINT[q.dataset.qh].split('\n').map(t=>`<p>${t}</p>`).join('');on=q;q.setAttribute('aria-expanded','true');
  const z=window.AZ||1,r=q.getBoundingClientRect(),W=innerWidth/z,H=innerHeight/z,c=(r.left+r.width/2)/z,w=b.offsetWidth,x=Math.max(10,Math.min(c-w/2,W-w-10)),up=r.bottom/z+12+b.offsetHeight>H-10;
  b.style.left=x+'px';b.style.top=(up?r.top/z-10-b.offsetHeight:r.bottom/z+10)+'px';b.style.setProperty('--x',c-x+'px');b.classList.toggle('up',up);b.classList.add('on')};
 document.addEventListener('click',e=>{const q=e.target.closest?.('.qh'),o=on;if(!q)return e.target.closest?.('.qh-b')?0:shut();e.preventDefault();e.stopPropagation();shut();if(q!=o)show(q)},true);
 document.addEventListener('keydown',e=>{if(!on)return;if(e.key=='Escape'){e.preventDefault();e.stopPropagation();shut(1)}else if(e.key=='Tab')shut()},true);
 for(const t of['wheel','touchmove'])document.addEventListener(t,()=>shut(),{passive:true,capture:true});addEventListener('resize',()=>shut());
 /* the window was closed or drawn again: an explanation never stays alone */
 document.addEventListener('close',()=>shut(),true);new MutationObserver(()=>{if(on&&!on.isConnected)shut()}).observe(document.documentElement,{childList:true,subtree:true})}
