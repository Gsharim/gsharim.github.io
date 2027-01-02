/* tools for the lesson, over every slide: a pencil, a spotlight, a curtain, a clock, whose turn it is, well done, slides that move on alone,
   and a jump to any slide. All of them wait behind one quiet button of the bar, and nothing is on until somebody chooses it.
   They live in the page and not in the slide, so they work the same over every kind of slide and never change the presentation. */
Object.assign(I,{otools:'M5 5h5v5H5ZM14 5h5v5h-5ZM5 14h5v5H5ZM14 14h5v5h-5Z',open:'M4 20l1-4L16 5l3 3L8 19l-4 1ZM14 7l3 3',ospot:'M9 3.500h6l-.8 4.200H9.800ZM9.800 7.700 6 20.500h12L14.200 7.700',ocur:'M4 4h16M5 4v10h14V4M9 4v10M15 4v10M12 14v5M10 19h4',otime:'M12 6a7 7 0 1 0 .01 0ZM12 9.500V13l2.500 2M10 3h4',owho:'M12 4a3.500 3.500 0 1 0 .01 0ZM5 20c0-4 3-6.500 7-6.500s7 2.500 7 6.500',ostar:'M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900 6.800 19.700l1-5.900L3.500 9.700l5.900-.8Z',oauto:'M5 5l8 7-8 7ZM15 5v14M19 5v14'});
const OT=(()=>{let H=null,bar=null,box=null,S=null;const INK=[['#e2483d','אדום'],['#1c7fd6','כחול'],['#2f8a0c','ירוק'],['#232a45','שחור']],RAD=[['קטן',.11],['בינוני',.17],['גדול',.26]],
  L=[['pen','עיפרון','open'],['spot','זרקור','ospot'],['cur','וילון','ocur'],['time','טיימר','otime'],['who','מי בתור?','owho'],['star','כל הכבוד','ostar'],['auto','מעבר לבד','oauto']],
  quiet=()=>calm.matches||document.documentElement.classList.contains('ax-still'),$=q=>box.querySelector(q),two=n=>String(n).padStart(2,'0'),clock=s=>`${s/60|0}:${two(s%60)}`,
  long=s=>s<60?`${s} שניות`:s==60?'דקה':`${s/60} דקות`;
 const open=h=>{H=h;S={tool:null,pan:null,ink:0,rad:1,at:-1,marks:new Map,cur:new Map,who:null,had:[],auto:0,loop:true};bar=h.fd;
  const b=document.createElement('button');b.dataset.f='tl';b.className='otb';b.setAttribute('aria-expanded','false');b.innerHTML=ic('otools')+'<span>כלים</span>';bar.prepend(b);
  const k=bar.querySelector('.fk'),n=document.createElement('button');n.className='fk';n.dataset.f='jp';n.title='לעבור לשקופית אחרת';k.replaceWith(n);
  box?.remove();box=document.createElement('div');box.className='ontop';box.innerHTML='<div class="ots"><canvas class="otk" hidden></canvas><div class="otl" hidden></div><div class="otc" role="slider" tabindex="0" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-label="וילון" hidden><i class="oth"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M7 9l5-5 5 5M7 15l5 5 5-5"/></svg></i><span>גוררים למטה, ומגלים לאט</span></div><div class="ota" hidden></div><div class="oti"></div></div><div class="otp" hidden></div>';h.fb.append(box);wire()};
 /* ---------- where the slide is, whatever the size of the screen ---------- */
 const at=e=>{const r=$('.ots').getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 /* ---------- the pencil: what was drawn stays with its slide until it is cleaned or the presentation closes ---------- */
 const mine=()=>{let m=S.marks.get(S.at);if(!m)S.marks.set(S.at,m=[]);return m},
  ink=()=>{const c=$('.otk'),m=S.marks.get(S.at)||[],on=S.tool=='pen';c.hidden=!on&&!m.length;c.classList.toggle('on',on);if(c.hidden)return;const W=c.offsetWidth,Z=(window.devicePixelRatio||1)*(window.AZ||1),w=Math.round(W*Z),h=Math.round(c.offsetHeight*Z);if(c.width!=w||c.height!=h){c.width=w;c.height=h}const x=c.getContext('2d');x.clearRect(0,0,w,h);x.lineCap=x.lineJoin='round';x.lineWidth=w*.0065;
   for(const s of m){x.strokeStyle=x.fillStyle=s.c;x.beginPath();const p=s.p;if(p.length<2){x.arc(p[0][0]*w,p[0][1]*h,w*.0055,0,7);x.fill();continue}x.moveTo(p[0][0]*w,p[0][1]*h);for(let i=1;i<p.length-1;i++)x.quadraticCurveTo(p[i][0]*w,p[i][1]*h,(p[i][0]+p[i+1][0])/2*w,(p[i][1]+p[i+1][1])/2*h);const e=p.at(-1);x.lineTo(e[0]*w,e[1]*h);x.stroke()}
   const cl=$('[data-ot=clean]');if(cl)cl.disabled=!m.length};
 /* ---------- the spotlight ---------- */
 let lx=.5,ly=.5;const light=()=>{const l=$('.otl');l.style.setProperty('--x',lx*100+'%');l.style.setProperty('--y',ly*100+'%');l.style.setProperty('--r',RAD[S.rad][1]*$('.ots').offsetWidth+'px')};
 /* ---------- the curtain: 0 covers all the slide, 1 is open ---------- */
 const curt=()=>{const c=$('.otc'),v=S.cur.get(S.at)||0;c.hidden=S.tool!='cur';c.style.top=v*100+'%';c.classList.toggle('mv',v>0);c.setAttribute('aria-valuenow',Math.round(v*100))},
  pull=v=>{S.cur.set(S.at,Math.max(0,Math.min(.94,v)));curt()};
 /* ---------- the clock ---------- */
 let T=null,ac=null;const snd=()=>{try{const C=window.AudioContext||window.webkitAudioContext;ac||=new C;if(ac.state!='running')ac.resume()}catch{}},
  ding=(l=[[784,0],[988,.18],[1319,.36]])=>{if(!ac||A11y.S.sounds===false||!SND.lv())return;for(const[f,d]of l){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+.02+d;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.34*SND.lv(),t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+1.1);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+1.2)}},
  left=()=>T?Math.max(0,T.on?(T.end-Date.now())/1000:T.left):0,
  tDraw=()=>{const c=$('.otm');if(!T){c?.remove();return}if(!c){chip('otm','time',`<button class="oty"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/><circle class="a" cx="50" cy="50" r="42" pathLength="1"/></svg><b></b><i class="otz"></i></button>`);return tDraw()}const s=Math.ceil(left()),y=c.querySelector('.oty');c.querySelector('b').textContent=T.done?'נגמר':clock(s);c.querySelector('.a').style.strokeDashoffset=1-left()/T.full;c.classList.toggle('low',!T.done&&s<=10);c.classList.toggle('done',!!T.done);c.classList.toggle('psd',!T.on&&!T.done);const l=T.done?'הזמן נגמר. להסיר':T.on?'לעצור את הטיימר':'להמשיך';if(y.title!=l){y.title=l;y.setAttribute('aria-label',l)}},
  tick=()=>{if(!T)return;if(T.on&&left()<=0){T.on=false;T.left=0;T.done=true;ding();$('.ota').hidden=true}tDraw()},
  tGo=s=>{snd();clearInterval(T?.i);T={full:s,left:s,end:Date.now()+s*1000,on:true,i:setInterval(tick,250)};tDraw();pan(null)},
  tOff=()=>{clearInterval(T?.i);T=null;tDraw()};
 /* ---------- whose turn: everybody once, and then again from the start ---------- */
 const turn=k=>{S.who=k;S.had=S.had.filter(x=>x!=k.key);S.had.push(k.key);$('.otw')?.remove();chip('otw','who',`<button class="oty" title="התור של מישהו אחר" aria-label="התור של ${escT(k.n)}. התור של מישהו אחר"><img src="${facePic(k)}" alt=""><b><small>התור של</small><span translate="no">${escT(k.n)}</span></b></button>`);speak('התור של '+k.n)},
  lot=()=>{let l=KIDS.filter(k=>!S.had.includes(k.key));if(!l.length){const last=S.had.at(-1);S.had=[];l=KIDS.filter(k=>k.key!=last);if(!l.length)l=KIDS}if(l.length)turn(l[Math.random()*l.length|0])};
 /* a small card in the corner. It can be dragged, when it covers something */
 const POS={};const chip=(c,k,h)=>{const d=document.createElement('div');d.className='oth1 '+c;d.innerHTML=h+`<button class="otx" aria-label="להסיר" title="להסיר">${cross}</button>`;const p=POS[c];if(p)Object.assign(d.style,p);$('.oti').append(d);let s=null,mv=false;
  d.onpointerdown=e=>{if(e.target.closest('.otx'))return;const r=d.getBoundingClientRect();s=[e.clientX,e.clientY,r.left,r.top,r.width,r.height];mv=false};
  d.onpointermove=e=>{if(!s)return;if(!mv&&Math.hypot(e.clientX-s[0],e.clientY-s[1])<10)return;if(!mv){mv=true;d.setPointerCapture(e.pointerId)}const b=$('.ots').getBoundingClientRect(),x=Math.max(0,Math.min(b.width-s[4],s[2]+e.clientX-s[0]-b.left)),y=Math.max(0,Math.min(b.height-s[5],s[3]+e.clientY-s[1]-b.top));POS[c]={left:x/b.width*100+'%',top:y/b.height*100+'%',right:'auto'};Object.assign(d.style,POS[c])};
  d.onpointerup=d.onpointercancel=()=>{s=null};
  d.addEventListener('click',e=>{if(mv){mv=false;e.stopPropagation();return}if(e.target.closest('.otx')){if(k=='time')tOff();else{S.who=null;d.remove()}H.focus();return}if(k=='who')return lot();if(T.done)return tOff();if(T.on){T.left=left();T.on=false}else{T.end=Date.now()+T.left*1000;T.on=true}tDraw()},true)};
 /* ---------- well done ---------- */
 const star=()=>{snd();ding([[659,0],[784,.12],[988,.24],[1319,.36]]);$('.otg')?.remove();const g=document.createElement('div'),C=['#1cb0f6','#58cc02','#ffc83d','#f2636a','#a560e8','#ff9600'];g.className='otg';g.setAttribute('role','status');g.innerHTML='<b>כל הכבוד!</b>'+(quiet()?'':Array.from({length:60},(_,i)=>`<i style="left:${Math.random()*100}%;background:${C[i%6]};--x:${Math.random()*160-80}px;--r:${Math.random()*1400-700}deg;animation-duration:${1.6+Math.random()*1.4}s;animation-delay:${Math.random()*.6}s;${i%3?'':'border-radius:50%'}"></i>`).join(''));$('.ots').append(g);setTimeout(()=>g.classList.add('out'),2400);setTimeout(()=>g.remove(),2900)};
 /* ---------- slides that move on alone. They wait while the screen is dark, while a game is played and while something of these tools is open ---------- */
 let aT=0,aE=0;const arm=()=>{clearInterval(aT);const l=$('.ota');l.hidden=!S.auto||T&&0;if(!S.auto)return;aE=Date.now()+S.auto*1000;let was=Date.now();l.hidden=false;
  aT=setInterval(()=>{const n=Date.now();if(H.busy()||S.pan){aE+=n-was;was=n;return}was=n;const k=Math.max(0,(aE-n)/(S.auto*1000));l.style.transform=`scaleX(${1-k})`;if(k>0)return;const d=H.dk(),j=dayStep(d,1),v=daySeen(d);if(RH.sq){RH.fw();aE=Date.now()+S.auto*1000}else if(j>=0)H.step(j);else if(S.loop&&v.length>1)H.step(v[0]);else{S.auto=0;arm();mark();say1('זאת השקופית האחרונה')}},200)};
 const say1=t=>SITE.say(t);
 /* ---------- the tray, and what each tool asks ---------- */
 const mark=()=>{const b=bar?.querySelector('[data-f=tl]');if(!b)return;b.setAttribute('aria-expanded',S.pan=='tray');b.classList.toggle('on',!!(S.tool||S.auto||S.pan=='tray'));bar.querySelector('[data-f=jp]')?.setAttribute('aria-expanded',S.pan=='jump')},
  pal=(h,x)=>`<div class="otq" role="toolbar" aria-label="${x}">${h}<button data-ot="end" class="otd" title="לסיים" aria-label="לסיים">${cross}</button></div>`,
  on=t=>{S.tool=S.tool==t?null:t;$('.otq')?.remove();const p=S.tool=='pen'?pal(INK.map(([c,n],i)=>`<button data-ot="ink" data-v="${i}" aria-pressed="${i==S.ink}" aria-label="${n}" title="${n}"><i style="background:${c}"></i></button>`).join('')+'<button data-ot="clean">לנקות</button>','עיפרון'):S.tool=='spot'?pal(RAD.map(([n],i)=>`<button data-ot="rad" data-v="${i}" aria-pressed="${i==S.rad}" aria-label="${n}" title="${n}"><i class="r${i}"></i></button>`).join(''),'זרקור'):S.tool=='cur'?pal('','וילון'):'';if(p)$('.ots').insertAdjacentHTML('beforeend',p);$('.otl').hidden=S.tool!='spot';if(S.tool=='spot')light();curt();ink();mark()},
  hd=t=>`<div class="oth2"><button data-ot="tray" aria-label="חזרה לכלים" title="חזרה">${ic('back').replace('<path','<path transform="rotate(180 12 12)"')}</button><b>${t}</b></div>`,
  PN={tray:()=>`<div class="ott" role="toolbar" aria-label="כלים">${L.map(([k,n,i])=>`<button data-ot="t" data-v="${k}" aria-pressed="${k==S.tool||k=='time'&&!!T||k=='who'&&!!S.who||k=='auto'&&!!S.auto}">${ic(i)}<span>${n}</span></button>`).join('')}</div>`,
   time:()=>hd('כמה זמן?')+`<div class="otn">${[30,60,120,180,300,600,900,1200].map(s=>`<button data-ot="tm" data-v="${s}">${long(s)}</button>`).join('')}</div>${T?'<button class="otr" data-ot="tmx">להסיר את הטיימר</button>':''}`,
   who:()=>hd('מי בתור?')+(KIDS.length?`<button class="go" data-ot="lot">להפתיע אותנו</button><div class="otf">${KIDS.map(k=>`<button data-ot="kid" data-v="${escT(k.key)}"${S.had.includes(k.key)?' class="had"':''}><img src="${facePic(k)}" alt=""><span translate="no">${escT(k.n)}</span></button>`).join('')}</div>`:'<p>עוד אין תלמידים באתר.<br>מוסיפים אותם בהגדרות, והם יופיעו כאן.</p>'),
   auto:()=>hd('לעבור לבד לשקופית הבאה')+`<div class="otn">${[[0,'בלי'],...[5,10,20,30,60,120].map(s=>[s,long(s)])].map(([s,n])=>`<button data-ot="au" data-v="${s}" aria-pressed="${S.auto==s}">${n}</button>`).join('')}</div><button class="wz-sw" role="switch" aria-checked="${S.loop}" data-ot="loop"><span>בסוף מתחילים שוב</span><i></i></button>`,
   jump:()=>{const d=H.dk(),v=daySeen(d);return`<div class="oth2"><b>לאיזו שקופית?</b><button data-ot="end0" aria-label="סגירה" title="סגירה">${cross}</button></div><div class="otj">${v.map((i,n)=>`<button data-ot="go" data-v="${i}"${i==d.at?' aria-current="true"':''}><span class="sn">${RH.pics.has(i)?`<img src="${RH.pics.get(i)}" alt="">`:''}</span><b>${n+1}. ${escT(RH.names(i))}</b></button>`).join('')}</div>`}},
  pan=k=>{S.pan=k;const p=$('.otp');p.hidden=!k;box.classList.toggle('opn',!!k);p.className='otp o-'+(k||'');if(k){p.innerHTML=PN[k]();p.scrollTop=0;if(k=='jump'){RH.ask=[...new Set([...RH.ask,...daySeen(H.dk())])].filter(i=>!RH.pics.has(i));RH.more();const c=p.querySelector('[aria-current]');c?.scrollIntoView({block:'center'});c?.focus({preventScroll:true})}else if(pan.key)p.querySelector('button')?.focus({preventScroll:true})}mark();H.wake()};
 const wire=()=>{const c=$('.otk'),live=new Map;
  c.onpointerdown=e=>{e.preventDefault();c.setPointerCapture(e.pointerId);const s={c:INK[S.ink][0],p:[at(e)]};live.set(e.pointerId,s);mine().push(s);ink()};
  c.onpointermove=e=>{const s=live.get(e.pointerId);if(!s)return;for(const x of e.getCoalescedEvents?.()||[e])s.p.push(at(x));cancelAnimationFrame(c._r);c._r=requestAnimationFrame(ink)};
  c.onpointerup=c.onpointercancel=e=>live.delete(e.pointerId);
  const l=$('.otl');let pd=null;l.onpointermove=e=>{if(e.pointerType!='mouse'&&!pd)return;[lx,ly]=at(e);light()};
  l.onpointerdown=e=>{pd=[e.clientX,e.clientY];[lx,ly]=at(e);light();l.setPointerCapture(e.pointerId)};
  /* a clean press inside the light reaches what is under it */
  l.onpointerup=e=>{const p=pd;pd=null;if(!p||Math.hypot(e.clientX-p[0],e.clientY-p[1])>12)return;const f=H.sE()?.f,w=f?.contentWindow,[x,y]=at(e);let n=w?.document.elementFromPoint(x*w.innerWidth,y*w.innerHeight);for(;n&&n.nodeType==1;n=n.parentElement)if(/^(BUTTON|A|INPUT)$/.test(n.tagName)||n.onclick||n.dataset?.say!=null&&n.hasAttribute('data-say')){n.click?n.click():n.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));break}};l.onpointercancel=()=>{pd=null};
  const q=$('.otc');let cd=null;q.onpointerdown=e=>{cd=[at(e)[1],S.cur.get(S.at)||0];q.setPointerCapture(e.pointerId)};q.onpointermove=e=>{if(cd)pull(cd[1]+at(e)[1]-cd[0])};q.onpointerup=q.onpointercancel=()=>{cd=null};q.onkeydown=e=>{const d={ArrowDown:.06,ArrowUp:-.06}[e.key];if(d){e.preventDefault();e.stopPropagation();pull((S.cur.get(S.at)||0)+d)}};
  box.addEventListener('keydown',e=>{if(S.pan&&/^(Arrow|Page|Home|End)/.test(e.key)){e.preventDefault();e.stopPropagation();const l=[...$('.otp').querySelectorAll('button')],i=l.indexOf(document.activeElement),n=l[i+({ArrowLeft:1,ArrowDown:1,ArrowRight:-1,ArrowUp:-1}[e.key]||0)];n?.focus()}});
  box.addEventListener('click',e=>{const b=e.target.closest('[data-ot]');if(!b)return;const o=b.dataset.ot,v=b.dataset.v;e.stopPropagation();
   if(o=='t'){if(v=='star'){pan(null);star()}else if(v=='pen'||v=='spot'||v=='cur'){pan(null);on(v)}else pan(v)}
   if(o=='tray')pan('tray');if(o=='end0'){pan(null);H.focus()}if(o=='end'){on(S.tool);H.focus()}
   if(o=='ink'||o=='rad'){S[o]=+v;b.parentNode.querySelectorAll(`[data-ot=${o}]`).forEach(x=>x.setAttribute('aria-pressed',x==b));if(o=='rad')light()}
   if(o=='clean'){S.marks.delete(S.at);ink()}
   if(o=='tm')tGo(+v);if(o=='tmx'){tOff();pan(null)}
   if(o=='lot'){pan(null);lot()}if(o=='kid'){const k=KIDS.find(k=>k.key==v);pan(null);if(k)turn(k)}
   if(o=='au'){S.auto=+v;arm();pan(null);H.focus();if(S.auto)say1('השקופיות עוברות לבד')}
   if(o=='loop'){S.loop=!S.loop;b.setAttribute('aria-checked',S.loop)}
   if(o=='go'){pan(null);H.step(+v);H.focus()}})};
 RH.onpic=(i,u)=>{if(S?.pan!='jump')return;const s=$(`[data-ot=go][data-v="${i}"] .sn`);if(s&&!s.firstChild)s.innerHTML=`<img src="${u}" alt="">`};
 addEventListener('resize',()=>{if(S)setTimeout(()=>{if(!S)return;ink();if(S.tool=='spot')light()},60)});
 return{open,get on(){return!!(S&&(S.pan||S.tool))},
  press(k){pan.key=!!document.querySelector('#fs .fc :focus-visible');if(k=='tl')pan(S.pan&&S.pan!='jump'?null:'tray');if(k=='jp')pan(S.pan=='jump'?null:'jump')},
  /* a press outside only closes what is open */
  out(t){if(S?.pan&&!t.closest?.('.otp,[data-f=tl],[data-f=jp]')){pan(null);return true}},
  esc(){if(!S)return false;if(S.pan){pan(null);H.focus();return true}if(S.tool){on(S.tool);return true}return false},
  slide(i){if(!S)return;S.at=i;$('.otg')?.remove();if(S.pan=='jump')pan(null);ink();curt();if(S.auto)arm()},
  shut(){if(!S)return;tOff();clearInterval(aT);S=null;for(const k in POS)delete POS[k];box?.remove();box=null}}})();
