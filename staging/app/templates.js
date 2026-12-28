/* the ready templates page: pick a topic, or search, or narrow by kind and level. A picture opens a window with what is inside */
const LVN={e:'קל',m:'בינוני',h:'קשה'},FIRST=innerWidth>640&&innerWidth<=1000?9:8;
const cross='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',down='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
/* the holidays come nearest first, counted from today on the Hebrew calendar */
const HOL=[['tubishvat','ט״ו בשבט','Shevat',15],['purim','פורים','Adar',14],['pesach','פסח','Nisan',15],['memorial','יום הזיכרון','Iyar',4],['independence','יום העצמאות','Iyar',5],['lag','ל״ג בעומר','Iyar',18],['shavuot','שבועות','Sivan',6],['rosh','ראש השנה','Tishri',1],['sukkot','סוכות','Tishri',15],['hanukkah','חנוכה','Kislev',25]];
const holNext=(()=>{const f=new Intl.DateTimeFormat('en-u-ca-hebrew',{day:'numeric',month:'long'}),far={},d=new Date;d.setHours(12);for(let i=0;i<390;i++){const p=Object.fromEntries(f.formatToParts(d).map(x=>[x.type,x.value]));for(const h of HOL)if(!(h[0] in far)&&(p.month==h[2]||h[2]=='Adar'&&p.month=='Adar II')&&+p.day==h[3])far[h[0]]=i;d.setDate(d.getDate()+1)}return far})();
/* right after the nearest holiday come the season of now and the games of all the holidays together */
{const n=Math.min(...HOL.map(h=>holNext[h[0]]??999)),m=(new Date).getMonth();holNext[m<2||m>10?'winter':m<5?'spring':m<8?'summer':'autumn']=n+.2;holNext.all=n+.4}
const hk=g=>g.id.split('-')[2],soon=g=>holNext[hk(g)]??500;
const mix=(()=>{const q=TOPIC.map(t=>t.id=='holiday'?[...t.t].sort((a,b)=>soon(TBY[a])-soon(TBY[b])):[...t.t]),out=[],kinds=[];for(let r=0;out.length<TPL.length;r++)for(const l of q){let i=l.findIndex(x=>!out.includes(x)&&!kinds.slice(-7).includes(TBY[x].k));if(i<0)i=l.findIndex(x=>!out.includes(x));if(i>=0){const[x]=l.splice(i,1);out.push(x);kinds.push(TBY[x].k)}}return out.map(x=>TBY[x])})();
const st={t:'',k:'',l:'',q:'',n:FIRST};
const clean=s=>s.replace(/[\u0591-\u05c7״"'׳?.,]/g,'').trim();
/* a search looks in the name, the kind of game, the topic and in the words inside the template */
const HAY=Object.fromEntries(TPL.map(g=>[g.id,clean([g.n,NAME[g.k],...TOPIC.filter(t=>t.t.includes(g.id)).map(t=>t.n),...g.i.map(x=>x[1])].join(' '))]));
const listOf=()=>{const T=TOPIC.find(t=>t.id==st.t);let l=T?T.t.map(i=>TBY[i]):mix;if(st.t=='holiday')l=[...l].sort((a,b)=>soon(a)-soon(b));const q=clean(st.q).split(/\s+/).filter(Boolean);if(q.length){l=l.filter(g=>q.every(w=>HAY[g.id].includes(w)));l=[...l].sort((a,b)=>clean(b.n).includes(q[0])-clean(a.n).includes(q[0]))}return l.filter(g=>(!st.k||g.k==st.k)&&(!st.l||g.lv.includes(st.l)))};
const tcard=(g,w)=>`<li><button class="card" data-tpl="${g.id}">${w||tworld(g)}<b>${g.n}</b></button></li>`;
const dd=(id,t)=>`<details class="dd" id="${id}"><summary><span>${t}</span>${down}</summary><div></div></details>`;
/* the ready games on the games page itself: the common topics, eight games, and the way to all the rest in the same topic */
const RDT=['','holiday','lang','read','math','feel','school','life','food','road','safety'],RDN=8;
const rdyB=()=>`<section class="types rdy" id="rdy" aria-labelledby="rdh"><h2 id="rdh">תבניות ${pill('מוכנות')}</h2><div class="rwx">${RWB}<ul class="tps" role="group" aria-label="נושאים">${RDT.map(i=>i?TOPIC.find(t=>t.id==i):{id:'',e:'🎮',n:'מכל הנושאים'}).map(t=>`<li><button data-rt="${t.id}" aria-pressed="${!t.id}"><i aria-hidden="true">${t.e}</i>${t.n}</button></li>`).join('')}<li><button data-go="templates" data-all><i aria-hidden="true"><svg class="i" viewBox="0 0 24 24"><path d="M5.500 12h.01M12 12h.01M18.500 12h.01"/></svg></i>עוד נושאים</button></li></ul></div><ul class="tg" id="rdg" aria-live="off"></ul><button class="go wt" id="rda" data-go="templates"></button></section>`;
const bkI=ic('back').replace('<path','<path transform="rotate(180 12 12)"');
const tplPage=()=>`<main id="templates" hidden><div class="tpl"><button class="go wt tbk" data-go="games">${bkI}חזרה למשחקים</button><div class="th"><div><h1><span class="sg" style="background:#a65cf2;box-shadow:inset 0 -6px 0 #7f38cc"><svg viewBox="0 0 24 24" aria-hidden="true" style="margin-top:-5px"><path d="M4.500 4.500h6v6h-6ZM13.500 4.500h6v6h-6ZM4.500 13.500h6v6h-6ZM13.500 13.500h6v6h-6Z"/></svg></span>תבניות מוכנות</h1><p class="say">הכול מוכן, רק ${pill('לבחור')}</p></div>
<label class="find"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 4 4"/></svg><input type="search" id="tq" placeholder="מה מלמדים היום?" aria-label="חיפוש תבנית" autocomplete="off"><button type="button" id="tqx" aria-label="ניקוי החיפוש" hidden>${cross}</button></label></div>
<div class="rwx">${RWB}<ul class="tps" role="tablist" aria-label="נושאים">${[{id:'',e:'🎮',n:'הכול'},...TOPIC].map(t=>`<li role="none"><button role="tab" data-t="${t.id}" aria-selected="${!t.id}" tabindex="${t.id?-1:0}" aria-controls="tg"><i aria-hidden="true">${t.e}</i>${t.n}</button></li>`).join('')}</ul></div>
<div class="bar"><h2 id="th"></h2><p id="tn" role="status"></p>${dd('dk','כל המשחקים')}${dd('dl','כל הרמות')}</div><ul class="tg" id="tg"></ul><div class="tpf" id="tpf" inert><button class="go wt" data-go="games">${bkI}חזרה למשחקים</button><button class="go wt" id="tup" aria-label="לראש הדף" title="לראש הדף"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg></button></div></div></main><dialog id="look" aria-labelledby="lt"></dialog>`;
function startTemplates(){
 const $=q=>document.querySelector(q),g=$('#tg');
 const draw=(add,dir)=>{const l=listOf(),T=TOPIC.find(t=>t.id==st.t);
  if(!add)drop(g);
  const f=fillG(g,l.slice(add?g.children.length:0,st.n),tcard,tworld,add?null:`<li class="none">לא מצאנו תבנית כזאת<br><button class="go" id="all">לכל התבניות</button></li>`);if(!add&&dir!==0)rise(f);
  $('#th').textContent=T?T.n:'כל התבניות';
  const near=st.t=='holiday'&&!st.q&&HOL.filter(h=>h[0] in holNext).sort((a,b)=>holNext[a[0]]-holNext[b[0]])[0];$('#tn').textContent=near?`החג הקרוב: ${near[1]}`:l.length==1?'תבנית אחת':`${l.length} תבניות`;
  $('#tqx').hidden=!st.q;
  const set=(id,cur,name,html)=>{const d=$(id);d.classList.toggle('on',!!cur);d.querySelector('summary span').textContent=name;d.querySelector('div').innerHTML=html};
  const b=(a,v,n,cur)=>`<button data-${a}="${v}" aria-pressed="${v==cur}">${n}</button>`;
  set('#dk',st.k,st.k?NAME[st.k]:'כל המשחקים',b('k','','כל המשחקים',st.k)+CAT.map(c=>`<small>${c[0]}</small>`+c[1].map(k=>b('k',k,NAME[k],st.k)).join('')).join(''));
  set('#dl',st.l,st.l?LVN[st.l]:'כל הרמות',b('l','','כל הרמות',st.l)+Object.entries(LVN).map(([v,n])=>b('l',v,n,st.l)).join(''))};
 const go=(o,d)=>{Object.assign(st,o,{n:24});if(!$('#templates').hidden)tplAll();document.querySelectorAll('#templates .tps button').forEach(b=>{const on=b.dataset.t==st.t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});flow(g.parentNode,()=>draw(false,d))};
 document.querySelector('#templates .tps').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b&&b.dataset.t!=st.t){go({t:b.dataset.t})}});
 document.querySelector('#templates .tps').addEventListener('keydown',e=>{const d={ArrowLeft:1,ArrowRight:-1}[e.key];if(!d)return;e.preventDefault();const b=[...document.querySelectorAll('#templates .tps button')],n=b[(b.findIndex(x=>x.dataset.t==st.t)+d+b.length)%b.length];n.focus();n.click()});
 let wait;$('#tq').addEventListener('input',e=>{clearTimeout(wait);wait=setTimeout(()=>go({q:e.target.value,t:e.target.value?'':st.t}),160)});$('#tqx').onclick=()=>{$('#tq').value='';go({q:''});$('#tq').focus()};
 $('#templates .bar').addEventListener('click',e=>{const b=e.target.closest('div button');if(!b)return;const d=b.closest('details');d.open=false;d.querySelector('summary').focus();go('k' in b.dataset?{k:b.dataset.k}:{l:b.dataset.l})});
 document.addEventListener('click',e=>document.querySelectorAll('.dd[open]').forEach(d=>d.contains(e.target)||(d.open=false)));document.addEventListener('keydown',e=>{if(e.key=='Escape')document.querySelectorAll('.dd[open]').forEach(d=>{d.open=false;d.querySelector('summary').focus()})});
 /* every template is on the page, with no "more" (the owner, Dec 28 2026). They are laid down only when the page opens, a part at a time, so that a weak device never stops. At once only on the way back to a place in the middle */
 let laid;window.tplAll=now=>{clearTimeout(laid);if($('#templates').hidden||st.n>=TPL.length)return;if(now){st.n=TPL.length;return draw(true)}laid=setTimeout(()=>{if($('#templates').hidden)return;if(st.n<listOf().length){st.n+=120;draw(true);tplAll()}},st.n>24?40:460)};
 /* the way back to the games stays at hand all along the list */
 new IntersectionObserver(([e])=>{const f=$('#tpf'),on=!e.isIntersecting&&e.boundingClientRect.top<innerHeight/2&&!$('#templates').hidden;f.classList.toggle('on',on);f.inert=!on},{rootMargin:'-70px 0px 0px'}).observe($('#templates .tbk'));
 $('#tup').onclick=()=>{scrollTo({top:0,behavior:mstill()||scrollY>9000?'instant':'smooth'});$('#templates .tbk').focus({preventScroll:true})};
 const look=$('#look');
 g.addEventListener('click',e=>{if(e.target.id=='all'){$('#tq').value='';return go({q:'',t:'',k:'',l:''})}const c=e.target.closest('[data-tpl]');if(c)openT(c.dataset.tpl)});
 window.showT=t=>{$('#tq').value='';go({t,q:'',k:'',l:''})};
 /* the same games on the games page */
 let rt='';const rg=$('#rdg'),rd=d=>{const l=rt?[...TOPIC.find(t=>t.id==rt).t]:mix.map(x=>x.id),L=l.map(i=>TBY[i]);if(rt=='holiday')L.sort((a,b)=>soon(a)-soon(b));drop(rg);rg.innerHTML=L.slice(0,RDN).map(x=>tcard(x)).join('');watch(rg);peek(rg,L.slice(RDN),tcard,$('#rda'));
  $('#rda').innerHTML=(rt&&L.length>RDN?`לכל ${L.length} התבניות: ${TOPIC.find(t=>t.id==rt).n}`:`לכל ${TPL.length} התבניות`)+ic('back');$('#rda').dataset.rt=L.length>RDN?rt:'';
  if(d&&!calm.matches)[...rg.children].forEach((e,n)=>e.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:380,delay:n%4*40,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'}))};
 const rset=t=>{rt=t;$('#rdy').querySelectorAll('.tps [data-rt]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.rt==t))};
 REST.games=()=>{if(rt){rset('');rd()}pick(0)};
 $('#rdy').addEventListener('click',e=>{const c=e.target.closest('[data-tpl]');if(c)return openT(c.dataset.tpl);if(e.target.closest('[data-all]'))return showT('');if(e.target.closest('#rda'))return showT($('#rda').dataset.rt);
  const b=e.target.closest('[data-rt]');if(b&&b.dataset.rt!=rt){rset(b.dataset.rt);flow(rg,()=>rd(1));b.parentNode.scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'nearest',inline:'center'})}});rd();
 REST.templates=()=>{if(!st.t&&!st.k&&!st.l&&!$('#tq').value)return;$('#tq').value='';go({t:'',k:'',l:'',q:''},0)};
 window.showK=k=>{$('#tq').value='';go({t:'',q:'',l:'',k})};
 window.openT=id=>{const t=TBY[id];
  look.innerHTML=`<button class="dx" aria-label="סגירה">${cross}</button>${tworld(t)}<div class="db"><h2 id="lt">${t.n}</h2><p>${NAME[t.k]}</p>${t.i.length?`<ul class="in">${t.i.slice(0,7).map(([p,w])=>`<li><span aria-hidden="true">${p.startsWith('m/')?`<img src="${p}" alt="">`:p}</span>${w}</li>`).join('')}</ul>`:'<div style="height:20px"></div>'}<div class="bt"><button class="go" data-play="${t.id}">${playIcon}לשחק עכשיו</button><button class="go wt" style="background:#eef4fb" data-wz="tpl" data-v="${t.id}">${editIcon}להתאים לכיתה שלי</button></div></div>`;
  look.showModal();SITE.wake();const s=look.querySelector('.sn');s._on=true;play(s)};
 look.addEventListener('click',e=>{if(e.target==look||e.target.closest('.dx'))look.close()});look.addEventListener('close',()=>{const s=look.querySelector('.sn');if(s){s._on=false;(s._p||[]).forEach(a=>a.cancel())}gone(look,()=>{drop(look);look.innerHTML=''})});
 go({},0)}
const playIcon='<svg class="pl" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l11-6.500Z" fill="currentColor" stroke="currentColor" stroke-width="2.500" stroke-linejoin="round"/></svg>',editIcon='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16ZM13 7l4 4"/></svg>';
