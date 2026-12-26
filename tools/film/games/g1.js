const Tp=k=>TLS[k];
/* 1 the boy, and why we make him a game */
const PG0=Tp('page').t;
scene('boy',0,PG0+.2,p=>{const [c0,c1,c2]=Tp('boy').c,bg=svgEl(p),md=svgEl(p),tl=el(p,A.line(PZL,'#fff',2.2),'position:absolute;width:100px;height:100px;border-radius:27%;background:#ff5a4f','tile g');bg.innerHTML=wall1;
 const C=layers([640,250,1.75,0],[[.5,1.6,{1:110,2:-.55},'long'],[c1+.15,1.6,{1:18,2:.42,3:-1.2}],[c2+.2,1.7,{1:-40,2:-.22,3:1.2},'soft']],{2:.012}),F=PG0+.02;
 snd('pop',c1+.5,c2+.25);snd('whoosh',.5,c1+.15);snd('flood',F);
 return t=>{const v=C(t);plane(bg,v,.72);plane(md,v,1);const mv=1-P(t,c1-.35,.6,'soft'),q=t*7.4,hop=mv*Math.abs(S1(q))*-15,ab=S1(q)*mv,h=P(t,c1-.1,.6,'soft'),up=P(t,c1+.05,.7,'soft'),sw=S1(t*2.1)*2.2;
  // from dancing to holding the photo: both hands close on its two sides
  const px=640,py=mix(640,452,up),arm=s=>{const a=ab*s;return[s,[mix(s*(128+18*a),s*124,h),mix(-10-24*a,78,h)],[mix(s*(118+14*a),s*88,h),mix(-84-46*a,(py+22-428)/1.06,h)]]};
  const hs=[0,1,2].map(i=>{const k=(t-c1-.55-i*.22)/1.5;return k>0&&k<1?heart(px+(i-1)*64+S1(t*3+i)*8,330-k*150,(2.1+i*.3)*Math.min(1,k*5)*(1-Math.max(0,k-.7)/.3)):''}).join('');
  html(md,kidL(3,{x:640,y:428,z:1.06,col:B,arms:[arm(-1),arm(1)],joy:1,look:ab*9+sw*h,bob:hop,bl:blink(t,2.1),ey:h*1})+hs+(up>.02?photo(px,py,.86,sw):'')+(h>.96?[-1,1].map(s=>thumb(640+s*78,py+20,s,1.1,SK[3],DK[3])).join(''):'')+desk(640,556,420,190));
  const k=pop(t,c2+.2,1e9,.65),fl=P(t,F-.5,.5,'in'),x=mix(he?905:905,640,fl),y=mix(250+S1(t*2.2)*7,360,fl);put(tl,x,y,{s:k*mix(1.55,16,fl),r:(1-k)*-40+8*(1-fl)});css(tl.firstChild,'opacity',cl((7-mix(1.55,16,fl))/3).toFixed(3))}});
