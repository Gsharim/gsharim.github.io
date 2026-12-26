/* ---------- 13 the community, 14 a whole lesson, 15 the morning, 16 shall we begin */
flood('people',TLS.share.t,TLS.lesson.t-.55,[640,360,0]);
const AV=['#e2574a','#0b8f7c','#7f47d6','#c97a00','#1286d1','#c0398b','#3b7d1c','#b0452a'],avatar=(p,l,c,z)=>el(p,l,`position:absolute;width:${z}px;height:${z}px;border-radius:50%;background:${c};color:#fff;font-weight:700;font-size:${z*.48}px;box-shadow:0 0 0 ${z*.09}px #fff,0 14px 26px #17376b35`,'g');
scene('share',TLS.share.t,TLS.lesson.t,p=>{const T=TLS.share.t,[c0,c1,c2]=TLS.share.c,E=TLS.lesson.t,am=air(p,'people'),w=world(p),ln=svgEl(w,'left:-640px;top:-360px'),LT=he?'רדמשלהגא':LG=='ru'?'АМЛОДНЕК':'RDMSLHGN';
 const P0=[[-470,-215],[-455,215],[0,-292],[0,300],[470,-215],[455,215],[-800,0],[800,0]],N=P0.map(([x,y],i)=>{const e=shot(w,'g-0',270,[0,0,1600,900],{r:20,b:7,base:1600});return[e,avatar(w,LT[i],AV[i],70),x,y]}),me=shot(w,'g-0',560,[0,0,1600,900],{r:28,b:10,base:1600}),mv=avatar(w,`<div style="width:118px;height:118px;border-radius:50%;overflow:hidden">${A.grown}</div>`,'#ffd9a8',124),ht=el(w,'<svg viewBox="0 0 24 24" width="58%"><path fill="#fff" d="M12 21S3 15.500 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.500-9 12-9 12Z"/></svg>','position:absolute;width:92px;height:92px;border-radius:50%;background:#ff4b4b;box-shadow:0 0 0 8px #fff,0 14px 26px #17376b40','g');
 const C=layers([-520,-30,.72,9,-36,-4],[[T+.5,1.7,{0:520,1:-20,2:.33,4:42,3:-5,5:4},'long'],[c1+.12,1.6,{0:-40,1:54,2:.22,4:7,3:-1,5:.8}],[c2+.14,1.9,{0:40,1:12,2:-.49,4:-10,3:13,5:-3}]],{});
 snd('whoosh',T+.5,c2+.14);snd('pop',c1+.08,c2-.25,...N.map((_,i)=>c2+.5+i*.055));
 return t=>{const v=C(t);v[4]+=S1(t*.8)*1.8;am(t,v[0],v[1]);cam(w,v);const go=t-c2-.02,th=S1(cl(go/.35)*PI)*.06;put(me,0,0,{s:1+th,z:20});const k=pop(t,c1+.05);put(mv,-268,150,{s:k,z:48});put(ht,262,-146,{s:pop(t,c2-.28,1e9,.5)*(1+S1(t*6)*.03),z:48});
  let h='';N.forEach(([e,a,x,y],i)=>{const t0=c2+.05+i*.055,q=P(t,t0,.95,'long'),r=(1-q)*(x>0?-22:22);put(e,x*q,y*q,{s:mix(.45,1,q),r:r+S1(t*1.4+i)*.9,z:mix(6,16+rnd(i)*30,q),o:t<t0?0:1});put(a,x+118,y+66,{s:pop(t,t0+.45),z:60});if(q>.02)h+=`<path d="M640 360 L${(640+x*q).toFixed(1)} ${(360+y*q).toFixed(1)}" stroke="#1cb0f6" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 20" stroke-dashoffset="${(-t*70).toFixed(1)}"/>`});html(ln,h)}});
