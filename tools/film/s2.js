/* ---------- 5 games, 6 the wall, 7 every game changes, 8 the board, and water */
const PZ=[105.3,203.3,559.3,350.7],PE=[83.2,268,451,282];                        // where the live game sits inside the wizard and inside the editor
const pill=(p,s,y,z=76)=>{const e=el(p,'','position:absolute;left:0;top:0;width:0;height:0;z-index:30'),b=el(e,`<div class="t" style="font-size:${z}px;direction:${he?'rtl':'ltr'}">${s}</div>`,`position:absolute;transform:translate(-50%,-50%);background:#fff;border-radius:44px;padding:20px 46px 24px;box-shadow:0 30px 60px #17376b40`);e.b=b;return(t,a,z2=1e9,x=640)=>{const k=pop(t,a,z2,.7);show(e,k?1:0);if(k)css(e,'transform',`translate(${x}px,${y}px) scale(${k.toFixed(4)}) rotate(${((1-Math.min(1,k))*-9).toFixed(2)}deg)`)}};
const WT=TLS.wall.t-.3,NC=8,NR=7,CW=275,CH=165,GAP=24,ME=27;                      // the wall. ME = the cell the first game shrinks into
const cellAt=i=>[((i%NC)-3)*(CW+GAP),((i/NC|0)-3)*(CH+GAP)];
let GEND;                                                                       // where the camera of the first game really is when the wall takes over
// what is seen much bigger than its place is laid out big and shown small, outside any clipped box: then it stays sharp when the camera is close
scene('games',TLS.games.t,WT,p=>{const T=TLS.games.t,[c0,c1,c2,c3]=TLS.games.c,am=air(p,'games'),w=world(p);
 const W1=960,s=shot(w,'wz0',W1,WZ,{r:27}),k=s.k,g2=s.lay('z-2'),plus=[[351,340,67,76,20],[754+527,297,53,50,14]].map(([x,y,W2,H2,R2])=>el(s,`<svg viewBox="0 0 24 24" width="46%"><path d="M12 4v16M4 12h16" stroke="#9fb0cc" stroke-width="3.500" stroke-linecap="round"/></svg>`,`position:absolute;left:${(x-34)*k}px;top:${(y-18)*k}px;width:${W2*k}px;height:${H2*k}px;border-radius:${R2*k}px;background:#fffaf0;border:${2*k}px dashed #c5d0e4`,'g'));
 const zF=1280/(PZ[2]*k),LM=zF*1.5,live=el(w,'',`position:absolute;width:${PZ[2]*k*LM}px;height:${PZ[3]*k*LM}px;background-size:100% 100%;will-change:transform`);
 const face=el(w,'',`position:absolute;width:150px;height:170px;border-radius:26px;background:#fffaf0 url(a/z-5.jpg);background-size:${1440*2.15}px;background-position:${-(351-2)*2.15}px ${-(340-1)*2.15}px;box-shadow:0 0 0 8px #fff,0 30px 50px #17376b45`);
 const hd=handEl(w),tile=s.at(1005,595),nxt=s.at(1262,297),pc2=s.at(PZ[0]+PZ[2]/2,PZ[1]+PZ[3]/2),slot=s.at(1307,322),big=s.at(384.5,378);
 const tap1=c1+.28,sw=tap1+.16,land=c2+.42,dive=c3-.02,ans=c3+.62;
 // the last camera place: the live game fills the picture
 const y0=pc2[1]-(-10)/zF;
 const C=layers([-640,-20,.58,10,-42,-3],[[T+.5,1.7,{0:596,1:-52,2:.3,4:55,3:-6,5:3},'long'],[c1+.12,1.6,{0:tile[0]*.42,1:72+tile[1]*.42,2:.5,4:-22,3:-1}],[c2+.12,1.7,{0:0-tile[0]*.42+20,1:-22-tile[1]*.42,2:-.33,4:18,3:2,5:-1.2}],[dive+.1,Math.min(1.5,(WT-dive-.1)/.62),{0:pc2[0]-(-640+596+20),1:y0-(-20-52+72-22),2:zF-1.05,3:-5,4:-9,5:1.2},'whip']],{});
 snd('tap',tap1);snd('whoosh',T+.5,dive+.12);snd('pop',land);snd('good',ans+.35);
 const drift=t=>1-P(t,dive-.5,.9,'io');
 {const v=C(WT),q=PZ[2]*k/CW;GEND=[(v[0]-pc2[0])*q,(v[1]-y0)*q,v[2]*q,v[3],v[4],v[5]]}
 return t=>{const v=C(t),d=drift(t);v[4]+=S1(t*.9)*2*d;v[3]+=S1(t*.7+1)*1.2*d;am(t,v[0],v[1]);cam(w,v);const kk=1+S1(cl((t-tap1)/.3)*PI)*-.006;put(s,0,0,{s:kk});
  const q=P(t,sw,.55,'soft');show(g2,t>sw?1:0);css(g2,'transform',`translateX(${(-(1-q)*100).toFixed(2)}%)`);css(s.main,'transform',`translateX(${(q*45).toFixed(2)}%)`);
  plus.forEach(e=>{show(e,t>sw&&t<land+.02?1:0);css(e,'transform',`translateX(${(-(1-q)*960).toFixed(1)}px)`)});
  // the picture flies in, is caught by the question, and appears in the game too
  const f=P(t,c2-.12,.55,'soft'),fx=mix(620,slot[0],f),fy=mix(-420,slot[1],f)-S1(f*PI)*60;put(face,fx,fy,{z:30+120*(1-f),r:26*(1-f),s:mix(1.05,.25,P(t,c2+.02,.42,'soft')),o:t>c2-.12&&t<land+.05?1:0});
  const L=P(t,dive-.28,.24,'io');put(live,pc2[0],pc2[1],{z:.4,s:1/LM,o:L});css(live,'border-radius',(LM*mix(18,0,P(t,dive,.6,'io'))).toFixed(1)+'px');sq(live,'feel',20+(t-ans)*30);
  const hx=t<c2?0:1;handAt(hd,t,[[0,560,420],[tap1-.05,tile[0]+30,tile[1]+24,.75],[c2+.1,620,330,.6]],[tap1]);show(hd,t<c2+.12?1:0)}});