/* 2 the whole page: what is on it, and where each thing leads */
const PGC=[0,0,1440,1713],R_NEW=[1108.9,322.3,191,58],R_TPL=[885.4,322.3,209.5,58],R_ICO=[1230,143.6,70,70],R_TYP=[300,871,840,215],R_MINE=[134,507,1172,266],R_LAST=[140,110,641,360];
const NMS={w1:{he:'משחק חדש',en:'New game',ru:'Новая игра'},w2:{he:'תבניות מוכנות',en:'Ready templates',ru:'Готовые шаблоны'},w3:{he:'כל סוגי המשחקים',en:'All types of games',ru:'Все виды игр'},mine:{he:'המשחקים שלי',en:'My games',ru:'Мои игры'},last:{he:'המשחק האחרון',en:'Your last game',ru:'Последняя игра'}};
// a small screen that comes out of a button: this is where it leads
const mini=(w,im,W,crop)=>{const s=film(w,crop,[[im,0]],{w:W,r:44,b:14});s.go=(t,a,z,from,to,tilt=0)=>{const k=P(t,a,.75,'long'),q=P(t,z,.4,'late'),o=t<a||q>=1?0:1;s.tick(t);put(s,mix(mix(from[0],to[0],k),from[0],q),mix(mix(from[1],to[1],k),from[1],q)-S1(k*PI)*60,{s:mix(.08,1,k)*(1-q*.92),z:60*k,ry:tilt*(1-q),o:o*cl(k*9)*(1-cl(q*1.3-.2))})};return s};
const NW=Tp('new').t,tapN=Tp('new').c[0]+1.05;
scene('page',PG0-.02,Tp('type').t+.2,p=>{const T=PG0,[p0,p1]=Tp('page').c,[a0,a1]=Tp('w1').c,[b0,b1]=Tp('w2').c,[d0,d1]=Tp('w3').c,[m0,m1]=Tp('mine').c,[n0,n1]=Tp('new').c,am=air(p,'games'),w=world(p);
 const dt=(Tp('w3').b-d1+.5)/4,topics=[['full0',0],...[1,2,3,4].map(i=>['full'+i,d1+.05+(i-1)*dt]),['full0',Tp('mine').t+.45]],s=film(w,PGC,topics),sp=spot(s,[[a0-.1,Tp('w1').e-.05,R_NEW,29],[b0-.1,Tp('w2').e-.05,R_TPL,29],[d1-.4,Tp('w3').e+.1,[205,956,1030,625],30],[m0+.1,Tp('mine').e+.05,R_MINE,24],[NW+.1,tapN+.12,R_NEW,29]],.28),V1=on(s,[620,200,680,330],.86,[3,-6,.6]),V2=on(s,[480,200,700,330],.86,[2,6,-.5]),inv=(v,x,y)=>[v[0]+(x-640)/v[2],v[1]+(y-360)/v[2]];
 const C=poses(on(s,R_ICO,1.65,[0,0,0]),[[T+.62,1.7,on(s,[140,20,1160,790],.545,[4,-7,.8]),'long'],[p1+.25,1.9,on(s,[0,0,1440,1713],.285,[7,5,-.8])],[a0+.05,1.7,V1],[b0+.02,1.5,V2,'soft'],[d0+.35,1.9,on(s,[200,881,1040,720],.56,[4,-4,.4])],[m0+.1,1.8,on(s,[140,486,1160,320],.6,[3,5,-.5])],[NW+.25,1.6,on(s,[760,131,540,340],1.02,[2,-4,.3])],[tapN+.3,1.3,on(s,R_NEW,2.6,[0,0,0])]]);
 const g1=mini(w,'n1',690,WZ),g2=mini(w,'a0',690,FULL),hd=handEl(w),nw=s.mid(R_NEW),tp=s.mid(R_TPL),tab=[[1002],[853],[707],[569],[432]].map(q=>s.at(q[0],1002));
 const bd=[1,2,3].map(n=>chipEl(p,NMS['w'+n][LG],{n,z:32})),bn=[1,2,3].map(n=>{const e=el(p,'','position:absolute;left:0;top:0;z-index:39');el(e,String(n),'position:absolute;width:46px;height:46px;margin:-23px;border-radius:50%;background:#e2483d;color:#fff;font-size:27px;border:4px solid #fff;box-shadow:0 8px 18px #17376b55','t g');return e}),big=[1,2,3].map(n=>chipEl(p,NMS['w'+n][LG],{n,z:38})),cm=chipEl(p,NMS.mine[LG],{z:38});
 const hop1=a1+.05,hop2=b1+.05;
 // the six steps
 const veil=el(p,'','position:absolute;inset:0'),av=air(veil,'games');veil.style.zIndex=20;
 snd('settle',T+.3);snd('whoosh',p1+.25,d0+.35,m0+.1);snd('pop',p1+.3,p1+.6,p1+.9,a0,b0,d0+.5,m0+.3);snd('card',hop1,hop2);snd('tap',tapN,...topics.slice(1,5).map(q=>q[1]-.02));snd('flood',tapN+.42);
 return t=>{const v=C(t);sway(v,t,P(t,T+.5,1));am(t,v[0]*.5,v[1]*.5);cam(w,v);s.tick(t);put(s,0,0);sp(t);
  // the red square of the scene before becomes the page's own sign
  const f=P(t,T+.02,.62,'long');css(p,'--k',f);if(!s.tl){s.tl=el(p,A.line(PZL,'#fff',2.2),'position:absolute;width:100px;height:100px;border-radius:27%;background:#ff5a4f;z-index:60','tile g')}const ic=prj(v,s.mid(R_ICO)),z1=70*s.k*v[2]/100;put(s.tl,mix(640,ic[0],f),mix(360,ic[1],f),{s:mix(16,z1,f),o:1-P(t,T+.62,.25,'io')});css(s.tl.firstChild,'opacity',cl((7-mix(16,z1,f))/3).toFixed(3));
  const at3=[prj(v,s.at(1204,351)),prj(v,s.at(990,351)),prj(v,s.at(720,1281))],sd=[[1085,-1],[195,1],[1085,-1]];
  bd.forEach((e,i)=>{const a=p1+.3+i*.3;e.go(t,a,a0-.35,sd[i][0]-(t<a0?0:0),at3[i][1]);const k=pop(t,a-.08,a0-.35,.5);show(bn[i],k?1:0);if(k)css(bn[i],'transform',`translate(${at3[i][0].toFixed(1)}px,${at3[i][1].toFixed(1)}px) scale(${k.toFixed(3)})`)});
  big[0].go(t,a0+.05,Tp('w1').e-.1,...(q=>[q[0],q[1]-78])(prj(v,nw)));big[1].go(t,b0+.05,Tp('w2').e-.1,...(q=>[q[0],q[1]-78])(prj(v,tp)));big[2].go(t,d0+.45,Tp('w3').e,...(q=>[q[0],Math.max(52,q[1])])(prj(v,s.at(720,823))));cm.go(t,m0+.25,Tp('mine').e+.1,...(q=>[q[0],q[1]])(prj(v,s.at(720,486))));
  g1.go(t,hop1,Tp('w1').e-.05,nw,inv(V1,345,450),7);g2.go(t,hop2,Tp('w2').e-.05,tp,inv(V2,345,450),7);
  handAt(hd,t,[[a0,nw[0]+200,nw[1]+520],[hop1-.15,nw[0]+20,nw[1]+16,.7],[b0,nw[0]+60,nw[1]+80,.4],[hop2-.15,tp[0]+20,tp[1]+16,.7],[d0+.2,tab[0][0]+60,tab[0][1]+190,.9],...topics.slice(1,5).map((q,i)=>[q[1]-.05,tab[i+1][0]+12,tab[i+1][1]+12,Math.min(.5,dt*.7)]),[Tp('mine').t+.5,tab[4][0]-300,tab[4][1]+700,.7],[NW+.02,nw[0]+230,nw[1]+300,.1],[tapN-.05,nw[0]+20,nw[1]+16,.7]],[hop1-.08,hop2-.08,...topics.slice(1,5).map(q=>q[1]-.02),tapN]);css(hd.hd,'width',(92/Math.max(.55,Math.min(1.1,v[2]))).toFixed(1)+'px');show(hd,t>a0+.2&&t<Tp('mine').t+.5||t>NW+.05&&t<tapN+.5?1:0);
  const vv=P(t,tapN+.24,.42,'io');show(veil,vv);if(vv)av(t)}});
