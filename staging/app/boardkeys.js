/* two helpers over a board on the whole screen, each opened only by its own button and closed again by it:
     FP   the search: words that are said at once (or join the sentence), other boards, the topics
     KB   large letters on the screen. What is written is read aloud, and the symbols that fit it are offered above the letters
   They never open by themselves, and every board starts without them (the owner, Dec 29 2026) */
const FP={el:null,q:'',
 flip(){FP.el?FP.shut():FP.open()},
 btn(on){const b=document.querySelector('#fs [data-bo=find]');b?.setAttribute('aria-expanded',on);b?.classList.toggle('open',on)},
 shut(){const x=FP.el;if(!x)return;FP.el=null;drop(x);x.remove();FP.btn(false)},
 open(){const x=FP.el=document.createElement('div');x.id='bfp';x.dir='rtl';x.setAttribute('role','dialog');x.setAttribute('aria-label','לחפש מילה או לוח אחר');
  x.innerHTML=`<div class="bfi"><div class="bft"><label class="find">${srcI}<input type="search" placeholder="מילה או לוח" aria-label="חיפוש מילה או לוח" autocomplete="off" enterkeyhint="search"><button type="button" aria-label="ניקוי החיפוש" data-fx hidden>${cross}</button></label></div><div class="bfr"></div></div>`;
  document.querySelector('#fs').append(x);const Q=x.querySelector('input'),R=x.querySelector('.bfr');let t,n=12;
  const show=()=>{const v=Q.value.trim();x.querySelector('[data-fx]').hidden=!Q.value;drop(R);R.innerHTML=v?BF.html(v,n):BF.topics();R.querySelectorAll('.tg>li').forEach(watch)};
  const topic=g=>{drop(R);R.innerHTML=`<div class="bfh"><h2>${BTOPIC[g].n}</h2><button class="go wt" data-fall>${ic('back').replace('<path','<path transform="rotate(180 12 12)"')}<span>כל הנושאים</span></button></div><ul class="tg">${BOARDS.filter(b=>b.g==g&&!b.off).map(b=>bcard([b])).join('')}</ul>`;R.querySelectorAll('.tg>li').forEach(watch);x.scrollTop=0;R.querySelector('.tg button')?.focus({preventScroll:true})};
  Q.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{n=12;show()},140)};Q.onkeydown=e=>{if(e.key=='Enter'){clearTimeout(t);show();if(matchMedia('(pointer:coarse)').matches)Q.blur()}};
  x.addEventListener('click',e=>{if(e.target.closest('[data-fx]')){Q.value='';show();Q.focus()}if(e.target.closest('[data-fall]'))show()});
  BF.on(R,{word:(w,k)=>KB.say(w,k),more:()=>{n=60;const y=x.scrollTop;show();x.scrollTop=y},topic,board:(id,at)=>openB(id,0,at)});
  show();FP.btn(true);if(!mstill())x.animate([{opacity:0,transform:'translateY(-12px)'},{opacity:1,transform:'none'}],{duration:220,easing:'cubic-bezier(.2,.9,.3,1)'});if(!matchMedia('(pointer:coarse)').matches)Q.focus({preventScroll:true})}};
