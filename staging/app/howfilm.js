/* "איך זה עובד?": the films that explain the areas. The player is the one of the home page (h/film.js), and it is brought only when somebody comes near a film.
   HOWF: area -> n: the words for a screen reader, f: the beginning of the files' names (a new production gets a new one, because the live site plays the same files), v: goes up when h/film/<f>.js or .webp changes,
   len: the length that is written on the picture, at: step of the making window -> the number of the scene in tools/film/<area>/tl.js that explains it ('ed' = the editor, '*' = every other step).
   filmB(area) = the film inside a page, in place of a card. howB(area) = the small button that opens the same film in a window, from any place.
   Both give nothing while an area has no line here, so they can already wait in the pages */
const HOWF={games:{n:'איך עובד אזור המשחקים',f:'games',v:5,len:'2:46',at:{k0:7,m:10,g:12,l:13,f:14,ed:18,'*':8}},
 boards:{n:'איך עובד אזור הלוחות',f:'boards',v:5,len:'2:41',at:{'*':10}},
 slides:{n:'איך עובד אזור המצגות',f:'slides',v:3,len:'2:46',at:{k0:10,b:11,s:12,p:14,f:15,ed:22,'*':10}},
 timer:{n:'איך עובד הטיימר',f:'timer',v:5,len:'2:20'},
 lessons:{n:'איך עובד אזור השיעורים',f:'lessons',v:3,len:'2:54',at:{k0:10,t:11,v:12,w:13,g:15,f:16,p:18,'*':10}},
 community:{n:'איך עובד אזור הקהילה',f:'community',v:3,len:'2:20',at:{1:15,2:16,3:17,'*':14}}};
const HOWA={templates:'games'},howOf=()=>{const k=location.hash.slice(1).split('/')[0],a=HOWA[k]||k;return HOWF[a]?a:''};
const howI='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.200"/><path d="M10 8.500v7l5.500-3.500Z" fill="currentColor" stroke="currentColor" stroke-width="1.200" stroke-linejoin="round"/></svg>';
const howB=(k,c='hw')=>HOWF[k]?`<button class="${c}" data-how="${k}" aria-label="איך זה עובד? סרטון" title="איך זה עובד?">${howI}<span>איך זה עובד?</span></button>`:'';
const howIn=k=>{const {n,f,v,len}=HOWF[k];return `<div class="film" role="group" data-film="${k}" aria-label="סרטון: ${n}"><img class="f-pic" src="h/film/${f}.webp?v=${v}" alt="" width="1280" height="720"><button class="f-big" aria-label="להפעיל את הסרטון: ${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13a1 1 0 0 0 1.500.86l11-6.500a1 1 0 0 0 0-1.720l-11-6.500A1 1 0 0 0 8 5.500Z" fill="currentColor"/></svg></button><span class="f-lab" dir="ltr">${len}</span></div>`};
const filmB=k=>HOWF[k]?howIn(k):'';
/* whoever already saw at least half of an area's film on this device gets a small line under the buttons in its place, so that their own things stand higher. It changes only when the page opens, never in front of the eyes. The film of the home page always stays */
const FSEEN=(()=>{try{return JSON.parse(localStorage.getItem('gs-film-seen'))||{}}catch{return{}}})();
document.addEventListener('timeupdate',e=>{const v=e.target,k=v.closest?.('[data-film]')?.dataset.film;if(!k||FSEEN[k]||!v.duration)return;let t=0;for(let i=0;i<v.played.length;i++)t+=v.played.end(i)-v.played.start(i);if(t<v.duration/2)return;FSEEN[k]=1;try{localStorage.setItem('gs-film-seen',JSON.stringify(FSEEN))}catch{}},true);
const filmRow=k=>{const f=FSEEN[k]&&document.querySelector(`main .first>[data-film="${k}"]`);if(!f)return;const s=f.parentNode;f._p?.stop();f.remove();s.classList.add('nofilm');s.firstElementChild.insertAdjacentHTML('beforeend',`<button class="lk ln-go" data-how="${k}">${howI}איך זה עובד?</button>`)};
{let d,busy;const got={};const add=(t,o)=>new Promise((y,n)=>{const e=Object.assign(document.createElement(t),o);e.onload=y;e.onerror=()=>{e.remove();n()};document.head.append(e)});
 const one=(k,f)=>got[k]=got[k]||f().catch(e=>{delete got[k];throw e}),PV='5';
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
