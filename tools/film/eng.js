// the film's machine. draw(t) is a pure function of the time, so every frame can be drawn alone
const bez=(a,c,q,d)=>{const X=u=>3*(1-u)**2*u*a+3*(1-u)*u*u*q+u**3,Y=u=>3*(1-u)**2*u*c+3*(1-u)*u*u*d+u**3,N=400,tb=[];for(let i=0;i<=N;i++){let l=0,h=1;for(let j=0;j<30;j++){const m=(l+h)/2;X(m)<i/N?l=m:h=m}tb.push(Y((l+h)/2))}
 const f=x=>{if(!(x>0))return 0;if(x>=1)return 1;const i=x*N|0;return tb[i]+(tb[i+1]-tb[i])*(x*N-i)};let b=0;f.pk=0;for(let i=1;i<N;i++){const v=tb[i+1]-tb[i-1];if(v>b){b=v;f.pk=i/N}}return f};
const EZ={whip:bez(.7,0,.1,1),soft:bez(.5,0,.16,1),long:bez(.62,0,.04,1),late:bez(.8,0,.3,1),snap:bez(.2,0,.06,1),io:bez(.45,0,.55,1),out:bez(.1,.6,.2,1),in:bez(.6,0,.9,.4)};
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,k)=>a+(b-a)*k,P=(t,t0,d,e)=>EZ[e||'soft']((t-t0)/d),S1=Math.sin,PI=Math.PI;
// arrives with one small lively overshoot, leaves quickly
const pop=(t,a,b=1e9,d=.6)=>{if(t<=a||t>=b+.24)return 0;const k=(t-a)/d,i=k>=1?1:1-Math.exp(-6.4*k)*Math.cos(7.6*k)*(1-k);return t>b?i*(1-P(t,b,.24)):i};
const layers=(base,L,drift={},t0=0)=>t=>{const o=base.map((v,i)=>v+(drift[i]||0)*(t-t0));for(const [tp,d,q,e] of L){const f=EZ[e||'whip'],k=f((t-tp)/d+f.pk);if(k)for(const i in q)o[i]+=q[i]*k}return o};
const D=document,RT=D.getElementById('r'),SC=[],LG=window.LG,he=LG=='he',TX=o=>o[LG]??o.he;
const TLS={};TL.S.forEach(s=>TLS[s.k+(TLS[s.k]?2:'')]=s);                       // TLS.kids.t, .c[phrase]
const el=(p,h='',st='',c='')=>{const e=D.createElement('div');if(c)e.className=c;e.style.cssText=st;e.innerHTML=h;p.append(e);return e};
const NS='http://www.w3.org/2000/svg',svgEl=(p,st='')=>{const e=D.createElementNS(NS,'svg');e.setAttribute('viewBox','0 0 1280 720');e.style.cssText='position:absolute;left:0;top:0;width:1280px;height:720px;overflow:visible;'+st;p.append(e);return e};
const css=(e,k,v)=>{const c=e._c||(e._c={});if(c[k]!==v){c[k]=v;e.style.setProperty(k,v)}},html=(e,h)=>{if(e._i!==h){e._i=h;e.innerHTML=h}};
// puts the middle of a thing at x,y
const put=(e,x,y,o={})=>{const a=o.o??1,s=o.s??1;if(a<=.003||s<=.003){css(e,'display','none');return}css(e,'display','');css(e,'opacity',a>=1?'1':a.toFixed(3));
 css(e,'transform',`translate(-50%,-50%) translate3d(${x.toFixed(3)}px,${y.toFixed(3)}px,${(o.z||0).toFixed(2)}px)`+(o.ry?` rotateY(${o.ry.toFixed(3)}deg)`:'')+(o.rx?` rotateX(${o.rx.toFixed(3)}deg)`:'')+(o.r?` rotate(${o.r.toFixed(3)}deg)`:'')+(s!=1||o.sy!=null?` scale(${s.toFixed(5)},${(o.sy??s).toFixed(5)})`:''));if('b'in o)css(e,'filter',o.b>.15?`blur(${o.b.toFixed(2)}px)`:'none')};
