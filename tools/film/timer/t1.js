/* 1 the girl who does not want to stop, and the clock that comes to help */
const PG=Tp('page'),CKW=427.8*SW/1440;
scene('girl',0,PG.t+.36,p=>{const [c0,c1,c2]=Tp('girl').c,bg=svgEl(p),md=svgEl(p),b=el(p,`<div class="t" style="font-size:${he?56:46}px;direction:${he?'rtl':'ltr'}">${TX({he:'מסיימים!',en:'Time to stop!',ru:'Заканчиваем!'})}</div><svg viewBox="0 0 60 50" style="position:absolute;right:-26px;bottom:-22px;width:60px;height:50px"><path d="M0 6 58 48 40 0Z" fill="#fff"/></svg>`,'position:absolute;background:#fff;border-radius:38px;padding:14px 36px 18px;box-shadow:0 22px 44px #7a523030;white-space:nowrap'),fl=el(p,'','position:absolute;width:200px;height:200px;border-radius:50%;background:#ffefc2'),ck=clk(p,-CKW/2,-CKW*406/428/2,CKW,5),kw=el(p,'','position:absolute;left:0;top:0;width:0;height:0;z-index:6');kw.append(ck);bg.innerHTML=wall2;
 const F=PG.t-.5,bIn=c1+.35,bOut=c2-.15,C=layers([400,315,1.75,0],[[.5,1.7,{0:90,1:20,2:-.42},'long'],[c1+.05,1.6,{0:90,1:-10,2:.05,3:-.9}],[c2-.1,1.7,{0:110,1:-5,2:-.12,3:1.1},'soft']],{2:.01});
 snd('pop',bIn,c2+.12);snd('whoosh',.5,c2+.05);snd('flood',F);snd('scrib',...Array.from({length:Math.floor((c1-.3)/.42)},(_,i)=>.3+i*.42));
 return t=>{const v=C(t),no=P(t,bIn+.25,.3,'io')*(1-P(t,c2-.1,.4,'io'));plane(bg,v,.8);plane(md,v,1);
  const u=.02+.4*ramp(t,.0,bIn+.1)+.0,see=P(t,c2+.15,.5,'soft');
  html(md,girl(t,{u,look:mix(-7,0,no)+S1((t-bIn)*9)*7*no+see*9,ex:mix(-2.6,2.6,Math.max(no,see)),ey:-.6,joy:t<bIn+.1||t>c2+.35,x:no*14}));
  const k=pop(t,bIn,bOut,.55);put(b,1010,150+S1(t*2)*5,{s:Math.max(k,.001),r:(1-Math.min(1,k))*8});
  const q=P(t,F-.35,.85,'soft'),a=pop(t,c2+.1,1e9,.7),x=mix(1010,640,q),y=mix(330+S1(t*2)*6,360,q),s=mix(.62,1,q)*a;show(kw,a?1:0);css(kw,'transform',`translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${s.toFixed(4)}) rotate(${((1-Math.min(1,a))*-14).toFixed(2)}deg)`);ck.set(300,300);
  put(fl,x,y,{s:P(t,F-.3,.62,'in')*9.5})}});
