/* On the home screen (the installed site) two fingers do not zoom the page. In an ordinary browser they do, because some people need it */
(()=>{const w=window,H=document.documentElement;let up=false;try{up=w.parent!=w&&w.parent.document.documentElement.classList.contains('app')}catch(e){}
const mm=q=>w.matchMedia('(display-mode:'+q+')').matches,on=()=>up||navigator.standalone===true||mm('standalone')||mm('fullscreen')&&!document.fullscreenElement&&!(w.parent!=w)||mm('minimal-ui');
if(!on())return;H.classList.add('app');
const m=document.querySelector('meta[name=viewport]');if(m&&!/user-scalable/.test(m.content))m.content+=',maximum-scale=1,user-scalable=no';
for(const k of['gesturestart','gesturechange'])document.addEventListener(k,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false})})();
