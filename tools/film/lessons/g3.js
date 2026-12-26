/* 7 back on the page: it is saved, and what can be done with it now */
const MN=[872,545.500,208,255.500],MI={edit:553,copy:599,print:645,share:691},ED6=Tp('edit'),EN=Tp('end');
const AC={edit:{he:'לשנות',en:'Change',ru:'Изменить'},copy:{he:'לשכפל',en:'Duplicate',ru:'Скопировать'},print:{he:'להדפיס',en:'Print',ru:'Распечатать'},share:{he:'לשתף עם מורים',en:'Share with teachers',ru:'Поделиться с учителями'},dots:{he:'שלוש הנקודות',en:'The three dots',ru:'Три точки'}};
const WQ=[290.5,28,859,755],WS=[290.5,74,859,661.5],R1=[1028,559,272,234],DT=[1036,567,44,44];
scene('saved',SVD.t,EN.t+.4,p=>{p.style.zIndex=2;const T=SVD.t,[c0,c1,c2]=SVD.c,am=air(p,'lesson'),w=world(p),tD=c1+.62,mvT=ED6.t-.1,[e0,e1,e2,e3]=ED6.c;
 const s=film(w,FULL,[['s1',0],['m0',tD+.06],['s1',mvT]]),sp=spot(s,[[c0+.5,c1-.05,[1020,551,288,250],26],[c1,tD+.1,DT,24]],.36),hd=handEl(w),ch=chipEl(p,NMS.mine[LG],{z:38}),cd=chipEl(p,AC.dots[LG],{z:36});
 const C=poses([...s.mid([140,110,640,360]),1.05,0,0,0],[[T+.35,1.8,on(s,[0,0,1440,810],.56,[4,-6,.6]),'long'],[c0+.65,1.8,on(s,[700,480,640,330],.92,[3,5,-.5])],[tD-.1,1.6,on(s,[860,460,460,350],1.02,[2,-3,.3]),'soft'],[c2+.15,1.6,on(s,[840,500,460,310],1.1,[2,3,-.3])]]);
 // the menu itself stays on the side, and every line of it opens its own screen
 const MW=340,mb=el(p,'','position:absolute;left:0;top:0;width:0;height:0;z-index:30'),mk=MW/MN[2],mc=shot(mb,'m0',MW*2,MN,{r:78,b:0,base:1440}),hl=el(mc,'','position:absolute;border-radius:28px;box-shadow:0 0 0 9px #ffd23c;z-index:3');
 const items=[['edit',e0+.2,e1],['copy',e1+.15,e2],['print',e2+.02,e3-.05],['share',e3+.2,EN.t-.02]];
 const w2=world(p);w2.box.style.zIndex=20;const X0=462,Y0c=404,mkW=(k,crop,st,W)=>film(w2,crop,st,{w:W,r:Math.round((crop==FULL?30:crop==WZ?36:42)*W/crop[2]),b:14});
 const RS=[mkW('edit',WZ,[['e0',0]],SW),mkW('copy',FULL,[['s1',0],['c0',items[1][1]+.75]],SW),mkW('print',WQ,[['q0',0]],1400),mkW('share',WS,[['q2',0]],1400)],zf=[.41,.4,.46,.5];
 const tm=items.map((q,i)=>[q[1]+.13,i<3?items[i+1][1]+.42:EN.t+.45]),SP=[spot(RS[0],[[items[0][1]+1,ED6.c[1]+.1,[96,548,578,54],24]],.3),spot(RS[1],[[items[1][1]+.8,e2+.2,[724,551,288,250],26]],.3)];
 const lb=items.map(q=>chipEl(p,AC[q[0]][LG],{z:he?38:33,bg:'#8b46e0'})),h2=handEl(p);h2.style.zIndex=41;
 const mxy=[1090,390],ln=k=>[mxy[0]-MW/2+(966-MN[0])*mk,mxy[1]-MN[3]*mk/2+(MI[k]+23-MN[1])*mk];
 snd('whoosh',T+.35,mvT+.1);snd('settle',T+.2);snd('tap',tD,...items.map(q=>q[1]));snd('card',...tm.map(q=>q[0]),items[1][1]+.78);snd('pop',c0+.6,c1+.05);
 return t=>{const v=C(t);sway(v,t);const out=P(t,EN.t+.02,.36,'io');css(p,'opacity',(1-out).toFixed(3));am(t,v[0]*.3,v[1]*.3);const back=P(t,mvT,.6,'soft');cam(w,v);s.tick(t);sp(t);put(s,0,0,{});css(w.box,'opacity',(1-back).toFixed(3));css(w.box,'display',back>=1?'none':'');
  ch.go(t,c0+.45,c1-.15,...prj(v,s.at(1164,532)));cd.go(t,c1+.05,tD+.3,...(q=>[q[0]-(he?205:220),q[1]])(prj(v,s.mid(DT))));
  const o1=s.mid(DT);handAt(hd,t,[[c0,o1[0]-500,o1[1]+420],[tD-.04,o1[0]+10,o1[1]+8,.8],[c2+.35,o1[0]+150,o1[1]+60,.6]],[tD]);show(hd,(t>c0+.7&&t<mvT?1:0));css(hd.hd,'width','84px');
  if(t<mvT-.02)show(mb,0);else{const pm=prj(v,s.mid(MN)),k=P(t,mvT,.8,'soft'),z0=MN[2]*s.k*v[2]/(MW*2),q=P(t,EN.t-.2,.45,'late');show(mb,1);css(mb,'transform',`translate(${(mix(pm[0],mxy[0],k)+q*420).toFixed(2)}px,${mix(pm[1],mxy[1],k).toFixed(2)}px) scale(${mix(z0,.5,k).toFixed(4)})`);put(mc,0,0)}
  let j=-1;items.forEach((q,i)=>{if(t>=q[1]-.35)j=i});show(hl,j<0?0:1);if(j>=0){const y=k=>(MI[k]-MN[1])*mk*2,a=P(t,items[j][1]-.35,.35,'soft'),Y=mix(y(items[Math.max(0,j-1)][0]),y(items[j][0]),a);show(hl,j?1:a);css(hl,'left','24px');css(hl,'width',(MW*2-48)+'px');css(hl,'top',Y.toFixed(1)+'px');css(hl,'height',(46*mk*2).toFixed(1)+'px')}
  {const q=[0,0,1,3,5,-.3];sway(q,t,.7);cam(w2,q)};RS.forEach((f,i)=>{const [a,z]=tm[i],k=P(t,a,.65,'long'),q=P(t,z-.25,.35,'late');if(!(t>=a&&t<z+.12)){put(f,0,0,{s:0});return}f.tick(t);const [x0,y0]=ln(items[i][0]);
   put(f,mix(x0,X0,k)-640-q*900,mix(y0,Y0c,k)-360,{s:zf[i]*mix(.06,1,k),z:i,r:(1-k)*4-q*5,o:cl(k*8)});if(SP[i])SP[i](t)});
  lb.forEach((e,i)=>e.go(t,items[i][1]+.12,(i<3?items[i+1][1]:EN.t)-.12,X0,50));
  const KK=[[mvT,1250,780]];items.forEach((q,i)=>{const [x,y]=ln(q[0]);KK.push([q[1]-.04,x-112,y+12,Math.min(.42,q[1]-(i?items[i-1][1]:mvT)-.1)])});KK.push([EN.t,1200,840,.4]);handAt(h2,t,KK,items.map(q=>q[1]));css(h2.hd,'width','78px');show(h2,t>ED6.t&&t<EN.t?1:0)}});
