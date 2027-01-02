/* the phone as a full remote. The computer that presents (the host) sends what is on its slide, and the phone draws the same slide.
   A touch on the phone happens on the computer: a press, a drag from place to place, inside every kind of slide and every game.
   The same phone screen is used twice: on a real phone, and inside the "phone remote" window on the computer. */
Object.assign(I,{mfull:'M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6',rcall:'M4 5h7v6H4ZM13 5h7v6h-7ZM4 13h7v6H4ZM13 13h7v6h-7Z',rcend:'M6 6h12v12H6Z'});
const rcId=()=>Math.random().toString(36).slice(2,10),rcStill=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('ax-still');

/* ---------- small enough to travel ---------- */
const rcZip=window.CompressionStream&&window.DecompressionStream?1:0;
const rcPack=async(o,z)=>{const t=JSON.stringify(o);if(!z||t.length<900)return'j'+btoa(String.fromCharCode(...new TextEncoder().encode(t)));const a=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return'z'+btoa(s)};
const rcOpen=async s=>{const a=Uint8Array.from(atob(s.slice(1)),c=>c.charCodeAt(0));return JSON.parse(s[0]=='j'?new TextDecoder().decode(a):await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).text())};

/* ---------- the computer ---------- */
/* what is shown in a presentation with days, by the same rules as pSees, pStep, pLand and dayJumpy in m/deck.html:
   fixed slides always, and of the day slides only those of the day that was picked (dk.pd), or of today until one is picked */
const dayWk=dk=>{const l=dk.sl||[],id=new Map(l.map((x,i)=>[x.id,i])),wsOf=x=>x._dayOf&&id.has(x._dayOf)?l[id.get(x._dayOf)]:null,
  dayI=(w,x)=>{for(let n=0;n<6;n++)if(w.dayGo?.[n]==x.id)return n;return x._dayOf==w.id&&x._dayN!=null?+x._dayN:-1},
  has=(w,n,x)=>w.dayGo?.[n]==x.id||x._dayOf==w.id&&dayI(w,x)==n,first=(w,n)=>l.findIndex(x=>has(w,n,x)),
  far=(w,b,f)=>{const a=l.indexOf(w);return b>=0&&(b<a||l.slice(a+1,b).some(x=>x._dayOf!=w.id&&f(x)))},
  jump=(w,n)=>(w.dayJump||!w.dayV&&[0,1,2,3,4,5].some(m=>far(w,l.findIndex(x=>w.dayGo[m]==x.id),x=>!Object.values(w.dayGo).includes(x.id))))&&far(w,first(w,n),()=>true),
  on=w=>{const p=dk.pd?.[w.id];if(p!=null)return p;const t=new Date().getDay();return t>5||jump(w,t)?-1:t},
  sees=i=>{const w=wsOf(l[i]);if(!w)return true;const n=w.dayGo?on(w):-1;return n>=0&&has(w,n,l[i])};
  return{l,wsOf,dayI,first,jump,sees}},
 dayAny=dk=>!!dk.sl?.[dk.at]&&dk.sl.some(x=>x.dayGo||x._dayOf),
 daySeen=dk=>{const a=Array.from({length:dk.k},(_,i)=>i);if(!dayAny(dk))return a;const W=dayWk(dk);return a.filter(W.sees)},
 /* the place of the next (1) or the previous (-1) slide that is shown, or -1 at the end */
 dayStep=(dk,d)=>{let j=dk.at+d;if(dayAny(dk)){const W=dayWk(dk),x=W.l[dk.at],w=x._dayOf?W.wsOf(x):W.l.find(z=>z.dayGo&&Object.values(z.dayGo).includes(x.id));if(d<0&&w?.dayGo){const n=W.dayI(w,x);if(n>=0&&W.first(w,n)==dk.at&&W.jump(w,n))return W.l.indexOf(w)}while(j>=0&&j<dk.k&&!W.sees(j))j+=d}return j<0||j>=dk.k?-1:j},
 /* straight to a slide of some day: that is the day that is shown now */
 dayLand=dk=>{if(!dayAny(dk))return;const W=dayWk(dk),x=W.l[dk.at],w=W.wsOf(x);if(w?.dayGo&&!W.sees(dk.at)){const n=W.dayI(w,x);if(n>=0)dk.pd={...dk.pd,[w.id]:n}}};
