/* What happened? Two more ways to show the boards, by situation and not by topic (the words: moments-data.js).
   1 = one question after another: only what fits the last answer is shown, and in the end it is one whole sentence.
   2 = a situation on one board: all its questions together, a row for each. These are ordinary boards (BBY, id m-<situation>), so printing, languages, the sentence row and a copy for a pupil work in them as in any other */
const MOWD=(()=>{const o={};for(const b of BOARDS)b.w.forEach((_,i)=>o[wordOf(b,i)]??=[b.id,i]);return o})();
const moPic=r=>r[0]=='#'?{photo:`m/p/${OWN.id(r.slice(1))||r.slice(1)}.svg`}:MOWD[r]||null;
/* the rows of a board: the cards of one question stand one after another and carry the question itself, also in a copy that was changed */
const moGrp=l=>{const g=[];if(!l.some(x=>x&&x.ask))return;l.forEach((x,i)=>{if(x.ask&&x.ask!=g.at(-1)?.[0])g.push([x.ask,i,i+1]);else if(g.length)g.at(-1)[2]=i+1});return g};
for(const g of MOG)g.pic=moPic(g.p);
for(const m of MOM){m.pic=moPic(m.p);m.qs=m.q.map(([q,o,c])=>({q,l:c.split('|').map(x=>{const[,w,r,s]=x.match(/^([^=>]+)(?:=([^>]+))?(?:>(.+))?$/);return{w,s:s||(o?o+' '+w:w),pic:moPic(r||w)}})}));
 const g=MOG.find(x=>x.id==m.g),id='m-'+m.id,l=[{w:m.n,s:m.s,pic:m.pic},...m.qs.flatMap(q=>q.l.map(c=>({...c,ask:q.q})))];
 const b=BBY[id]={id,g:-3,com:1,cid:id,mom:m,n:m.n,w:l.map(c=>c.w),from:l.map(c=>c.pic),items:l.map((c,i)=>({id:id+'-'+i,text:c.w,...(c.s!=c.w?{speech:c.s}:{}),...(c.ask?{ask:c.ask}:{}),emoji:'',img:Array.isArray(c.pic)?cardImg(...c.pic):symUrl(c.pic.photo.replace(/\D+/g,''))}))};
 b.grp=moGrp(b.items);BW[id]=[g.s,g.c,'',[0,1,m.qs[0].l.length+1]];m.find=clean([m.n,g.n,...l.map(c=>c.w),...m.qs.map(q=>q.q)].join(' '))}
const moCards=b=>b.items.map((raw,i)=>({raw,w:raw.text,...(Array.isArray(b.from[i])?{b:b.from[i][0],i:b.from[i][1]}:b.from[i])}));
/* a board with questions: the situation stands first and large, and each question is a row */
const moKs=(b,k)=>{const at=b.grp[0][1],mx=Math.max(...b.grp.map(g=>g[2]-g[1])),r=(a,z)=>Array.from({length:z-a},(_,i)=>k(a+i)).join('');return`<div class="ks kg" style="--g:${mx};--n:${b.grp.length}">${at?`<div class="kl0">${r(0,at)}</div>`:''}<div class="kr">${b.grp.map(([q,a,z])=>`<section><h3 data-q="${q}">${q}</h3><div>${r(a,z)}</div></section>`).join('')}</div></div>`};