const KB={el:null,h:0,t:'',n123:false,
 get abc(){try{return localStorage.getItem('gs-kabc')=='1'}catch{return false}},
 rows(){const l=BO.lang;return KB.n123?['1234567890',l=='ar'?'؟!.،-+=:':'?!.,-+=:']:l=='en'?KB.abc?['abcdefghi','jklmnopqr','stuvwxyz']:['qwertyuiop','asdfghjkl','zxcvbnm']:l=='ru'?KB.abc?['абвгдеёжзий','клмнопрстуф','хцчшщъыьэюя']:['йцукенгшщзхъ','фывапролджэ','ячсмитьбюё']:l=='ar'?KB.abc?['ابتثجحخدذرز','سشصضطظعغفق','كلمنهويةى','أإآءئؤ']:['ضصثقفغعهخحج','شسيبلاتنمكط','ذدزظوةىر','أإآءئؤ']:KB.abc?['אבגדהוזחט','יכלמנסעפצ','קרשתךםןףץ']:['קראטוןםפ','שדגכעיחלךף','זסבהנמצתץ']},
 flip(){KB.el?KB.shut():KB.open()},
 btn(on){document.querySelector('#fs [data-bo=key]')?.setAttribute('aria-pressed',on)},
 room(){const F=document.querySelector('#fs'),h=KB.el?KB.el.offsetHeight:0;/* on a large screen the board makes room for the letters. On a phone they lie over its lower part */const k=h&&innerHeight/AZ-h>470?h:0;KB.h=k;F.style.setProperty('--kb',k+'px');document.querySelector('#fs .bh')?._re?.()},
 shut(){const x=KB.el;if(!x)return;KB.el=null;x.remove();KB.t='';KB.btn(false);KB.room()},
 open(){const x=KB.el=document.createElement('div');x.id='kyb';x.setAttribute('role','group');x.setAttribute('aria-label','מקלדת');const l=BO.lang,rtl=rtlOf(l);x.dir=rtl?'rtl':'ltr';
  x.innerHTML=`<div class="ky-s" aria-label="סמלים שמתאימים"></div><div class="ky-t"><button class="go" data-ky="say" aria-label="להשמיע" title="להשמיע">${spk}</button><input inputmode="none" maxlength="120" aria-label="מה שנכתב" placeholder="${{he:'כותבים כאן',en:'Write here',ru:'Пишите здесь',ar:'اكتب هنا'}[l]}" autocomplete="off"><button data-ky="bk" aria-label="למחוק אות" title="למחוק אות">${ic('mback')}</button><button data-ky="cl" aria-label="לנקות הכול" title="לנקות הכול">${cross}</button></div><div class="ky-k"></div>`;
  document.querySelector('#fs').append(x);const I=x.querySelector('input'),K=x.querySelector('.ky-k'),S=x.querySelector('.ky-s');let sg=[],t;
  const keys=()=>{K.innerHTML=KB.rows().map(r=>`<div class="ky-r" dir="${rtl&&KB.abc&&!KB.n123?'rtl':'ltr'}">${[...r].map(c=>`<button data-kc="${c}">${c}</button>`).join('')}</div>`).join('')+`<div class="ky-r"><button class="ky-w" data-ky="123">${KB.n123?{he:'אבג',en:'abc',ru:'абв',ar:'أبت'}[l]:'123'}</button><button class="ky-sp" data-kc=" " aria-label="רווח">${{he:'רווח',en:'space',ru:'пробел',ar:'مسافة'}[l]}</button><button class="ky-w" data-ky="abc" aria-pressed="${KB.abc}">${{he:'א׳ ב׳',en:'A B C',ru:'А Б В',ar:'أ ب ت'}[l]}</button></div>`};
  /* the symbols that fit all that was written, or its last word */
  const offer=()=>{const v=I.value.trim();x.querySelectorAll('[data-ky=say],[data-ky=bk],[data-ky=cl]').forEach(b=>b.disabled=!I.value);let r=[];if(v&&l=='he'){r=BF.find(v).w;const w=v.split(/\s+/).at(-1);if(r.length<3&&w!=v&&w.length>1)r=[...r,...BF.find(w).w.filter(y=>!r.some(z=>z.w==y.w))]}else if(v)r=BF.by(v,l);sg=r.slice(0,innerWidth<641?8:12);S.innerHTML=sg.map((w,i)=>`<button data-ks="${i}">${symI({from:[w.pic]},0)}<span>${escT(trW(w.w))}</span></button>`).join('');S.scrollLeft=0};
  const later=()=>{clearTimeout(t);t=setTimeout(offer,120)};I.oninput=()=>{x.querySelectorAll('[data-ky=say],[data-ky=bk],[data-ky=cl]').forEach(b=>b.disabled=!I.value);later()};
  const put=c=>{const a=I.selectionStart??I.value.length,z=I.selectionEnd??a;if(c==null){if(a==z&&a)I.setRangeText('',a-1,a,'end');else I.setRangeText('',a,z,'end')}else if(I.value.length<120)I.setRangeText(c,a,z,'end');I.oninput()};
  const say=()=>{const v=I.value.trim();if(!v)return;KB.say({w:v,say:v,my:1});if(BO.sent){I.value='';offer()}};
  I.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();say()}};
  /* the place in the text is kept while the letters are pressed */
  x.addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()});
  x.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.kc!=null)put(d.kc);else if(d.ks!=null)KB.say(sg[+d.ks],b);else if(d.ky=='say')say();else if(d.ky=='bk')put(null);else if(d.ky=='cl'){I.value='';offer()}else if(d.ky=='123'){KB.n123=!KB.n123;keys();KB.room()}else if(d.ky=='abc'){try{localStorage.setItem('gs-kabc',KB.abc?'0':'1')}catch{}KB.n123=false;keys();KB.room()}if(d.ky&&!b.isConnected)x.querySelector(`[data-ky="${d.ky}"]`)?.focus({preventScroll:true})});
  KB.n123=false;keys();offer();KB.btn(true);KB.room();if(!mstill())x.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.9,.3,1)'});I.focus({preventScroll:true})},
 /* a word from the search or from the letters: it is said, shown in the bubble, and joins the sentence when there is one */
 say(x,k){const say=x.say||x.w;if(BO.sent){const h=x.my?'':symI({from:[x.pic]},0);SEN.push({w:x.w,say,h,my:x.my||undefined});senDraw(1)}const s=document.querySelector('#fs .bub span');if(s){s.textContent=trW(x.w);s.closest('.bh')?.classList.remove('nw')}if(!x.my&&!BO.voice)return;/* the button that says what was written always says it */BO.lang=='he'?speak(say):sayF(trV(x.w),BO.lang)}};
addEventListener('resize',()=>{if(KB.el)KB.room()});
