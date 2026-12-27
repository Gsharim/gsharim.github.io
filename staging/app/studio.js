/* Editing is a whole page, not a window: the same frame for a presentation (#dw) and for a game (#wz).
   A way back on the right, undo, the film and the green button on the left, the real thing in the middle, the choices beside it and the rooms at the edge.
   STUDIO(dialog, leave, moved, esc): esc is what Escape does, one thing at a time (what is being added, what is chosen, and only then the page). It gives: on() after the window opened, fit() after every drawing, wide() = there is room for the columns (class wdt), fold(yes) = the choices are put aside and the slide grows (class fld) */
Object.assign(I,{st_bk:'M5 12h14m-6-6 6 6-6 6',st_fd:'M5 5v14M20 12H9.500M14 7l-5 5 5 5'});
const STUDIO=(d,leave,moved,esc)=>{const md=d.querySelector('.wz-md'),big=()=>innerWidth/(window.AZ||1)>=1001&&innerHeight/(window.AZ||1)>=561,wide=()=>d.classList.contains('wdt');
 const bk=document.createElement('button');bk.className='st-bk';bk.dataset.z='x';bk.innerHTML=`${ic('st_bk')}<span>חזרה</span>`;bk.setAttribute('aria-label','חזרה, הכול נשמר');bk.title='הכול נשמר לבד';d.querySelector('.ge-hd').prepend(bk);
 const fb=document.createElement('button');fb.className='st-fd';fb.type='button';md.append(fb);
 const fold=y=>{d.classList.toggle('fld',!!y);const t=y?'להציג את האפשרויות':'להסתיר את האפשרויות';fb.innerHTML=`${ic('st_fd')}<small aria-hidden="true">${y?'להציג':'להסתיר'}</small>`;fb.setAttribute('aria-label',t);fb.setAttribute('aria-expanded',!y);fb.title=t};fold(0);
 fb.addEventListener('click',e=>{e.stopPropagation();fold(!d.classList.contains('fld'))});
 const fit=()=>{const y=d.classList.contains('ed')&&big();if(y!=wide()){d.classList.toggle('wdt',y);if(!y)fold(0);moved&&moved(y)}};addEventListener('resize',()=>d.open&&fit());
 /* the button of the browser or of the phone that goes back leaves the editor, and not the site. A small window that is open above it closes first */
 const mine=()=>history.state&&history.state.st;let live=0,ret=null;
 const on=()=>{ret=null;fold(0);fit();live=1;if(!mine())history.pushState({st:1},'')};
 /* showing or playing from here comes back here, to the same place, when it is over */
 const F=document.getElementById('fs'),again=f=>{ret=f;setTimeout(()=>F.open||ret==f&&(ret=null),5000)};F.addEventListener('close',()=>{const f=ret;ret=null;f&&setTimeout(()=>document.querySelector('dialog[open]')||f(),30)});
 addEventListener('popstate',()=>{if(ret&&F.open){history.pushState({st:1},'');return F.close()}if(!live||!d.open)return;const l=[...document.querySelectorAll('dialog[open]')].filter(x=>x!=d);if(l.length){l.at(-1).close();history.pushState({st:1},'');return}leave()});
 d.addEventListener('close',e=>{if(e.target!=d||!live)return;live=0;setTimeout(()=>{if(d.open)return;if(mine()&&!document.querySelector('dialog[open]'))history.back()},260);
  /* the page comes back softly */if(!mstill()&&!document.querySelector('dialog[open]'))document.querySelectorAll('.top,main:not([hidden])').forEach(m=>m.animate([{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'}))});
 /* the browser does not always let a page stop its own Escape, so the key itself is caught, and nothing closes before it is saved */
 d.addEventListener('keydown',e=>{if(e.key!='Escape'||e.defaultPrevented||!d.classList.contains('ed')||e.target.closest('dialog')!=d)return;e.preventDefault();(esc||leave)()});
 return{again,on,fit,wide,fold}};
