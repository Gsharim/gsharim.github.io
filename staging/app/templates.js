/* the ready templates page: pick a topic, or search, or narrow by kind and level. A picture opens a window with what is inside */
const LVN={e:'קל',m:'בינוני',h:'קשה'},FIRST=innerWidth>640&&innerWidth<=1000?9:8;
const cross='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',down='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
/* the holidays come nearest first, counted from today on the Hebrew calendar */
const HOL=[['tubishvat','ט״ו בשבט','Shevat',15],['purim','פורים','Adar',14],['pesach','פסח','Nisan',15],['memorial','יום הזיכרון','Iyar',4],['independence','יום העצמאות','Iyar',5],['lag','ל״ג בעומר','Iyar',18],['shavuot','שבועות','Sivan',6],['rosh','ראש השנה','Tishri',1],['sukkot','סוכות','Tishri',15],['hanukkah','חנוכה','Kislev',25]];
const holNext=(()=>{const f=new Intl.DateTimeFormat('en-u-ca-hebrew',{day:'numeric',month:'long'}),far={},d=new Date;d.setHours(12);for(let i=0;i<390;i++){const p=Object.fromEntries(f.formatToParts(d).map(x=>[x.type,x.value]));for(const h of HOL)if(!(h[0] in far)&&(p.month==h[2]||h[2]=='Adar'&&p.month=='Adar II')&&+p.day==h[3])far[h[0]]=i;d.setDate(d.getDate()+1)}return far})();
/* right after the nearest holiday come the season of now and the games of all the holidays together */
{const n=Math.min(...HOL.map(h=>holNext[h[0]]??999)),m=(new Date).getMonth();holNext[m<2||m>10?'winter':m<5?'spring':m<8?'summer':'autumn']=n+.2;holNext.all=n+.4}
const hk=g=>g.id.split('-')[2],soon=g=>holNext[hk(g)]??500;
const mix=(()=>{const q=TOPIC.map(t=>t.id=='holiday'?[...t.t].sort((a,b)=>soon(TBY[a])-soon(TBY[b])):[...t.t]).map(l=>cardsOf(l)),out=[],kinds=[];for(let r=0;out.length<CARDS.length&&r<CARDS.length;r++)for(const l of q){let i=l.findIndex(x=>!out.includes(x)&&!kinds.slice(-7).includes(x.k));if(i<0)i=l.findIndex(x=>!out.includes(x));if(i>=0){const[x]=l.splice(i,1);out.push(x);kinds.push(x.k)}}return out})();
const st={t:'',k:'',l:'',q:'',n:FIRST};
const clean=s=>s.replace(/[\u0591-\u05c7״"'׳?.,]/g,'').trim();
/* a search looks in the name, the kind of game, the topic and in the words inside the template */
/* the recommended ones (the owner, Dec 28 2026): so that a teacher who came with no plan has a few to look at first. Fun and finished, of different kinds.
   RECO for the whole site, RECT four for every topic. A new topic gets its line here */
const RECO='run joy-popit balloon joy-monsters race touch-fish zoo-sfarm joy-piano'.split(' ').map(x=>'b-'+x),RECT={sense:'touch-fish joy-piano sense-pop sense-band',holiday:'fest-all-ball fest-sukkot-spot fest-all-board fest-all-wheel',math:'num-pop num-room num-snakes num-moves',lang:'lg-room lg-first lg-st1 lg-wear',read:'spell lg-mem lg-rhyme lg-abc',feel:'feel-yard drawface feel-find feel-mem3',life:'care-clean2 care-wheel care-vanish care-bath',money:'buy-room buy-kiosk buy-clothes buy-coinm',time:'when-sun1 when-board when-wheel when-van',nature:'balloon zoo-sfarm puzzle shadow',food:'cook-pop plate cook-vanish cook-wheel',road:'rd-street rd-find rd-order rd-mem',safety:'spot-kitchen sf-room sf-find sf-danger',school:'school-pop school-duty school-vanish school-room',town:'town-street town-rroom town-find town-place',home:'home-pop home-snake home-house home-vanish',trip:'trip-sair trip-wheel trip-van trip-sbeach',net:'net-pop net-living net-good net-vanish',sci:'sci-pop sci-sky-pic sci-wheel sci-ovolcano',colors:'hue-pop draw hue-mixm hue-hunt',move:'run body-pop body-wheel body-snake',focus:'mind-pop mind-vanish mind-diff mind-snakes'};
const recOf=t=>cardsOf((t?(RECT[t]||'').split(' ').map(x=>'b-'+x):RECO),t&&inTopic(t));
const inTopic=i=>TOPIC.find(t=>t.id==i).t;
const starI='<svg class="rst" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.700 5.600 6.100.8-4.500 4.200 1.200 6.100L12 16.700 6.500 19.700l1.200-6.100-4.500-4.200 6.100-.8Z"/></svg>';
const HAY=Object.fromEntries(TPL.map(g=>[g.id,clean([g.n,NAME[g.k],...TOPIC.filter(t=>t.t.includes(g.id)).map(t=>t.n),...g.i.map(x=>x[1])].join(' '))]));
/* A search that finds nothing tries again and forgives: a missing or extra ו / י ("שינים"), one wrong letter in a long word, and a few spoken forms. Only then, so a search that works stays exactly as it was. */
const SYN={'יומולדת':'יום הולדת','יומהולדת':'יום הולדת'};
/* a word that is typed is a whole word or the beginning of one, with or without the small letters before it (ובהלמשכ), and never the middle of another: ים does not bring שמיים, מלחמה does not bring לחם */
const wFit=(t,w)=>{const P=w.length<3?/^[ובהל]/:/^[ובהלמשכ]/,ok=w.length<3&&/[\u05d0-\u05ea]/.test(w)&&w.length>1?y=>y==w:y=>y.startsWith(w);return t.split(/\s+/).some(y=>ok(y)||P.test(y)&&y.length>w.length&&(ok(y.slice(1))||P.test(y[1])&&y.length>w.length+1&&ok(y.slice(2))))},
 wRank=(n,q)=>q.reduce((a,w)=>a+(n.split(/\s+/).some(y=>y==w||/^[ובהלמשכ]/.test(y)&&y.slice(1)==w)?2:wFit(n,w)?1:0),0);
/* what teachers say, and what it is called here: [for games, presentations and lessons, for the boards, the nearest topic when there is nothing] */
const SAYS=Object.fromEntries([['חרדה|חרדות|דאגה|דאגות|פחדים',['מפחד','להירגע'],'מפחד','feel'],
 ['גניבה|גניבות|לגנוב|גונב|גונבים',['מצאתי ארנק','מצאתי משהו'],'','feel'],
 ['מוטוריקה עדינה|מוטוריקה|גרפומוטוריקה',['ציור','יצירה'],'יצירה','colors'],
 ['כפל|לוח הכפל|לוח כפל',[],'מספרים','math'],
 ['ירושלים|יום ירושלים|הכותל|כותל|רמדאן|הרמדאן|עיד אל פיטר|כריסמס|חג המולד',[],'','holiday'],
 ['מסיבת יום הולדת|מסיבת יומולדת|ימי הולדת',['יום הולדת'],'יום הולדת','holiday'],
 ['אח חדש|אחות חדשה|תינוק חדש|נולד אח|נולדה אחות',['תינוק'],'תינוק','home'],
 ['צליל פותח|צליל ראשון|צליל פותח וסוגר|אות פותחת|אות ראשונה|מודעות פונולוגית',['באיזו אות מתחיל','מה מתחיל באות'],'','read'],
 ['צליל סוגר|צליל אחרון|אות אחרונה',['באיזו אות נגמר'],'','read'],
 ['מלחמה|מלחמות|טיל|טילים|רקטות|מקלט|צבע אדום|פיקוד העורף',['אזעקה'],'אזעקה','safety'],
 ['ויסות|ויסות רגשי|ויסות חושי',['להירגע','רעש'],'מרגיע','feel'],
 ['מעברים|מעבר|מעבר בין פעילויות',['כשיש שינוי','היום יש שינוי','משהו השתנה'],'משהו השתנה','school'],
 ['גמילה|גמילה מחיתולים|סיר',['שירותים'],'שירותים','care'],
 ['קשב|קשב וריכוז|ריכוז',['מקשיבים','שמים לב'],'מפגש בוקר','focus'],
 ['בריונות|חרם|הצקות|מציקים|הצקה',['רגשות וחברים','עם חברים'],'שומר על עצמי','feel'],
 ['אלימות|מכות',['להרביץ'],'שומר על עצמי','feel'],
 ['גירושין|גרושים|הורים גרושים',['כל משפחה','מבית לבית','הבית של אמא'],'משפחה','home'],
 ['פרידה|פרידות|חרדת נטישה',['נפרדים'],'מתגעגע','feel'],
 ['מוות|אבל|שכול',['מתגעגע'],'עצוב','feel'],
 ['קללות|לקלל|מקללים',['מילים יפות','מילים טובות'],'','feel'],
 ['שקר|שקרים|לשקר',[],'','feel'],
 ['מיניות|מוגנות|גבולות',['הגוף שלי','קרוב רחוק'],'שומר על עצמי','feel'],
 ['היגיינה|ניקיון אישי',['נקיים','מתרחצים','ידיים'],'היגיינה','care'],
 ['שרוכים|לקשור שרוכים',['שרוך'],'קמים בבוקר','care'],
 ['סדר יום|סדר היום',['הבוקר שלי','מפגש בוקר'],'היום שלי','time']].flatMap(([k,...v])=>k.split('|').map(w=>[w,v])));
const saysOf=s=>SAYS[clean(s).replace(/\s+/g,' ')]||SAYS[clean(s).replace(/^[הבל]/,'')]||null,
 /* the other names of what was typed, one list after another */
 bySays=(s,f)=>{const a=saysOf(s);if(!a)return null;const on=new Set,o=[];for(const q of a[0])for(const x of f(q)){const k=x.G||x.id||x;if(!on.has(k)){on.add(k);o.push(x)}}return o};
/* what a teacher types is often another form of the word on the card: להתלבש finds "לובשים חולצה" and "מתלבשים". The families of words are those of the picture window (PFIND.kin).
   These come after what was found by the word itself. l = the list, r = what was found, hay = the words of each */
const kinQ=(l,r,hay,s)=>{const N=PFIND.norm,q=N(s).split(' ').filter(Boolean),A=q.map(w=>[w,...PFIND.kin(w)].filter(x=>x.length>2));if(!q.length||!A.some(a=>a.length>1))return r;const on=new Set(r);
 return[...r,...l.filter(x=>{if(on.has(x))return false;const t=' '+N(hay(x));return A.every((a,i)=>a.length?a.some(w=>t.includes(' '+w)):t.includes(q[i]))})]};
const lz=w=>w.replace(/[ךםןףץ]/g,c=>'כמנפצ'['ךםןףץ'.indexOf(c)]).replace(/(.)[וי]+/g,'$1').replace(/א$/,'ה');
const near1=(a,b)=>{if(a==b)return true;if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]==b[i])i++;return a.slice(i+1)==b.slice(i+1)||a.slice(i)==b.slice(i+1)||a.slice(i+1)==b.slice(i)||a[i]==b[i+1]&&a[i+1]==b[i]&&a.slice(i+2)==b.slice(i+2)};
const loose=(l,hay,s)=>{const q=clean(s).split(/\s+/).filter(Boolean).flatMap(w=>(SYN[w]||w).split(' '));if(!q.length)return[];
 const pass=far=>l.filter(x=>{const t=hay(x).split(/\s+/).filter(Boolean);return q.every(w=>{const a=lz(w);return t.some(y=>[y,/^[הובלמ]/.test(y)&&y.length>3?y.slice(1):''].some(z=>{if(!z)return false;const b=lz(z);return b==a||a.length>2&&b.length-a.length<3&&b.startsWith(a)||far&&a.length>4&&a[0]==b[0]&&near1(a,b)}))})});
 const r=pass(0);return r.length?r:pass(1)};/* one wrong letter counts only when the spelling forms find nothing */
