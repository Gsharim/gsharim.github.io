/* Editing is a whole page, not a window: the same frame for a presentation (#dw) and for a game (#wz).
   A way back on the right, undo, the film and the green button on the left, the real thing in the middle, the choices beside it and the rooms at the edge.
   STUDIO(dialog, leave, moved, esc): esc is what Escape does, one thing at a time (what is being added, what is chosen, and only then the page). It gives: on() after the window opened, fit() after every drawing, wide() = there is room for the columns (class wdt), fold(yes) = the choices are put aside and the slide grows (class fld) */
Object.assign(I,{st_bk:'M5 12h14m-6-6 6 6-6 6',st_fd:'M5 5v14M20 12H9.500M14 7l-5 5 5 5'});
const STUDIO=(d,leave,moved,esc)=>{const md=d.querySelector('.wz-md'),big=()=>innerWidth/(window.AZ||1)>=1001&&innerHeight/(window.AZ||1)>=561,wide=()=>d.classList.contains('wdt');
 const bk=document.createElement('button');bk.className='st-bk';bk.dataset.z='x';bk.innerHTML=`${ic('st_bk')}<span>חזרה</span>`;bk.setAttribute('aria-label','חזרה, הכול נשמר');bk.title='הכול נשמר לבד';d.querySelector('.ge-hd').prepend(bk);
 const fb=document.createElement('button');fb.className='st-fd';fb.type='button';md.append(fb);
 const fold=y=>{d.classList.toggle('fld',!!y);const t=y?'להציג את האפשרויות':'להסתיר את האפשרויות';fb.innerHTML=`${ic('st_fd')}<small aria-hidden="true">${y?'להציג':'להסתיר'}</small>`;fb.setAttribute('aria-label',t);fb.setAttribute('aria-expanded',!y);fb.title=t};fold(0);
 fb.addEventListener('click',e=>{e.stopPropagation();fold(!d.classList.contains('fld'))});
 /* the edge between the page and the choices is pulled: wider or narrower, within limits, and what is inside rearranges itself. Kept on this device, for each editor. Pulled far beyond the smallest, the choices are put aside; two presses bring the usual width back */
 const rs=document.createElement('div'),RK='mk_pw_'+d.id,LO=d.id=='wz'?346:300,hi=()=>Math.max(LO,Math.min(820,Math.floor(innerWidth/(window.AZ||1)-(d.id!='wz'?Math.max(172,Math.min(256,innerWidth/(window.AZ||1)*.145)):0)-492)));let pw=0;try{pw=+localStorage.getItem(RK)||0}catch{}
 const now=()=>d.querySelector('.wz-q').offsetWidth,wset=v=>{const h=hi();v=v&&Math.round(Math.max(LO,Math.min(h,v)));v?d.style.setProperty('--pw',v+'px'):d.style.removeProperty('--pw');rs.setAttribute('aria-valuemin',LO);rs.setAttribute('aria-valuemax',h);rs.setAttribute('aria-valuenow',v||now());return v},keep=v=>{pw=v;try{v?localStorage.setItem(RK,v):localStorage.removeItem(RK)}catch{}};
 rs.className='st-rs';rs.tabIndex=0;rs.setAttribute('role','separator');rs.setAttribute('aria-orientation','vertical');rs.setAttribute('aria-label','רוחב האפשרויות');rs.title='גוררים כדי להרחיב או להקטין. לחיצה כפולה מחזירה לרוחב הרגיל';md.append(rs);
 rs.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();e.stopPropagation();rs.focus({preventScroll:true});const x0=e.cx,w0=now();let v=0,shut=false;try{rs.setPointerCapture(e.pointerId)}catch{}d.classList.add('rsz');
  const mv=e=>{const w=w0+e.cx-x0;if(!v&&Math.abs(w-w0)<3)return;v=wset(w);shut=w<LO-110;d.classList.toggle('rsh',shut)},up=()=>{for(const k of['pointerup','pointercancel','lostpointercapture'])rs.removeEventListener(k,up);rs.removeEventListener('pointermove',mv);d.classList.remove('rsz','rsh');if(!v)return;if(shut){wset(pw);fold(1);fb.focus({preventScroll:true})}else keep(v)};
  rs.addEventListener('pointermove',mv);for(const k of['pointerup','pointercancel','lostpointercapture'])rs.addEventListener(k,up)});
 rs.addEventListener('dblclick',e=>{e.stopPropagation();keep(0);wset(0)});rs.addEventListener('click',e=>e.stopPropagation());
 rs.addEventListener('keydown',e=>{const n=now(),v={ArrowRight:n+24,ArrowLeft:n-24,Home:LO,End:hi()}[e.key];if(!v)return;e.preventDefault();e.stopPropagation();keep(wset(v))});
 /* on a screen of 1920 everything is drawn at four fifths, so the editor has the room it has on a screen of 2560, and up to there it grows back. Only with a mouse, and never for someone who asked for larger writing */
 const size=()=>{const w=innerWidth;return w<1280||w>=2560||A11y.S.size!=100||!matchMedia('(pointer:fine)').matches?1:Math.round((w<1920?.88-(w-1280)*.08/640:.8+(w-1920)*.2/640)*100)/100};
 let top0=0,nz=1;const near=k=>{if(k==nz)return;nz=k;if(k!=1&&!top0)top0=scrollY+1;A11y.near(k);if(k==1&&top0){scrollTo({top:top0-1,behavior:'instant'});top0=0}},shut0=d.close.bind(d);d.close=v=>{near(1);shut0(v)};
 const fit=()=>{near(d.open&&d.classList.contains('ed')?size():1);const y=d.classList.contains('ed')&&big();if(y!=wide()){d.classList.toggle('wdt',y);if(!y)fold(0);moved&&moved(y)}if(y)wset(pw)};addEventListener('resize',()=>d.open&&fit());
 d.addEventListener('close',()=>d.open||near(1));
 /* the button of the browser or of the phone that goes back leaves the editor, and not the site. A small window that is open above it closes first */
 const mine=()=>history.state&&history.state.st;let live=0,ret=null;
 const on=()=>{ret=null;fold(0);fit();live=1;if(!mine())history.pushState({st:1},'')};
 /* showing or playing from here comes back here, to the same place, when it is over */
 const F=document.getElementById('fs'),again=f=>{ret=f;setTimeout(()=>F.open||ret==f&&(ret=null),5000)};F.addEventListener('close',()=>{const f=ret;ret=null;f&&setTimeout(()=>document.querySelector('dialog[open]')||f(),30)});
 addEventListener('popstate',()=>{if(ret&&F.open){history.pushState({st:1},'');return F.close()}if(!live||!d.open)return;const l=[...document.querySelectorAll('dialog[open]')].filter(x=>x!=d);if(l.length){l.at(-1).close();history.pushState({st:1},'');return}leave()});
 d.addEventListener('close',e=>{/* opened again at once, from the steps into the editor: it is still open */if(e.target!=d||!live||d.open)return;live=0;setTimeout(()=>{if(d.open)return;if(mine()&&!document.querySelector('dialog[open]'))history.back()},260);
  /* the page comes back softly */if(!mstill()&&!document.querySelector('dialog[open]'))document.querySelectorAll('.top,main:not([hidden])').forEach(m=>m.animate([{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'}))});
 /* the browser does not always let a page stop its own Escape, so the key itself is caught, and nothing closes before it is saved */
 d.addEventListener('keydown',e=>{if(e.key!='Escape'||e.defaultPrevented||!d.classList.contains('ed')||e.target.closest('dialog')!=d)return;e.preventDefault();(esc||leave)()});
 return{again,on,fit,wide,fold}};
