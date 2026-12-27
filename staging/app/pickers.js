/* A time, or a day in the year: one quiet button that shows it, and a small window to change it. The same window in every slide and game */
const tmB=(z,i,t,n)=>`<button class="tp-b" data-z="${z}" data-i="${i}" aria-haspopup="dialog" aria-label="${n?escW(n)+', ':''}${t}. לשנות את הזמן" title="לשנות את הזמן"><bdi>${t}</bdi></button>`,
 dtB=(z,i,d,m,n)=>`<button class="tp-b" data-z="${z}" data-i="${i}" aria-haspopup="dialog" aria-label="${n?escW(n)+', ':''}${d} ב${DWM[m-1]}. לשנות את התאריך" title="לשנות את התאריך">${d} ב${DWM[m-1]}</button>`,
 /* a row: picture, name, the time, and what else can be done with it. In a narrow place the time goes under the name */
 tpR=(p,name,t,x)=>`<li class="wz-rw tp-r">${p}${name}<span class="tp-t">${t}</span><span class="tp-x">${x}</span></li>`,
 dmOf=d=>{const n=new Date,[,m,x]=(d||'').split('-').map(Number);return[x||1,m||n.getMonth()+1]},
 /* the next time this day comes */
 dmTo=(d,m)=>{const n=new Date;return`${n.getFullYear()+(m-1<n.getMonth()?1:0)}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`};
const PICKW=(()=>{let d,ok,rep;const two=n=>String(n).padStart(2,'0'),V='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="',
 open=(t,note,h,f)=>{if(!d){d=document.createElement('dialog');d.id='tpd';d.setAttribute('aria-labelledby','tpdt');document.body.append(d);
   d.addEventListener('click',e=>{const b=e.target.closest('button');if(e.target==d||b?.value=='x')return d.close();if(b?.value=='ok')done()});
   d.addEventListener('close',()=>{clearInterval(rep);ok=null})}
  ok=f;d.innerHTML=`<h2 id="tpdt" tabindex="-1">${t[0]} ${pill(t[1])}</h2>${note?`<p>${escW(note)}</p>`:''}${h}<div class="su-b"><button class="go" value="ok">שמירה</button><button class="go wt" value="x">ביטול</button></div>`;d.showModal()},
 done=()=>{const f=ok;d.close();f&&f()};
 return{
  time(t,note,now,f,{M=[24,60],n:N=['שעה','דקות']}={}){let v=now.split(':').map(Number);const
    col=(k,n)=>`<span class="tp-c"><button data-k="${k}" data-d="1" aria-label="${n}: קדימה">${V}m6 15 6-6 6 6"/></svg></button><input inputmode="numeric" maxlength="2" data-k="${k}" value="${two(v[k])}" aria-label="${n}" autocomplete="off"><button data-k="${k}" data-d="-1" aria-label="${n}: אחורה">${V}m6 9 6 6 6-6"/></svg></button></span>`;
   open(t,note,`<div class="tp-w" dir="ltr">${col(0,N[0])}<b aria-hidden="true">:</b>${col(1,N[1])}</div><div class="wz-gs tp-q" dir="ltr" role="group" aria-label="${N[1]}">${[0,15,30,45].map(m=>`<button class="wz-o" data-m="${m}">:${two(m)}</button>`).join('')}</div>`,()=>f(v.map(two).join(':')));
   const w=d.querySelector('.tp-w'),q=d.querySelector('.tp-q'),I=[...w.querySelectorAll('input')],
    show=x=>{I.forEach((e,k)=>{if(e!=x)e.value=two(v[k])});q.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m==v[1]))},step=(k,n)=>{v[k]=(v[k]+n+M[k])%M[k];show()};
   show();
   w.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b._held)step(+b.dataset.k,+b.dataset.d);if(b)b._held=0});
   /* held down, it keeps going */
   w.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||e.button)return;b._held=0;clearInterval(rep);let n=0;rep=setInterval(()=>{if(++n>4){b._held=1;step(+b.dataset.k,+b.dataset.d)}},100);for(const x of['pointerup','pointercancel','pointerleave'])b.addEventListener(x,()=>clearInterval(rep),{once:true})});
   w.addEventListener('contextmenu',e=>e.preventDefault());
   q.addEventListener('click',e=>{const b=e.target.closest('button');if(b){v[1]=+b.dataset.m;show()}});
   I.forEach((e,k)=>{e.addEventListener('focus',()=>e.select());e.addEventListener('blur',()=>show());
    e.addEventListener('input',()=>{let s=e.value.replace(/\D/g,'').slice(0,2);if(+s>=M[k])s=s.slice(-1);if(+s>=M[k])s=String(M[k]-1);e.value=s;if(s)v[k]=+s;show(e);if(!k&&(s.length==2||+s>(M[k]-1)/10))I[1].focus()});
    e.addEventListener('keydown',a=>{const n={ArrowUp:1,ArrowDown:-1}[a.key];if(n){a.preventDefault();step(k,n);e.select()}else if(a.key=='Enter'){a.preventDefault();done()}else if(a.key==':'){a.preventDefault();I[1].focus()}})});
   /* on a touch screen the keyboard comes only when the numbers are pressed */
   (matchMedia('(pointer:fine)').matches?I[0]:d.querySelector('h2')).focus({preventScroll:true})},
  date(t,note,now,f){let[x,m]=dmOf(now);
   open(t,note,`<div class="tp-m"><button data-g="-1" aria-label="החודש הקודם">${V}m9 6 6 6-6 6"/></svg></button><b role="status"></b><button data-g="1" aria-label="החודש הבא">${V}m15 6-6 6 6 6"/></svg></button></div><div class="tp-d"></div>`,()=>f(dmTo(x,m)));
   const g=d.querySelector('.tp-d'),show=()=>{const n=new Date(2028,m,0).getDate();x=Math.min(x,n);d.querySelector('.tp-m b').textContent=DWM[m-1];morph(g,Array.from({length:31},(_,i)=>`<button data-day="${i+1}" aria-pressed="${i+1==x}" ${i<n?'':'disabled'}>${i+1}</button>`).join(''))};show();
   d.querySelector('.tp-m').onclick=e=>{const b=e.target.closest('button');if(b){m=(m-1+ +b.dataset.g+12)%12+1;show()}};
   g.onclick=e=>{const b=e.target.closest('button');if(b){x=+b.dataset.day;show()}};
   g.onkeydown=e=>{const n={ArrowLeft:1,ArrowRight:-1,ArrowDown:7,ArrowUp:-7}[e.key],b=n&&g.children[+e.target.dataset.day-1+n];if(n)e.preventDefault();if(b&&!b.disabled)b.focus()};
   g.querySelector('[aria-pressed=true]').focus({preventScroll:true})}}})();
