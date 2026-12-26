/* the buttons of the home page lead to the other pages, which are around this frame. When the frame is kept apart, it asks by message */
{const tell=o=>{let s;try{s=parent.SITEOF&&parent.SITEOF()}catch{}if(!s)return parent.postMessage({fromHome:o},'*');if(o.shut)s.shut();if(o.home)s.home(o.home)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-open],[data-go]');if(!b)return tell({shut:1});const d=b.dataset;tell({shut:1,home:d.go?{go:d.go}:b.classList.contains('wag')?{g:GB.GAMES[d.g][0]}:{open:d.open,all:b.classList.contains('go')}})});
document.addEventListener('keydown',e=>{if(e.key==='Escape')tell({shut:1});try{parent.A11y.key(e)}catch{}},true);
{const b=document.querySelector('.flm'),warm=()=>tell({home:{warm:1}});for(const k of['pointerenter','touchstart','focus'])b.addEventListener(k,warm,{once:true,passive:true});addEventListener('load',()=>setTimeout(()=>navigator.connection?.saveData||(window.requestIdleCallback||setTimeout)(warm),2500))}
try{const y=+sessionStorage.getItem('hy');if(y){sessionStorage.removeItem('hy');addEventListener('load',()=>scrollTo({top:y,behavior:'instant'}))}}catch{}}