/* the name as the teacher reads it in the chosen language is searched too */
const inLang=n=>TG.l=='he'?'':' '+clean(TG.t(n)).toLowerCase();
const tplQ=(l,s,own)=>{const q=clean(s).toLowerCase().split(/\s+/).filter(Boolean);if(!q.length)return l;const sy=own?null:bySays(s,x=>tplQ(l,x,1));if(sy?.length)return sy;const fit=(g,f)=>q.every(w=>wFit(f(g),w)),nm=g=>clean(g.n).toLowerCase()+inLang(g.n),
 /* a card of several games: the one whose name has the words is what is shown and opened. All of them have it, or only the card itself: the card */
 hit=c=>{if(!c.G||fit(c,nm))return c;const m=c.G.ids.map(i=>TBY[i]),a=m.filter(x=>fit(x,nm)),b=a.length?a:m.filter(x=>fit(x,x=>HAY[x.id]));return b.length==m.length||!b.length?c:a.length==1?a[0]:{...c,id:b[0].id,mem:b.map(x=>x.id),one:b.length<2}},
 r=l.filter(g=>g.G?fit(g,nm)||g.G.ids.some(i=>fit(TBY[i],x=>HAY[x.id]+inLang(x.n))):fit(g,x=>HAY[x.id]+inLang(x.n))).map(hit);const by=(a,b)=>wRank(clean(b.n),q)-wRank(clean(a.n),q),all=x=>x.G?[clean(x.n),...x.G.ids.map(i=>HAY[i])].join(' '):HAY[x.id],b=r.sort(by),has=new Set(b.map(x=>x.G||x.id)),m=[...b,...kinQ(l,[],all,s).filter(x=>!has.has(x.G||x.id))];return m.length?m:loose(l,all,s).sort(by)};
