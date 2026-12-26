/* "איך זה עובד?": the films that explain the areas. The player is the one of the home page (h/film.js), and it is brought only when somebody comes near a film.
   HOWF: area -> n: the words for a screen reader, f: the beginning of the files' names (a new production gets a new one, because the live site plays the same files), v: goes up when h/film/<f>.js or .webp changes,
   len: the length that is written on the picture, at: step of the making window -> the number of the scene in tools/film/<area>/tl.js that explains it ('ed' = the editor, '*' = every other step).
   filmB(area) = the film inside a page, in place of a card. howB(area) = the small button that opens the same film in a window, from any place.
   Both give nothing while an area has no line here, so they can already wait in the pages */
const HOWF={games:{n:'איך עובד אזור המשחקים',f:'games',v:3,len:'2:11',at:{k0:7,m:9,g:11,l:12,f:13,ed:17,'*':8}},
 boards:{n:'איך עובד אזור הלוחות',f:'boards',v:1,len:'2:26',at:{'*':7}},
 slides:{n:'איך עובד אזור המצגות',f:'slides',v:1,len:'2:17',at:{k0:7,b:8,s:9,p:11,f:12,ed:18,'*':7}},
 timer:{n:'איך עובד הטיימר',f:'timer',v:1,len:'1:56'},
 lessons:{n:'איך עובד אזור השיעורים',f:'lessons',v:1,len:'2:18',at:{k0:6,t:7,v:8,w:9,g:11,f:12,p:13,'*':6}},
 community:{n:'איך עובד אזור הקהילה',f:'community',v:1,len:'1:55',at:{1:12,2:13,3:14,'*':11}}};
const HOWA={templates:'games'},howOf=()=>{const k=location.hash.slice(1).split('/')[0],a=HOWA[k]||k;return HOWF[a]?a:''};
const howI='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.200"/><path d="M10 8.500v7l5.500-3.500Z" fill="currentColor" stroke="currentColor" stroke-width="1.200" stroke-linejoin="round"/></svg>';
const howB=(k,c='hw')=>HOWF[k]?`<button class="${c}" data-how="${k}" aria-label="איך זה עובד? סרטון" title="איך זה עובד?">${howI}<span>איך זה עובד?</span></button>`:'';
const howIn=k=>{const {n,f,v,len}=HOWF[k];return `<div class="film" role="group" data-film="${k}" aria-label="סרטון: ${n}"><img class="f-pic" src="h/film/${f}.webp?v=${v}" alt="" width="1280" height="720"><button class="f-big" aria-label="להפעיל את הסרטון: ${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13a1 1 0 0 0 1.500.86l11-6.500a1 1 0 0 0 0-1.720l-11-6.500A1 1 0 0 0 8 5.500Z" fill="currentColor"/></svg></button><span class="f-lab" dir="ltr">${len}</span></div>`};
const filmB=k=>HOWF[k]?howIn(k):'';
{let d,busy;const got={};const add=(t,o)=>new Promise((y,n)=>{const e=Object.assign(document.createElement(t),o);e.onload=y;e.onerror=()=>{e.remove();n()};document.head.append(e)});
 const one=(k,f)=>got[k]=got[k]||f().catch(e=>{delete got[k];throw e}),PV='3';
 const need=k=>Promise.all([one('js',()=>add('script',{src:'h/film.js?v='+PV})),one(k,()=>add('script',{src:`h/film/${HOWF[k].f}.js?v=${HOWF[k].v}`}))]);
 const player=async b=>{const k=b.dataset.film;await need(k);return b._p||(b._p=filmPlayer(b,window['FILM_'+k],HOWF[k].f+'-'))};
 const sorry=()=>say('הסרטון לא נטען. בודקים את החיבור לאינטרנט ולוחצים שוב.');
 const open=async(k,at)=>{if(!d){d=document.createElement('dialog');d.id='hfm';document.body.append(d);d.addEventListener('close',()=>d.querySelector('.film')?._p?.stop());d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.dx'))d.close()})}
  if(d._k!==k){d._k=k;d.setAttribute('aria-label','סרטון: '+HOWF[k].n);d.innerHTML=`<button class="dx" aria-label="סגירה">${cross}</button><h2>איך זה עובד?</h2>${howIn(k)}`}
  if(busy)return;busy=true;try{const p=await player(d.querySelector('.film'));document.querySelectorAll('.film').forEach(f=>f._p&&f._p!==p&&f._p.stop());if(!d.open)d.showModal();p.start(at)}catch{sorry()}busy=false};
 /* from a making window the film begins at the part about the step that is open now */
 document.addEventListener('click',e=>{const b=e.target.closest('[data-how]');if(b){const k=b.dataset.how,w=b.closest('dialog'),a=HOWF[k].at;b.closest('[popover]')?.hidePopover();return open(k,w&&a?a[w.classList.contains('ed')?'ed':w.dataset.k]??a['*']:undefined)}
  /* the film in a page: until the player is here, the first press brings it and plays */
  const f=e.target.closest('[data-film]');if(f&&!f._p&&!f._w){f._w=1;player(f).then(p=>p.start()).catch(sorry).finally(()=>f._w=0)}});
 /* a mouse, a finger or the keyboard near a film is already bringing the player */
 for(const t of['pointerover','touchstart','focusin'])document.addEventListener(t,e=>{const b=e.target.closest?.('[data-how],[data-film]');if(b)(b.dataset.how?need(b.dataset.how):player(b)).catch(()=>{})},{passive:true})}