const RH={dk:null,E:null,g:null,gn:'',loc:null,far:new Map(),id:rcId(),q:0,line:[],tok:50,tt:0,busy:false,pics:new Map,ask:[],sl:null,last:'',z:1,
 any(){return this.loc||this.far.size},
 src(){return this.g?this.g.contentWindow:this.E?.f.contentWindow},
 names(i){const k=this.dk;return(k.sl?k.sl[i].title||k.sl[i].t||k.sl[i].items?.[0]?.t||STN[k.sl[i].type]:k.custom?STN[k.custom[i]]:STN[DTY[DECKS[k.d].id][i]])||'שקופית'},
 kind(i){const k=this.dk;return k.sl?k.sl[i].type:k.custom?k.custom[i]:DTY[DECKS[k.d].id][i]},
 open(dk,step,E){if(this.dk&&this.dk!=dk)this.pics.clear();this.dk=dk;this.go=step;this.E=E;this.sl=null;LINK.me()},
 state(all){const k=this.dk;if(!k)return;const v=daySeen(k);this.out({t:'s',n:k.n,at:k.at,k:k.k,v,pn:[dayStep(k,-1)>=0,dayStep(k,1)>=0||!!this.sq],bl:this.bl?1:0,nt:k.sl?.[k.at]?.note?.trim()||'',g:this.g?this.gn||'משחק':0,...(all?{l:Array.from({length:k.k},(_,i)=>[this.names(i),this.kind(i)])}:{})})},
 aim(on){const s=this.src();for(const f of[this.E?.f,this.g])if(f?.contentWindow&&f.contentWindow!=s)f.contentWindow.postMessage({mirIn:{off:1}},'*');s?.postMessage({mirIn:on&&this.any()?{on:1}:{off:1}},'*')},
 start(){this.state(1);this.aim(1)},
 stop(){if(!this.any())this.aim(0)},
 game(f,n){this.g=f;this.gn=n;if(this.any()){this.state();if(!f||f._up)this.aim(1)}},
 gameUp(){if(this.any())this.aim(1)},
 shut(){if(!this.dk)return;this.out({t:'x'});this.aim(0);this.g=null;this.dk=null;this.E=null;this.sl=null;this.ask=[];this.pics.clear();this.loc=null;LINK.me()},
 /* one message to everyone who watches. The next one is made only when this one has left */
 out(m,low){if(this.loc)this.loc(m);if(!this.far.size)return m.t=='m'&&this.ack();rcPack(m,this.z).then(d=>{const q=++this.q,n=Math.ceil(d.length/12000),l=[];for(let i=0;i<n;i++)l.push({h:this.id,q,i,c:n,d:d.slice(i*12000,(i+1)*12000)});if(m.t=='m')l[n-1]._m=1;this.line.push(...l);this.pump()})},
 ack(){this.src()?.postMessage({mirIn:{ack:1}},'*')},
 pump(){const t=performance.now();this.tok=Math.min(50,this.tok+(t-(this.tt||t))*.034);this.tt=t;while(this.line.length&&this.tok>=1){const{_m,...p}=this.line.shift();this.tok--;LINK.emit('gd',p);if(_m)this.ack()}if(this.line.length&&!this.pt)this.pt=setTimeout(()=>{this.pt=0;this.pump()},30);else if(!this.line.length)this.more()},
 /* a finger that came from the phone: [touch number, where it began, where it moved, was it lifted] */
 cur:{},touch(v,p){const c=this.cur[v]||={n:0,done:0},l=[];if(p.n<c.n||p.n==c.done)return;if(p.n!=c.n){c.n=p.n;l.push(['d',...p.d])}for(const m of p.m||[])l.push(['m',...m]);if(p.u){l.push([p.u==2?'c':'u']);c.done=p.n}this.src()?.postMessage({mirIn:{p:l}},'*')},
 hear(v,m){if(!this.dk)return;if(m.p)this.touch(v,m.p);if(m.go>0)this.fw();if(m.go<0){const j=dayStep(this.dk,-1);if(j>=0)this.go(j)}if(Number.isInteger(m.to)&&m.to>=0&&m.to<this.dk.k)this.go(m.to);if(m.hi)this.start();if(m.end)RH.endGame?.();if(m.blank)RH.flip?.();if(m.full)this.src()?.postMessage({mirIn:{full:1}},'*');if(m.pics){this.ask=m.pics.filter(i=>i>=0&&i<this.dk.k);this.more()}},
 /* the small pictures of the slides, one after another, when nothing else is waiting */
 more(){if(this.snap||!this.ask.length||this.line.length>4||!this.E)return;if(!this.sl){if(!this.dump){this.dump=1;this.E.send({dump:1});setTimeout(()=>this.dump=0,3000)}return}const i=this.ask.shift(),u=this.pics.get(i);if(u){this.out({t:'p',i,u});return setTimeout(()=>this.more(),0)}if(!this.sl.slides[i])return this.more();this.snap=1;clearTimeout(this.st);this.st=setTimeout(()=>{this.snap=0;this.more()},4000);this.E.send({snap:[{id:'rc'+i,s:this.sl.slides[i]}],theme:this.sl.theme,st:this.sl.style})}};
addEventListener('message',e=>{if(!RH.dk||!e.data)return;const m=e.data.mirOut;if(m&&e.source==RH.src())return RH.out({t:'m',s:RH.g?'g':'d',m});const d=e.source==RH.E?.f.contentWindow&&e.data.deck;if(!d)return;if(d.dump){RH.sl=d.dump;RH.dump=0;RH.more()}
 if(d.snap&&/^rc/.test(d.snap.id)){const i=+d.snap.id.slice(2),end=u=>{clearTimeout(RH.st);RH.snap=0;if(u){RH.pics.set(i,u);RH.onpic?.(i,u);RH.out({t:'p',i,u})}setTimeout(()=>RH.more(),60)};if(!d.snap.u)return end();const im=new Image;im.onload=()=>{const c=document.createElement('canvas');c.width=288;c.height=162;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,288,162);end(c.toDataURL('image/webp',.7))};im.onerror=()=>end();im.src=d.snap.u}});

