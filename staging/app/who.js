/* who is playing now (the scan of Jan 1 2027, findings 6 and 43; approved by the owner). The teacher sets once, on the pupil's page, how this pupil plays (RC.setPupil ax: {big, scan, say, still}, closed in the account like everything about pupils). When the pupil is chosen here the whole site opens that way, and each game that ends is written under this pupil.
   Optional: nobody is chosen until the teacher chooses, and choosing "כולם" brings back exactly what was before. It also ends by itself on the next day, so it is never forgotten from yesterday.
   On this device only a mark of the pupil is kept and not the name (gs-who: {h mark, d day, was the settings of before}) */
const WHO={AX:[['big','כפתורים גדולים','קל יותר לכוון ולפגוע'],['scan','בחירה בכפתור אחד','המסך סורק, ולוחצים פעם אחת'],['say','להקריא כל תמונה','שומעים את המילה בכל לחיצה'],['still','בלי תנועה ברקע','רק מה שצריך, בלי הסחות']],
 K:['bigTargets','scan','voice','motion'],
 h:k=>{let n=5381;for(const c of 'gs'+k)n=(n*33^c.charCodeAt(0))>>>0;return n.toString(36)},
 get st(){try{const s=JSON.parse(localStorage.getItem('gs-who'));return s&&s.h&&s.was?s:null}catch{return null}},
 get kid(){const s=WHO.st;return s&&KIDS.find(o=>WHO.h(o.key)==s.h)||null},
 ax:key=>RC.people().info[key]?.ax||{},
 /* what goes to a game that opens */
 get say(){const k=WHO.kid;return k&&WHO.ax(k.key).say?1:0},
 set(key){const s=WHO.st,A=A11y,was=s?s.was:Object.fromEntries(WHO.K.map(k=>[k,A.S[k]]));if(!key&&!s)return;
  try{key?localStorage.setItem('gs-who',JSON.stringify({h:WHO.h(key),d:new Date().toDateString(),was})):localStorage.removeItem('gs-who')}catch{}
  const x=key?WHO.ax(key):{};A.set({...was,...(x.big&&{bigTargets:true}),...(x.scan&&{scan:true}),...(x.say&&{voice:true}),...(x.still&&{motion:true})});WHO.draw()},
 put(key,ax){RC.setPupil(key,{ax});if(WHO.kid?.key==key)WHO.set(key)},
 /* the pupil was removed, or a new day began */
 check(sure){const s=WHO.st;if(s&&(s.d!=new Date().toDateString()||(sure||KIDS.length)&&!WHO.kid))return WHO.set(null);WHO.draw()},
 /* the row in the accessibility window, and the small face on its button */
 draw(){const w=document.querySelector('#axw .wh'),k=WHO.kid;if(!w)return;w.hidden=!KIDS.length;const h=`<b>מי משחק עכשיו?</b><div role="group" aria-label="מי משחק עכשיו?"><button data-who="" aria-pressed="${!k}"><i>${ic('pfk')}</i><span>כולם</span></button>${KIDS.map(o=>`<button data-who="${escW(o.key)}" aria-pressed="${o==k}"><img src="${facePic(o)}" alt=""><span translate="no">${escT(o.n)}</span></button>`).join('')}</div>`;if(w._h!=h){const x=w.querySelector('div')?.scrollLeft||0;w.innerHTML=w._h=h;w.querySelector('div').scrollLeft=x}
  for(const b of document.querySelectorAll('.ta[popovertarget=axw]')){let f=b.querySelector('.whf');if(!k){f?.remove();continue}if(!f){f=document.createElement('img');f.className='whf';f.alt='';b.append(f)}f.src=facePic(k)}window.axDraw?.()}};
function startWho(){const w=document.querySelector('#axw');w.addEventListener('click',e=>{const b=e.target.closest('[data-who]');if(!b)return;e.stopPropagation();const k=b.dataset.who;WHO.set(k&&WHO.kid?.key!=k?k:null);const o=WHO.kid;w.querySelector(`[data-who="${o?CSS.escape(o.key):''}"]`)?.focus({preventScroll:true});window.PFS?.fresh()},true);WHO.check()}
