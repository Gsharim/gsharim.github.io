/* "איך זה עובד?": the film that explains an area, in a window. The player is the one of the home page (h/film.js), and it is brought only when somebody asks for the film.
   HOWF: area -> [the words for a screen reader, the file with the times and subtitles (h/film/<name>.js, it fills window.FILM_<name>), the length that is written on the picture] */
const HOWF={games:['איך עובד אזור המשחקים','2:11']};
const HOW_V='1';
{let d,P,busy;const got={};const add=(t,o)=>new Promise((y,n)=>{const e=Object.assign(document.createElement(t),o);e.onload=y;e.onerror=()=>{e.remove();n()};document.head.append(e)});
 const one=(k,f)=>got[k]=got[k]||f().catch(e=>{delete got[k];throw e});
 const need=k=>Promise.all([one('js',()=>add('script',{src:'h/film.js?v='+HOW_V})),one('css',()=>add('link',{rel:'stylesheet',href:'h/film.css?v='+HOW_V})),one(k,()=>add('script',{src:`h/film/${k}.js?v=${HOW_V}`}))]);
 const open=async k=>{const [n,len]=HOWF[k];if(!d){d=document.createElement('dialog');d.id='hfm';document.body.append(d);d.addEventListener('close',()=>P?.stop());d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.dx'))d.close()})}
  if(d._k!==k){d._k=k;P=null;d.setAttribute('aria-label','סרטון: '+n);d.innerHTML=`<button class="dx" aria-label="סגירה">${cross}</button><h2>איך זה עובד?</h2><div class="film" role="group" aria-label="סרטון: ${n}"><img class="f-pic" src="h/film/${k}.webp?v=${HOW_V}" alt="" width="1280" height="720"><button class="f-big" aria-label="להפעיל את הסרטון"></button><span class="f-lab" dir="ltr">${len}</span></div>`}
  /* the window waits for the player's look, so it never opens half dressed */
  if(busy)return;busy=true;try{await need(k);if(!P)P=filmPlayer(d.querySelector('.film'),window['FILM_'+k],`h/film/${k}-`);if(!d.open)d.showModal();P.start()}catch{say('הסרטון לא נטען. בודקים את החיבור לאינטרנט ולוחצים שוב.')}busy=false};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-how]');if(b)open(b.dataset.how)});
 /* a mouse on the link is already bringing the player */
 document.addEventListener('pointerover',e=>{const b=e.target.closest?.('[data-how]');if(b)need(b.dataset.how).catch(()=>{})},{passive:true})}