/* ---------- the screen of the phone ---------- */
const rcView=(box,send,o={})=>{
 box.classList.add('rc');box.innerHTML=`<div class="rc-in"><div class="rc-hd"><button class="rc-x" aria-label="לסיים את השליטה">${cross}</button><div class="rc-nm"><b></b><small aria-live="polite"></small></div><button class="rc-k" aria-pressed="false" aria-label="להחשיך את המסך"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H4zM9 20h6M12 16v4M7.5 8l9 5"/></svg></button></div><div class="rc-st"><div class="rc-fr"><div class="rc-ly" role="application" aria-label="השקופית. נגיעה כאן פועלת במחשב"></div></div><div class="rc-ld"><i></i>השקופית בדרך</div><button class="rc-nt" aria-expanded="false" hidden>${ic('ed_nt')}<span></span></button></div><div class="rc-br"><button class="rc-t" aria-pressed="false">${ic('mfull')}<span>להגדיל</span></button><button class="rc-a">${ic('rcall')}<span>כל השקופיות</span></button><button class="rc-p" aria-label="לשקופית הקודמת">${ic('back').replace('<path','<path transform="rotate(180 12 12)"')}<span>הקודמת</span></button><button class="rc-n" aria-label="לשקופית הבאה"><span>הבאה</span>${ic('back')}</button><button class="rc-e">${ic('rcend')}לסיים את המשחק</button></div><div class="rc-sh" hidden><div class="rc-hd"><b>כל השקופיות</b><button class="rc-sx" aria-label="לסגור את הרשימה">${cross}</button></div><ul></ul></div><div class="rc-ms" hidden></div></div>`;
 const $q=s=>box.querySelector(s),inn=$q('.rc-in'),st=$q('.rc-st'),fr=$q('.rc-fr'),ly=$q('.rc-ly'),sh=$q('.rc-sh'),F={},V={W:16,H:9,rt:false,s:null,l:[],pics:new Map,off:false};
 /* the frame that draws: one for slides and one for games */
 const frame=s=>{if(F[s])return F[s];const f=document.createElement('iframe');f.title='מה שמופיע במחשב';f.tabIndex=-1;f.setAttribute('aria-hidden','true');f.src=s=='g'?'h/m/playview.html':'m/deckview.html';fr.prepend(f);return F[s]={f,up:false,w:0,h:0}};
 const fit=()=>{const W=box.clientWidth,H=box.clientHeight;if(!W||!H)return;const w=V.rt?H:W,h=V.rt?W:H;inn.style.cssText=V.rt?`width:${w}px;height:${h}px;left:${W}px;transform-origin:0 0;transform:rotate(90deg)`:'';box.classList.toggle('ls',w>h*1.15);box.classList.toggle('rt',V.rt);const a=st.clientWidth,b=st.clientHeight,k=Math.min(a/V.W,b/V.H);fr.style.width=V.W*k+'px';fr.style.height=V.H*k+'px';for(const x of Object.values(F))if(x.w){x.f.style.width=x.w+'px';x.f.style.height=x.h+'px';x.f.style.transform=`scale(${V.W*k/x.w})`}};
 const ro=new ResizeObserver(fit);ro.observe(box);
 const show=(s)=>{V.src=s;const x=F[s];V.W=x.w;V.H=x.h;for(const k in F)F[k].f.classList.toggle('on',k==s);box.classList.add('rdy');fit()};
 const heard=e=>{const s=Object.keys(F).find(k=>F[k].f.contentWindow==e.source),m=s&&e.data&&e.data.mirOut;if(!m)return;if(m.ready){F[s].up=true;if(F[s].wait){send({full:1})}}if(m.lost)send({full:1});if(m.seen){show(s)}};addEventListener('message',heard);
 const paint=()=>{const s=V.s;if(!s)return;$q('.rc-nm b').textContent=s.g||s.n;$q('.rc-nm small').textContent=s.g?`משחק מתוך ${s.n}`:s.v?`שקופית ${s.v.indexOf(s.at)+1} מתוך ${s.v.length}`:`שקופית ${s.at+1} מתוך ${s.k}`;box.classList.toggle('gm',!!s.g);{const n=$q('.rc-nt'),t=s.g?'':s.nt||'';n.hidden=!t;if(n._t!=t+s.at){n._t=t+s.at;n.lastChild.textContent=t;n.setAttribute('aria-expanded',false)}}$q('.rc-k').setAttribute('aria-pressed',!!s.bl);$q('.rc-p').disabled=s.pn?!s.pn[0]:!s.at;$q('.rc-n').disabled=s.pn?!s.pn[1]:s.at>=s.k-1;mark()};
 const mark=()=>sh.querySelectorAll('[data-i]').forEach(b=>{const on=+b.dataset.i==V.s?.at;b.setAttribute('aria-current',on);});
 const list=on=>{if(on==!sh.hidden&&!sh._out)return;if(on){sh.querySelector('ul').innerHTML=(V.s.v||V.l.map((_,i)=>i)).filter(i=>V.l[i]).map((i,p)=>{const[n,k]=V.l[i];return`<li><button data-i="${i}"><span><img src="${V.pics.get(i)||`m/t-${escT(k)}.webp`}" alt="" onerror="this.style.opacity=0"></span><b><i>${p+1}</i>${escT(n)}</b></button></li>`}).join('');sh.hidden=false;sh._out=0;mark();sh.querySelector('[aria-current=true]')?.scrollIntoView({block:'center'});const a=V.s.at,q=V.l.map((_,i)=>i).filter(i=>!V.pics.has(i)).sort((x,y)=>Math.abs(x-a)-Math.abs(y-a));if(q.length)send({pics:q});fadeV(sh.querySelector('ul'));if(!rcStill())sh.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.8,.3,1)'});sh.querySelector('.rc-sx').focus({preventScroll:true})}
  else{const end=()=>{sh.hidden=true;sh._out=0};if(rcStill())return end();sh._out=1;sh.animate([{transform:'none'},{transform:'translateY(100%)'}],{duration:240,easing:'ease-in'}).onfinish=end}};
 const say=t=>{const m=$q('.rc-ms');m.hidden=!t;m.innerHTML=t||''};
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.i){send({to:+b.dataset.i});V.s.at=+b.dataset.i;paint();return list(false)}const c=b.className;if(c=='rc-nt')return b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!='true');if(c=='rc-n')send({go:1});if(c=='rc-p')send({go:-1});if(c=='rc-a')list(true);if(c=='rc-sx')list(false);if(c=='rc-e')send({end:1});if(c=='rc-k')send({blank:1});if(c=='rc-t'){V.rt=!V.rt;b.setAttribute('aria-pressed',V.rt);b.lastElementChild.textContent=V.rt?'להקטין':'להגדיל';fit()}if(c=='rc-x'||c=='rc-cl')o.close?.()});
 /* a finger on the slide */
 let T=null,no=0;const pt=e=>{const r=ly.getBoundingClientRect(),a=(e.clientX-r.left)/r.width,b=(e.clientY-r.top)/r.height,c=v=>Math.round(Math.max(.001,Math.min(.999,v))*1e4)/1e4;return V.rt?[c(b),c(1-a)]:[c(a),c(b)]};
 const ring=(x,y,on)=>{let r=fr.querySelector('.rc-rg');if(!r){r=document.createElement('i');r.className='rc-rg';fr.append(r)}r.style.left=x*100+'%';r.style.top=y*100+'%';r.classList.toggle('on',on)};
 const flush=u=>{if(!T)return;clearTimeout(T.t);T.t=0;const m=T.m.splice(0);if(m.length>6)m.splice(1,m.length-6);T.at=performance.now();const p={n:T.n,d:T.d,m:m.length?m:[T.p],...(u?{u}:{})};send({p});if(u&&!o.near)setTimeout(()=>send({p}),130)};
 ly.addEventListener('pointerdown',e=>{if(T||V.off||!V.s||e.button>0)return;e.preventDefault();try{ly.setPointerCapture(e.pointerId)}catch{}const p=pt(e);T={id:e.pointerId,n:Date.now()+(++no%2),d:[...p,Math.round(20/(V.rt?ly.getBoundingClientRect().height:ly.getBoundingClientRect().width)*1e4)/1e4],m:[],p,at:0,t:0};ring(...p,true);try{navigator.vibrate?.(8)}catch{}flush();T.k=setInterval(()=>performance.now()-T.at>700&&flush(),350)});
 ly.addEventListener('pointermove',e=>{if(!T||e.pointerId!=T.id)return;const p=pt(e);if(p[0]==T.p[0]&&p[1]==T.p[1])return;T.p=p;T.m.push(p);ring(...p,true);if(!T.t)T.t=setTimeout(flush,Math.max(0,(o.near?16:42)-(performance.now()-T.at)))});
 const up=(e,u)=>{if(!T||e.pointerId!=T.id)return;clearInterval(T.k);ring(...T.p,false);flush(u);T=null};ly.addEventListener('pointerup',e=>up(e,1));ly.addEventListener('pointercancel',e=>up(e,2));['touchstart','touchmove','contextmenu'].forEach(k=>ly.addEventListener(k,e=>e.preventDefault(),{passive:false}));
 frame('d');fit();
 return{V,say,off(t){V.off=!!t;box.classList.toggle('off',!!t);say(t?`<div class="rc-ld on"><i></i>${t}</div>`:'')},over(t){V.off=true;list(false);say(`<h3>${t}</h3><button class="rc-cl">סגירה</button>`)},
  got(m){if(m.t=='s'){V.s={...V.s,...m};if(m.l){V.l=m.l;if(m.l.some(x=>x[1]=='sgame'))setTimeout(()=>frame('g'),1500)}if(!V.s.g&&F.d?.w&&V.src=='g')show('d');paint()}
   if(m.t=='m'){const x=frame(m.s);if(!x.up){x.wait=1;return}if(m.m.F){x.w=m.m.w;x.h=m.m.h;x.f.style.width=x.w+'px';x.f.style.height=x.h+'px';x.ok=1}if(x.ok)x.f.contentWindow.postMessage({mirV:m.m},'*')}
   if(m.t=='p'){V.pics.set(m.i,m.u);const i=sh.querySelector(`[data-i="${m.i}"] img`);if(i){i.style.opacity='';i.src=m.u}}},
  end(){ro.disconnect();removeEventListener('message',heard);if(T)clearInterval(T.k);T=null;box.innerHTML='';box.className=box.className.replace(/\brc\b|\bls\b|\brt\b|\bgm\b|\brdy\b|\boff\b/g,'').trim()}}};