/* the lesson: a few questions, and the way is full */
flood('lesson',TLS.lesson.t,TLS.lesson.c[1]-.12,[640,360,0]);
scene('lesson',TLS.lesson.t,TLS.morning.t+.6,p=>{const T=TLS.lesson.t,[c0,c1,c2]=TLS.lesson.c,E=TLS.morning.t,am=air(p,'lesson'),w=world(p),ln=svgEl(w,'left:-640px;top:-360px'),W1=940;
 const PATH='M1500 730C1230 760 1040 640 960 470S760 230 560 300 400 560 170 560-160 380-260 180';
 const s=shot(w,'l-0',W1,WZ,{r:27}),L=['l-1','l-2','l-3','l-4'].map(n=>s.lay(n)),hd=handEl(w),sp=svgEl(p);
 const T0=c1+.32,gap=Math.max(.42,(c2-.5-T0)/2),TP=[Math.min(c0+1.25,c1-.5),T0,T0+gap],DN=c2-.28;
 const pts=[[505,240,'w-class',-4,1],[250,-65,'feel',3,0],[-120,-55,'w-sea',-3,1],[-430,205,'go-balloon',4,0],[-760,-60,'w-party',-4,1]],ST=pts.map(([x,y,n,r,d])=>{const e=shot(w,null,300,n=='feel'?[0,45,1440,810]:d?[0,0,1600,900]:FULL,{r:20,b:8,base:d?1600:1440});if(n=='feel'){const q=el(e,'',`position:absolute;left:0;width:300px;height:187.500px;top:-9px;background-size:100% 100%`);pic(q,'sq60/feel/0068.jpg')}else e.lay(n);const c=el(e,'','position:absolute;inset:0;border-radius:20px');return[e,x,y,r]});
 const B=[s.at(872,275),s.at(1062,400),s.at(1230,335)],nx=s.at(164,747);
 const C=layers([560,40,.6,12,40,4],[[T+.5,1.7,{0:-560,1:-96,2:.24,4:-46,3:-7,5:-3},'long'],[c1+.12,1.6,{0:90,1:112,2:.22,4:-5,3:-1,5:-.8}],[DN+.25,1.7,{0:260,1:20,2:-.1,4:14,3:9,5:-3.5}],[E-.3,2.1,{0:-800,1:-40,2:-.12,4:-6,3:-4,5:3},'soft']],{});
 snd('tap',...TP);snd('whoosh',T+.5,DN+.3,E-.3);snd('pop',...[1,2,3,4].map(i=>DN+.46+i*.13));
 return t=>{const v=C(t);v[4]+=S1(t*.8)*1.4;am(t,v[0],v[1]);cam(w,v);const cur=t<TP[0]+.1?0:t<TP[1]+.1?1:t<TP[2]+.1?2:3;
  // the pages of the questions change inside the window
  [s.main,...L.slice(0,3)].forEach((e,i)=>{if(!e._cp){e._cp=1;css(e,'clip-path','inset(5px round 36px)')}const inn=i?P(t,TP[i-1]+.06,.42,'soft'):1,ou=i<3?P(t,TP[i]+.06,.42,'soft'):0;show(e,inn>0&&ou<1?1:0);css(e,'transform',`translateX(${(-(1-inn)*100+ou*45).toFixed(2)}%)`)});show(L[3],0);
  const go=P(t,DN,.6,'late');put(s,mix(0,505,go),mix(0,240,go),{s:mix(1,.3,go),r:-4*go,o:t<DN+.6?1:0,z:4});
  const dr=P(t,DN+.1,1.3,'soft');html(ln,t>DN?`<g fill="none" stroke-linecap="round"><path d="${PATH}" pathLength="100" stroke="#fff" stroke-width="86" stroke-dasharray="${(dr*100).toFixed(2)} 200"/><path d="${PATH}" stroke="#12b3a0" stroke-width="9" stroke-dasharray="1 25" opacity="${cl(dr*3-1.4).toFixed(2)}"/></g>`:'');
  ST.forEach(([e,x,y,r],i)=>{const a=DN+.42+i*.13,sw=P(t,DN+.4,.2,'io'),k=i?pop(t,a,1e9,.65):(sw>0?1:0),hop=S1(cl((t-a-.75)/.35)*PI)*-14;put(e,x,y+hop,{s:k,r:r+(1-Math.min(1,k))*20,z:24,o:i?1:sw});});
  handAt(hd,t,[[0,520,430],[TP[0]-.05,B[0][0]+14,B[0][1]+10,.6],[TP[1]-.05,B[1][0]+14,B[1][1]+10,gap*.7],[TP[2]-.05,B[2][0]+14,B[2][1]+10,gap*.7],[DN+.3,760,460,.45]],TP);show(hd,t<DN+.25&&t>TP[0]-.75?1:0)}});
