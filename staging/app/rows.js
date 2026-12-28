/* a row of categories, the same everywhere: one line with room between the names, that glides sideways. RWB = the two arrows, and they show only when there is more on that side.
   In a template: <div class="rwx">${RWB}<the row></div>. The rest happens by itself: arrows, wheel, faded edges, and the chosen one comes to the middle */
const RWB=[[-1,'m10 6 6 6-6 6'],[1,'m14 6-6 6 6 6']].map(([d,p])=>`<button class="rw-b" type="button" data-rw="${d}" data-v="${d}" tabindex="-1" aria-hidden="true"><svg class="i" viewBox="0 0 24 24"><path d="${p}"/></svg></button>`).join('');
/* the wheel moves the row only when it began over the row, and only while there is more on that side. A page that is being scrolled goes on */
let rwT=0,rwS=null;addEventListener('wheel',e=>{const s=e.target.closest?.('.rwx')||null;if(e.timeStamp-rwT>260)rwS=s;rwT=e.timeStamp},{passive:true,capture:true});
const rwUp=s=>{let tm=0;s._rw=1;s.classList.add('edg');
 const f=()=>{const x=Math.abs(s.scrollLeft);s.classList.toggle('ml',x+s.clientWidth<s.scrollWidth-4);s.classList.toggle('mr',x>4)};
 const mid=jump=>{const a=s.querySelector('[aria-selected=true],[aria-pressed=true],[aria-current=true]');if(!a||!s.clientWidth||s.scrollWidth<=s.clientWidth+4)return;const A=a.box(),B=s.box();if(jump&&A.left>=B.left+50&&A.right<=B.right-50)return;s.scrollBy({left:A.left+A.width/2-B.left-B.width/2,behavior:jump||mstill()?'instant':'smooth'});clearTimeout(tm);if(!jump)tm=setTimeout(()=>mid(1),700)};
 /* whoever moves the row by hand is not pulled back */
 for(const t of['wheel','pointerdown','touchstart'])s.parentNode.addEventListener(t,()=>clearTimeout(tm),{passive:true,capture:true});
 s.addEventListener('scroll',f,{passive:true});let w=0;new ResizeObserver(()=>{f();if(s.clientWidth!=w){w=s.clientWidth;mid(1)}}).observe(s);
 new MutationObserver(l=>{f();if(l.some(m=>m.type=='attributes'&&m.target.getAttribute(m.attributeName)=='true'))mid()}).observe(s,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected','aria-pressed','aria-current']});
 s.addEventListener('wheel',e=>{if(rwS!=s.parentNode||e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;const x=Math.abs(s.scrollLeft),m=s.scrollWidth-s.clientWidth;if(m<5||(e.deltaY>0?x>=m-2:x<=2))return;e.preventDefault();s.scrollLeft-=e.deltaY*(e.deltaMode==1?30:1)},{passive:false});
 f();mid(1)};
{const all=r=>r.querySelectorAll('.rwx>:last-child').forEach(s=>s._rw||rwUp(s));
 new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.nodeType==1){const p=n.parentNode;if(p&&p.matches?.('.rwx')&&n==p.lastElementChild&&!n._rw)rwUp(n);else if(n.matches('.rwx')||n.firstElementChild)all(n.parentNode||n)}}).observe(document.documentElement,{childList:true,subtree:true});
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-rw]');if(!b)return;const s=b.parentNode.lastElementChild;s.scrollBy({left:-b.dataset.rw*s.clientWidth*.7,behavior:mstill()?'instant':'smooth'})})}