const CELLS=[...Array(NC*NR)].map((_,i)=>i);
const spr=(e,i)=>{const c=i%6,r=(i/6|0)%5;e.style.cssText+=`;background:url(a/games.webp) ${c*20}% ${r*25}%/600% 500%`};
const PL=ME+NC-2;                                                               // the cell that shows the plate game and opens into its editor
scene('wall',WT,TLS.board.t,p=>{const T=TLS.wall.t,[c0]=TLS.wall.c,F=TLS.fit.t,[f0,f1,f2,f3,f4]=TLS.fit.c,B=TLS.board.t;p.style.background='#cfeaff';
 const am=air(p,'games'),w=world(p,1700),mx=cellAt(ME),pl=cellAt(PL);let ix=0;
 const cs=CELLS.map(i=>{const [x,y]=cellAt(i),e=el(w,'',`position:absolute;width:${CW}px;height:${CH}px;border-radius:22px;overflow:hidden;box-shadow:0 0 0 7px #fff,0 20px 34px #17376b38`);if(i==ME)e.lv=el(w,'',`position:absolute;width:${CW*7}px;height:${CH*7}px;background-size:100% auto;background-position:0 ${-26/1280*CW*7}px;will-change:transform`);else if(i!=PL)spr(e,(ix++*7)%30);return[e,x,y,i]});
 // the editor opens around the game that stayed
 const W1=1010,k=W1/ED[2],ed=shot(w,'d-0',W1,ED,{r:28}),L={};for(const n of ['d-1','d-1b','d-1c','d-2','d-2b','d-2c','d-2d','d-2e','d-3']){L[n]=ed.lay(n);L[n].style.opacity=0}
 const gx=[PE[0]+PE[2]/2,PE[1]+PE[3]/2],gp=ed.at(...gx),PW=PE[2]*k,PH=PE[3]*k;
 const gm=el(w,'',`position:absolute;width:${PW}px;height:${PH}px;border-radius:24px;box-shadow:0 0 0 7px #fff,0 20px 34px #17376b38`),gi=['d-0','d-1b','d-1c','d-2b','d-2c','d-2d','d-2e','d-3'].map(n=>{const e=el(gm,'',`position:absolute;inset:0;border-radius:24px;overflow:hidden;background:url(a/${n}.jpg);background-size:${1440*k}px;background-position:${-PE[0]*k}px ${-PE[1]*k}px`);e.n=n;return e});
 const VAR=[['g-0',-1,-1],['g-1',1,-1],['g-2',-1,1],['g-3',1,1],['g-4',0,-1],['g-5',0,1],['g-6',-1,0],['g-7',1,0]].map(([n,x,y],i)=>{const e=shot(w,null,330,[0,0,1600,900],{r:24,b:8,base:1600});e.lay(n);return[e,x,y,i]});
 const wav=svgEl(w,'left:-640px;top:-360px'),hd=handEl(w),tab=n=>ed.at(1300,[150,215,280,345][n]),burst=TLS.fit.b+.02,pi=pill(p,TX({he:'<span class="n">30</span> סוגי <mark>משחקים</mark>',en:'<span class="n">30</span> types of <mark>games</mark>',ru:'<span class="n">30</span> видов <mark>игр</mark>'}),548),num=p.lastElementChild.querySelector('.n');num.style.cssText='display:inline-block;min-width:1.18em;text-align:center;direction:ltr';
 const pi2=pill(p,TX({he:'לכל ילד <mark>מה שלו</mark>',en:'Made for <mark>every child</mark>',ru:'Каждому <mark>своё</mark>'}),360,86);
 const z0=1280/CW,sc=PW/CW;                                                      // 1: the whole first game. sc: the plate cell is exactly as big as the game in the editor
 const cut=F+.02;                                                                // here the wall becomes the editor
 // the editor's own camera, and the wall camera that lands on the very same picture
 const E0=[0,8,1.02,3,-7,0],CE=layers([0,8,1.02,3,-7,0],[[cut+1.05,2.2,{0:40,1:-14,2:.08,4:13,3:2,5:-1.6},'soft'],[f1+.08,1.6,{0:52,1:-20,2:.09,4:-18,3:-2,5:2.4}],[f2+.08,1.6,{0:-52,1:-26,2:.08,4:11,3:3,5:-1.6}],[f3+.1,1.7,{0:-6,1:66,2:.02,4:-10,3:-2,5:1.4}],[f4+.08,1.5,{0:-10,1:-22,2:-.06,4:6,5:-.6}],[burst+.12,1.4,{0:-70,1:8,2:-.32,3:9,4:5,5:-4}]],{});
 const EC=(()=>{const v=E0,q=[pl[0],pl[1]];return[q[0]-gp[0]*sc**-1+0,q[1]-(gp[1]-8)/sc,v[2]*sc,v[3],v[4],v[5]]})();
 const A0=[mx[0]+GEND[0],mx[1]+GEND[1],...GEND.slice(2)],M1=[mx[0]+90,mx[1]-10,.93,26,0,-8],CWL=t=>{const a=P(t,WT,1.5,'whip'),b=P(t,cut-.75,1.25,'whip'),z=Math.exp(mix(Math.log(A0[2]),Math.log(M1[2]),a));const o=A0.map((v,i)=>i==2?z:mix(v,M1[i],a));o[0]-=(t-T)*22*a*(1-b);return o.map((v,i)=>mix(v,EC[i],b))};
 const TAPS=[[f1+.02,0],[f2-.02,1],[f3-.02,2],[f4-.02,3]],n1=ed.at(858,250),n2=ed.at(1071,250),bgx=[[691,374],[878,374],[878,536],[691,536]].map(q=>ed.at(q[0]-0,q[1]));
 const step=(f4-f3-.4)/4,BG=[0,1,2,3].map(i=>f3+.38+i*step);
 snd('whoosh',WT+.6,cut);snd('count',c0-.05);snd('tap',...TAPS.map(q=>q[0]+.12),f2+.41,...BG);snd('pop',...BG.map(b=>b+.1));snd('burst',burst+.1);snd('pop',burst+.36);snd('wave',f4+.4);
 return t=>{const on=t>=cut-.75;am(t);const ev=CE(t);ev[4]+=S1(t*.9)*1.4*P(t,cut+.4,1);const inEd=t>=cut+.5;cam(w,t<cut?CWL(t):null||(()=>{ // after the cut the wall keeps standing in the editor's space
   return ev})());
  // the wall in its own places before the cut, and moved to the editor's places after it
  const ed1=t>=cut,ex=P(t,cut-.02,.75,'late');cs.forEach(([e,x,y,i])=>{let X=x,Y=y,S=1;if(ed1){X=gp[0]+(x-pl[0])*sc;Y=gp[1]+(y-pl[1])*sc;S=sc}const dd=Math.hypot(x-pl[0],y-pl[1])||1,far=ex*1500;put(e,X+(x-pl[0])/dd*far,Y+(y-pl[1])/dd*far,{s:S*(1-.25*ex),r:ex*rnd(i)*40-ex*20,o:i==PL?0:t>cut+.75?0:1});if(e.lv)put(e.lv,X+(x-pl[0])/dd*far,Y+(y-pl[1])/dd*far,{z:.4,s:S/7,o:1-P(t,WT+.62,.22,'io')});if(e.lv)(css(e,'border-radius',mix(0,22,P(t,WT,.7,'io')).toFixed(1)+'px'),css(e.lv,'border-radius',mix(0,154,P(t,WT,.7,'io')).toFixed(1)+'px'));if(e.lv&&t<cut){const f=20+(t-(TLS.games.c[3]+.62))*30;sq(e.lv,'feel',f);css(e,'background-size','100% auto');css(e,'background-position',`0 ${-26/1280*CW}px`);sq(e,'feel',f)}});
  const n=Math.max(1,Math.round(30*P(t,c0-.05,.95,'out')));if(num.textContent!=n)num.textContent=n;pi(t,c0+.02,cut-.5);
  // the editor
  const op=P(t,cut+.1,.75,'long'),bu=P(t,burst-.1,.5,'late');put(ed,gp[0]*(1-op)*.9,gp[1]*(1-op)*.9,{s:t<cut+.1?0:mix(.36,1,op),o:cl((t-cut-.1)*7)*(1-cl(bu*1.3)),z:-2});
  // every state melts into the next one in a sixth of a second, instead of blinking
  const mid=f2+.42+(f3-f2-.42)*.45,ST=[['d-1',f2+.14],['d-1b',f2+.42],['d-1c',mid],['d-2',f3+.14],['d-2b',BG[0]],['d-2c',BG[1]],['d-2d',BG[2]],['d-2e',BG[3]],['d-3',f4+.14]];
  ST.forEach(([n,a],i)=>show(L[n],(ST[i+1]&&t>ST[i+1][1]+.17)?0:EZ.io(cl((t-a)/.16))));
  let ts=0;gi.forEach(e=>{const q=ST.find(x=>x[0]==e.n);if(!q)return show(e,1);show(e,EZ.io(cl((t-q[1])/.16)));if(t>=q[1])ts=q[1]});const HD=Math.min(.32,(ST.find(q=>q[1]>ts)?.[1]??1e9)-ts);
  const hop=ts?S1(cl((t-ts)/HD)*PI)*.055*HD/.32:0,G2=t<cut?null:1,go=P(t,burst-.02,.7,'whip');if(!G2)put(gm,pl[0],pl[1],{s:1/sc});else put(gm,mix(gp[0],-4,go),mix(gp[1],0,go),{s:(1+hop)*mix(1,330/PW,go),z:4+hop*300,o:t<burst+.55?1:0});
  VAR.forEach(([e,x,y,i])=>{const a=burst+.0+i*.035,q=P(t,a,.85,'snap');put(e,mix(gp[0]*(1-go),x*372,q),mix(gp[1]*(1-go),y*224,q),{s:t<a?0:mix(.5,1.02,q),z:mix(0,30+rnd(i)*50,q),r:(1-q)*(x*20+8)+S1(t*1.3+i)*.8,o:t<a?0:1})});
  pi2(t,burst+.32);
  // sound comes out of the game
  const u=t-f4-.3;let h='';if(u>0&&t<burst+.2)for(let i=0;i<4;i++){const q=(u*1.25-i*.28);if(q>0&&q<1)h+=`<rect x="${(640+gp[0]-PW/2-q*70).toFixed(1)}" y="${(360+gp[1]-PH/2-q*70).toFixed(1)}" width="${(PW+q*140).toFixed(1)}" height="${(PH+q*140).toFixed(1)}" rx="${(24+q*70).toFixed(0)}" fill="none" stroke="#1cb0f6" stroke-width="${(9*(1-q)).toFixed(1)}" opacity="${(1-q).toFixed(2)}"/>`}html(wav,h);
  const tp=TAPS.map(([a,i])=>[a+.12,...tab(i),.42]);handAt(hd,t,[[0,560,430],tp[0],[f1+.75,...ed.at(985,330),.45],tp[1],[f2+.4,...n1,.25],[f2+.4+(f3-f2-.42)*.45,...n2,.2],tp[2],...BG.map((b,i)=>[b-.02,...bgx[i],i?step*.75:.24]),tp[3],[burst,700,430,.5]],[...TAPS.map(q=>q[0]+.12),f2+.41,f2+.4+(f3-f2-.42)*.45,...BG]);show(hd,t>cut+.35&&t<burst+.05?1:0)}});