// a world in depth and its camera [x,y,zoom,rx,ry,rz]
const world=(p,per=1700)=>{const a=el(p,'',`position:absolute;inset:0;perspective:${per}px;overflow:hidden`),w=el(a,'','position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d');w.box=a;return w};
const cam=(w,[x,y,z,rx=0,ry=0,rz=0])=>css(w,'transform',`translate(640px,360px) scale3d(${z.toFixed(5)},${z.toFixed(5)},${z.toFixed(5)}) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) rotateZ(${rz.toFixed(3)}deg) translate(${(-x).toFixed(3)}px,${(-y).toFixed(3)}px)`);
// a flat layer at depth f: 0 stands still, 1 is where the story is, more is near us
const plane=(e,[x,y,z,rz=0],f)=>{const k=1+(z-1)*f;css(e,'transform-origin','0 0');css(e,'transform',`translate(640px,360px) scale(${k.toFixed(5)}) rotate(${rz.toFixed(3)}deg) translate(${-(640+(x-640)*f).toFixed(3)}px,${-(360+(y-360)*f).toFixed(3)}px)`)};
// pictures: waits until they are really decoded, so a frame is never missing one
let PEND=[];const IMG=new Map(),pic=(e,src)=>{if(e._s===src)return;e._s=src;let i=IMG.get(src);if(!i){i=new Image();i.src=src;IMG.set(src,i);if(IMG.size>90){const k=IMG.keys().next().value;IMG.delete(k)}}PEND.push(i.decode().catch(()=>console.log('picture missing',src)).then(()=>{if(e._s===src)e.style.backgroundImage=`url(${src})`}))};
const sq=(e,n,f)=>{const h=n!='timer',N={feel:220,wheel:340,weather:340,timer:118,ring:260,balloon:300,quiz:220}[n];pic(e,`${h?'sq60':'seq'}/${n}/${String(cl(Math.round(h?f*2:f),0,N-1)).padStart(4,'0')}.jpg`)};
// a real screen, cut to the part we want: crop=[x,y,w,h] in the screen's own 1440x810 points
const FULL=[0,0,1440,810],WZ=[34,18,1372,775],ED=[27,17,1387,776];
const shot=(p,im,w,crop=FULL,{r=24,b=8,sh=1,base=1440}={})=>{const k=w/crop[2],h=crop[3]*k,e=el(p,'',`position:absolute;width:${w}px;height:${h}px;border-radius:${r}px;overflow:hidden;background:#fff;${b?`box-shadow:0 0 0 ${b}px #fff${sh?',0 46px 90px #17376b3d,0 10px 24px #17376b26':''}`:''}`);e.k=k;e.crop=crop;e.w=w;e.h=h;
 e.lay=(im,cr=crop,bs=base)=>{const kk=w/cr[2],d=el(e,'',`position:absolute;inset:0;background-size:${bs*kk}px auto;background-position:${-cr[0]*kk}px ${-cr[1]*kk}px;background-repeat:no-repeat`);if(im)pic(d,'a/'+im+'.jpg');return d};if(im)e.main=e.lay(im);
 e.at=(x,y)=>[(x-crop[0])*k-w/2,(y-crop[1])*k-h/2];return e};                  // a point of the screen, measured from the middle of the shot
const scene=(id,a,b,build)=>SC.push({id,a,b,build});
// the pointing hand: x,y is the finger tip. dn = 0..1 pressed
const handEl=p=>{const e=el(p,`<div class="rp"></div><div class="hd">${A.hand}</div>`,'position:absolute;width:0;height:0');e.rp=e.children[0];e.hd=e.children[1];return e};
const handAt=(e,t,keys,taps,z=70)=>{ // keys [[t,x,y,d?],...]
 let x=keys[0][1],y=keys[0][2];for(let i=1;i<keys.length;i++){const [tp,X,Y,d=.6]=keys[i],k=P(t,tp-d,d,'soft');x=mix(x,X,k);y=mix(y,Y,k)}
 let dn=0,rp=-1;for(let i=0;i<taps.length;i++){const q=taps[i],D=Math.min(.6,(taps[i+1]??1e9)-q);dn=Math.max(dn,P(t,q-.13,.13,'io')*(1-P(t,q+.03,.22,'io')));if(t>=q&&t<q+D)rp=(t-q)/D}
 css(e,'transform',`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${z}px)`);css(e.hd,'transform',`rotate(-16deg) scale(${(1-.13*dn).toFixed(4)})`);css(e.rp,'display',rp<0?'none':'');if(rp>=0){css(e.rp,'transform',`translate(-50%,-50%) scale(${(.25+EZ.out(rp)*1).toFixed(3)})`);css(e.rp,'opacity',(1-rp).toFixed(3))}return[x,y]};
const show=(e,o)=>{css(e,'display',o<=.003?'none':'');css(e,'opacity',o>=1?'1':o.toFixed(3))};
const EV=[],snd=(k,...T)=>T.forEach(t=>EV.push({k,t:+t.toFixed(3)}));
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const COL={games:['#ff5a4f','#ffd9d4','#fff4f2'],boards:['#58cc02','#d9f5c8','#f6fdf0'],slides:['#8b46e0','#e3d4ff','#f8f4ff'],timer:['#ffb800','#ffe08a','#fff6da'],people:['#1cb0f6','#bfe6ff','#f0f9ff'],lesson:['#12b3a0','#bff0e6','#f0fdfa']};
// each area's own air: a soft light and large pale icons that drift at different depths
const air=(p,k)=>{const g=el(p,'',`position:absolute;inset:0;background:radial-gradient(1100px 700px at 30% 20%,#fff8,#fff0),linear-gradient(${COL[k][1]},${COL[k][2]})`),L=[[90,120,190,-14,.5],[1180,560,260,12,.9],[420,640,150,20,.4],[760,90,120,-8,.35],[1060,250,110,16,.6],[180,430,120,10,.7]].map(([x,y,s,r,f])=>{const e=el(p,A.line(IC[k][1],COL[k][0],1.7),`position:absolute;width:${s}px;height:${s}px;opacity:.13;filter:blur(${(f*2.6).toFixed(1)}px)`);return[e,x,y,r,f]});
 return(t,dx=0,dy=0)=>L.forEach(([e,x,y,r,f],i)=>put(e,x-dx*f*.35-t*9*f,y-dy*f*.35+S1(t*.7+i*2)*7,{r:r+S1(t*.5+i)*5,o:.13}))};
const confetti=(e,t,t0,{x=640,y=300,n=90,sp=1,g=900}={})=>{const u=t-t0;if(u<=0||u>3.4){html(e,'');return}let s='';for(let i=0;i<n;i++){const a=-PI/2+(rnd(i)-.5)*3.6,v=(420+rnd(i+50)*760)*sp,dr=1-Math.exp(-2.1*u),X=x+Math.cos(a)*v*dr/2.1+S1(u*3+i)*14,Y=y+Math.sin(a)*v*dr/2.1+g*.5*u*u*.55,w=9+rnd(i+9)*9,o=cl((3.2-u)*2);
 s+=`<rect x="${-w/2}" y="${-w*.32}" width="${w}" height="${w*.64}" rx="2.500" fill="${['#ff5a4f','#ffc800','#58cc02','#1cb0f6','#8b46e0','#ff9600'][i%6]}" opacity="${o.toFixed(2)}" transform="translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${(u*(260+rnd(i+3)*420)*(i%2?1:-1)+i*40).toFixed(1)}) scale(1 ${Math.cos(u*(7+rnd(i+7)*6)+i).toFixed(3)})"/>`}html(e,s)};
// words of a line come up one after the other, out of their own line
const rise=(p,s,st,cls='t')=>{const parts=s.split(/(<mark>.*?<\/mark>)/).flatMap(w=>w.startsWith('<mark>')?[w]:w.split(/\s+/).filter(Boolean)),e=el(p,parts.map(w=>`<span class="ln"><span class="wd">${w}</span></span>`).join('<span class="sp"> </span>'),st,cls);e.w=[...e.querySelectorAll('.wd')];
 e.go=(t,a,z=1e9)=>e.w.forEach((w,i)=>{const k=P(t,a+i*.08,.75,'long'),q=P(t,z+i*.03,.35,'late');css(w,'transform',`translateY(${((1-k)*150-q*150).toFixed(2)}%) rotate(${((1-k)*5).toFixed(2)}deg)`)});return e};
// the area's own button floods the picture, and then shrinks into the title
const TITLES=[],flood=(key,T,out,src)=>{TITLES.push({key,T,out,src});snd('flood',T);snd('settle',T+.42)};
let FL;const NAME={games:{he:'משחקים',en:'Games',ru:'Игры'},boards:{he:'לוחות תקשורת',en:'Communication boards',ru:'Доски общения'},slides:{he:'מצגות',en:'Presentations',ru:'Презентации'},timer:{he:'טיימר',en:'Timer',ru:'Таймер'},people:{he:'קהילה',en:'Community',ru:'Сообщество'},lesson:{he:'שיעור שלם',en:'A whole lesson',ru:'Целый урок'}};
const titles=()=>{FL=el(RT,'','position:absolute;inset:0;overflow:hidden;z-index:50');for(const f of TITLES){f.tile=el(FL,A.line(IC[f.key][1],'#fff',2.2),`position:absolute;width:100px;height:100px;border-radius:27%;background:${IC[f.key][0]};`,'tile g');f.tx=rise(FL,NAME[f.key][LG].replace(/ /g,'\u00a0'),`position:absolute;top:44px;${he?'right:154px':'left:154px'};font-size:84px;direction:${he?'rtl':'ltr'}`)}};
const drawTitles=t=>{for(const f of TITLES){const {T}=f;if(t<T-.55||t>f.out+.5){show(f.tile,0);show(f.tx,0);continue}show(f.tx,1);const [sx,sy,sr=20]=f.src,X=he?1280-92:92,Y=98,up=P(t,T-.52,.52,'in'),dn=P(t,T+.05,.8,'long'),q=P(t,f.out,.42,'late');
 const s=t<T+.05?mix(.0,15.5,up):mix(15.5,.9,dn),x=t<T+.05?mix(sx,640,up):mix(640,X,dn),y=t<T+.05?mix(sy,360,up):mix(360,Y,dn)-q*190,r=t<T+.05?sr*(1-up):-10*S1(dn*PI);put(f.tile,x,y,{s,r});css(f.tile.firstChild,'opacity',cl((5-s)/2).toFixed(3));css(f.tile,'box-shadow',s<2?`0 7px 0 color-mix(in srgb,${IC[f.key][0]},#000 22%),0 16px 26px #17376b30`:'none');f.tx.go(t,T+.3,f.out);css(f.tx,'transform',`translateY(${(-q*60).toFixed(1)}px)`)}};
const init=async()=>{SC.forEach(s=>{s.root=el(RT,'','position:absolute;inset:0;overflow:hidden;display:none','sc');s.draw=s.build(s.root)});titles();await Promise.all(['800 40px Heebo','700 40px Heebo','600 40px Heebo','800 40px RubikC'].map(f=>D.fonts.load(f,'אבגםabcABЖяи0123')));await D.fonts.ready;await Promise.all(PEND);PEND=[]};
const draw=async t=>{for(const s of SC){const on=t>=s.a&&t<s.b;css(s.root,'display',on?'':'none');if(on)s.draw(t)}drawTitles(t);while(PEND.length){const q=PEND;PEND=[];await Promise.all(q)}};
