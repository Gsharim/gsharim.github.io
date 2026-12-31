/* ---------- "לאחרונה": what was opened lately in games, presentations and boards, also ready things and things of the community that nobody saved (the owner, Dec 31 2026).
   Only on this device (gs-last), newest first, and never more than LASTN of each kind. What is kept is only where to find it: w = my / rdy (ready) / com (community), i = its id.
   A board of a pupil is kept without the name: s = hashOf(whose it is). What was deleted is not shown. The list leaves with its teacher (DRK in live.js) ---------- */
const LASTN=8,LASTR=4;
const lastB=(k,h)=>`<div class="mine" id="la-${k}" hidden><div class="hd"><h2>${h}</h2><button class="lk" hidden>לכולם${ic('back')}</button></div><ul class="g4"></ul></div>`;
const LAST={all:{},asked:new Set,
 get(){let o={};try{o=JSON.parse(localStorage.getItem('gs-last'))||{}}catch{}for(const k of['game','deck','board'])o[k]=Array.isArray(o[k])?o[k].filter(x=>x&&typeof x.i=='string'&&/^(my|rdy|com)$/.test(x.w)):[];return o},
 put(o){try{localStorage.setItem('gs-last',JSON.stringify(o))}catch{}},
 id:x=>[x.w,x.i,x.s??''].join('|'),
 cut(l){const h=new Set;return l.filter(x=>!h.has(LAST.id(x))&&h.add(LAST.id(x))).slice(0,LASTN)},
 add(k,w,i,s){if(!i)return;const o=LAST.get();o[k]=LAST.cut([{w,i:String(i),...(s!=null?{s}:{})},...o[k]]);LAST.put(o)},
 /* another list of the same teacher comes after what was opened here */
 mix(v){const o=LAST.get();for(const k in o)o[k]=LAST.cut([...o[k],...(Array.isArray(v?.[k])?v[k]:[])]);LAST.put(o)},
 game(w){const id=w.game?.id;if(w.tpl)TBY[w.tpl]&&LAST.add('game','rdy',w.tpl);else if(MYG[id])LAST.add('game','my',id)},
 deck(d){const m=d.m||MYD.find(m=>m.sl&&m.sl==d.sl);if(m)LAST.add('deck','my',m.id);else if(d.t||DECKS[d.d])LAST.add('deck','rdy',d.t||DECKS[d.d].id)},
 board(b){if(BORG[b.id])LAST.add('board','rdy',b.id);else if(!b.com)LAST.add('board','my',b.cid,hashOf(b.sc))},
 com(c){if(!(c.k=='game'&&MYG[c.id]))LAST.add(c.k,'com',c.id)},
 /* the card of one of them, or nothing when it is not here any more */
 card(k,x){
  if(x.w=='com'){const c=COM.find(c=>c.id==x.i&&c.k==k);return c?`<li><button class="card" data-com="${escC(c.id)}">${cpic(c)}<b>${escC(c.n)}</b></button></li>`:''}
  if(k=='game'){if(x.w=='rdy')return TBY[x.i]?tcard(TBY[x.i]):'';return MYG[x.i]&&GO.includes(x.i)?`<li><button class="card" data-play="" data-my1="${escW(x.i)}">${gworld(gameOf(x.i))}<b>${escW(MYG[x.i].title)}</b></button></li>`:''}
  if(k=='deck'){if(x.w=='rdy'){const d=dkBy(x.i);return d?dcard(d):''}const m=MYD.find(m=>m.id==x.i);return m?`<li class="myl"><button class="card" data-lad="${escW(m.id)}">${mworld(m)}<b>${escW(m.n)}</b></button>${m.ls?'<i class="ln-bg">שיעור</i>':''}</li>`:''}
  const b=x.w=='rdy'?BORG[x.i]&&BBY[x.i]:Object.values(BBY).find(b=>!b.com&&b.cid==x.i&&hashOf(b.sc)==x.s);if(!b||b.off)return'';const o=b.sc!='general'&&KIDS.find(o=>o.key==b.sc);return`<li><button class="card" data-board="${b.id}">${bworld(b)}<b>${b.n}</b>${o?`<small>${o.n}</small>`:''}</button></li>`},
 draw(k){const sec=document.getElementById('la-'+k);if(!sec)return;const l=LAST.get()[k],h=l.map(x=>LAST.card(k,x)).filter(Boolean),t=h.slice(0,LAST.all[k]?LASTN:LASTR).join(''),ul=sec.lastChild,b=sec.querySelector('.lk');
  if(k=='deck')PV.make(l.map(x=>x.w=='my'?MYD.find(m=>m.id==x.i):x.w=='com'?COM.find(c=>c.id==x.i)?.m:0).filter(m=>m?.sl),4);
  b.hidden=h.length<=LASTR;b.firstChild.textContent=LAST.all[k]?'פחות':k=='deck'?'לכולן':'לכולם';if(ul._h==t)return;ul._h=t;
  /* a row that appears or grows above what is on the screen does not move it */
  const box=sec.parentNode,a=box.offsetHeight,y=scrollY,up=box.offsetParent&&ul.getBoundingClientRect().top<0;drop(ul);ul.innerHTML=t;sec.hidden=!h.length;if(up&&box.offsetHeight!=a)scrollTo({top:y+box.offsetHeight-a,behavior:'instant'});watch(ul)},
 /* things of the community are asked for one by one, and only when their page is open */
 async page(to){const k={games:'game',slides:'deck',boards:'board'}[to];if(!k)return;const l=LAST.get()[k].filter(x=>x.w=='com'&&!COM.some(c=>c.id==x.i)&&!LAST.asked.has(x.i));if(!l.length)return;for(const x of l)LAST.asked.add(x.i);await Promise.all(l.map(x=>RC.commOne(x.i).catch(()=>LAST.asked.delete(x.i))));comFill();LAST.draw(k)}};
function startLast(){for(const k of['game','deck','board']){const sec=document.getElementById('la-'+k),ul=sec.lastChild;sec.querySelector('.lk').onclick=()=>{LAST.all[k]=!LAST.all[k];flow(ul,()=>LAST.draw(k))};
  ul.addEventListener('click',e=>{const t=e.target.closest('[data-tpl]'),d=e.target.closest('[data-lad]');if(t)openT(t.dataset.tpl);if(d){const m=MYD.find(m=>m.id==d.dataset.lad);m&&openMy(m)}});LAST.draw(k)}
 /* the order changes only after the game, the presentation or the board is closed */
 document.getElementById('fs').addEventListener('close',()=>{for(const k of['game','deck','board'])LAST.draw(k)})}