/* the boards */
flood('boards',TLS.board.t,TLS.board.c[1]-.1,[640,360,0]);
const BW=900,WCELL=[40,411,216,173];                                             // the water card inside the board, in screen points
scene('board',TLS.board.t,TLS.water.t,p=>{const T=TLS.board.t,[c0,c1,c2]=TLS.board.c,E=TLS.water.t,am=air(p,'boards'),w=world(p),s=shot(w,'board0',BW,FULL),on=s.lay('board-2'),c=s.at(WCELL[0]+WCELL[2]/2,WCELL[1]+WCELL[3]/2),rg=svgEl(w,'left:-640px;top:-360px');
 const k=s.k,cw=WCELL[2]*k,ch=WCELL[3]*k,cd=el(w,'',`position:absolute;width:${cw*3}px;height:${ch*3}px;border-radius:${22*k*3}px;overflow:hidden;background:url(a/board-2.jpg);background-size:${1440*k*3}px;background-position:${-WCELL[0]*k*3}px ${-WCELL[1]*k*3}px;box-shadow:0 60px 90px #17376b55`),hd=handEl(w),tap=c1+.5;
 const C=layers([560,40,.6,16,38,4],[[T+.5,1.7,{0:-510,1:-118,2:.33,4:-50,3:-10,5:-3},'long'],[c1+.15,1.7,{0:-150,1:90,2:.55,4:20,3:2,5:1.6}],[c2+.12,1.7,{0:c[0]-(560-470-190)+0,1:c[1]-(40-118+90),2:.34,4:-8,3:-8,5:-2.6}],],{});
 snd('tap',tap);snd('whoosh',T+.5);snd('wave',c2+.05);
 return t=>{const v=C(t);am(t,v[0],v[1]);cam(w,v);put(s,0,0);show(on,t>tap?1:0);const g=P(t,c2-.02,.9,'soft'),pr=S1(cl((t-tap)/.3)*PI);put(cd,c[0],c[1],{z:2+g*60,s:(1/3)*(t<tap?.999:1-.06*pr+g*.42),o:t<tap||t>=E-.28?0:1});
  let h='';for(let i=0;i<5;i++){const q=(t-c2-i*.3)/1.1;if(q>0&&q<1){const a=cw*(.75+q*1.9),b=ch*(.75+q*1.9);h+=`<rect x="${(640+c[0]-a).toFixed(1)}" y="${(360+c[1]-b).toFixed(1)}" width="${(a*2).toFixed(1)}" height="${(b*2).toFixed(1)}" rx="${(40+q*90).toFixed(0)}" fill="none" stroke="#fff" stroke-width="${(12*(1-q)).toFixed(1)}" opacity="${(1-q).toFixed(2)}"/>`}}html(rg,h);
  handAt(hd,t,[[0,520,460],[tap-.04,c[0]+16,c[1]+14,.8],[c2+.35,c[0]+260,c[1]+330,.6]],[tap]);show(hd,t<c2+.4?1:0)}});
