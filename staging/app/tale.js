/* a social story knows who the child is: name, boy or girl, photo. The words are in m/tales.js. Here: one small form (html), what it changes, and what may leave this computer.
   The child stands in the look of the presentation (st.tale = {id,n,g,p}), so the story can be told again by another child, also after it was changed by hand */
const TL={
 url:u=>PIC[u],of:m=>m?.st?.tale&&TALE.is(m.st.tale.id)?m.st.tale:null,
 /* the list of the stories: ours, and the older presentations that tell one */
 more:[10,39,40,32],in:(d,g)=>d.g==g||g=='tale'&&TL.more.includes(d.id),
 /* the stories of one place (TALE.AR), or all of them, ours first */
 list:(l,a)=>a?l.filter(d=>TALE.is(d.id)&&TALE.at(d.id,a)):[...l].sort((x,y)=>TALE.is(y.id)-TALE.is(x.id)),
 slides:(id,k)=>ROAD.slides(TALE.make(id,k),TL.url),
 deck(id,k){k=TALE.kid(k);return{n:TALE.full(id,k),th:DD.RD[id].th,st:{tale:{id,...k}},sl:TL.slides(id,k).map(x=>({...x,id:sid()}))}},
 /* from here on this name is read only by the voice of this device, and is closed in what goes to the account */
 hide(n){if(n&&n.length>1)RC.hideName(n)},
 /* m: a presentation with a story. base: how it was when the writing began, so half a name that is being typed never touches the words of the teacher */
 base:m=>({n:m.n,sl:cp(m.sl),k:TALE.kid(m.st.tale)}),
 tell(m,b,k){const id=m.st.tale.id;k=TALE.kid(k);m.st={...m.st,tale:{id,...k}};m.sl=TALE.retell(b.sl,id,b.k,k,TL.url);m.n=b.n==TALE.full(id,b.k)?TALE.full(id,k):TALE.swapName(b.n,b.k.n,k.n);return m},
 /* for the community: the same story without the name and the photo */
 pub(m){const t=TL.of(m);if(!t)return m;const none={n:'',g:t.g,p:''},who=t.g=='g'?'הילדה':'הילד',x=TL.tell({...m,sl:cp(m.sl)},TL.base(m),none);x.st.tale={id:t.id,g:t.g};if(t.n){x.sl=eachStr(x.sl,s=>TALE.swapName(s,t.n,who));x.n=TALE.swapName(x.n.replace(': הסיפור של '+t.n,''),t.n,who)}if(t.p)x.sl=eachStr(x.sl,s=>s==t.p?TL.url('tale-me-'+t.g):s);return x},
 /* a pupil who already has a story: a boy or a girl as in that story */
 guess(n){return MYD.map(TL.of).find(t=>t&&t.n==n)?.g},
 face:k=>k.p?`<img src="${escW(k.p.replace(/#c=.*$/,''))}" alt="">`:`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.500A1.500 1.500 0 0 1 5.500 7H8l1.500-2h5L16 7h2.500A1.500 1.500 0 0 1 20 8.500v9a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 17.500ZM12 9.500a3.300 3.300 0 1 0 0 6.600 3.300 3.300 0 0 0 0-6.600Z"/></svg>`,
 html:(k,big)=>`<div class="kw${big?' kw-b':''}${big==2?' kw-r':''}" role="group" aria-label="של מי הסיפור?"><span class="kw-f"><button class="kw-p${k.p?' on':''}" data-tw="p" aria-label="${k.p?'להחליף את התמונה של הילד':'להוסיף תמונה של הילד'}" title="${k.p?'להחליף תמונה':'תמונה של הילד'}">${TL.face(k)}</button>${k.p?`<button class="kw-x" data-tw="x" aria-label="להסיר את התמונה" title="להסיר את התמונה">${cross}</button>`:''}</span><label class="kw-n">${big?'<span>איך קוראים לילד או לילדה?</span>':''}<input class="wz-in" data-tw="n" maxlength="24" value="${escW(k.n)}" placeholder="השם של הילד או הילדה" aria-label="השם של הילד או הילדה" autocomplete="off" enterkeyhint="done"></label><span class="kw-g" role="group" aria-label="בן או בת">${[['b','בן'],['g','בת']].map(([v,t])=>`<button class="wz-o" data-tw="g" data-v="${v}" aria-pressed="${k.g==v}">${t}</button>`).join('')}</span>${KIDS.length?`<button class="wz-o kw-k" data-tw="k" aria-haspopup="menu"><img src="${facePic(KIDS[0])}" alt=""><span>מהתלמידים שלי</span></button>`:''}</div>${big==1||big===true?'<p class="dw-f">השם והתמונה נשארים אצלכם. אפשר גם בלי.</p>':''}`,
 /* root: where the form is. deck() the presentation it belongs to, after(typing) what to do when it changed */
 on(root,deck,after){let mn=null,base=null;const get=()=>TALE.kid(deck().st.tale),set=(k,typing)=>{if(!typing||!base)base=TL.base(deck());TL.tell(deck(),base,k);after(typing)};const shut=()=>{mn?.remove();mn=null},paint=()=>{const w=root.querySelector('.kw');if(!w)return;const a=document.activeElement,f=w.contains(a)&&a.dataset.tw,v=a.dataset?.v,t=document.createElement('div');t.innerHTML=TL.html(get(),w.classList.contains('kw-r')?2:w.classList.contains('kw-b'));w.replaceWith(t.firstElementChild);if(f)(root.querySelector(`.kw [data-tw="${f}"]${v?`[data-v="${v}"]`:''}`)||root.querySelector('.kw [data-tw=p]')).focus({preventScroll:true})},put=o=>{set(TALE.kid({...get(),...o}));paint()};
  root.addEventListener('focusin',e=>{if(e.target.dataset?.tw=='n')base=TL.base(deck())});
  root.addEventListener('input',e=>{if(e.target.dataset.tw=='n')set(TALE.kid({...get(),n:e.target.value}),1)});
  root.addEventListener('change',e=>{if(e.target.dataset.tw=='n')TL.hide(get().n)});
  root.addEventListener('keydown',e=>{if(mn&&e.key=='Escape'){e.preventDefault();e.stopPropagation();shut();return root.querySelector('.kw-k')?.focus()}if(mn?.contains(e.target)&&/^Arrow(Up|Down)$/.test(e.key)){e.preventDefault();const l=[...mn.children];l[(l.indexOf(e.target)+(e.key=='ArrowDown'?1:-1)+l.length)%l.length].focus();return}if(e.target.dataset.tw=='n'&&e.key=='Enter'){e.preventDefault();e.stopPropagation();e.target.blur()}if(e.target.dataset.tw=='n'&&/^Arrow/.test(e.key))e.stopPropagation()},true);
  root.addEventListener('click',e=>{const s=e.target.closest('[data-tk]');if(s){const o=KIDS[s.dataset.tk],g=TL.guess(o.n);shut();TL.hide(o.n);put({n:o.n,p:o.photo||'',...(g?{g}:{})});return root.querySelector('.kw-k')?.focus()}
   const b=e.target.closest('[data-tw]'),z=b?.dataset.tw,was=mn;shut();if(z=='g')return put({g:b.dataset.v});if(z=='x')return put({p:''});
   if(z=='p')return WZU.pickOne('התמונה של הילד',get().p?{img:get().p}:null,o=>{const p=o.img?picU(o):'';if(p||!o.emoji)put({p});else SITEOF().say('כאן צריך תמונה, לא אימוג׳י')});
   if(z=='k'&&!was){mn=document.createElement('div');mn.className='mnu kw-m';mn.setAttribute('role','menu');mn.setAttribute('aria-label','מהתלמידים שלי');mn.innerHTML=KIDS.slice(0,60).map((o,i)=>`<button role="menuitem" data-tk="${i}"><img src="${facePic(o)}" alt="">${escW(o.n)}</button>`).join('');b.parentNode.append(mn);const r=b.getBoundingClientRect(),h=mn.getBoundingClientRect().height,d=(b.closest('.wz-bd')||b.closest('dialog')).getBoundingClientRect();if(r.bottom+h+16>d.bottom&&r.top-d.top>h)mn.classList.add('kw-u');mn.firstChild.focus({preventScroll:true})}})}
};