/* what fits this month: the nearest holiday and the season of now, one from each in turn (scan of Jan 1 2027). In a month with too few, the recommended ones fill the shelf */
const monthOf=()=>{const H=cardsOf(inTopic('holiday')),near=HOL.filter(h=>holNext[h[0]]<46).sort((a,b)=>holNext[a[0]]-holNext[b[0]]).slice(0,2).map(h=>h[0]),sea=Object.keys(holNext).filter(k=>['winter','spring','summer','autumn'].includes(k)),of=k=>{const ids=inTopic('holiday').filter(i=>i.split('-')[2]==k);return[...H,...CARDS].filter((c,i,a)=>a.indexOf(c)==i&&(c.G?c.G.ids:[c.id]).some(i=>ids.includes(i))).map(c=>{const m=c.G&&c.G.ids.filter(i=>ids.includes(i));return m?{...TBY[m[0]],G:c.G,one:m.length<2,mem:m,lv:c.lv}:c})},
  q=[...near,...sea].map(of),out=[],kinds={};for(let r=0;out.length<8&&r<40;r++)for(const l of q){const i=l.findIndex(x=>(kinds[x.k]||0)<(r<8?1:2)&&!out.some(y=>y.n==x.n));if(i>=0&&out.length<8){const[x]=l.splice(i,1);kinds[x.k]=(kinds[x.k]||0)+1;out.push(x)}}
  for(const x of recOf(''))if(out.length<8&&!out.some(y=>y.id==x.id))out.push(x);return out};