/* "water": the card he touched becomes his words, and the world behind it changes */
scene('water',TLS.water.t,TLS.decks.t,p=>{const T=TLS.water.t,[c0]=TLS.water.c,bg=svgEl(p),w=world(p),s=shot(w,'board-2',520,FULL,{r:22}),md=svgEl(p);
 bg.innerHTML=wall1.replace(/<text.*?<\/text>/,'');const g1=T+.95,g2=T+1.45;
 const C=layers([500,330,1.62,0],[[T+.02,1.5,{0:140,1:26,2:-.62,3:0},'long'],[g2,2.4,{0:-60,1:10,2:.13},'soft']],{2:.012});
 snd('glass',g1+.3);
 const m0=[640,360,216*.625*1.42*(1.98+.25*0),0];
 return t=>{const v=C(t);plane(bg,[v[0]+60,v[1]-20,v[2]*1.75,0],.8);plane(md,v,1);cam(w,[v[0]-640,v[1]-360,v[2],2,-9,0]);put(s,300,55,{});
  // his arm, the glass, and the hand that gives it
  // both hands close on it: one from each side. The adult lets go only when he holds it
  const a=P(t,g1-.35,.75,'soft'),tk=P(t,g2-.02,.62,'soft'),back=P(t,g2+.1,.7,'soft'),gx=mix(1010,528,a)-tk*118,gy=490-tk*30,k1=P(t,g1+.1,.42),k2=P(t,g2+.02,.4),lc=v=>(v-330)/1.7,lr=v=>(v-405)/1.7,
   h1=[mix(-46,lc(gx-50),k1),mix(96,lr(gy+8),k1)],h2=[mix(46,lc(gx+50),k2),mix(96,lr(gy+8),k2)];
  const glass=`<g transform="translate(${gx.toFixed(1)} ${gy.toFixed(1)}) rotate(${(-4*S1(tk*PI)).toFixed(2)})"><path d="M-40-70h80l-9 124a13 13 0 0 1-13 12h-36a13 13 0 0 1-13-12Z" fill="#fff" opacity=".78" stroke="#7cc0ea" stroke-width="5.500"/><path d="M-36-34h72l-6 84a10 10 0 0 1-10 9h-40a10 10 0 0 1-10-9Z" fill="#4fb8f5"/></g>`;
  const adult=back<1&&t>g1-.4?`<g transform="translate(${(back*760).toFixed(1)} ${(back*40).toFixed(1)})"><path d="M${gx+900} ${gy+110} Q${gx+220} ${gy+60} ${gx+62} ${gy+20}" fill="none" stroke="#5b6cb0" stroke-width="62" stroke-linecap="round"/><circle cx="${gx+46}" cy="${gy+14}" r="33" fill="#f0c19a"/><g stroke="#f0c19a" stroke-width="18" stroke-linecap="round"><path d="M${gx+36} ${gy-8}h-34M${gx+36} ${gy+12}h-38M${gx+36} ${gy+31}h-32"/></g></g>`:'';
  const fing=(t>g1+.46?grip(gx-48,gy+8,-1,1.36,SK[0],DK[0]):'')+(t>g2+.36?grip(gx+48,gy+8,1,1.36,SK[0],DK[0]):'');
  html(md,kidL(0,{x:330,y:405,z:1.7,col:G,arms:[[-1,[mix(-118,-104,k1),mix(92,132,k1)],h1],[1,[mix(118,142,k2),mix(92,100,k2)],h2]],joy:t>g2+.12?1:0,bl:blink(t,1.1),ex:mix(2.4,2.8,a),look:mix(0,-4,tk),bob:-7*S1(cl((t-g2-.12)/.45)*PI)})+desk(640,560,1700,400)+glass+fing+adult);}});