/* the morning after: three children, and each one has something that fits */
scene('morning',TLS.morning.t-.55,TLS.end.t+.75,p=>{p.style.zIndex=5;const T=TLS.morning.t,[c0,c1,c2]=TLS.morning.c,E=TLS.end.t,G3=10,PWD=(1280-2*G3)/3;
 const D3=[[1,R,'#ffd0ca','#fff0ed'],[0,G,'#bfeedd','#ecfbf5'],[3,B,'#bfe0ff','#eef7ff']],ps=D3.map(([i,c,a,b],n)=>{const m=2-n,e=el(p,'',`position:absolute;left:${m*(PWD+G3)}px;top:0;width:${PWD}px;height:720px;overflow:hidden;background:linear-gradient(${a},${b});box-shadow:0 0 0 ${G3}px #fff`),sv=svgEl(e,`left:${-(1280-PWD)/2}px`),pw=el(e,'',`position:absolute;inset:0;perspective:1200px`),s=shot(pw,null,372,[0,0,1600,900],{r:24,b:9,base:1600}),im=el(s,'','position:absolute;inset:0;background-size:cover;background-position:50% 60%');const cf=svgEl(e,`left:${-(1280-PWD)/2}px`);return{e,sv,s,im,cf,i,c,n}});
 snd('whoosh',T-.1,E);snd('good',c2);
 return t=>{ps.forEach(q=>{const {n,i,c}=q,a=T-.5+n*.11,k=P(t,a,.95,'whip'),o=P(t,E-.35+n*.07,.75,'late'),dir=n%2?1:-1;css(q.e,'transform',`translateY(${((1-k)*dir*760+o*-dir*780).toFixed(1)}px)`);
   const jt=c2-.05+n*.18,j=t>jt,hop=j?Math.abs(S1((t-jt)*6.6))*Math.exp(-(t-jt)*1.1)*20:0,zz=1.02+.05*P(t,T,3.6,'io'),y=292-hop;
   const u=j?P(t,jt,.4,'long'):0,dn=(s)=>[s,[s*mix(104,132,u),mix(110,-10,u)],[s*mix(96,122,u),mix(150,-112,u)]],calm=s=>[s,[s*118,104],[s*mix(100,92,u),mix(150,132,u)]];
   html(q.sv,`<circle cx="640" cy="250" r="${(210+S1(t*1.2+n)*6).toFixed(1)}" fill="#fff" opacity=".45"/>`+kidL(i,{x:640,y,z:1.32*zz,col:c,arms:[-1,1].map(n==1?calm:dn),joy:j?1:0,bl:blink(t,n*1.1),ey:j?0:2,look:S1(t*1.7+n*2)*2.4}));
   put(q.s,PWD/2,520,{rx:12-6*P(t,T,3),ry:S1(t*.9+n)*4,s:1.0*zz});
   if(n==0)sq(q.im,'quiz',Math.min(66,Math.max(0,(t-jt+.55)*30+14)));else if(n==1){pic(q.im,t>jt-.25?'a/board-2.jpg':'a/board0.jpg')}else sq(q.im,'balloon',cl((t-T+.8)*26,0,130));
   confetti(q.cf,t,jt+.05,{x:640,y:330,n:34,sp:.62,g:800})})}});
/* the five areas again, over the same sky the page has */
scene('end',TLS.end.t-.4,TL.end+1,p=>{const T=TLS.end.t,[c0,c1]=TLS.end.c;el(p,'','position:absolute;inset:0;background:linear-gradient(#bfe3ff,#f2f9ff 78%)');const cd=cloudsIn(p,1),lg=svgEl(p),fan=fanOf(p),a=rise(p,WORD+'.',`position:absolute;top:150px;font-size:90px;direction:${he?'rtl':'ltr'}`),b=rise(p,`<mark>${TX({he:'מתחילים?',en:'Shall&nbsp;we&nbsp;begin?',ru:'Начнём?'})}</mark>`,`position:absolute;top:150px;font-size:90px;direction:${he?'rtl':'ltr'}`);
 snd('block',c0-.2,c0-.14,c0-.06,c0+.04);snd('whoosh',T+.1);snd('pop',...[0,1,2,3,4].map(i=>c1+.12+i*.05));snd('final',c1+.05);
 let wa=0,wb=0;return t=>{if(!wa){wa=a.offsetWidth;wb=b.offsetWidth}const tot=wa+wb+22,sh=P(t,c1-.2,.7,'soft'),l0=640-tot/2;css(a,'left',(mix(640-wa/2,he?l0+wb+22:l0,sh)).toFixed(1)+'px');css(b,'left',(he?l0:l0+wa+22).toFixed(1)+'px');
  cd(t,0,1.1-.1*P(t,T-.3,3.4,'out'));let h='';LGO.forEach((q,i)=>{const s=c0-.4+[0,.06,.14,.24][i],k=(t-s)/.6;if(k<=0)return;const y=k>=1?0:(k<.45?-(1-(k/.45)**2)*60:-Math.abs(S1((k-.45)/.55*PI))*5*(1-k));h+=`<g transform="translate(0 ${y.toFixed(2)})">${q}</g>`});html(lg,`<g transform="translate(${640-32*2.15} ${20}) scale(2.15)">${h}</g>`);
  a.go(t,c0-.08);b.go(t,c1-.08);const up=P(t,T-.42,1,'whip'),op=P(t,T+.1,1,'whip');fan.forEach((e,i)=>{const d=i-2,[x,y,r]=fanAt(d,op),wv=S1(cl((t-c1-.05-.05*(4-i))/.5)*PI)*-30;put(e,640+(x-640)*.96,452+y*.95+(1-up)*620+wv+S1(t*1.7+i)*3,{r,s:.93+.12*(1-op)})})}});
