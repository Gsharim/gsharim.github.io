const NAME={memory:"זיכרון",shop:"יוצאים לקניות",balloon:"בלונים",puzzle:"פאזל",wheel:"גלגל מזל",spell:"בניית מילה",draw:"ציור",run:"רצים וקופצים",sort:"מיון לקבוצות",snakes:"סולמות ונחשים",match:"התאמה",touch:"נוגעים ורואים",clock:"מה השעה?",shadow:"מה הצל?",order:"סידור לפי סדר",plate:"צלחת בריאה",listen:"מה שמעת?",find:"מצאו את",math:"תרגילי חשבון",vanish:"מה נעלם?",spot:"מוצאים בתמונה",count:"ספירה",whatif:"מה יקרה אם?",meal:"בונים ארוחה",tf:"נכון או לא נכון",pattern:"מה חסר בדוגמה?",money:"קניות בשקלים",odd:"מה לא שייך?",quiz:"בחירה והשלמה",more:"איפה יש יותר?",flash:"כרטיסיות לימוד"};
const CAT=[['מילים ושפה',['spell','match','flash','quiz','listen','tf']],['זיכרון וחשיבה',['memory','vanish','shadow','find','spot','odd']],['חשבון וסדר',['count','math','more','pattern','order','sort']],['כישורי חיים',['shop','money','clock','plate','meal','whatif']],['כיף ותנועה',['run','wheel','balloon','snakes','draw','puzzle','touch']]];
const I={lesson:'M5 18.500c4 0 3-6 7-6s3-6 7-6M5 17a1.500 1.500 0 1 0 .01 0ZM19 5a1.500 1.500 0 1 0 .01 0Z',plus:'M12 5v14M5 12h14',tpl:'M4 4h7v7H4ZM13 4h7v7h-7ZM4 13h7v7H4ZM13 13h7v7h-7Z',back:'M19 12H5m6-6-6 6 6 6',home:'M4 10.500 12 4l8 6.500V20h-5.500v-6h-5v6H4Z',menu:'M4 7h16M4 12h16M4 17h16',bell:'M6 17v-6a6 6 0 0 1 12 0v6l1.500 1.500h-15ZM10 21h4'};
const ic=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`,pill=t=>`<span class="pill">${t}</span>`;

/* a page that is left goes back to its first look: every area puts here what clears its topic, search and filters. Called after the page is out of sight */
const REST={};
/* a list whose length changes: its height glides, so the page never jumps. Only what is on the screen is animated */
const flow=(el,change)=>{const a=el.offsetHeight,sy=scrollY,top=el.getBoundingClientRect().top;change();if(el._fl){el._fl.cancel();el._fl=null;el.style.overflowY=''}const b=el.offsetHeight;
 if(Math.abs(a-b)<3||!el.animate||matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('ax-still'))return;
 const seen=innerHeight-top,from=b<a?Math.max(b,Math.min(a,seen+20)):a,to=b>a?Math.min(b,Math.max(a,seen+20)):b;if(Math.abs(from-to)<3)return;
 el.style.overflowY='clip';const f=el._fl=el.animate([{height:from+'px'},{height:to+'px'}],{duration:Math.min(620,360+Math.abs(from-to)*.45),easing:'cubic-bezier(.45,.05,.2,1)'});
 if(Math.abs(scrollY-sy)>1)scrollTo({top:sy,behavior:'instant'});
 f.onfinish=()=>{el.style.overflowY='';if(el._fl==f)el._fl=null}};

/* a long list: the first 24 cards are whole, and each of the others gets its picture only when the scroll comes near it. card(x,w): w stands instead of the picture */
const SN0='<span class="sn sn0"></span>',lzo=new IntersectionObserver(es=>{for(const{isIntersecting:on,target:l}of es)if(on&&l._w){lzo.unobserve(l);const s=l.querySelector('.sn0');if(s)s.outerHTML=l._w();l._w=null;watch(l)}},{rootMargin:'1500px 0px'});
const fillG=(g,l,card,world,none)=>{const W=none==null&&l.length>60?0:24,/* a big part that joins below is far from the eyes: none of it is whole */from=none==null?g.children.length:0,h=l.map((x,i)=>card(x,i<W?'':SN0)).join('');if(none==null)g.insertAdjacentHTML('beforeend',h);else g.innerHTML=h||none;const f=[...g.children].slice(from);if(l.length)f.slice(-l.length).forEach((e,i)=>{if(i<W)watch(e);else{e._w=()=>world(l[i]);lzo.observe(e)}});return f};
/* new cards rise into place. The row that was already half seen only clears up */
const rise=(f,g)=>{if(mstill())return;const seen=g?getComputedStyle(g).gridTemplateColumns.split(' ').length:0;f.slice(0,12).forEach((e,n)=>e.animate(n<seen?[{opacity:.5},{opacity:1}]:[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:380,delay:n<seen?0:n%4*40,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'}))};
/* while there is more to show: the top of the next row, fading away under the button. It is only a look, and a press on it is a press on the button */
const peek=(g,l,card,btn)=>{let p=g._pk;if(!l.length){p?.remove();g._pk=null;return}if(!p){p=g._pk=document.createElement('ul');p.className=(g.classList.contains('g4')?'g4':'tg')+' pkr';p.setAttribute('aria-hidden','true');p.onclick=()=>btn.click();g.after(p)}const h=l.slice(0,4).map(x=>card(x)).join('').replace(/<(\/?)button/g,'<$1span');if(p._h!=h)p.innerHTML=p._h=h};
/* "show less": first glides back to the head of the list, and only then the extra rows fade away */
const lessB=id=>`<button class="go wt ls0" id="${id}" hidden><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>להציג פחות</button>`;
const fold=(g,n,head,done)=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('ax-still'),far=head.getBoundingClientRect().top<80;
 if(far)head.scrollIntoView({behavior:still?'instant':'smooth',block:'start'});let ok;const end=()=>{if(ok)return;ok=1;removeEventListener('scrollend',end);const x=[...g.children].slice(n);x.forEach(e=>{e.style.pointerEvents='none';if(!still)e.animate([{opacity:1},{opacity:0}],{duration:180,fill:'forwards'})});setTimeout(()=>flow(g.parentNode,()=>{x.forEach(e=>{drop(e);e.remove()});done()}),still?0:170)};
 if(far&&!still){addEventListener('scrollend',end);setTimeout(end,1400)}else end()};
/* After a live frame leaves the page, Chrome sometimes keeps an old map of where the buttons are, and presses fall through. A tiny invisible repaint renews it. */
new MutationObserver(l=>{if(!l.some(m=>[...m.removedNodes].some(n=>n.nodeType==1&&(n.tagName=='IFRAME'||n.querySelector('iframe')))))return;
 for(const t of [120,460,950])setTimeout(()=>{const a=[...document.querySelectorAll('main:not([hidden])>*,main:not([hidden])>*>*')];a.forEach(e=>e.style.outline='1px solid #0000');setTimeout(()=>a.forEach(e=>e.style.outline=''),50)},t)}).observe(document.documentElement,{childList:true,subtree:true});

/* The same place drawn again: what did not change stays exactly where it is, so nothing flashes, a mark glides and a switch slides */
const MRUN=['sgm','edg','ml','mr','wz-t','wz-m'],mkey=n=>n.nodeType!=1?'#':[n.tagName,n.classList[0]&&!MRUN.includes(n.classList[0])?n.classList[0]:'',n.id,n.dataset.id,n.dataset.z,n.dataset.y,n.dataset.k,n.dataset.v,n.tagName=='LI'&&n.firstElementChild?(n.firstElementChild.dataset.v??n.firstElementChild.dataset.id):''].join('|'),mraw=n=>n.outerHTML.replace(/ id="[^"]*"/g,'').replace(/#[\w-]+/g,'');
const mgone=n=>{if(n.nodeType==1){const x=document.createElement('div');n.replaceWith(x);x.append(n);drop(x);x.remove()}else n.remove()};
const mnode=(o,n)=>{if(o.nodeType!=1){if(o.data!=n.data)o.data=n.data;return o}
 if(o.matches('.sn,svg')){if(mraw(o)==mraw(n))return o;o.after(n);mgone(o);return n}
 for(const a of[...n.attributes])if(a.name=='class'){const c=[a.value,...MRUN.filter(x=>o.classList.contains(x)&&!n.classList.contains(x))].join(' ').trim();if(o.className!=c)o.className=c}else if(o.getAttribute(a.name)!=a.value&&!(a.name=='style'&&o._u))o.setAttribute(a.name,a.value);
 for(const a of[...o.attributes])if(!n.hasAttribute(a.name)&&!(a.name=='style'&&(o._u||o._sg))&&!(a.name=='open'&&o.tagName=='DETAILS')){if(a.name=='class'){const k=MRUN.filter(x=>o.classList.contains(x));if(k.length){o.className=k.join(' ');continue}}o.removeAttribute(a.name)}
 if(o.tagName=='INPUT'){const v=n.getAttribute('value')??'';if(o.type!='file'&&o.value!=v)o.value=v;return o}
 if(o.matches('.wz-ga')){if(o.value!=n.value)o.value=n.value;return o}
 mkids(o,n);return o};
const mkids=(o,n)=>{let c=[...o.childNodes].filter(x=>!x._own);const nw=[...n.childNodes],nk=nw.map(mkey);nw.forEach((x,i)=>{const k=nk[i];if(c[0]&&mkey(c[0])==k)return mnode(c.shift(),x);const j=c.findIndex(q=>mkey(q)==k);
  if(j<0){c[0]?o.insertBefore(x,c[0]):o.append(x);if(x.nodeType==1&&x.animate&&!mstill()&&!/^(I|U|SVG|SPAN|B)$/i.test(x.tagName))x.animate([{opacity:0},{opacity:1}],{duration:200,easing:'ease-out'});return}
  if(nk.indexOf(mkey(c[0]),i+1)<0)c.splice(0,j).forEach(mgone);else{const m=c.splice(j,1)[0];o.insertBefore(m,c[0]);return mnode(m,x)}mnode(c.shift(),x)});c.forEach(mgone)};
const mstill=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('ax-still');
const morph=(el,h)=>{const t=document.createElement(el.tagName);t.innerHTML=h;mkids(el,t)};
/* after another tab was chosen, only what is under the tabs comes in, from the side one went to */
const under=(tb,dir,one)=>{if(mstill()||!tb)return;tb=tb.closest('.rwx')||tb;for(let n=tb.nextElementSibling,k=0;n&&!(one&&k++);n=n.nextElementSibling)n.animate([{opacity:0,transform:`translateX(${-dir*16}px)`},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.2,.8,.3,1)'})};
/* one mark for every row of tabs. It knows where it stood, and glides from there */
const SGQ='.pf-n,.pf-sg,.wz-sg,.ge-pg[aria-label]:not(.de-z)',sgPut=(s,jump)=>{const t=s.querySelector(':scope>[aria-selected=true],:scope>[aria-pressed=true],:scope>[aria-current=page]');let i=s._i;if(!i||i.parentNode!=s){i=s.querySelector(':scope>i');if(!i){i=document.createElement('i');i._own=1;s.prepend(i)}i.className='sgm';i._sg=1;s._i=i;jump=1}if(!t){i.style.opacity=0;return}
 const v=[t.offsetLeft,t.offsetTop,t.offsetWidth,t.offsetHeight].join();if(i._v==v)return;if(!t.offsetWidth)return;if(!i._v)jump=1;i._v=v;if(jump||mstill())i.style.transition='none';Object.assign(i.style,{opacity:1,width:t.offsetWidth+'px',height:t.offsetHeight+'px',transform:`translate(${t.offsetLeft}px,${t.offsetTop}px)`});if(jump||mstill()){i.offsetWidth;i.style.transition=''}};
const sgR=new ResizeObserver(l=>l.forEach(e=>sgPut(e.target,1))),sgN=s=>{if(s._sgo)return sgPut(s);s._sgo=1;sgR.observe(s);sgPut(s,1)};
new MutationObserver(l=>{const S=new Set;for(const m of l){if(m.type=='attributes'){const p=m.target.parentNode;if(p&&p.matches&&p.matches(SGQ))S.add(p)}else for(const n of m.addedNodes)if(n.nodeType==1){if(n.matches(SGQ))S.add(n);else if(n.parentNode?.matches?.(SGQ))S.add(n.parentNode);n.querySelectorAll(SGQ).forEach(x=>S.add(x))}}S.forEach(s=>s.isConnected&&sgN(s))}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected','aria-pressed','aria-current']});

/* "are you sure?": one window for everything that takes away a whole thing. The quiet button is the one in focus, so Enter never deletes */
const sure=(t,x,ok,f,no='ביטול',good=0)=>{const DL=/^(למחוק|להסיר)/.test(ok);let d=document.getElementById('sure');if(!d){d=document.createElement('dialog');d.id='sure';d.setAttribute('role','alertdialog');d.setAttribute('aria-labelledby','suret');d.setAttribute('aria-describedby','surex');document.body.append(d);d.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(e.target==d||b&&b.value=='n')return d.close();if(b){const g=d._f;d.close();g&&g()}});d.addEventListener('cancel',e=>e.stopPropagation());d.addEventListener('close',e=>{e.stopPropagation();d._f=null;const b=d._b;if(b&&b.isConnected&&b.offsetWidth)b.focus({preventScroll:true})})}
 d._b=document.activeElement;d._f=f;d.innerHTML=`<i class="su-i${good?' ok':DL?'':' q'}" aria-hidden="true"><svg class="i" viewBox="0 0 24 24"><path d="${good?'m5 12.500 4.500 4.500L19 7.500':DL?'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10 11v5M14 11v5':'M12 5v9M12 18.500v.5'}"/></svg></i><h2 id="suret">${t}</h2><p id="surex">${x}</p><div class="su-b"><button class="go${good?'':' rd'}" value="y">${ok}</button><button class="go wt" value="n">${no}</button></div>`;d.showModal();d.querySelector('[value=n]').focus({preventScroll:true});};
/* a window that closed is emptied only after it has faded */
const gone=(d,f)=>setTimeout(()=>d.open||f(),mstill()?0:210);