scene('bubble',TLS.water.t-.28,TLS.decks.t,p=>{const T=TLS.water.t,[c0]=TLS.water.c,bb=el(p,'','position:absolute;left:0;top:0;width:0;height:0'),bu=el(bb,'','position:absolute;background:#fff;box-shadow:0 24px 50px #17376b2e'),pc=el(bu,'','position:absolute;left:50%;top:50%;width:648px;height:519px;transform:translate(-50%,-50%);background:url(a/board-2.jpg);background-size:4560px;background-position:-145px -1318px;border-radius:66px'),tx=el(bu,TX({he:'מים',en:'Water',ru:'Вода'}),`position:absolute;inset:0;font-size:${he?118:96}px`,'t g'),tl=svgEl(p);snd('pop',c0-.04);
 return t=>{
  // the card turns into the bubble
  const q=P(t,T-.28,.95,'whip'),W2=mix(373.6,330,q),H2=mix(299.2,172,q),X=mix(640,he?905:905,q)+S1(t*1.6)*3*q,Y=mix(360,136,q)+S1(t*1.9)*3*q;css(bb,'transform',`translate(${X.toFixed(2)}px,${Y.toFixed(2)}px)`);css(bu,'transform',`translate(-50%,-50%)`);css(bu,'width',W2.toFixed(1)+'px');css(bu,'height',H2.toFixed(1)+'px');css(bu,'border-radius',mix(38,58,q).toFixed(1)+'px');show(pc,1-P(t,T+.04,.22,'io'));css(pc,'transform',`translate(-50%,-50%) scale(${(W2/648).toFixed(4)})`);const k=pop(t,c0-.06,1e9,.6);show(tx,k?1:0);css(tx,'transform',`scale(${(k||.01).toFixed(4)})`);
  const tk2=P(t,T+.22,.35,'soft');html(tl,tk2?`<path d="M${(X-W2/2+44).toFixed(1)} ${(Y+H2/2-16).toFixed(1)}l${(-74*tk2).toFixed(1)} ${(62*tk2).toFixed(1)} ${(66+74*tk2-20).toFixed(1)} ${(-46*tk2).toFixed(1)}Z" fill="#fff"/>`:'')}});