/* 3 six steps. It is one row all the way: big first, and then small above the work */
const stepT=ST6.map(q=>Tp(q[0]).t);stepT[0]=Tp('type').t;
scene('steps',tapN+.3,Tp('play').t-.1,p=>{const [n0,n1]=Tp('new').c,T1=Tp('type').t;p.style.zIndex=30;p.style.overflow='visible';
 const E=ST6.map(([k,n,c,d],i)=>{const e=el(p,A.line(d,'#fff',2.2)+`<span>${TX(n)}</span>`,`background:${c};box-shadow:0 8px 0 color-mix(in srgb,${c},#000 22%);direction:${he?'rtl':'ltr'}`,'stp'),b=el(p,`${TX(n)}`,`position:absolute;font-size:${he?32:27}px;text-align:center;width:190px;line-height:1.12;direction:${he?'rtl':'ltr'}`,'t');b.style.whiteSpace='normal';const m=el(p,String(i+1),'position:absolute;font-size:40px;width:60px;text-align:center;color:#fff','t');return{e,b,m,c}});
 const ti=rise(p,TX({he:'שישה <mark>צעדים&nbsp;קצרים</mark>',en:'Six <mark>short&nbsp;steps</mark>',ru:'Шесть <mark>коротких&nbsp;шагов</mark>'}),`position:absolute;left:0;width:1280px;top:128px;text-align:center;font-size:${he?74:66}px;direction:${he?'rtl':'ltr'}`),dir=he?-1:1,a0=i=>Math.max(tapN+.5,n1-.05)+.1+i*.13;snd('pop',...E.map((_,i)=>a0(i)));snd('whoosh',T1-.1);snd('step',...stepT.slice(1));
 return t=>{ti.go(t,Math.max(tapN+.45,n1-.25),T1-.45);const g=P(t,T1+.12,.8,'soft');E.forEach(q=>{q.w=q.w||(q.e.firstChild.getBoundingClientRect(),q.e.scrollWidth)});
  const bar=E.bar||(E.bar=el(p,'','position:absolute;left:0;top:0;height:64px;border-radius:26px;background:#fff;box-shadow:0 14px 34px #17376b38;z-index:-1'));const act=stepT.map((s,i)=>P(t,s+(i?0:.35),.5,'soft')*(1-(i<5?P(t,stepT[i+1],.5,'soft'):0))),S=.48,wd=E.map((q,i)=>mix(100,q.w,act[i]*g)),gap=16,tot=wd.reduce((a,b)=>a+b,0)+gap*5,out=P(t,Tp('play').t-.55,.4,'late');let x=-tot/2;{const W=tot*S+24;css(bar,'width',W.toFixed(1)+'px');css(bar,'transform',`translate(${(640-W/2).toFixed(1)}px,${(12-out*90).toFixed(1)}px)`);show(bar,cl((g-.72)/.25))}
  E.forEach((q,i)=>{const k=pop(t,a0(i),1e9,.6),W=wd[i],sx=640+dir*(x+W/2)*S,bx=640+dir*(i-2.5)*190;x+=W+gap;const X=mix(bx,sx,g),Y=mix(350+S1(t*2.6-i*.7)*6,43,g)-S1(g*PI)*20*(i%2?1:.4)-out*90,s=mix(1.24,S,g),fut=g*(t<stepT[i]?1:0)*(1-act[i]);
   css(q.e,'width',W.toFixed(1)+'px');if(k<.004){show(q.e,0)}else{show(q.e,1);css(q.e,'transform',`translate(${(X-W/2).toFixed(2)}px,${(Y-50).toFixed(2)}px) scale(${(s*k).toFixed(4)})`);css(q.e,'filter',`saturate(${(1-.55*fut).toFixed(2)}) opacity(${(1-.55*fut).toFixed(2)})`)}
   show(q.b,cl(k)*(1-cl(g*4)));css(q.b,'transform',`translate(${(X-95).toFixed(1)}px,${(Y+86).toFixed(1)}px)`);show(q.m,0)})}});