/* ---------- between a phone and a computer of the same teacher. They find each other through closed notes in the account, and then talk straight to
   each other (WebRTC, always encrypted). Where the network does not allow that, the same words go through the account, closed with its key ---------- */
const rcNet={iceServers:[{urls:'stun:stun.l.google.com:19302'}]},rcFound=pc=>new Promise(r=>{if(pc.iceGatheringState=='complete')return r();const t=setTimeout(r,2200);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState=='complete'){clearTimeout(t);r()}})});
/* words that go through the account: one note for each direction, with everything the other side has not confirmed yet */
const rcSlow=(out,inn,hear)=>{const W=RC.wire,S={q:[],n:0,got:0,due:0,at:0,busy:0,dead:0,slow:1};
 const kick=()=>{if(S.dead||S.busy||S.t)return;const wait=S.q.some(x=>x[2]),fresh=S.q.some(x=>!x[2]);if(!S.due&&(wait||!fresh))return;S.t=setTimeout(async()=>{S.t=0;S.busy=1;S.due=0;const l=[];let z=0;for(const x of S.q){if(l.length&&z+x[1].length>600000)break;z+=x[1].length;x[2]=1;l.push([x[0],x[1]])}S.at=Date.now();try{await W.put(out,{a:S.got,l})}catch{for(const x of S.q)x[2]=0;await new Promise(r=>setTimeout(r,1500))}S.busy=0;kick()},Math.max(0,240-(Date.now()-S.at)))};
 S.send=t=>{if(S.q.length&&Date.now()-S.old>45000)return S.stuck?.();if(!S.q.length)S.old=Date.now();S.q.push([++S.n,t,0]);kick()};const off=W.listen(inn,m=>{if(S.dead||!m||!Array.isArray(m.l))return;S.q=S.q.filter(x=>x[0]>(m.a||0));S.old=Date.now();let any=0;for(const[i,t]of m.l)if(i>S.got){S.got=i;any=1;S.due=1;hear(t)}kick()});
 S.end=()=>{if(S.dead)return;S.dead=1;clearTimeout(S.t);off();setTimeout(()=>W.drop(out),1500)};return S};
