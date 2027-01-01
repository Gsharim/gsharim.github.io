/* A mouse wheel moves a page in steps. Here every step is glided, in every page, window and list, with the feel of the home page (roll() in h/more.js: keep the two alike).
   A touchpad, a finger and the keyboard are already smooth and stay as they are. Who asked for less movement gets the plain steps.
   GLD.x(row, d) glides a row sideways, for the rows that the wheel moves */
const GLD=(()=>{
 const root=document.scrollingElement,T=.1;let now=null,last=null,lastT=-1e9;
 const ends=(s,x)=>x?[getComputedStyle(s).direction=='rtl'?s.clientWidth-s.scrollWidth:0,getComputedStyle(s).direction=='rtl'?0:s.scrollWidth-s.clientWidth]:[0,s.scrollHeight-s.clientHeight];
 const pos=(s,x)=>x?s.scrollLeft:s.scrollTop,put=(s,x,v)=>s.scrollTo({[x?'left':'top']:v,behavior:'instant'}),stop=()=>{if(now)cancelAnimationFrame(now.f);now=null};
 const step=t=>{const g=now;if(!g)return;const{s,x}=g,dt=Math.min(.05,Math.max(0,(t-g.t)/1000)),y=pos(s,x);g.t=t;
  /* something else moved it (a new page, a press on "up"): it is let go */
  if(Math.abs(y-g.y)>3||!s.isConnected){now=null;return}
  g.y+=(g.aim-g.y)*(1-Math.exp(-dt/T));const end=Math.abs(g.aim-g.y)<.5;if(end)g.y=g.aim;put(s,x,g.y);const r=pos(s,x);if(Math.abs(g.y-r)>=2)g.y=r;if(end)now=null;else g.f=requestAnimationFrame(step)};
 const roll=(s,d,x=0)=>{if(now&&(now.s!=s||now.x!=x))stop();const[a,b]=ends(s,x);if(!now){const y=pos(s,x);now={s,x,y,aim:y,t:performance.now()};now.f=requestAnimationFrame(step)}now.aim=Math.max(a,Math.min(b,now.aim+d))};
 const size=(e,d)=>e.deltaMode==1?d*36:e.deltaMode==2?d*innerHeight*.9:d;
 /* who scrolls: the nearest list with something left that way, as the browser chooses. A window keeps the wheel to itself */
 const who=(e,d)=>{if(now&&!now.x||e.timeStamp-lastT<200&&last?.isConnected)return now&&!now.x?now.s:last;
  for(let n=e.target;n&&n.nodeType==1&&n!=root&&n!=document.body;n=n.parentElement){const c=getComputedStyle(n);
   if(/auto|scroll/.test(c.overflowY)&&n.scrollHeight>n.clientHeight+1){if(d>0?n.scrollTop<n.scrollHeight-n.clientHeight-1:n.scrollTop>1)return n;if(c.overscrollBehaviorY!='auto')return null}
   if(n.localName=='select'||n.matches('dialog,.pop,[popover]'))return null}
  return document.querySelector('dialog[open]')||/hidden|clip/.test(getComputedStyle(root).overflowY)?null:root};
 addEventListener('wheel',e=>{if(e.ctrlKey||e.shiftKey||e.defaultPrevented||!e.cancelable||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY||mstill())return;
  const d=size(e,e.deltaY);if(Math.abs(d)<50&&!(now&&!now.x))return;const s=who(e,d);if(!s)return;e.preventDefault();last=s;lastT=e.timeStamp;roll(s,s==root?d:d/(s.currentCSSZoom||1))},{passive:false});
 for(const k of['pointerdown','keydown','touchstart'])addEventListener(k,stop,{passive:true,capture:true});
 return{stop,x:(s,d,e)=>{if(e)d=Math.sign(d)*Math.abs(size(e,d));if(mstill()||Math.abs(d)<50&&now?.s!=s){stop();s.scrollLeft+=d;return}
  /* a row that settles on its items would pull back at every frame. A finger brings the settling back */
  if(s.style.scrollSnapType!='none'&&getComputedStyle(s).scrollSnapType!='none'){s.style.scrollSnapType='none';s.addEventListener('touchstart',()=>s.style.scrollSnapType='',{once:true,passive:true})}
  roll(s,d/(s.currentCSSZoom||1),1)}}})();