const MONS=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
const listOf=()=>{const T=TOPIC.find(t=>t.id==st.t);let l=T?cardsOf(T.t,T.t):mix;if(st.t=='holiday')l=[...l].sort((a,b)=>soon(a)-soon(b));l=tplQ(l,st.q);return l.filter(g=>(!st.k||g.k==st.k)&&(!st.l||g.lv.includes(st.l)))};
const tcard=(g,w)=>`<li><button class="card${smMany(g)?' mny':''}" data-tpl="${g.id}"${smAt(g)}>${w||tworld(g)}<b>${g.n}</b>${smSay(g)}</button></li>`,rcard=g=>`<li class="is-r"><button class="card${smMany(g)?' mny':''}" data-tpl="${g.id}"${smAt(g)} aria-label="מומלץ: ${g.n}">${tworld(g)}<b>${g.n}</b>${smSay(g)}${starI}</button></li>`;
/* what is inside a ready game that has no pictures to show: its words, or what happens in it */
const tplIn=t=>{const g={...GED0,...(WG[t.id]||{})},L=(g.items||[]).map(x=>x.time?x.time.replace(/^0/,''):x.text).filter(Boolean),V={'+':'חיבור','-':'חיסור','*':'כפל','/':'חילוק'},joy=JOYS.flatMap(j=>j[1]).find(j=>j[0]==g.act),
 say={touch:()=>(joy||WD.AC.find(a=>a[0]==g.act)||[])[2]||'',run:()=>'הילד רץ, וכל נגיעה במסך היא קפיצה. אוספים כוכבים בדרך',draw:()=>g.paper=='grid'?'מציירים באצבע או בעכבר, על דף משבצות':g.items?.length?'מציירים באצבע או בעכבר, ומשלימים את הציור':'מציירים באצבע או בעכבר, מה שרוצים',math:()=>`${g.rounds} תרגילי ${V[g.op]||'חשבון'}, עד ${g.max}, עם ציור שאפשר לספור`,more:()=>`שתי קבוצות של חפצים, עד ${g.max}. לוחצים על זאת שיש בה ${g.cmode=='less'?'פחות':'יותר'}`,snakes:()=>`מטילים קובייה ומתקדמים על לוח של ${g.board} משבצות${g.ladders=='ladders'?'. יש סולמות, ואין נחשים':', עם סולמות ונחשים'}`}[t.k];
 return say?`<p class="inp">${say()}</p>`:L.length?`<ul class="inw">${L.map(x=>`<li>${escW(x.replace(/_+/g,'…'))}</li>`).join('')}</ul>`:'<div style="height:20px"></div>'};