/* ---------- the choice above the boards ---------- */
const MOI=['M4 4h7v7H4ZM13 4h7v7h-7ZM4 13h7v7H4ZM13 13h7v7h-7Z','M5 4h14a1.500 1.500 0 0 1 1.500 1.500v9A1.500 1.500 0 0 1 19 16h-6l-4 4v-4H5a1.500 1.500 0 0 1-1.500-1.500v-9A1.500 1.500 0 0 1 5 4ZM9.900 8.300a2.200 2.200 0 1 1 3.200 2c-.7.400-1.100.700-1.100 1.300M12 13.700v.01','M14.500 4H20v16h-5.500ZM4 4h6.500v4H4ZM4 10h6.500v4H4ZM4 16h6.500v4H4Z'];
const moSw=()=>`<div class="pf-sg mvw" role="tablist" aria-label="איך להציג את הלוחות?">${['לפי נושאים','שאלה אחרי שאלה','לפי מצבים'].map((n,i)=>`<button role="tab" data-mv="${i}" aria-selected="${!i}" tabindex="${i?-1:0}" aria-controls="bv${i}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${MOI[i]}"/></svg>${n}</button>`).join('')}</div>`;
const moPage=()=>`<div id="bv1" hidden><div class="wha" id="mfl"></div></div><div id="bv2" hidden><ul class="tps" role="tablist" aria-label="מה קרה?">${[{id:'',n:'הכול'},...MOG].map((g,i)=>`<li role="none"><button role="tab" data-mg="${g.id}" aria-selected="${!i}" tabindex="${i?-1:0}" aria-controls="mog"><i aria-hidden="true">${g.id?moSy(g.pic):'🗂️'}</i>${g.n}</button></li>`).join('')}</ul><div class="bar"><h2 id="moh"></h2><p id="mon" role="status"></p></div><ul class="tg" id="mog"></ul><div class="mr0"><button class="go wt" id="mom">עוד מצבים</button>${lessB('moless')}</div></div>`;
const moSy=p=>symI({from:[p]},0);