/* 2 the page and three ways to choose the time */
const W1=Tp('w1'),W2=Tp('w2'),W3=Tp('w3'),FI=Tp('fit'),OP=Tp('opts');
const t1=W1.c[1]+.45,t2=W2.c[1]+.4,t3=[0,1,2].map(i=>W2.c[2]+.25+i*.36),t4=W3.c[1]+.35,t5=t4+.62,t6=t5+.55,t7=t6+.5,tS=OP.c[1]+.55,tS2=tS+.85,tF=OP.c[2]+Math.min(1.1,(OP.b-OP.c[2])*.55);
scene('set',PG.t-.02,SEE.t+.02,p=>{const T=PG.t,[p0,p1,p2,p3]=PG.c,am=air(p,'timer'),w=world(p);
 const s=film(w,FULL,[['p0',0],['w1',t1+.05],['w2a',t2+.05],['w2b',t3[0]+.05],['w2c',t3[1]+.05],['w2d',t3[2]+.05],['w3a',t4+.05],['w3b',t5],['w3c',t6],['w3d',t7],['o1',tS+.05],['w3d',tS2+.05],['o2',tF+.06],['o3_',tGo+.04]]);
 const yl=el(s,'',(([x,y,W,H])=>`position:absolute;left:${x}px;top:${y}px;width:${W}px;height:${H}px;border-radius:${48*s.k}px;z-index:4`)(s.rect(R_TMP)));
 const sp=spot(s,[[p1-.1,p2-.15,R_TMP,48],[p2-.15,p3-.05,R_CTL,34],[W1.c[0]-.1,t1+.45,R_TQ,28],[W2.c[0]-.1,W2.c[2]-.1,R_MIN,24],[W2.c[2]-.1,W2.e-.1,R_SEC,24],[W3.c[0]-.1,t7+.35,R_DIG,26],[OP.c[1]-.1,OP.c[2]-.05,R_SND,29],[OP.c[2]-.05,tF+.02,R_FS,29],[ST.c[0]-.1,tGo+.15,[376.5,727,210,64],31]],.3);
 const A=(r,z,tl,y=375,x=640)=>on(s,r,z,tl,y,x),FW=A(FULL,.56,[4,-5,.5],360);
 const C=poses(on(s,R_CK,1,[0,0,0]),[[T+1.12,1.8,FW,'long'],[p1-.05,1.6,A(R_TMP,.72,[3,6,-.6],385)],[p2-.1,1.6,A(R_CTL,.86,[2,-6,.5],390)],[p3-.05,1.7,A([140,120,1160,640],.62,[3,4,-.4],365)],
  [W1.c[0]-.1,1.6,A([400,230,900,440],.74,[2,-5,.4],380)],[W2.c[0]-.1,1.6,A([140,240,648,430],.95,[2,5,-.5],385)],[W3.c[0]-.05,1.6,A([300,300,330,300],1.18,[1,-3,.4],372),'soft'],[FI.c[0]-.1,1.8,A(R_CK,1.02,[1,3,-.3],330)],[FI.c[1]-.05,1.5,A(R_CK,.66,[2,-3,.3],262),'soft'],
  [OP.t+.05,1.7,A([900,460,420,240],1.02,[2,-5,.4],385)],[tF+.0,1.5,[0,0,.642,0,0,0]]]);
 const cks=clk(s,...s.rect(R_BIG).slice(0,3)),hd=handEl(w),M=(x,y)=>s.at(x,y);
 const cC=chT(p,'clock',{bg:ORG}),cB=chT(p,'btn',{bg:ORG}),ks=['w1','w2','w3'],big=ks.map((k,i)=>chT(p,k,{n:i+1})),sm=ks.map((k,i)=>chipEl(p,NM[k][LG],{n:i+1,z:30})),cS=chT(p,'snd',{bg:ORG}),cF=chT(p,'fs',{bg:ORG}),cG=chT(p,'go'),cM=chipEl(p,NM.min[LG],{z:28,bg:ORG}),cQ=chipEl(p,NM.sec[LG],{z:28,bg:ORG});
 // every child has a time of their own
 const kids=svgEl(p);kids.style.zIndex=30;const KT=[[0,235,G,'01:00'],[1,640,R,'04:20'],[3,1045,B,'10:00']],K1=FI.c[1]+.02;
 const taps=[t1,t2,...t3,t4,tS,tS2,tF,tGo];
 snd('whoosh',T+.45,p1,p2,W3.c[0],tF+.1);snd('pop',p1,p2,p3+.1,p3+.35,p3+.6,W1.c[0],W2.c[0],W3.c[0],K1+.1,K1+.28,K1+.46);snd('tap',...taps);snd('type',t5-.3,t5-.12,t6-.3,t6-.12);snd('good',t7);snd('settle',tF+.4);
 return t=>{const v=C(t);const still=1-P(t,tF-.2,1,'io');sway(v,t,P(t,T+.5,1.2)*still);am(t,v[0]*.4,v[1]*.4);css(p,'opacity',P(t,T,.34,'io').toFixed(3));cam(w,v);s.tick(t);put(s,0,0);sp(t);
  const y0=(1-P(t,T+.55,.95,'soft'))*1500;css(yl,'box-shadow',y0>1?`0 0 0 ${y0.toFixed(1)}px #ffefc2`:'none');css(s,'border-radius',mix(44,0,P(t,tF+.5,.8,'io')).toFixed(1)+'px');
  show(cks,t>tGo?1:0);if(t>tGo)cks.set(LEFT1(t),260);
  const q=(x,y)=>prj(v,s.at(x,y)),up=(e,a,z,x,y,d=-52)=>{const r=q(x,y);e.go(t,a,z,r[0],Math.max(46,r[1]+d))};
  up(cC,p1+.02,p2-.25,464,142,-6);up(cB,p2+.02,p3-.12,1072,232,-40);
  [[1072,404,-34],[200,369,-34],[464,537,40]].forEach((r,i)=>up(sm[i],p3+.1+i*.25,W1.c[0]-.4,...r));
  up(big[0],W1.c[0],W1.e-.1,1072,404,-50);up(big[1],W2.c[0],W2.e-.05,464,261,-20);up(big[2],W3.c[0],t7+.3,464,537,52);up(cM,W2.c[1]-.25,W2.c[2]-.15,200,369,-40);up(cQ,W2.c[2]-.1,W2.e-.1,727.8,369,-40);
  up(cS,OP.c[1],OP.c[2]-.15,1049,583,-56);up(cF,OP.c[2]-.02,tF+.1,979,583,-56);up(cG,ST.c[0],tGo+.25,481,727,-50);
  // three children, each with their own time
  {const o=P(t,OP.t-.2,.45,'late');let h='';KT.forEach(([i,x,c,n],j)=>{const k=P(t,K1+j*.16,.8,'long'),b=pop(t,K1+.35+j*.18,1e9,.55);if(k<=0||o>=1)return;const y=660+(1-k)*380+o*420+S1(t*2.3+j)*4;h+=kidL(i,{x,y,z:.98,col:c,arms:[[-1,[-118,92],[-70,150]],[1,[118,92],[70,150]]],joy:b>.3,look:S1(t*1.8+j)*3,bl:blink(t,j)})+(b>.01?`<g transform="translate(${x} ${(y-226).toFixed(1)}) scale(${b.toFixed(3)})"><path d="M-14 28l14 24 14-24Z" fill="#fff"/><rect x="-112" y="-38" width="224" height="72" rx="34" fill="#fff" stroke="#e8eef6" stroke-width="2"/><circle cx="-68" cy="-2" r="16" fill="none" stroke="#dfe8f1" stroke-width="10"/><circle cx="-68" cy="-2" r="16" fill="none" stroke="#1cb0f6" stroke-width="10" pathLength="100" stroke-dasharray="${[10,43,100][j]} 200" transform="rotate(-90 -68 -2)"/><text x="26" y="15" font-family="Heebo" font-size="47" font-weight="800" fill="#232a45" text-anchor="middle">${n}</text></g>`:'')});html(kids,h)}
  const K=[[0,...M(1300,1000)],[t1-.04,...M(925,456),.8],[W1.e,...M(780,640),.7],[t2-.04,...M(208,420),.7],[t3[0]-.04,...M(736,420),.6],[t4-.04,...M(428,505),.8],[t5+.1,...M(560,640),.6],[OP.c[1]-.5,...M(1180,860),.1],[tS-.04,...M(1056,622),.7],[tF-.04,...M(986,622),Math.min(.5,tF-tS2-.1)],[ST.c[0]-.3,...M(640,900),.6],[tGo-.04,...M(500,770),.6]];
  handAt(hd,t,K,taps);handZ(hd,v);show(hd,t>W1.c[0]&&t<t7+.2||t>OP.c[1]-.2&&t<tGo+.5?1:0)}});