const dd=(id,t)=>`<details class="dd" id="${id}"><summary><span>${t}</span>${down}</summary><div></div></details>`;
/* the ready games on the games page itself: the common topics, eight games, and the way to all the rest in the same topic */
const RDT=['','holiday','lang','read','math','feel','school','life','food','road','safety'],RDN=8;
const rdyB=()=>`<section class="types rdy" id="rdy" aria-labelledby="rdh"><div class="th"><h2 id="rdh">משחקים ${pill('מוכנים')}</h2><label class="find"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 4 4"/></svg><input type="search" id="rq" placeholder="נושא, חג או מילה" aria-label="חיפוש משחק" autocomplete="off"><button type="button" id="rqx" aria-label="ניקוי החיפוש" hidden>${cross}</button></label></div><div class="rwx">${RWB}<ul class="tps" role="group" aria-label="נושאים">${RDT.map(i=>i?TOPIC.find(t=>t.id==i):{id:'',e:'🎮',n:'מכל הנושאים'}).map(t=>`<li><button data-rt="${t.id}" aria-pressed="${!t.id}"><i aria-hidden="true">${tpi(t.e)}</i>${t.n}</button></li>`).join('')}<li><button data-go="templates" data-all><i aria-hidden="true"><svg class="i" viewBox="0 0 24 24"><path d="M5.500 12h.01M12 12h.01M18.500 12h.01"/></svg></i>עוד נושאים</button></li></ul></div><ul class="tg" id="rdg" aria-live="off"></ul><button class="go wt" id="rda" data-go="templates"></button></section>
<section class="reco gr" id="rec" aria-labelledby="rech"><h2 id="rech">${starI}מומלצים</h2><ul class="tg">${recOf('').map(x=>tcard(x)).join('')}</ul></section>`;
const bkI=ic('back').replace('<path','<path transform="rotate(180 12 12)"');
const tplPage=()=>`<main id="templates" hidden><div class="tpl"><button class="go wt tbk" data-go="games">${bkI}חזרה למשחקים</button><div class="th"><div><h1><span class="sg" style="background:#a65cf2;box-shadow:inset 0 -6px 0 #7f38cc"><svg viewBox="0 0 24 24" aria-hidden="true" style="margin-top:-5px"><path d="M4.500 4.500h6v6h-6ZM13.500 4.500h6v6h-6ZM4.500 13.500h6v6h-6ZM13.500 13.500h6v6h-6Z"/></svg></span>משחקים מוכנים</h1><p class="say">הכול מוכן, רק ${pill('לבחור')}</p></div>
<label class="find"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 4 4"/></svg><input type="search" id="tq" placeholder="מה מלמדים היום?" aria-label="חיפוש משחק" autocomplete="off"><button type="button" id="tqx" aria-label="ניקוי החיפוש" hidden>${cross}</button></label></div>
<div class="rwx">${RWB}<ul class="tps" role="tablist" aria-label="נושאים">${[{id:'',e:'🎮',n:'הכול'},...TOPIC].map(t=>`<li role="none"><button role="tab" data-t="${t.id}" aria-selected="${!t.id}" tabindex="${t.id?-1:0}" aria-controls="tg"><i aria-hidden="true">${tpi(t.e)}</i>${t.n}</button></li>`).join('')}</ul></div>
<div class="bar"><h2 id="th"></h2><p id="tn" role="status"></p>${dd('dk','כל הסוגים')}${dd('dl','כל הרמות')}</div><section class="reco" id="rc" aria-labelledby="rch" hidden><h2 id="rch">${starI}מומלצים</h2><ul class="tg" id="rcg"></ul></section><h3 class="rcm" id="rcm" hidden></h3><ul class="tg" id="tg"></ul><div class="tpf" id="tpf" inert><button class="go wt" data-go="games">${bkI}חזרה למשחקים</button><button class="go wt" id="tup" aria-label="לראש הדף" title="לראש הדף"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg></button></div></div></main><dialog id="look" aria-labelledby="lt"></dialog>`;
function startTemplates(){
 const $=q=>document.querySelector(q),g=$('#tg');
 const draw=(add,dir)=>{const all=listOf(),T=TOPIC.find(t=>t.id==st.t),rc=st.q||st.k||st.l?[]:T?recOf(st.t):monthOf(),in1=new Set(rc.map(x=>x.G||x.id)),l=all.filter(x=>!in1.has(x.G||x.id));
  if(!add){drop(g);const box=$('#rc'),rg=$('#rcg'),m=$('#rcm');drop(rg);rg.innerHTML=rc.map(x=>tcard(x)).join('');box.hidden=m.hidden=!rc.length;$('#rch').lastChild.data=T?'מומלצים':'מתאים ל'+MONS[(new Date).getMonth()];m.textContent=T?'עוד ב'+T.n:'כל השאר';watch(rg);if(dir!==0)rise([...rg.children])}
  const f=fillG(g,l.slice(add?g.children.length:0,st.n),tcard,tworld,add?null:`<li class="none">לא מצאנו משחק כזה<br><button class="go" id="all">לכל המשחקים</button></li>`);if(!add&&dir!==0)rise(f);
  $('#th').textContent=T?T.n:'כל המשחקים';
  const near=st.t=='holiday'&&!st.q&&HOL.filter(h=>h[0] in holNext).sort((a,b)=>holNext[a[0]]-holNext[b[0]])[0];$('#tn').textContent=near?`החג הקרוב: ${near[1]}`:all.length==1?'משחק אחד':`${all.length} משחקים`;
  $('#tqx').hidden=!st.q;
  const set=(id,cur,name,html)=>{const d=$(id);d.classList.toggle('on',!!cur);d.querySelector('summary span').textContent=name;d.querySelector('div').innerHTML=html};
  const b=(a,v,n,cur)=>`<button data-${a}="${v}" aria-pressed="${v==cur}">${n}</button>`;
  set('#dk',st.k,st.k?NAME[st.k]:'כל הסוגים',b('k','','כל הסוגים',st.k)+CAT.map(c=>`<small>${c[0]}</small>`+c[1].map(k=>b('k',k,NAME[k],st.k)).join('')).join(''));
  set('#dl',st.l,st.l?LVN[st.l]:'כל הרמות',b('l','','כל הרמות',st.l)+Object.entries(LVN).map(([v,n])=>b('l',v,n,st.l)).join(''))};
 const go=(o,d)=>{Object.assign(st,o,{n:24});if(!$('#templates').hidden)tplAll();document.querySelectorAll('#templates .tps button').forEach(b=>{const on=b.dataset.t==st.t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});flow(g.parentNode,()=>draw(false,d))};
 document.querySelector('#templates .tps').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b&&b.dataset.t!=st.t){go({t:b.dataset.t})}});
 document.querySelector('#templates .tps').addEventListener('keydown',e=>{const d={ArrowLeft:1,ArrowRight:-1}[e.key];if(!d)return;e.preventDefault();const b=[...document.querySelectorAll('#templates .tps button')],n=b[(b.findIndex(x=>x.dataset.t==st.t)+d+b.length)%b.length];n.focus();n.click()});
 let wait;$('#tq').addEventListener('input',e=>{clearTimeout(wait);wait=setTimeout(()=>go({q:e.target.value,t:e.target.value?'':st.t}),160)});$('#tqx').onclick=()=>{$('#tq').value='';go({q:''});$('#tq').focus()};
 $('#templates .bar').addEventListener('click',e=>{const b=e.target.closest('div button');if(!b)return;const d=b.closest('details');d.open=false;d.querySelector('summary').focus();go('k' in b.dataset?{k:b.dataset.k}:{l:b.dataset.l})});
 document.addEventListener('click',e=>document.querySelectorAll('.dd[open]').forEach(d=>d.contains(e.target)||(d.open=false)));document.addEventListener('keydown',e=>{if(e.key=='Escape')document.querySelectorAll('.dd[open]').forEach(d=>{d.open=false;d.querySelector('summary').focus()})});
 /* every template is on the page, with no "more" (the owner, Dec 28 2026). They are laid down only when the page opens, a part at a time, so that a weak device never stops. At once only on the way back to a place in the middle */
 let laid;window.tplAll=now=>{clearTimeout(laid);if($('#templates').hidden||st.n>=CARDS.length)return;if(now){st.n=CARDS.length;return draw(true)}laid=setTimeout(()=>{if($('#templates').hidden)return;if(st.n<listOf().length){st.n+=120;draw(true);tplAll()}},st.n>24?40:460)};
 /* the way back to the games stays at hand all along the list */
 new IntersectionObserver(([e])=>{const f=$('#tpf'),on=!e.isIntersecting&&e.boundingClientRect.top<innerHeight/2&&!$('#templates').hidden;f.classList.toggle('on',on);f.inert=!on},{rootMargin:'-70px 0px 0px'}).observe($('#templates .tbk'));
 $('#tup').onclick=()=>{scrollTo({top:0,behavior:mstill()||scrollY>9000?'instant':'smooth'});$('#templates .tbk').focus({preventScroll:true})};
 const look=$('#look');
 $('#rc').addEventListener('click',e=>{const c=e.target.closest('[data-tpl]');if(c)openT(c.dataset.tpl)});$('#rec').addEventListener('click',e=>{const c=e.target.closest('[data-tpl]');if(c)openT(c.dataset.tpl)});
 g.addEventListener('click',e=>{if(e.target.id=='all'){$('#tq').value='';return go({q:'',t:'',k:'',l:''})}const c=e.target.closest('[data-tpl]');if(c)openT(c.dataset.tpl)});
 window.rdAll=q=>{$('#tq').value=q;go({q},0)};window.showT=t=>{$('#tq').value='';go({t,q:'',k:'',l:''})};
 /* the same games on the games page */
 let rt='',rq='';const rg=$('#rdg'),rd=d=>{const top=rt?recOf(rt):[],out=rt?top:recOf('');let L=(rt?cardsOf(inTopic(rt),inTopic(rt)):mix).filter(x=>!out.includes(x));if(rt=='holiday')L.sort((a,b)=>soon(a)-soon(b));L=rq?tplQ(mix,rq):[...top,...L];$('#rqx').hidden=!rq;$('#rda').hidden=!!rq&&L.length<=RDN;drop(rg);rg.innerHTML=L.slice(0,RDN).map(x=>top.includes(x)?rcard(x):tcard(x)).join('')||'<li class="none">לא מצאנו משחק כזה<br><button class="go" data-rx>לכל המשחקים</button></li>';watch(rg);peek(rg,L.slice(RDN),tcard,$('#rda'));
  $('#rda').innerHTML=(rq?`לכל ${L.length} התוצאות`:rt&&L.length>RDN?`לכל ${L.length} המשחקים: ${TOPIC.find(t=>t.id==rt).n}`:`לכל ${CARDS.length} המשחקים`)+ic('back');$('#rda').dataset.rt=L.length>RDN?rt:'';
  if(d&&!calm.matches)[...rg.children].forEach((e,n)=>e.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:380,delay:n%4*40,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'}))};
 const rset=t=>{rt=t;$('#rdy').querySelectorAll('.tps [data-rt]').forEach(x=>x.setAttribute('aria-pressed',!rq&&x.dataset.rt==t))},rfind=(q,d)=>{rq=clean(q).trim()?q:'';rset(rq?'':rt);if(!q)$('#rq').value='';flow(rg,()=>rd(d))};let rw;$('#rq').addEventListener('input',e=>{clearTimeout(rw);rw=setTimeout(()=>rfind(e.target.value,1),160)});$('#rq').addEventListener('keydown',e=>{if(e.key=='Enter')e.target.blur()});$('#rqx').onclick=()=>{rfind('',1);$('#rq').focus()};
 /* on a phone the ready games are far down the page, so the search also stands under the buttons: a press leads to the real one */
 $('[data-rqf]').onclick=()=>{$('#rdy').scrollIntoView({behavior:mstill()?'instant':'smooth',block:'start'});$('#rq').focus({preventScroll:true})};
 REST.games=()=>{if(rt||rq){rq='';$('#rq').value='';rset('');rd()}pick(0)};
 $('#rdy').addEventListener('click',e=>{const c=e.target.closest('[data-tpl]');if(c)return openT(c.dataset.tpl);if(e.target.closest('[data-all]'))return showT('');if(e.target.closest('[data-rx]'))return rfind('',1);if(e.target.closest('#rda')){if(!rq)return showT($('#rda').dataset.rt);const q=rq;showT('');$('#tq').value=q;return go({q},0)}
  const b=e.target.closest('[data-rt]');if(b&&(b.dataset.rt!=rt||rq)){rq='';$('#rq').value='';rset(b.dataset.rt);flow(rg,()=>rd(1));b.parentNode.scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'nearest',inline:'center'})}});rd();
 REST.templates=()=>{if(!st.t&&!st.k&&!st.l&&!$('#tq').value)return;$('#tq').value='';go({t:'',k:'',l:'',q:''},0)};
 window.showK=k=>{$('#tq').value='';go({t:'',q:'',l:'',k})};
 /* what is inside: pictures with their names, or only words */
 const inn=t=>t.i.length?`<ul class="in${t.i.some(([p])=>p)?'':' wd'}">${t.i.slice(0,7).map(([p,w])=>`<li>${p?`<span aria-hidden="true">${p.startsWith('m/')?`<img src="${p}" alt="">`:p}</span>`:''}${w}</li>`).join('')}</ul>`:tplIn(t);
 const acts=(id,set)=>{const q=set?` data-set="${escW(JSON.stringify(set))}"`:'';return`<button class="go" data-play="${id}"${q}>${playIcon}לשחק עכשיו</button><button class="go wt" style="background:#eef4fb" data-wz="tpl" data-v="${id}"${q}>${editIcon}עריכה</button><button class="go wt tdm" aria-label="עוד פעולות" title="עוד פעולות" aria-haspopup="menu" aria-expanded="false">${dots3}</button>`};
 window.openT=id=>{const t=TBY[id],G=SAMEOF[id];let v=G?.from(id),p=G?.of(v,1);if(p&&!p.set)p={id};
  look.innerHTML=`<button class="dx" aria-label="סגירה">${cross}</button>${tworld(t)}<div class="db${G?' sm':''}"><h2 id="lt">${G?G.n:t.n}</h2>${NAME[t.k]==(G?G.n:t.n)?'':`<p>${NAME[t.k]}</p>`}${G?sameRows(G,v,'data-sm'):''}<div class="smi">${G&&p.set&&t.k!='run'?'':inn(t)}</div><div class="bt">${acts(id,p?.set)}</div></div>`;
  /* another choice changes the picture, what is inside and the two buttons. The window stays where it is */
  look._sm=b=>{v=v.slice();v[+b.dataset.r]=b.dataset.v;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));const o=p.id;p=G.of(v,1);const t=TBY[p.id];look.querySelector('.bt').innerHTML=acts(p.id,p.set);if(p.id==o)return;look.querySelector('.smi').innerHTML=p.set&&t.k!='run'?'':inn(t);const w=document.createElement('div');w.innerHTML=tworld(t);const s=w.firstElementChild,was=look.querySelector('.sn');(was._p||[]).forEach(a=>a.cancel());was._on=false;was.replaceWith(s);s._on=true;play(s);if(!mstill())for(const e of[s,look.querySelector('.smi')])e.animate([{opacity:.2},{opacity:1}],{duration:260})};
  look._do=k=>{const id=p.id,set=p.set;look.close();if(k=='s')openShrT(id,set);if(k=='p')openPrG(sameG(id,set||{}));};look._pr=()=>canPrT(TBY[p.id].k);
  look.showModal();SITE.wake();const s=look.querySelector('.sn');s._on=true;play(s)};
