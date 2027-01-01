/* The language of the whole site: Hebrew, English, Russian, Arabic. The pages are written in Hebrew, and everything that reaches the screen is looked up in one list
   (app/ui-words.json, built into h/ui-<language>.json) and replaced there. So a new text is written in Hebrew as always, and gets a line in the list ({Hebrew: [English, Russian, Arabic]}). TG.miss in the console lists what a screen still lacks.
   TG.l the language, TG.set(l) changes it at once, TG.t(text) the same words for code that draws or speaks, TG.ready a promise.
   A line may hold {} for a name or a number that changes: "עוד {} לוחות". In a translation {1} {2} change their order.
   Never translated: what sits in translate="no", a field that the teacher writes in, and games (only Hebrew, the owner's rule).
   Part of app.js and of h/base.js: the page at home asks the page around it which language it is */
(()=>{const LS=['he','en','ru','ar'],HE=/[\u05d0-\u05ea]/,AT=['aria-label','title','placeholder','alt','aria-description','aria-valuetext','aria-roledescription'],D=document,H=D.documentElement;
let up=null;try{if(parent!=window&&parent.TG)up=parent.TG}catch{}
const KEY='gs-lang',BASE=up?'':'h/',NAMES={he:'עברית',en:'English',ru:'Русский',ar:'العربية'};
let l=up?up.l:null;if(!l)try{l=localStorage.getItem(KEY)}catch{}if(!LS.includes(l))l='he';
const W={},P={},seen=new Map(),miss=new Set(),rec=new WeakMap(),after=[];
const esc=s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&');
const load=k=>k=='he'||W[k]?Promise.resolve():fetch(BASE+'ui-'+k+'.json?v='+(up?up.v:TG.v)).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{P[k]=Object.keys(j).filter(s=>s.includes('{}')).sort((a,b)=>b.replace(/\{\}/g,'').length-a.replace(/\{\}/g,'').length).map(s=>[new RegExp('^'+esc(s).replace(/\{\}/g,'([^]*?)')+'$'),j[s],s.replace(/\{\}/g,' ').split(' ').sort((a,b)=>b.length-a.length)[0],(s.match(/[\u05d0-\u05ea]/g)||[]).length<3]);W[k]=j});
/* inside a sentence a word starts with a small letter, unless it is a name: a word that has a capital in the middle of other sentences */
const NAM={},low=f=>{if(!/^[A-ZА-ЯЁ][a-zа-яё]/.test(f))return f;const S=NAM[l]||(NAM[l]=new Set(Object.values(W[l]).flatMap(v=>v.match(/[a-zа-яё,] [A-ZА-ЯЁ][a-zа-яё']+/g)||[]).map(x=>x.slice(2))));return S.has(/^[^\s,.!?:]+/.exec(f)[0])?f:f[0].toLowerCase()+f.slice(1)};
const one=s=>{const w=W[l],x=Object.hasOwn(w,s)?w[s]:null;if(x!=null)return x;for(const[r,t,k,weak]of P[l]){if(!s.includes(k))continue;const m=r.exec(s);/* a line that is little more than its {} takes only words that it knows */if(m&&!(weak&&m.slice(1).some(v=>HE.test(v)&&find(v.trim())==null))){let n=0;return t.replace(/\{(\d?)\}/g,(_,i,at)=>{const v=m[i?+i:++n]??'',q=v.trim();return q&&HE.test(q)?v.replace(q,()=>{const f=find(q);return f==null?q:at>1&&/[a-zа-яё] $/.test(t.slice(0,at))?low(f):f}):v})}}return null};
const find=s=>{if(/^[\u05d0-\u05ea]$/.test(s))return null;/* one letter is a letter that is taught */if(seen.has(s))return seen.get(s);let r=one(s);if(r==null){/* the same words with a mark at the end */const m=/^([^]*?)([:,.!?…]+)$/.exec(s);if(m&&Object.hasOwn(W[l],m[1]))r=W[l][m[1]]+(l=='ar'?m[2].replace('?','؟').replace(',','،'):m[2])}if(r==null)miss.add(s);seen.set(s,r);return r};
const t=s=>{if(l=='he'||s==null||!W[l]||!HE.test(s))return s;s=String(s);const m=/^(\s*)([^]*?)(\s*)$/.exec(s),r=find(m[2].replace(/\s+/g,' '));return r==null?s:m[1]+r+m[3]};
/* what was Hebrew is kept beside it, so that going back needs no loading */
const put=(o,k,get,set)=>{let R=rec.get(o);const now=get(),c=R?.[k],he=c&&c.out===now?c.he:now;if(!he||!HE.test(he))return;const out=t(he);if(!R)rec.set(o,R={});R[k]={he,out};if(out!==now)set(out)};
const NO='[translate=no],[contenteditable=true],[contenteditable=""],script,style',off=e=>!e||e.closest(NO+',textarea,noscript');
const txt=n=>put(n,'#',()=>n.data,v=>{n.data=v});
/* data-t is words only on the row of the steps, where the style sheet draws them */
const ATW=[...AT,'data-t'],says=(e,a)=>a!='data-t'||e.classList.contains('wz-st');
const att=e=>{for(const a of ATW)if(e.hasAttribute(a)&&says(e,a))put(e,a,()=>e.getAttribute(a),v=>e.setAttribute(a,v))};
/* a title with one word in a sticker (.pill) is one sentence: "מה [חדש] באתר". It is looked up whole, and the three parts go back to their places */
const pillOf=e=>{for(const c of e.children)if(c.classList.contains('pill'))return c},HD=new WeakMap();
const head=e=>{const p=pillOf(e);if(!p||e.closest(NO))return;const side=(from,step,make)=>{let n=from[step];if(!n||n.nodeType!=3){n=D.createTextNode('');make(n)}return n},b=side(p,'previousSibling',n=>p.before(n)),a=side(p,'nextSibling',n=>p.after(n));
 const w=D.createTreeWalker(p,4),m=w.nextNode();if(!m)return;const now=[b.data,m.data,a.data],R=HD.get(e),he=R&&R.out.every((v,i)=>v===now[i])?R.he:now;if(!he.some(v=>HE.test(v)))return;
 let out=he;if(l!='he'){const key=(he[0].trim()+' ['+he[1].trim()+'] '+he[2].trim()).trim(),k=he.map(v=>v.trim()).filter(Boolean).join(' '),own=s=>Object.hasOwn(W[l]||{},s);
  /* the same words are known without a sticker (the name of a kind of slide): the last word gets the sticker */
  const whole=()=>{const y=t(k),q=y!==k&&y.split(' '),z=q&&q.pop();if(z)out=[q.length?q.join(' ')+' ':'',z,''];return !!z};
  if(own(key)||!own(k)||!whole()){const x=t(key),q=x!==key&&/^([^]*?)\[([^]*?)\]([^]*)$/.exec(x);if(q)out=[q[1].trim()?q[1].trim()+' ':'',q[2].trim(),q[3].trim()?' '+q[3].trim():''];else if(!whole()&&he===now)return}}
 HD.set(e,{he,out});[b,m,a].forEach((n,i)=>{if(n.data!==out[i])n.data=out[i]})};
const walk=n=>{if(n.nodeType==3){if(!off(n.parentElement))txt(n);return}if(n.nodeType!=1||n.closest('[translate=no]'))return;if(off(n)){att(n);return}
 att(n);head(n);const w=D.createTreeWalker(n,5,{acceptNode:e=>e.nodeType==1&&e.matches(NO)?2:1});let x;while(x=w.nextNode())if(x.nodeType==3){/* what was typed is never translated */if(!/^(textarea|noscript)$/.test(x.parentNode.localName))txt(x)}else{att(x);head(x)}};
const face=()=>{H.lang=l;H.dir=l=='he'||l=='ar'?'rtl':'ltr'};
let on=false;const mo=new MutationObserver(L=>{for(const m of L){const e=m.target;if(m.type=='characterData'){const q=e.parentElement;if(q)head(q.classList.contains('pill')?q.parentElement||q:q);if(!off(q))txt(e)}else if(m.type=='attributes'){if(says(e,m.attributeName)&&!e.closest('[translate=no]'))put(e,m.attributeName,()=>e.getAttribute(m.attributeName)||'',v=>e.setAttribute(m.attributeName,v))}else{if(e.nodeType==1)head(e);for(const n of m.addedNodes)if(n.isConnected)walk(n)}}});
const watch=()=>{if(on)return;on=true;mo.observe(H,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATW})};
const paint=()=>{seen.clear();face();if(l!='he')watch();if(on)walk(H)};
/* The other languages are longer than the Hebrew that the screens are drawn for. Where a name does not fit its button, it stays on one line inside a soft edge and goes round:
   it waits, slides out, and comes back from the other side. With motion turned off it breaks into lines, a little smaller, instead */
const BOX='button,[role=tab],a,summary,.chip',still=()=>H.classList.contains('ax-still')||matchMedia('(prefers-reduced-motion:reduce)').matches,px=v=>parseFloat(v)||0;
const FADE=16,css=()=>{if(D.getElementById('gs-fit'))return;try{for(const n of['--gsa','--gsb'])CSS.registerProperty({name:n,syntax:'<length>',inherits:false,initialValue:'0px'})}catch{}const e=D.createElement('style');e.id='gs-fit';e.textContent='gs-fit{display:inline-block;min-width:0;flex:0 1 auto;overflow:hidden;white-space:nowrap;vertical-align:bottom;text-align:start;--gsb:'+FADE+'px;--gsd:90deg;-webkit-mask-image:linear-gradient(var(--gsd),transparent,#000 var(--gsa),#000 calc(100% - var(--gsb)),transparent);mask-image:linear-gradient(var(--gsd),transparent,#000 var(--gsa),#000 calc(100% - var(--gsb)),transparent)}gs-fit>gs-in{display:inline-block;min-width:100%;will-change:transform}gs-fit.one,gs-fit.two{-webkit-mask-image:none;mask-image:none;text-align:inherit}gs-fit.two{white-space:normal;max-width:100%}gs-fit.one{overflow:visible}gs-fit.calm{white-space:normal;overflow-wrap:anywhere;text-align:center;font-size:.82em;line-height:1.15;-webkit-mask-image:none;mask-image:none}';D.head.append(e)};
const unfit=()=>{for(const e of D.querySelectorAll('gs-fit'))e.replaceWith(...(e.querySelector('gs-in')||e).childNodes);for(const h of D.querySelectorAll('[data-gsh]')){h.style.fontSize='';delete h.dataset.gsh}};
/* a title is read whole at a glance, so a long one gets smaller letters until it fits its column. Titles of one family (data-fam, or the areas of the home page) stay the same size */
const TIT='h1,h2,h3.sub',titles=()=>{const G=new Map();for(const h of D.querySelectorAll(TIT)){if(h.closest('[translate=no]')||h.clientWidth<61||h.scrollWidth<=h.clientWidth+Math.max(1,px(getComputedStyle(h).fontSize)*.1))continue;/* while it comes in, its parts stand elsewhere */if(h.getAnimations({subtree:true}).some(a=>a.playState=='running'&&a.effect.getComputedTiming().endTime<1e5)){later(900);continue}const f=px(getComputedStyle(h).fontSize),n=Math.max(22,f*.55,Math.floor(f*h.clientWidth/h.scrollWidth*.97));if(n>=f)continue;const k=h.dataset.fam||h;G.set(k,Math.min(G.get(k)||999,n))}
 for(const[k,n]of G)for(const h of typeof k=='string'?D.querySelectorAll(`[data-fam="${k}"]`):[k]){h.style.setProperty('font-size',n+'px','important');h.dataset.gsh=1}};
/* the room there is for the words inside the button: its width without its padding, and without what stands beside them in the same row */
const room=(el,b)=>{let w=b.clientWidth;for(let e=el;e!=b;e=e.parentElement){const p=e.parentElement,c=getComputedStyle(p);w-=px(c.paddingLeft)+px(c.paddingRight);if(/flex/.test(c.display)&&!/column/.test(c.flexDirection))for(const o of p.childNodes){if(o==e)continue;let q=0;if(o.nodeType==1){const s=getComputedStyle(o);if(s.position=='absolute'||s.position=='fixed'||s.display=='none')continue;q=(o.offsetWidth||o.getBoundingClientRect().width)+px(s.marginLeft)+px(s.marginRight)}else if(o.nodeType==3&&o.data.trim()){const r=D.createRange();r.selectNodeContents(o);q=r.getBoundingClientRect().width}else continue;w-=q+px(c.columnGap)}}return Math.floor(w-12)};
/* the words wait, slide until their last letter is read, wait there, and jump back at once. The edge fades only on a side where something is hidden */
const roll=(g,w)=>{const m=g.firstChild,over=Math.ceil(g.scrollWidth-w);if(over<=1){g.style.webkitMaskImage=g.style.maskImage='none';return}const k=getComputedStyle(g).direction=='rtl'?1:-1;if(k>0)g.style.setProperty('--gsd','270deg');const go=over/32*1000,t=1500+go+1600,a=1500/t,b=(1500+go)/t,f=FADE+'px',opt={duration:t,iterations:Infinity},at=(x,s,e)=>({offset:x,'--gsa':s,'--gsb':e});
 m.animate([{offset:0,transform:'none'},{offset:a,transform:'none'},{offset:b,transform:`translateX(${k*over}px)`},{offset:1,transform:`translateX(${k*over}px)`}],opt);
 g.animate([at(0,'0px',f),at(a,'0px',f),at(Math.min(a+300/t,b),f,f),at(Math.max(b-300/t,a),f,f),at(b,f,'0px'),at(1,f,'0px')].sort((x,y)=>x.offset-y.offset),opt)};
const fit=()=>{if(l=='he'||!D.body)return;titles();const calm=still(),jobs=[];
 for(const b of D.querySelectorAll(BOX)){/* what the browser did not draw yet (content-visibility, the picture window) is not measured: measuring would make it lay out thousands of buttons */if(b.checkVisibility&&!b.checkVisibility({contentVisibilityAuto:true}))continue;const r=b.getBoundingClientRect();if(r.width<20||r.bottom<-100||r.top>innerHeight+400||!b.checkVisibility?.())continue;
  const w=D.createTreeWalker(b,4);let n;while(n=w.nextNode()){const p=n.parentElement;if(!n.data.trim()||n.data.trim().length<3||p.closest('gs-fit,[translate=no],[aria-hidden=true],[data-nofit],.vh,svg,textarea,select,[contenteditable]')||p.closest(BOX)!=b)continue;
   const g=D.createRange();g.selectNodeContents(n);const q=g.getBoundingClientRect();if(q.width<2||getComputedStyle(p).position=='absolute'&&p.offsetWidth<3)continue;
   let out=q.left<r.left-1.5||q.right>r.right+1.5;for(let e=p;!out&&e&&e!=D.body;e=e.parentElement){const c=getComputedStyle(e);if(/auto|scroll/.test(c.overflowX))break;if(c.overflowX!='visible'){const k=e.getBoundingClientRect();if(r.left>=k.left-1.5&&r.right<=k.right+1.5)out=q.left<k.left-1.5||q.right>k.right+1.5}}
   if(out)jobs.push([n,b])}}
 if(!jobs.length)return;css();
 for(const[n,b]of jobs){const pw=getComputedStyle(n.parentElement).whiteSpace,g=D.createElement('gs-fit');n.before(g);g.append(n);if(calm){g.className='calm';continue}const w=room(g,b);if(!(w>=14)){g.replaceWith(n);continue}
  const fs=px(getComputedStyle(g).fontSize),less=(z,c)=>{g.className=c;g.style.width='';g.style.fontSize=(fs*z*.985).toFixed(2)+'px'};g.style.width=w+'px';
  /* words that may stand on two lines stay so, and the letters get smaller until the longest word fits. One line that is a little too long gets smaller letters as well. Only what is much too long moves */
  if(pw=='normal'||pw=='pre-wrap'){g.className='two';const z=w/g.scrollWidth;if(z>=1){g.replaceWith(n);continue}if(z>=.66&&fs*z>=11){less(z,'two');continue}g.className=''}
  const z=w/g.scrollWidth;if(z>=1){g.replaceWith(n);continue}if(z>=.68&&fs*z>=11){less(z,'one');continue}
  const m=D.createElement('gs-in');m.append(n);g.append(m);roll(g,w)}};
let ft=0;const later=(ms=250)=>{clearTimeout(ft);ft=setTimeout(()=>requestAnimationFrame(fit),ms)},again=()=>{unfit();later()};
let ww=innerWidth;addEventListener('resize',()=>{/* the address bar of a phone or an iPad comes and goes: that is not a new width */if(innerWidth!=ww){ww=innerWidth;again()}});D.addEventListener('beforetoggle',e=>{if(e.newState=='open'&&l!='he')requestAnimationFrame(fit)},true);D.addEventListener('toggle',()=>later(450),true);D.addEventListener('scroll',()=>later(300),{capture:true,passive:true});D.addEventListener('click',()=>later(600),true);D.addEventListener('transitionend',()=>later(200),true);addEventListener('load',()=>later(600));D.fonts?.ready.then(()=>later(300));
new MutationObserver(()=>{if(l!='he')later()}).observe(H,{subtree:true,childList:true,characterData:true});
const TG=window.TG={get l(){return l},v:'V',L:LS,names:NAMES,t,miss,rtl:()=>l!='en'&&l!='ru',on:f=>after.push(f),
 async set(k){if(!LS.includes(k)||k==l)return true;if(up&&up.l!=k)return up.set(k);try{await load(k)}catch{return false}l=k;if(!up)try{localStorage.setItem(KEY,k)}catch{}unfit();paint();later(500);
  for(const f of D.querySelectorAll('iframe'))try{const g=f.contentWindow.TG;if(g)await g.set(k)}catch{}
  later(60);after.forEach(f=>{try{f(k)}catch(e){console.error(e)}});dispatchEvent(new Event('resize'));return true}};
face();if(l!='he')watch();
TG.ready=load(l).then(()=>{if(l!='he'){paint();later(800)}},()=>{/* the words did not arrive: Hebrew for now, and next time again */l='he';face()});
if(window.BOOT&&!up){const u=BOOT.up;BOOT.up=()=>TG.ready.then(u)}})();