const LINK={st:'wait',hosts:[],ps:new Map,v:rcId(),
 emit(t,d){const s=JSON.stringify(d);if(t=='gu')this.line?.send(s);else for(const p of this.ps.values())p.send?.(s)},
 /* ---- the computer: says that it presents, and answers phones ---- */
 host(live){const k=RH.dk;if(!RC.wire.on())return;RC.wire.put('host',live&&k?{id:RH.id,n:k.n.slice(0,80),w:this.win?1:0,t:Date.now()}:{id:RH.id,x:1,t:Date.now()}).catch(()=>{})},
 me(){const k=RH.dk,on=k&&RC.wire.on();this.st=RC.wire.on()?'ok':'no';
  if(on&&!this.off){this.sweep();this.off=RC.wire.listen('join',m=>this.join(m));this.beat=setInterval(()=>this.host(1),1e5)}
  if(on){const s=k.n+(this.win?1:0);if(this.was!=s){this.was=s;clearTimeout(this.mt);/* only a newer note replaces a waiting one: a lesson saves while it opens, and me() comes twice */this.mt=setTimeout(()=>this.host(1),60)}}
  if(!on&&this.off){clearTimeout(this.mt);this.off();this.off=null;clearInterval(this.beat);this.was='';this.host(0)}
  if(!k){const l=[...this.ps.values()];RH.far.clear();/* the goodbye still has to leave */setTimeout(()=>l.forEach(p=>{if(this.ps.get(p.v)==p)this.ps.delete(p.v);p.end()}),900)}this.tell()},
 /* notes that stayed because a window was closed in the middle */
 sweep(){try{const l=(localStorage.getItem('gs-rk')||'').split(' ').filter(Boolean);localStorage.removeItem('gs-rk');for(const k of l)for(const d of['up-','dn-'])RC.wire.drop(d+k)}catch{}},
 async join(m){if(!m||m.h!=RH.id||!RH.dk||this.seen?.has(m.k)||Date.now()-m.t>9e5)return;(this.seen??=new Set).add(m.k);const old=this.ps.get(m.v);if(old){old.send=null;old.end()}
  const p={v:m.v,z:m.z,end(){p.dead=1;p.slow?.end();try{p.pc?.close()}catch{}}},live=()=>this.ps.get(m.v)==p&&!p.dead;this.ps.set(m.v,p);
  const hear=s=>{if(!live())return;let d;try{d=JSON.parse(s)}catch{return}if(d&&d.h==RH.id)RH.hear(p.v,d)},up=send=>{if(!live()||p.send)return;p.send=send;this.came(p)},lost=()=>{if(live()){p.send=null;this.ps.delete(p.v);p.end();this.left()}};
  try{localStorage.setItem('gs-rk',[...(localStorage.getItem('gs-rk')||'').split(' ').filter(Boolean).slice(-9),m.k].join(' '))}catch{}
  p.slow=rcSlow('dn-'+m.k,'up-'+m.k,s=>{if(s.includes('"bye"'))return lost();if(!p.send)up(t=>p.slow.send(t));hear(s)});p.slow.stuck=lost;
  if(m.o&&window.RTCPeerConnection)try{const pc=p.pc=new RTCPeerConnection(rcNet);pc.ondatachannel=e=>{const c=e.channel;c.onmessage=e=>hear(e.data);c.onclose=lost;const go=()=>{p.slow.end();up(t=>{try{c.readyState=='open'&&c.send(t)}catch{}});p.ch=c};c.readyState=='open'?go():c.onopen=go};
   pc.onconnectionstatechange=()=>{clearTimeout(p.ct);if(pc.connectionState=='failed'&&p.ch)lost();if(pc.connectionState=='disconnected')p.ct=setTimeout(lost,6000)};
   await pc.setRemoteDescription({type:'offer',sdp:m.o});await pc.setLocalDescription(await pc.createAnswer());await rcFound(pc);if(live())await RC.wire.put('ans',{k:m.k,s:pc.localDescription.sdp})}catch{}else RC.wire.put('ans',{k:m.k,s:''}).catch(()=>{})},
 came(p){const was=RH.far.size;clearTimeout(this.lt);RH.far.set(p.v,{z:p.z});RH.z=[...RH.far.values()].every(v=>v.z)?1:0;RH.start();if(!was&&!this.held){if(this.win)document.getElementById('mo').close();SITEOF().say('הטלפון מחובר. עכשיו שולטים ממנו')}this.held=0;this.tell()},
 left(){for(const k of[...RH.far.keys()])if(!this.ps.has(k))RH.far.delete(k);if(RH.far.size)return this.tell();RH.line=[];RH.stop();this.held=1;clearTimeout(this.lt);/* a phone that lost the network for a moment comes back by itself */this.lt=setTimeout(()=>{this.held=0;if(RH.dk&&!RH.far.size)SITEOF().say('הטלפון התנתק')},9000);this.tell()},
 cut(){const l=[...this.ps.values()];this.ps.clear();RH.far.clear();RH.stop();this.held=0;setTimeout(()=>l.forEach(p=>p.end()),900);this.tell()},
 tell(){const b=document.querySelector('#fs .frm');if(b){b.classList.toggle('rc-on',RH.far.size>0);b.setAttribute('aria-label',RH.far.size?'שלט בטלפון, מחובר':'שלט בטלפון')}this.paint?.()},
 /* ---- the phone: knocks, and is let in ---- */
 async dial(h){this.hang();const L=this.line={k:rcId(),send:null},my=()=>this.line==L&&RV.h==h,hear=s=>{if(!my())return;try{const d=JSON.parse(s);if(d.h==h.id)RV.in(d)}catch{}};L.tm=[];const later=(f,n)=>L.tm.push(setTimeout(()=>my()&&f(),n));
  L.end=()=>{L.tm.forEach(clearTimeout);clearTimeout(L.ct);L.off?.();if(L.slow){const s=L.slow;s.send(JSON.stringify({h:h.id,bye:1}));setTimeout(s.end,900)}L.ch&&(L.ch.onclose=null);try{L.pc?.close()}catch{}};
  const open=send=>{if(!my())return;L.up=1;L.send=send;L.tm.forEach(clearTimeout);L.off?.();this.tries=0;RV.back()},lost=()=>{if(!my())return;L.end();this.line=null;RV.lost();if((this.tries=(this.tries||0)+1)>4)return RV.over();setTimeout(()=>{if(RV.h==h&&!this.line)this.dial(h)},700*this.tries)};L.lost=lost;
  const slow=()=>{if(L.up||L.slow)return;try{L.ch&&(L.ch.onopen=null);L.pc?.close()}catch{}L.slow=rcSlow('up-'+L.k,'dn-'+L.k,s=>{if(!L.up)open(t=>L.slow.send(t));hear(s)});L.slow.stuck=lost;L.slow.send(JSON.stringify({h:h.id,hi:1}));later(lost,14000)};
  let o='';if(window.RTCPeerConnection)try{const pc=L.pc=new RTCPeerConnection(rcNet),c=L.ch=pc.createDataChannel('r');c.onmessage=e=>hear(e.data);c.onopen=()=>open(t=>{try{c.readyState=='open'&&c.send(t)}catch{}});c.onclose=()=>L.up&&lost();pc.onconnectionstatechange=()=>{clearTimeout(L.ct);if(L.up&&pc.connectionState=='failed')lost();if(L.up&&pc.connectionState=='disconnected')L.ct=setTimeout(lost,4500)};
   await pc.setLocalDescription(await pc.createOffer());await rcFound(pc);o=pc.localDescription.sdp}catch{o=''}if(!my())return;
  L.off=RC.wire.listen('ans',async a=>{if(a.k!=L.k||L.ans||!my())return;L.ans=1;if(!a.s||!o)return slow();try{await L.pc.setRemoteDescription({type:'answer',sdp:a.s});later(slow,8000)}catch{slow()}});
  RC.wire.put('join',{h:h.id,v:this.v,k:L.k,t:Date.now(),z:rcZip,o}).catch(lost);later(()=>L.ans||lost(),13000)},
 hang(){const L=this.line;this.line=null;L?.end()},
 /* which devices are offered to be the remote: a phone or a tablet that is signed in */
 init(){this.st=RC.wire.on()?'ok':'no';const small=matchMedia('(pointer:coarse)').matches;if(small&&RC.wire.on()&&!this.hl){RV.t0=performance.now();this.hl=RC.wire.listen('host',m=>{clearTimeout(this.ht);this.hosts=m.x||m.id==RH.id||Date.now()-m.t>24e4?[]:[m];if(this.hosts.length)this.ht=setTimeout(()=>{this.hosts=[];RV.seen()},24e4);RV.seen()})}else if(!RC.wire.on()&&this.hl){this.hl();this.hl=null;this.hosts=[];RV.seen()}if(small&&!this.asked&&/[?&]rc\b/.test(location.search)){const m=RC.me();if(m.can){this.asked=RV.ask=1;history.replaceState(null,'',location.pathname+location.hash)}else if(m.state=='visitor'){this.asked=1;SITEOF().inn('נכנסים עם אותו חשבון שבמחשב')}}if(RH.dk)this.me();this.tell()}};
