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
const one=s=>{const w=W[l],x=Object.hasOwn(w,s)?w[s]:null;if(x!=null)return x;for(const[r,t,k,weak]of P[l]){if(!s.includes(k))continue;const m=r.exec(s);/* a line that is little more than its {} takes only words that it knows */if(m&&!(weak&&m.slice(1).some(v=>HE.test(v)&&find(v.trim())==null))){let n=0;return t.replace(/\{(\d?)\}/g,(_,i)=>{const v=m[i?+i:++n]??'',q=v.trim();return q&&HE.test(q)?v.replace(q,()=>find(q)??q):v})}}return null};
const find=s=>{if(seen.has(s))return seen.get(s);let r=one(s);if(r==null){/* the same words with a mark at the end */const m=/^([^]*?)([:,.!?…]+)$/.exec(s);if(m&&Object.hasOwn(W[l],m[1]))r=W[l][m[1]]+(l=='ar'?m[2].replace('?','؟').replace(',','،'):m[2])}if(r==null)miss.add(s);seen.set(s,r);return r};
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
 let out=he;if(l!='he'){const key=(he[0].trim()+' ['+he[1].trim()+'] '+he[2].trim()).trim(),x=t(key),q=x!==key&&/^([^]*?)\[([^]*?)\]([^]*)$/.exec(x);if(q)out=[q[1].trim()?q[1].trim()+' ':'',q[2].trim(),q[3].trim()?' '+q[3].trim():''];else if(he===now)return}
 HD.set(e,{he,out});[b,m,a].forEach((n,i)=>{if(n.data!==out[i])n.data=out[i]})};
const walk=n=>{if(n.nodeType==3){if(!off(n.parentElement))txt(n);return}if(n.nodeType!=1||n.closest('[translate=no]'))return;if(off(n)){att(n);return}
 att(n);head(n);const w=D.createTreeWalker(n,5,{acceptNode:e=>e.nodeType==1&&e.matches(NO)?2:1});let x;while(x=w.nextNode())if(x.nodeType==3)txt(x);else{att(x);head(x)}};
const face=()=>{H.lang=l;H.dir=l=='he'||l=='ar'?'rtl':'ltr'};
let on=false;const mo=new MutationObserver(L=>{for(const m of L){const e=m.target;if(m.type=='characterData'){if(!off(e.parentElement))txt(e)}else if(m.type=='attributes'){if(says(e,m.attributeName)&&!e.closest('[translate=no]'))put(e,m.attributeName,()=>e.getAttribute(m.attributeName)||'',v=>e.setAttribute(m.attributeName,v))}else{if(e.nodeType==1)head(e);for(const n of m.addedNodes)if(n.isConnected)walk(n)}}});
const watch=()=>{if(on)return;on=true;mo.observe(H,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATW})};
const paint=()=>{seen.clear();face();if(l!='he')watch();if(on)walk(H)};
const TG=window.TG={get l(){return l},v:'V',L:LS,names:NAMES,t,miss,rtl:()=>l!='en'&&l!='ru',on:f=>after.push(f),
 async set(k){if(!LS.includes(k)||k==l)return true;if(up&&up.l!=k)return up.set(k);try{await load(k)}catch{return false}l=k;if(!up)try{localStorage.setItem(KEY,k)}catch{}paint();
  for(const f of D.querySelectorAll('iframe'))try{const g=f.contentWindow.TG;if(g)await g.set(k)}catch{}
  after.forEach(f=>{try{f(k)}catch(e){console.error(e)}});dispatchEvent(new Event('resize'));return true}};
face();if(l!='he')watch();
TG.ready=load(l).then(()=>{if(l!='he')paint()},()=>{/* the words did not arrive: Hebrew for now, and next time again */l='he';face()});
if(window.BOOT&&!up){const u=BOOT.up;BOOT.up=()=>TG.ready.then(u)}})();