/* the three dots: what is done less often with a ready game (the owner, Jan 1 2027: at the side, and not as more buttons) */
 const tdm=document.createElement('div');tdm.className='mnu smn';tdm.id='tdm';tdm.setAttribute('role','menu');tdm.hidden=true;const tshut=f=>{if(tdm.hidden)return;tdm.hidden=true;const b=look.querySelector('.tdm');b?.setAttribute('aria-expanded',false);if(f)b?.focus()};
 look.addEventListener('click',e=>{const k=e.target.closest('#tdm [data-k]')?.dataset.k;if(k){e.stopPropagation();tshut();return look._do(k)}const b=e.target.closest('.tdm');if(!b)return tshut();if(!tdm.hidden)return tshut();
  look.append(tdm);tdm.innerHTML=[['s','msend','שיתוף'],...(look._pr()?[['p','mprint','להדפיס']]:[])].map(([k,i,t])=>`<button role="menuitem" data-k="${k}">${ic(i)}${t}</button>`).join('');tdm.hidden=false;b.setAttribute('aria-expanded',true);const r=b.box();tdm.style.left=Math.max(10,Math.min(r.left,innerWidth/AZ-tdm.offsetWidth-10))+'px';tdm.style.top=(r.bottom+6+tdm.offsetHeight>innerHeight/AZ-10?r.top-6-tdm.offsetHeight:r.bottom+6)+'px';tdm.firstChild.focus({preventScroll:true})});
 look.addEventListener('keydown',e=>{if(tdm.hidden)return;const l=[...tdm.children],i=l.indexOf(document.activeElement);if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();l[(i+(e.key=='ArrowDown'?1:-1)+l.length)%l.length].focus()}else if(e.key=='Escape'||e.key=='Tab'){e.preventDefault();e.stopPropagation();tshut(1)}},true);look.addEventListener('scroll',()=>tshut(),{passive:true});look.addEventListener('close',()=>tshut());
 look.addEventListener('click',e=>{const b=e.target.closest('[data-sm]');if(b&&b.getAttribute('aria-pressed')!='true')look._sm(b)});
 look.addEventListener('click',e=>{if(e.target==look||e.target.closest('.dx'))look.close()});look.addEventListener('close',()=>{const s=look.querySelector('.sn');if(s){s._on=false;(s._p||[]).forEach(a=>a.cancel())}gone(look,()=>{drop(look);look.innerHTML=''})});
 go({},0)}
const playIcon='<svg class="pl" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l11-6.500Z" fill="currentColor" stroke="currentColor" stroke-width="2.500" stroke-linejoin="round"/></svg>',editIcon='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16ZM13 7l4 4"/></svg>';
