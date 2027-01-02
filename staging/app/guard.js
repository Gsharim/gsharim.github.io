/* While a window or a menu is open, what is behind it rests: it cannot be pressed, does not light up under the mouse and does not scroll.
   A press outside only closes, and that includes the bar at the top */
const GUARD=(()=>{
 let shield=null,held=[],end=0,told=()=>{};const open=[];const menus=new Map(),calm=e=>e.preventDefault();
 const mk=z=>{const v=document.createElement('i');v.className='gveil';v.setAttribute('aria-hidden','true');v.style.zIndex=z;v.addEventListener('wheel',calm,{passive:false});v.addEventListener('touchmove',calm,{passive:false});return v};
 /* the last press is still on its way when the window closes: the shield waits for it */
 const off=v=>setTimeout(()=>v.remove(),160);
 const wake=()=>{held.forEach(e=>e.inert=false);held=[]},page=(on,bare)=>{clearTimeout(end);
  if(!on){end=setTimeout(()=>{wake();if(shield){shield.remove();shield=null}},160);return}
  wake();held=[...document.querySelectorAll('.top,.low'+(bare?'':',main:not([hidden])'))].filter(e=>!e.inert);held.forEach(e=>e.inert=true);
  if(!shield&&!bare)document.body.append(shield=mk(29))};
 const lay=()=>{for(const m of document.querySelectorAll('.mnu:not([hidden],[popover]),.mnu[popover]:popover-open,#bo')){if(menus.has(m))continue;const v=mk(getComputedStyle(m).zIndex);m.before(v);const own=!m.closest('dialog');if(own)page(true,true);
   const gone=()=>m.isConnected&&!m.hidden&&m.id!=''&&(!m.popover||m.matches(':popover-open'))||m.isConnected&&!m.hidden&&!m.id&&m.classList.contains('mnu'),w=new MutationObserver(()=>{if(gone()&&v.nextElementSibling==m)return;w.disconnect();menus.delete(m);off(v);told();if(own&&!document.querySelector('.pop:popover-open'))page(false);if(gone())setTimeout(lay)});
   menus.set(m,v);told();w.observe(m,{attributes:true,attributeFilter:['hidden','id','class']});w.observe(m.parentNode,{childList:true})}};
 for(const k of['click','keyup'])addEventListener(k,()=>setTimeout(lay),true);
 /* behind a window the page stays where it is, and its scroll bar too, so that nothing moves aside. A game on the whole screen covers the bar as well */
 const room=(t,dx,dy)=>{for(let e=t;e&&e.nodeType==1;e=e.parentElement){const c=getComputedStyle(e),x=Math.abs(dx)>Math.abs(dy),d=x?dx:dy,o=x?c.overflowX:c.overflowY;
   if(/auto|scroll/.test(o)){const p=x?e.scrollLeft:e.scrollTop,m=x?e.scrollWidth-e.clientWidth:e.scrollHeight-e.clientHeight;if(m>1&&(x||(d>0?p<m-1:p>1)))return true}if(e.localName=='dialog'||e.classList.contains('pop'))break}return false};
 let ty=0,tx=0;const wheel=e=>{if(!e.ctrlKey&&e.cancelable&&!room(e.target,e.deltaX,e.deltaY))e.preventDefault()},t0=e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},
  t1=e=>{if(e.cancelable&&e.touches.length==1&&!e.target.closest?.('input,textarea')&&!room(e.target,tx-e.touches[0].clientX,ty-e.touches[0].clientY))e.preventDefault()},
  KD={PageDown:1,End:1,ArrowDown:1,' ':1,PageUp:-1,Home:-1,ArrowUp:-1},key=e=>{const d=KD[e.key];if(!d||e.defaultPrevented||e.target.closest?.('input,textarea,select,[contenteditable=true]')||e.key==' '&&e.target.closest?.('button,a,[role=button],summary'))return;if(!room(e.target,0,d))e.preventDefault()};
 let on=false;const front=()=>{for(let i=open.length;i--;)if(!open[i].open||!open[i].isConnected)open.splice(i,1);return open.at(-1)||null};const lock=()=>{told();const l=[...document.querySelectorAll('dialog[open]')],o=!!l.length||!!document.querySelector('.pop:popover-open');document.documentElement.classList.toggle('glock',l.some(d=>d.id=='fs'));if(o==on)return;on=o;const f=o?addEventListener:removeEventListener;f('wheel',wheel,{passive:false});f('touchstart',t0,{passive:true});f('touchmove',t1,{passive:false});f('keydown',key)};
 const sm=HTMLDialogElement.prototype.showModal;HTMLDialogElement.prototype.showModal=function(){sm.call(this);const i=open.indexOf(this);if(i>=0)open.splice(i,1);open.push(this);lock();BACK.on()};addEventListener('close',()=>{told();setTimeout(lock)},true);
 /* front: the window on top. busy: a small menu is open. tell: who wants to know when any of this changes */
 return{page,lay,wake,lock,front,busy:()=>menus.size>0,tell:f=>told=f}})();
/* The button that goes back, of the browser, of the phone or a swipe from the side: with a window open it closes that window, as Escape does, and stays in the same area.
   One step is kept in the history for as long as any window is open. The editors take their own step back (studio.js), so they say here when they are the ones open */
const BACK=(()=>{let at='',going=false,wait=[],t=0;const own=[],st=()=>!!history.state?.st,any=()=>!!document.querySelector('dialog[open]');
 const on=()=>{if(going||st())return;at=location.hash;history.pushState({st:1},'')};
 const done=()=>{if(!going)return;going=false;clearTimeout(t);if(any())on();const l=wait;wait=[];l.forEach(f=>f())};
 const off=()=>{if(going||any()||!st())return;going=true;history.back();/* a slow computer can take its time. Giving up too early would put a new step in the way, and the late one would close what was just opened */t=setTimeout(done,8000)};
 addEventListener('close',()=>setTimeout(off,260),true);
 addEventListener('popstate',()=>{if(going)return done();if(st()||location.hash!=at||!any()||own.some(f=>f()))return;
  const d=GUARD.front();if(d&&d.dispatchEvent(new Event('cancel',{cancelable:true})))d.close();if(any())on()});
 return{on,own:f=>own.push(f),/* going to another area waits for the step back to end, or it would be taken back too */then:f=>going?wait.push(f):f(),st}})();
