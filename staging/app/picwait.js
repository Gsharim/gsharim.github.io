/* Small pictures of presentations that come from the site (the cards of the ready ones, the kinds of slides, the row of slides in the window): until a picture is here, three moving blocks stand in its place (.pwt, picwait.css).
   A picture is asked about only when it is on the screen. One that failed, or gives no answer for 20 seconds, is no longer waited for. Pictures that the engine draws (data:) need nothing: their places show the sign by themselves until they are filled */
const PWT=(()=>{const SEL='.dw>.sl,.stp li>button,.sn.ty>img,.wz-th.im>img,.tray li img,.dw-ty li img',done=new Set,run=new Map;
 const url=e=>e.tagName=='IMG'?e.getAttribute('src')||'':(/url\(["']?([^"')]+)/.exec(e.style.backgroundImage)||[])[1]||'';
 const get=u=>{let p=run.get(u);if(!p)run.set(u,p=new Promise(ok=>{const i=new Image,end=()=>{clearTimeout(t);done.add(u);run.delete(u);ok()},t=setTimeout(end,20000);i.onload=i.onerror=end;i.src=u}));return p};
 const see=e=>{const u=url(e);if(!u||u.startsWith('data:')||done.has(u)||e.tagName=='IMG'&&e.complete)return;const p=get(u);/* what is quick shows no sign */const t=setTimeout(()=>{if(e.isConnected&&url(e)==u)e.classList.add('pwt')},160);p.then(()=>{clearTimeout(t);e.classList.remove('pwt')})};
 const io=new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting){io.unobserve(x.target);see(x.target)}},{rootMargin:'200px'});
 const add=n=>{if(n.nodeType!=1)return;if(n.matches(SEL))io.observe(n);if(n.firstElementChild)n.querySelectorAll(SEL).forEach(e=>io.observe(e))};
 new MutationObserver(l=>{for(const m of l)m.addedNodes.forEach(add)}).observe(document.documentElement,{childList:true,subtree:true});return{see}})();