/* ---------- one question after another ---------- */
const MF={p:{g:null,m:null,a:[]},hosts:[],n:0,
 lang:()=>MF.fs?BO.lang:'he',t:w=>MF.fs?trW(w):w,
 step:()=>{const p=MF.p;return!p.g?0:!p.m?1:p.a.length<p.m.qs.length?2+p.a.length:9},
 now(){const p=MF.p,s=MF.step();return!s?{q:'מה קרה?',l:MOG.map(g=>({w:g.n,s:g.n,pic:g.pic}))}:s==1?{q:p.g.q,l:MOM.filter(m=>m.g==p.g.id).map(m=>({w:m.n,s:m.s,pic:m.pic}))}:s<9?p.m.qs[p.a.length]:null},
 /* what was said until now. The situation alone is left out when the first answer already says it ("it broke, the glass broke") */
 said(){const p=MF.p;if(!p.m)return[];const a=p.a.map((c,i)=>c?{...c,at:i+2}:null).filter(Boolean),m={w:p.m.n,s:p.m.s,pic:p.m.pic,at:1},f=m.s.split(' ')[0],one=p.a[0]?.s||'';return[{...m,mute:one.startsWith(m.s)||f.length>2&&f!='אני'&&one.startsWith(f.replace(/[ךםןףץ]$/,x=>'כמנפצ'['ךםןףץ'.indexOf(x)]))||one.startsWith(f+' ')&&f.length>3},...a]},
 text(){const l=MF.said().filter(c=>!c.mute);return MF.lang()=='he'?l.map(c=>/[?.!]$/.test(c.s)?c.s:c.s+'.').join(' '):l.map(c=>MF.t(c.w)).join(', ')},
 /* several things one after another. A new press, or closing, stops the rest */
 async say(l){if(MF.fs&&!BO.voice)return;const my=++MF.n;for(const c of l){if(my!=MF.n)return;const he=MF.lang()=='he',v=vNo+1,x=he?c.s:MF.t(c.w);await(he?speak(x):sayF(x,MF.lang()));if(vNo!=v||my!=MF.n)return;
   await new Promise(r=>{const t0=Date.now(),w=setInterval(()=>{const on=!vox.paused&&!vox.ended||window.speechSynthesis&&(speechSynthesis.speaking||speechSynthesis.pending);if(!on&&Date.now()-t0>260||Date.now()-t0>9000||vNo!=v||my!=MF.n){clearInterval(w);r()}},60)});if(vNo!=v)return;await new Promise(r=>setTimeout(r,180))}},
 hush(){MF.n++;vNo++;vox.pause();try{speechSynthesis.cancel()}catch{}},
 ask(){const o=MF.now();return o?[{w:o.q,s:o.q}]:[]},
 /* the whole of it is on the screen before a child works with it */
 see(){if(!MF.fs)MF.hosts[0].scrollIntoView({block:'nearest',behavior:mstill()?'instant':'smooth'})},
 host:()=>MF.hosts.at(-1),
 pick(i,from){const p=MF.p,s=MF.step(),c=MF.now().l[i];if(!c)return;if(!s){p.g=MOG[i];ready(BBY['m-'+MOM.find(m=>m.g==p.g.id).id])}else if(s==1){p.m=MOM.filter(m=>m.g==p.g.id)[i];ready(BBY['m-'+p.m.id])}else p.a.push(c);MF.see();MF.draw(1,from);MF.step()==9?MF.say(MF.said().filter(x=>!x.mute)):MF.say([...(s?[c]:[]),...MF.ask()])},
 skip(){MF.p.a.push(null);MF.draw(1);MF.step()==9?MF.say(MF.said().filter(x=>!x.mute)):MF.say(MF.ask())},
 back(){const p=MF.p;if(p.a.length)p.a.pop();else if(p.m)p.m=null;else p.g=null;MF.hush();MF.draw(-1)},
 to(at){const p=MF.p;if(at<2)p.m=null,p.a=[];else p.a.length=at-2;MF.hush();MF.draw(-1)},
 zero(d=-1){MF.p={g:null,m:null,a:[]};MF.hush();MF.draw(d)},
 fit(){const h=MF.host(),c=h?.querySelector('.wha-c');if(!c||!c.clientWidth)return;const n=c.children.length,w=c.clientWidth,H=c.clientHeight;let k=1,top=0;for(let j=1;j<=n;j++){const l=Math.ceil(n/j),a=Math.min(w/j*.92,H/l*1.08,360)*(1-(l*j-n)*.05);if(a>top+.5){top=a;k=j}}c.style.setProperty('--c',k);c.style.setProperty('--r',Math.ceil(n/k))},
 /* dir: 1 forward, -1 back, 0 as it is. from: where the pressed card stood, so that its picture flies up into the sentence */
 draw(dir=0,from){const h=MF.host();if(!h)return;const p=MF.p,s=MF.step(),o=MF.now(),said=MF.said(),still=mstill(),T=MF.t,g=p.g||{s:'sky',c:'#6cc8ff #d5f2ff #7ed957 #5cbf35'},end=s==9;
  h.dir=MF.lang()=='he'?'rtl':'ltr';h.lang=MF.lang();h.classList.toggle('end',end);
  const bgk=g.s+g.c;if(h._bg!=bgk){h._bg=bgk;const old=h.querySelector('.wha-b'),n=document.createElement('div');n.className='wha-b';n.innerHTML=`<svg class="wsv" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${own(bg('mf',...g.c.split(' ').slice(0,2))+SC[g.s](...g.c.split(' ')))}</svg>`;h.prepend(n);if(old){n.after(old);if(still)old.remove();else n.animate([{opacity:0},{opacity:1}],{duration:320}).onfinish=()=>old.remove();if(!still)old.after(n)}}
  let m=h.querySelector('.wha-m');if(!m){m=document.createElement('div');m.className='wha-m';h.append(m)}
  const chip=c=>`<li><button data-mt="${c.at}" aria-label="${escT(T(c.w))}, לשנות" title="לשנות">${moSy(c.pic)}<b>${escT(T(c.w))}</b></button></li>`,left=p.m?p.m.qs.length-p.a.length:3;
  const again=`<button class="go wt" data-mz="0">${ic('again')}${end?'להתחיל מחדש':''}</button>`;
  m.innerHTML=end?`<ul class="wha-e" style="--n:${said.length}">${said.map(chip).join('')}</ul><p class="wha-x">${escT(MF.text())}</p><div class="wha-f"><button class="lk wt" data-mz="b">${ic('back').replace('<path','<path transform="rotate(180 12 12)"')}חזרה</button><button class="go" data-mz="say">${spk}להשמיע</button>${again}</div>`
   :`${s>1?`<div class="wha-t"><button class="go" data-mz="say" aria-label="להשמיע מה שנאמר" title="להשמיע">${spk}</button><ul>${said.map(chip).join('')}${'<li class="no" aria-hidden="true"></li>'.repeat(left)}</ul></div>`:''}<h3 class="wha-q" aria-live="polite"><button data-mz="q" aria-label="${escT(T(o.q))}, להשמיע">${escT(T(o.q))}${spk}</button></h3><div class="wha-c">${o.l.map((c,i)=>`<button data-mc="${i}">${moSy(c.pic)}<span>${escT(T(c.w))}</span></button>`).join('')}</div><div class="wha-f">${s?`<button class="lk wt" data-mz="b">${ic('back').replace('<path','<path transform="rotate(180 12 12)"')}חזרה</button>`:'<i></i>'}${s>1?`<button class="lk wt" data-mz="sk">לדלג${ic('back')}</button>`:'<i></i>'}</div>`;
  if(!MF.fs&&!s)m.querySelector('.wha-f').innerHTML=`<i></i><button class="lk wt" data-mz="f">${ic('full')}מסך מלא</button>`;
  MF.fit();if(still||!dir)return;const E='cubic-bezier(.2,.8,.3,1)';
  m.querySelectorAll('.wha-c>button').forEach((x,i)=>x.animate([{opacity:0,transform:`translateX(${dir*-26}px)`},{opacity:1,transform:'none'}],{duration:320,delay:60+i*24,easing:E,fill:'backwards'}));m.querySelector('.wha-q')?.animate([{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none'}],{duration:300,easing:SP});m.querySelector('.wha-x')?.animate([{opacity:0},{opacity:1}],{duration:400,delay:180,fill:'backwards'});
  const l=m.querySelectorAll('[data-mt]'),z=dir>0&&from&&l[l.length-1];if(z&&said.length){const b=z.getBoundingClientRect();z.animate([{transform:`translate(${(from.left+from.width/2-b.left-b.width/2)/AZ}px,${(from.top+from.height/2-b.top-b.height/2)/AZ}px) scale(${Math.min(2.4,from.height/b.height)})`},{transform:'none'}],{duration:460,easing:E})}},
 /* on the whole screen: from here, or straight from one situation */
 full(m){if(m)MF.p={g:MOG.find(g=>g.id==m.g),m,a:[]};const[h,fd]=SITEOF().playM(),d=document.createElement('div');d.className='wha whas';h.append(d);MF.fs=1;MF.hosts=[MF.hosts[0],d];MF.w(d);
  stB={flow:1,w:[],n:'מה קרה?'};fd.innerHTML=`<button data-bo="open" aria-haspopup="dialog" aria-expanded="false" aria-label="אפשרויות" title="אפשרויות">${ic('mset')}<span>אפשרויות</span></button>`;
  h._re=()=>{MF.draw();if(BO.lang!='he')trLoad().then(()=>MF.fs&&MF.draw())};h._re();d.querySelector('button').focus({preventScroll:true});
  document.getElementById('fs').addEventListener('close',()=>{MF.fs=0;MF.hosts.length=1;MF.hush();d.remove();MF.draw()},{once:true});if(m)MF.say([{w:m.n,s:m.s},...MF.ask()])},
 w(h){new ResizeObserver(MF.fit).observe(h);h.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,key=!e.detail;
   if(d.mc!=null)MF.pick(+d.mc,b.querySelector('.sy').getBoundingClientRect());else if(d.mt!=null)MF.to(+d.mt);
   else if(d.mz=='b')MF.back();else if(d.mz=='sk')MF.skip();else if(d.mz=='0')MF.zero();else if(d.mz=='f')MF.full();
   else if(d.mz=='q')MF.say(MF.ask());else if(d.mz=='say')MF.say(MF.said().filter(c=>!c.mute));
   if(key&&!b.isConnected)MF.host().querySelector('.wha-c button,.wha-f .go')?.focus({preventScroll:true})})}};

/* ---------- the page ---------- */
const MOV={at:0,g:'',q:'',all:0,to(){},find(){},rest(){},full:m=>MF.full(m)};
function startMoments(){const $=q=>document.querySelector(q),B=$('#boards'),sw=[...B.querySelectorAll('[data-mv]')],tb=[...B.querySelectorAll('[data-mg]')],G=$('#mog'),Q=$('#bq'),N=12;MF.hosts=[$('#mfl')];MF.w($('#mfl'));
 const list=()=>{const q=clean(MOV.q).split(/\s+/).filter(Boolean);return MOM.filter(m=>(q.length||!MOV.g||m.g==MOV.g)&&q.every(x=>(' '+m.find).includes(' '+x)||x.length>2&&m.find.includes(x))).map(m=>{const w=BBY['m-'+m.id],n=q.length?w.w.findIndex(y=>q.every(x=>clean(y).includes(x))):-1;return[w,n>0?[n,0,n==1?2:1]:null]})};
 const draw=(mv=1)=>{const l=list(),all=MOV.all||MOV.g||MOV.q?l:l.slice(0,N);drop(G);G.innerHTML=all.map(bcard).join('')||'<li class="none">לא מצאנו מצב כזה<br><button class="go" data-moa>לכל המצבים</button></li>';[...G.children].forEach(watch);tb.forEach(b=>{const on=b.dataset.mg==(MOV.q?'':MOV.g);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});$('#moh').textContent=MOV.q?'מה מצאנו':MOV.g?MOG.find(g=>g.id==MOV.g).n:'כל המצבים';$('#mon').textContent=l.length==1?'מצב אחד':`${l.length} מצבים`;$('#bqx').hidden=!MOV.q;$('#mom').hidden=all.length>=l.length;$('#moless').hidden=!(MOV.all&&!MOV.g&&!MOV.q);
  if(mv&&!mstill())[...G.children].slice(0,12).forEach((e,n)=>e.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:380,delay:n%4*40,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'}))};
 const keys=(l,k)=>l.forEach(b=>b.addEventListener('keydown',e=>{const d={ArrowLeft:1,ArrowRight:-1}[e.key];if(!d)return;e.preventDefault();const n=l[(l.indexOf(b)+d+l.length)%l.length];n.focus();n.click()}));keys(sw);keys(tb);
 const set=(i,mv=1)=>{const was=MOV.at;MOV.at=i;sw.forEach((b,j)=>{b.setAttribute('aria-selected',j==i);b.tabIndex=j==i?0:-1});[0,1,2].forEach(j=>$('#bv'+j).hidden=j!=i);$('#bvh').innerHTML=i?`מה ${pill('קרה?')}`:`מה רוצים ${pill('להגיד?')}`;$('#rb').classList.toggle('mv1',i==1);Q.placeholder=i?'מצב או מילה':'לוח או מילה';Q.setAttribute('aria-label',i?'חיפוש מצב או מילה':'חיפוש לוח או מילה');
  if(was==1&&i!=1)MF.hush();if(i==1){MF.draw();if(mv)setTimeout(MF.see,30)}if(i==2)draw(mv);if(mv&&was!=i&&!mstill())$('#bv'+i).animate([{opacity:0},{opacity:1}],{duration:240})};
 /* what was searched in one display is not carried to another one */
 const clear=()=>{if(Q.value)Q.value='';$('#bqx').hidden=true;MOV.q='';if(bst.q)MOV.b0()};
 MOV.to=(i,mv)=>{if(MOV.at==i)return;if(mv)store2(i);set(i,mv)};const store2=i=>{try{localStorage.setItem('gs-bview',i)}catch{}};
 sw.forEach((b,i)=>b.onclick=()=>{if(MOV.at==i)return;clear();MOV.to(i,1)});
 MOV.find=v=>{MOV.q=v;flow($('#bv2'),()=>draw())};MOV.rest=()=>{MOV.q=MOV.g='';MOV.all=0;MF.zero(0);if(MOV.at==2)Q.value='',draw(0)};
 tb.forEach(b=>b.onclick=()=>{if(b.dataset.mg==MOV.g&&!MOV.q)return;Q.value='';MOV.q='';MOV.g=b.dataset.mg;flow($('#bv2'),()=>draw());const s=b.closest('.tps');if(s.scrollWidth>s.clientWidth)b.parentNode.scrollIntoView({behavior:mstill()?'auto':'smooth',block:'nearest',inline:'center'})});
 $('#mom').onclick=()=>{MOV.all=1;const n=G.children.length;flow($('#bv2'),()=>draw(0));G.children[n]?.querySelector('button').focus({preventScroll:true})};$('#moless').onclick=()=>fold(G,N,$('#moh').parentNode,()=>{MOV.all=0;draw(0);$('#mom').focus({preventScroll:true})});
 G.addEventListener('click',e=>{if(e.target.closest('[data-moa]')){Q.value='';MOV.q=MOV.g='';draw()}});
 let v=0;try{v=+localStorage.getItem('gs-bview')||0}catch{}set(v>0&&v<3?v:0,0)}