/* 8 three ways to start. What is your next lesson about? */
scene('end',EN.t-.02,TL.end+1,p=>{const T=EN.t,[c0,c1,c2,c3]=EN.c,am=air(p,'lesson'),md=svgEl(p);p.style.zIndex=1;
 const D3=[['w1','#58cc02','M5 12.500l4.500 4.500L19 7.500','n0',.42,335,330],['w2','#8b46e0','M4 20l1-4L16.500 4.500l3 3L8 19ZM14 7l3 3','o1',.42,342,325],['w3','#ff5a4f',IC.games[1],'x2',.42,335,340]],X=he?[1035,640,245]:[245,640,1035];
 const GG=D3.map(([k,c,d,im,z,x,y],i)=>{const e=el(p,'',`position:absolute;width:350px;height:330px;border-radius:40px;background:#fff;box-shadow:0 30px 60px #17376b33;overflow:hidden`),sh=el(e,'','position:absolute;left:14px;right:14px;top:14px;height:186px;border-radius:28px;overflow:hidden'),q=el(sh,'',`position:absolute;inset:0;background-repeat:no-repeat;background-size:${1440*z}px auto;background-position:${-x*z}px ${-y*z}px`);pic(q,`a/${im}.jpg`);
  el(e,A.line(d,'#fff',2.6),`position:absolute;left:50%;top:164px;width:78px;height:78px;margin-left:-39px;border-radius:26px;background:${c};box-shadow:0 7px 0 color-mix(in srgb,${c},#000 22%),0 0 0 7px #fff`,'tile g');el(e,NMS[k][LG],`position:absolute;left:0;right:0;top:264px;text-align:center;font-size:${he?35:LG=='en'?31:29}px;direction:${he?'rtl':'ltr'}`,'t');return e});
 const q0=pill(p,TX({he:'על מה <mark>השיעור הבא?</mark>',en:'What’s your <mark>next lesson?</mark>',ru:'О чём <mark>следующий урок?</mark>'}),80,he?68:58),A1=[c0,c1,c2];snd('pop',...A1,c3);snd('good',c3+.4);
 return t=>{am(t);const u=P(t,c3-.25,.7,'soft');GG.forEach((e,i)=>{const k=pop(t,A1[i]-.06,1e9,.7),wv=S1(cl((t-c3-.35-i*.12)/.5)*PI)*-22;put(e,X[i],mix(330,302,u)+(1-k)*200+S1(t*1.8+i)*4+wv,{s:mix(1.06,.86,u)*Math.max(k,.001),r:(1-k)*(i-1)*14+S1(t*1.2+i*2)*.7})});q0(t,c3+.02);
  const kin=P(t,c0+.2,.9,'long'),jy=t>c3+.3?Math.abs(S1((t-c3-.3)*6.2))*14*(1-P(t,TL.end-1.6,1)):0,y=mix(690,612,u)+(1-kin)*260-jy,sw=S1(t*1.9)*3;
  html(md,girl({x:640,y,z:.86,arms:[[-1,[-124,78],[-84,20]],[1,[124,78],[84,20]]],joy:1,look:sw,bl:blink(t,.6)})+mango(640,y+18,118,sw*1.3)+[-1,1].map(s=>thumb(640+s*62,y+24,s,.95,SK[GI],DK[GI])).join(''))}});
