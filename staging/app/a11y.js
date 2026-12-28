/* accessibility: one set of settings for every page, also inside the frames of the site. The window itself is drawn in shell.js.
   Runs before everything else, so nothing is drawn first in the wrong size or moves before it is asked to rest */
(()=>{const root=document.documentElement,KEY='mk_a11y';
const DEF={size:100,contrast:false,font:false,links:false,motion:false,sounds:true,okSnd:false,voice:true,captions:false,follow:true,endRead:true,bigTargets:false,scan:false,scanMs:2500,scanSpeak:true,words:true};
/* the small board ("לוח זמין") is on for everyone. A device where it was off from before gets it back once (qwv), and whoever switches it off after that keeps it off. The same in a11y.js of the engine */
const S={...DEF};try{const o=JSON.parse(localStorage.getItem(KEY)||'{}')||{};if(!o.qwv){o.qwv=1;o.qw=o.qwFab=o.words=true;localStorage.setItem(KEY,JSON.stringify(o))}for(const k in DEF)if(typeof o[k]==typeof DEF[k])S[k]=o[k];if(typeof o.qw=='boolean')S.words=o.qw}catch{}
let up=null;try{if(parent!==window&&parent.document&&parent.A11y)up=parent.A11y}catch{}
if(up)Object.assign(S,up.S);const apart=!up&&parent!==window&&/\/h\/(index\.html)?$/.test(location.pathname);
/* asking to rest works like the same setting of the device */
const mm=window.matchMedia.bind(window),real=mm('(prefers-reduced-motion:reduce)');
window.matchMedia=q=>/reduced-motion/.test(q)?{get matches(){return S.motion||real.matches},media:q,addEventListener(...a){real.addEventListener(...a)},removeEventListener(...a){real.removeEventListener(...a)}}:mm(q);
/* larger writing is like bringing the screen closer: everything grows, and the page rearranges itself as on a smaller screen */
let near=1;/* the editors ask for a little more room (studio.js) */const seen=new Map;
function media(){const z=up||apart?1:S.size/100*near,walk=l=>{for(const r of l){if(r.media&&r.cssRules&&r.conditionText!==undefined||r instanceof CSSMediaRule){if(!seen.has(r))seen.set(r,r.media.mediaText);let t=seen.get(r);
  if(z!=1)t=t.replace(/((?:min|max)-(?:width|height):\s*)([\d.]+)px/g,(_,a,n)=>a+n*z+'px');
  if(S.motion)t=t.replace(/\(prefers-reduced-motion:\s*reduce\)/g,'(min-width:0px)').replace(/\(prefers-reduced-motion:\s*no-preference\)/g,'(max-width:0px)');
  if(r.media.mediaText!=t)r.media.mediaText=t;walk(r.cssRules)}}};
 for(const s of document.styleSheets)try{walk(s.cssRules)}catch{}}
const subs=[];
function apply(){const c=(n,on)=>root.classList.toggle(n,!!on),z=up||apart?1:S.size/100*near;window.AZ=z;root.style.setProperty('--az',z);
 c('ax-contrast',S.contrast);c('ax-font',S.font);c('ax-links',S.links);c('ax-still',S.motion);c('ax-big',S.bigTargets);c('ax-scan',S.scan&&!up&&!apart);c('no-words',!S.words);media();subs.forEach(f=>f(S))}
const A=window.A11y={S,DEF,on:f=>subs.push(f),media,apply,
 set(o){Object.assign(S,o);try{localStorage.setItem(KEY,JSON.stringify({...JSON.parse(localStorage.getItem(KEY)||'{}'),...S,qw:S.words,qwFab:S.words,qwv:1}))}catch{}apply();if('size' in o)dispatchEvent(new Event('resize'))},
 near(k){if(k==near||up||apart)return;near=k;apply()},
 caption(t){if(up)return up.caption(t);if(!S.captions||!t)return;A.show(t)},
 /* the word, large, in the middle of the top: for captions, and for a word that was pressed while the voice is off */
 show(t){if(up)return up.show(t);let e=document.getElementById('cap');if(!e){e=document.createElement('div');e.id='cap';e.popover='manual';e.setAttribute('aria-hidden','true')}const d=[...document.querySelectorAll('dialog[open]')].pop()||document.body;if(e.parentNode!=d)d.append(e);e.textContent=t;if(e.matches(':popover-open'))e.hidePopover();e.showPopover();clearTimeout(A.t);A.t=setTimeout(()=>e.isConnected&&e.matches(':popover-open')&&e.hidePopover(),Math.max(2600,t.length*90))}};
/* measures inside a page that was made larger are in its own units */
const box=Element.prototype.getBoundingClientRect;
Element.prototype.box=function(){const r=box.call(this),z=window.AZ||1;return z==1?r:new DOMRect(r.x/z,r.y/z,r.width/z,r.height/z)};
Object.defineProperty(MouseEvent.prototype,'cx',{get(){return this.clientX/(window.AZ||1)}});Object.defineProperty(MouseEvent.prototype,'cy',{get(){return this.clientY/(window.AZ||1)}});
apply();document.addEventListener('DOMContentLoaded',media);addEventListener('load',media);
if(up){up.on(()=>{const was=S.motion;Object.assign(S,up.S);apply();if(was!=S.motion){try{sessionStorage.setItem('hy',scrollY)}catch{}location.reload()}})}
addEventListener('storage',e=>{if(up||e.key!=KEY)return;try{Object.assign(S,JSON.parse(e.newValue||'{}'))}catch{}apply()});

/* ---------- choosing with one button: a frame walks over what can be pressed ---------- */
if(apart)addEventListener('message',e=>{if(e.source==parent&&e.data&&e.data.axset){Object.assign(S,e.data.axset);apply()}});
if(up||apart)return;
let timer=0,cur=null,bar=null,at=-1;const PICK='button:not([disabled]),a[href],summary,[tabindex="0"]';
const vis=el=>{const r=box.call(el);return r.width>8&&r.height>8&&el.ownerDocument.defaultView.getComputedStyle(el).visibility!='hidden'&&!el.closest('#scan,[hidden],[inert]')&&el.getAttribute('aria-disabled')!='true'};
const top=()=>{const o=[...document.querySelectorAll('dialog[open],.pop:popover-open')];return o.pop()||document.body};
const list=()=>{const r=top();let l=[...r.querySelectorAll(PICK)].filter(vis);if(r==document.body){const home=document.querySelector('#home:not([hidden]) iframe'),h=l.filter(e=>e.closest('.top,.low,#hb')&&(!e.closest('.top nav')||innerWidth>1000));l=l.filter(e=>!h.includes(e));if(home)try{l=[...home.contentDocument.querySelectorAll(PICK)].filter(vis)}catch{}l=l.concat(h)}
 /* what is on the screen now comes first, so the page does not run away */
 return l};
const label=e=>(e.getAttribute('aria-label')||e.innerText||e.textContent||'').replace(/\s+/g,' ').trim().slice(0,60);
const put=e=>{cur?.classList.remove('scan-on');cur=e;if(!e)return;e.classList.add('scan-on');e.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});if(S.scanSpeak&&window.speak)speak(label(e),'he')};
const tick=()=>{if(document.hidden)return;const l=list();if(!l.length)return put(null);const i=l.indexOf(cur);if(i<0){const n=l.findIndex(e=>{const r=box.call(e);return r.top>70&&r.bottom<innerHeight-90});at=n<0?0:n}else at=(i+1)%l.length;put(l[at]);dock()};
const run=()=>{clearInterval(timer);timer=setInterval(tick,S.scanMs)};
const choose=()=>{const e=cur;if(!e||!e.isConnected)return tick();const stay=e.closest('.pop,dialog');put(stay?e:null);e.click();e.focus?.({preventScroll:true});run();setTimeout(tick,stay?900:500)};
const dock=()=>{const d=[...document.querySelectorAll('dialog[open]')].pop()||document.body;if(bar.parentNode!=d||!bar.matches(':popover-open')){d.append(bar);bar.showPopover()}else if(document.querySelector('.pop:popover-open')&&!bar._up){bar.hidePopover();bar.showPopover();bar._up=1}if(!document.querySelector('.pop:popover-open'))bar._up=0};
A.on(()=>{if(!S.scan){if(timer){clearInterval(timer);timer=0;put(null);bar.remove();try{speechSynthesis.cancel()}catch{}}return}if(!document.body)return;
 if(!bar){bar=document.createElement('div');bar.id='scan';bar.popover='manual';bar.innerHTML='<button class="yes">בחירה</button><button class="no">עצירה</button>';bar.addEventListener('click',e=>{e.stopPropagation();e.target.closest('.no')?A.set({scan:false}):e.target.closest('.yes')&&choose()})}
 dock();run()});
addEventListener('keydown',e=>{if(!S.scan||(e.key!=' '&&e.key!='Enter')||/^(INPUT|TEXTAREA)$/.test(e.target.tagName)||e.target.isContentEditable)return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)choose()},true);
A.key=e=>{if(S.scan&&(e.key==' '||e.key=='Enter')){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)choose()}};
document.addEventListener('DOMContentLoaded',()=>S.scan&&apply())})();