addEventListener('pagehide',()=>{if(RH.dk)LINK.host(0)});document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible'&&RV.h&&LINK.line?.up&&LINK.line.pc&&!LINK.line.slow&&LINK.line.pc.connectionState!='connected')LINK.line.lost()});
/* the code to scan, drawn by the site's own copy of the library */
const rcCode=box=>qrInto(box,location.origin+location.pathname.replace(/index\.html$/,'')+'?rc'),qrInto=(box,text)=>{const go=()=>{try{const d=document.createElement('div');const q=new QRCode(d,{text,width:64,height:64,correctLevel:QRCode.CorrectLevel.M});const m=q._oQRCode,n=m.getModuleCount();let p='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m.isDark(y,x))p+=`M${x} ${y}h1v1h-1z`;box.innerHTML=`<svg viewBox="-2 -2 ${n+4} ${n+4}" role="img" aria-label="קוד לסריקה"><path d="${p}"/></svg>`}catch{}};if(window.QRCode)return go();const s=document.createElement('script');s.src=new URL(window.STAGING?'../vendor/qrcode.min.js':'vendor/qrcode.min.js',document.baseURI);s.onload=go;document.head.append(s)};

/* ---------- this device is the phone ---------- */
const RV={h:null,v:null,no:new Set,t0:performance.now(),buf:new Map,exp:0,
 send(m){if(RV.h)LINK.emit('gu',{h:RV.h.id,...m})},
 open(h){RV.h=h;RV.buf.clear();RV.exp=0;let d=document.getElementById('rcd');if(!d){d=document.createElement('dialog');d.id='rcd';d.setAttribute('aria-label','שלט למצגת');document.body.append(d);d.addEventListener('cancel',e=>{e.preventDefault();RV.shut()})}d.innerHTML='<div></div>';if(!d.open)d.showModal();RV.v=rcView(d.firstChild,RV.send,{close:()=>RV.shut()});RV.offer();LINK.tries=0;LINK.dial(h);RV.poke();try{navigator.wakeLock?.request('screen').then(w=>RV.wl=w,()=>{})}catch{}},
 /* asks again until the first slide arrives */
 poke(){clearTimeout(RV.pk);RV.pk=setTimeout(()=>{if(RV.h&&!RV.v.V.s){RV.send({hi:1});RV.poke()}},2600)},
 shut(){if(!RV.h)return;RV.no.add(RV.h.id);RV.h=null;clearTimeout(RV.pk);LINK.hang();RV.v?.end();RV.v=null;document.getElementById('rcd')?.close();RV.wl?.release?.();RV.wl=null;RV.offer()},
 lost(){RV.v?.off('מתחברים שוב')},back(){if(RV.h&&RV.v){RV.v.off('');RV.exp=0;RV.buf.clear();RV.send({hi:1})}},
 async in(p){if(p.b){if(RV.exp&&p.b>=RV.exp&&!RV.wait)RV.gap();return}if(!RV.exp||p.q<RV.exp-40)RV.exp=p.q;if(p.q<RV.exp)return;let e=RV.buf.get(p.q);if(!e)RV.buf.set(p.q,e={c:p.c,d:[],n:0});if(e.d[p.i]==null){e.d[p.i]=p.d;e.n++}RV.run()},
 /* in order; when a piece never came, the whole slide is asked for again */
 run(){while(RV.buf.has(RV.exp)){const e=RV.buf.get(RV.exp);if(e.n<e.c)break;RV.buf.delete(RV.exp);RV.exp++;clearTimeout(RV.wait);RV.wait=0;const v=RV.v;RV.job=(RV.job||Promise.resolve()).then(()=>rcOpen(e.d.join(''))).then(m=>{if(RV.v!=v||!v)return;if(m.t=='x')return RV.over();v.got(m)}).catch(()=>{})}if(RV.buf.size>(RV.buf.has(RV.exp)?1:0)&&!RV.wait)RV.gap()},
 gap(){const at=RV.exp,n=RV.buf.get(at)?.n;RV.wait=setTimeout(()=>{RV.wait=0;if(!RV.h||RV.exp!=at)return;if((RV.buf.get(at)?.n||0)>(n||0))return RV.gap();RV.exp=0;RV.buf.clear();RV.send({hi:1})},700)},
 over(){if(!RV.v)return;clearTimeout(RV.pk);LINK.hang();RV.v.over('המצגת במחשב נסגרה')},
 seen(){if(RV.h){if(!LINK.hosts.some(h=>h.id==RV.h.id)){if(!RV.gone)RV.gone=setTimeout(()=>{RV.gone=0;if(RV.h&&!LINK.hosts.some(h=>h.id==RV.h.id))RV.over()},4000)}else{clearTimeout(RV.gone);RV.gone=0}return}
  const h=LINK.hosts.at(-1);/* the code was scanned a moment ago: straight to the remote */if(h&&h.w&&!RV.no.has(h.id)&&(performance.now()-RV.t0<15000||RV.ask)&&matchMedia('(pointer:coarse)').matches)return RV.open(h);RV.offer()},
 offer(){const h=!RV.h&&!RH.dk&&LINK.hosts.filter(x=>!RV.no.has(x.id)).at(-1);let b=document.getElementById('rcof');if(!h){if(b&&!b._out){b._out=1;b.classList.remove('on');setTimeout(()=>b.remove(),260)}return}if(b&&b._id==h.id&&!b._out)return;b?.remove();b=document.createElement('div');b.id='rcof';b._id=h.id;b.setAttribute('role','status');b.innerHTML=`<span>${ic('mphone')}</span><p>מוצגת עכשיו<b>${escT(h.n)}</b></p><button class="rc-y">לשלוט מפה</button><button class="rc-z" aria-label="לא עכשיו">${cross}</button>`;b.onclick=e=>{if(e.target.closest('.rc-y'))RV.open(h);if(e.target.closest('.rc-z')){RV.no.add(h.id);RV.offer()}};document.body.append(b);requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.add('on')))}};

/* ---------- the window on the computer ---------- */
window.openRem=()=>{LINK.win=1;let v=null;const line=()=>{const e=document.querySelector('#mo .rc-wt');if(!e)return;const on=RH.far.size>0,h=on?`<i class="ok"></i>הטלפון מחובר<button class="lk" data-m="cut">לנתק</button>`:LINK.st=='no'?'כאן מנסים את השלט על המסך. מטלפון זה עובד כשנכנסים עם החשבון.':'<i></i>מחכים לטלפון';if(e._h!=h){e._h=h;e.innerHTML=h}};
 openM('mrm',`<div class="rm-a"><h2 id="mot">השלט ${pill('בטלפון')}</h2><ol><li>סורקים את הקוד במצלמת הטלפון</li><li>נכנסים עם אותו חשבון</li><li>נוגעים בשקופית שבטלפון</li></ol><div class="rm-q"></div><p class="rc-wt" role="status"></p></div><div class="rm-p"><div class="rm-s"></div><p>זה הטלפון. אפשר לנסות כאן, המצגת זזה איתו.</p></div>`,m=>{if(m=='cut'){RH.out({t:'x'});setTimeout(()=>LINK.cut(),300)}},{end(){LINK.win=0;LINK.paint=null;RH.loc=null;v?.end();RH.stop();LINK.me()}});
 LINK.paint=line;line();LINK.me();rcCode(document.querySelector('#mo .rm-q'));const b=document.querySelector('#mo .rm-s');if(b.offsetWidth){v=rcView(b,m=>RH.hear('loc',m),{near:1,close:()=>document.getElementById('mo').close()});RH.loc=m=>v.got(m);RH.start()}};

