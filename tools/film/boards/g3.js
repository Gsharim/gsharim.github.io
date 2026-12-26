/* 5 he plays with it: the board is open, he touches, and it speaks for him. Then a friend brings what he asked for */
const GOT=Tp('got'),OPT=Tp('opt'),TT=[1440,900],K1=[1070.5,224,329.5,310],K8=[40,548,329.5,310],MY=['#9b6cf0','#7c4fd6'],TAP1=PLS[1].t+PLS[1].c[0]-PLS[1].t-.22,TAP2=PLS[2].c[0]-.2;
// an arm that comes into a close picture from below: sleeve, hand and one finger
const armIn=(x,y,c,sk,z=1)=>{const hx=x+15*z,hy=y+54*z,sx=x+150*z,sy=y+520*z,p=`M${sx} ${sy}Q${x+66*z} ${y+250*z} ${hx+4*z} ${hy+22*z}`;return`<path d="${p}" fill="none" stroke="${c[1]}" stroke-width="${64*z}" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${c[0]}" stroke-width="${57*z}" stroke-linecap="round"/><path d="M${hx-9*z} ${hy}L${x} ${y+9*z}" stroke="${DK[sk]}" stroke-width="${20*z}" stroke-linecap="round"/><ellipse cx="${hx}" cy="${hy}" rx="${27*z}" ry="${29*z}" fill="${SK[sk]}" transform="rotate(-16 ${hx} ${hy})"/><path d="M${hx-8*z} ${hy}L${x} ${y+9*z}" stroke="${SK[sk]}" stroke-width="${17*z}" stroke-linecap="round"/>`};
scene('play',PLS[0].t,OPT.t+.4,p=>{p.style.zIndex=2;const T=PLS[0].t,[c0,c1]=PLS[0].c,E=OPT.t,bg=svgEl(p),w=el(p,'','position:absolute;left:0;top:0;width:1280px;height:720px;transform-origin:0 0'),md=svgEl(p),hs=svgEl(p);
 bg.innerHTML=wall1.replace(/<g><rect x="430".*?<\/g>/,'').replace(/<g stroke="#c98d56".*$/,'').replace(/<g><rect x="70" y="34".*?<\/g>/,'<g transform="translate(1260 10)"><rect x="70" y="34" width="250" height="180" rx="16" fill="#fff"/><rect x="84" y="48" width="222" height="152" rx="8" fill="#bfe6ff"/><path d="M84 200v-34q60-40 120-12 52-24 102 6v40Z" fill="#8edb7d"/><path d="M195 48v152" stroke="#fff" stroke-width="9"/></g>');
 const BW2=900,BH=562.5,bx=490,by=300,X=x=>bx-BW2/2+x/1440*BW2,Y=y=>by-BH/2+y/900*BH;
 el(w,'',`position:absolute;left:${bx-560}px;top:${by+BH/2+66}px;width:1120px;height:420px;background:#e9b26a`);el(w,'',`position:absolute;left:${bx-590}px;top:${by+BH/2+46}px;width:1180px;height:34px;border-radius:14px;background:linear-gradient(#f6cb8c 60%,#dca25a 60%)`);
 el(w,'',`position:absolute;left:${bx-190}px;top:${by+BH/2+14}px;width:380px;height:40px;border-radius:12px 12px 16px 16px;background:#8b97ab;box-shadow:0 8px 10px #7a523040`);
 el(w,'',`position:absolute;left:${bx-BW2/2-26}px;top:${by-BH/2-26}px;width:${BW2+52}px;height:${BH+52}px;border-radius:46px;background:#232a45;box-shadow:0 30px 60px #7a523050,inset 0 0 0 3px #46507a`);
 const sc=el(w,'',`position:absolute;left:${X(0)}px;top:${Y(0)}px;width:${BW2}px;height:${BH}px;border-radius:22px;overflow:hidden`),L=['t0','t1','t2'].map(n=>{const e=el(sc,'','position:absolute;inset:0;background-size:100% 100%');pic(e,`a/${n}.jpg`);return e});
 const q1=[X(K1[0]+258),Y(K1[1]+176)],q2=[X(K8[0]+170),Y(K8[1]+150)],BB=[X(720),Y(146)];
 const C=layers([bx,by,1280/BW2,0],[[T+EZ.long.pk*1.8+.04,1.8,{0:150,1:44,2:-.44},'long'],[TAP1-.35,1.5,{0:30,1:-30,2:.12},'soft'],[TAP1+.72,1.15,{0:-345,1:16,2:.22},'soft'],[GOT.t+.1,1.7,{0:845,1:114,2:-.06},'long']],{2:.008},T);
 // the voice leaves the board as soft rings
 const ring=el(w,'','position:absolute;left:0;top:0;width:0;height:0'),rg=[0,1,2].map(()=>el(ring,'',`position:absolute;width:300px;height:110px;margin:-55px -150px;border-radius:60px;border:7px solid #1cb0f6`));
 snd('whoosh',T+.35,GOT.t);snd('tap',TAP1,TAP2);snd('spark',GOT.c[0]+.75);snd('pop',GOT.c[0]+1);
 return t=>{const v=C(t);plane(bg,v,.8);plane(w,v,1);plane(md,v,1);plane(hs,v,1);show(L[1],P(t,TAP1,.1,'io'));show(L[2],P(t,TAP2,.1,'io'));css(p,'opacity',(1-P(t,E-.02,.4,'io')).toFixed(3));
  rg.forEach((e,i)=>{const on1=[TAP1+.18,TAP2+.18].map(a=>(t-a-i*.22)/.95).find(u=>u>0&&u<1);show(e,on1?(1-on1)*.75:0);if(on1)css(e,'transform',`translate(${BB[0]}px,${BB[1]}px) scale(${(.95+on1*.75).toFixed(3)})`)});
  const g0=GOT.t,kin=P(t,T+.1,.8,'long'),z=1.2,kx=1020+(1-kin)*480,up=P(t,TAP1-.75,.6,'soft')*(1-P(t,TAP1+.5,.55,'soft')),pr=S1(cl((t-TAP1+.12)/.24)*PI)*5;
  // Maya comes with the teddy, he takes it, and holds it to his heart
  const min=P(t,g0-.05,1.15,'long'),mx=1318+(1-min)*560+0,give=P(t,GOT.c[0]+.15,.6,'soft'),tk=P(t,GOT.c[0]+.75,.7,'soft'),jy=tk*Math.abs(S1((t-g0)*6.4))*-9,ky=500+jy,my=512+tk*Math.abs(S1((t-g0)*6.4+1))*-7;
  const TX1=mix(mix(mx-6,1172,give),kx+4,tk),TY1=mix(mix(my+58,560,give),ky+84,tk),tw=S1(t*2.4)*3*tk,on2=t>g0-.2;
  const reach=P(t,GOT.c[0]+.1,.55,'soft'),L1=(gx,gy,k)=>[(gx-kx)/z,(gy-ky)/z],M1=(gx,gy)=>[(gx-mx)/1.14,(gy-my)/1.14],tip=[(q1[0]+18+pr-kx)/z,(q1[1]+16-ky)/z],m=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
  let hR=[96,98],hL=[-104,96],eR=[126,70],eL=[-126,72];hL=m(hL,tip,up);eL=m(eL,[-126,-34],up);
  hR=m(hR,L1(TX1-52,TY1+44),reach);eR=m(eR,[104,96],reach);hL=m(hL,L1(TX1-60,TY1+18),tk);eL=m(eL,[-138,86],tk);hR=m(hR,L1(TX1+62,TY1+18),tk);eR=m(eR,[138,86],tk);
  const rel=P(t,GOT.c[0]+.72,.5,'soft'),wv=S1(t*7)*rel;let ml=m(M1(TX1-52,TY1+34),[-104,90],rel),mr=m(M1(TX1+56,TY1+30),[124,-92+wv*10],rel);
  const boy=kidL(0,{x:kx,y:ky,z,col:R,arms:[[1,eR,hR],[-1,eL,hL]],joy:t>TAP1?1:0,look:mix(mix(-6,7,P(t,g0+.1,.5,'soft')),S1(t*2.2)*3,tk),ex:mix(-2.6,2.2,P(t,g0+.1,.5,'soft'))*(1-tk),ey:tk*1.2,bl:blink(t,.9)})+`<path d="M${kx-64*z} ${ky+190*z}h${128*z}v260h-${128*z}Z" fill="#33406e"/>`;
  const maya=on2?kidL(1,{x:mx,y:my,z:1.14,col:MY,arms:[[-1,m([-120,70],[-124,74],rel),ml],[1,m([118,78],[146,-4],rel),mr]],joy:1,look:-5+S1(t*1.9)*2,ex:-2.2,ey:1,bl:blink(t,2)})+`<path d="M${mx-73} ${my+214}h146v260h-146Z" fill="#3d8f7c"/>`:'';
  const th=(x,y,s,i,o)=>o>.5?thumb(x,y,s,1.1,SK[i],DK[i]):'';
  html(md,`<ellipse cx="${kx}" cy="742" rx="170" ry="20" fill="#7a5230" opacity=".15"/>`+maya+boy+(on2?bear(TX1,TY1,mix(.72,.76,tk),tw-(1-give)*4)+th(TX1-54,TY1+42,-1,1,1-rel)+th(TX1+58,TY1+38,1,1,1-rel)+(reach>.9&&tk<.02?thumb(TX1-54,TY1+52,-1,1.1,SK[0],DK[0]):'')+(tk>.04?[-1,1].map(s=>thumb(TX1+s*mix(s<0?56:-10,60,tk),TY1+mix(40,24,tk),s,1.15*Math.min(1,tk*3),SK[0],DK[0])).join(''):''):'')
   +(t>TAP1+.75&&t<g0+.9?(()=>{const a=P(t,TAP1+.85,.62,'soft'),b=P(t,TAP2+.45,.6,'soft'),d=S1(cl((t-TAP2+.12)/.26)*PI)*7;return armIn(q2[0]+(1-a+b)*110,q2[1]+(1-a+b)*420-d,R,0,.8)})():''));
  html(hs,[0,1,2,3].map(i=>{const k=(t-GOT.c[0]-1-i*.24)/1.6;return k>0&&k<1?heart(kx+(i-1.5)*70+S1(t*3+i)*8,330-k*150,(2+i%2*.5)*Math.min(1,k*5)*(1-Math.max(0,k-.7)/.3)):''}).join(''))}});
