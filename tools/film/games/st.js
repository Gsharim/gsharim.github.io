/* ---------- what every scene of this film is made of: a real screen, a light on one place, a chip that names it, and the hand */
const SW=2000;                                                                   // screens are laid out this wide and seen smaller, so they stay sharp when the camera is close
const poses=(first,L)=>{let q=[...first];return layers(first,L.map(([tp,d,to,e])=>{const o={};to.forEach((v,i)=>{o[i]=v-q[i];q[i]=v});return[tp,d,o,e]}),{})};
const film=(w,crop,states,o={})=>{const W=o.w||SW,s=shot(w,null,W,crop,{r:o.r??44,b:o.b??14,base:1440});s.ST=states;s.L=states.map(([n])=>s.lay(n));
 s.tick=t=>states.forEach(([n,a],i)=>{const nx=states[i+1];show(s.L[i],nx&&t>nx[1]+.2?0:i?EZ.io(cl((t-a)/.18)):1)});
 s.rect=([x,y,w,h])=>[(x-crop[0])*s.k,(y-crop[1])*s.k,w*s.k,h*s.k];
 s.mid=([x,y,w,h])=>s.at(x+w/2,y+h/2);return s};
// camera on a rectangle of a screen. sy = where on the picture its middle should be
const on=(s,r,z,t=[0,0,0],sy=360,sx=640)=>{const [x,y]=s.mid(r);return[x-(sx-640)/z,y-(sy-360)/z,z,...t]};
// the light: everything else rests. K=[[from,to,[x,y,w,h],radius?],...]
const spot=(s,K,dim=.28)=>{const e=el(s,'','position:absolute;z-index:5');return t=>{let i=-1;K.forEach((q,j)=>{if(t>=q[0])i=j});if(i<0)return show(e,0);const [a,b,r,rr=16,dm=dim]=K[i],pv=K[i-1],nx=K[i+1],j0=pv&&pv[1]>a-.36,j1=nx&&nx[0]<b+.36,far=j0&&Math.hypot(pv[2][0]+pv[2][2]/2-r[0]-r[2]/2,pv[2][1]+pv[2][3]/2-r[1]-r[3]/2)>330,o=(far?Math.abs(1-2*P(t,a,.44,'io')):j0?1:P(t,a,.32,'io'))*(j1?1:1-P(t,b,.32,'io'));if(o<=.003)return show(e,0);
 const k=far?(P(t,a,.44,'io')<.5?0:1):j0?P(t,a,.5,'soft'):1,A0=s.rect(pv?pv[2]:r),B0=s.rect(r),g=9*s.k+(1-P(t,a,.4,'soft'))*(j0?0:26*s.k),R=A0.map((v,n)=>mix(v,B0[n],k));show(e,o);
 css(e,'left',(R[0]-g).toFixed(1)+'px');css(e,'top',(R[1]-g).toFixed(1)+'px');css(e,'width',(R[2]+2*g).toFixed(1)+'px');css(e,'height',(R[3]+2*g).toFixed(1)+'px');css(e,'border-radius',((rr+9)*s.k).toFixed(1)+'px');css(e,'box-shadow',`0 0 0 ${(5*s.k).toFixed(1)}px #ffd23c,0 0 0 4200px rgba(30,52,116,${dm})`)}};
// a chip: names a place in the viewer's own language. pt = the point it belongs to, dx,dy = where it sits next to it
const chipEl=(p,s,o={})=>{const e=el(p,'','position:absolute;left:0;top:0;width:0;height:0;z-index:40'),b=el(e,(o.n?`<span class="cn">${o.n}</span>`:'')+`<span>${s}</span>`,`font-size:${o.z||34}px;direction:${he?'rtl':'ltr'};${o.bg?`background:${o.bg};box-shadow:0 6px 0 color-mix(in srgb,${o.bg},#000 24%),0 18px 34px #17376b40`:''}`,'chip');e.b=b;
 e.go=(t,a,z,x,y)=>{const k=pop(t,a,z,.6);show(e,k?1:0);if(k)css(e,'transform',`translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${k.toFixed(4)})`)};return e};
// the camera is never completely still: it breathes
const sway=(v,t,k=1)=>{v[0]+=S1(t*.62)*15*k/v[2];v[1]+=S1(t*.47+1)*9*k/v[2];v[2]*=1+S1(t*.4+2)*.008*k;v[4]+=S1(t*.8)*1.5*k;v[3]+=S1(t*.55+2)*.9*k};
const prj=(v,[x,y])=>[640+(x-v[0])*v[2],360+(y-v[1])*v[2]];
// the live game, laid exactly over its place in the wizard
const SQN={party:580,sky:975,sky8:360,skys:215,sea:130,space:130,skym:200,skyb:260,party0:420};
const live=(s,r,rad)=>{const [x,y,w,h]=s.rect(r),e=el(s,'',`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${rad*s.k}px;overflow:hidden;z-index:3`),a=[0,1].map(()=>el(e,'','position:absolute;inset:0;background-size:100% 100%'));e.K=null;
 e.play=(t,K)=>{let i=-1;K.forEach((q,j)=>{if(t>=q[0])i=j});if(i<0)return show(e,0);if(!K[i][1]){const q=K[i-1],o=q&&q[1]?1-P(t,K[i][0],.18,'io'):0;show(e,o);if(o){show(a[0],0);show(a[1],1);seqf(a[1],q[1],(q[3]||0)+(t-q[0])*60*(q[2]||1))}return}show(e,K[i-1]&&K[i-1][1]?1:P(t,K[i][0],.2,'io'));const f=(q,E)=>{const [t0,n,rate=1,f0=0]=q;seqf(E,n,f0+(t-t0)*60*rate)},pv=K[i-1],x=P(t,K[i][0],.25,'io');
  if(pv&&pv[1]&&x<1){show(a[0],1);f(pv,a[0])}else show(a[0],0);show(a[1],pv&&pv[1]?x:1);f(K[i],a[1])};return e};
const seqf=(e,n,f)=>pic(e,`seq/${n}/${String(cl(Math.round(f),0,SQN[n]-1)).padStart(4,'0')}.jpg`);
/* the six steps: first big in the middle, then a line that stays above the work and says where we are */
const ST6=[['type',{he:'סוג המשחק',en:'Type of game',ru:'Вид игры'},'#ff5a4f',IC.games[1]],['pics',{he:'התמונות',en:'Pictures',ru:'Картинки'},'#1cb0f6','M5 5h14a1.500 1.500 0 0 1 1.500 1.500v11A1.500 1.500 0 0 1 19 19H5a1.500 1.500 0 0 1-1.500-1.500v-11A1.500 1.500 0 0 1 5 5ZM4 16l5-5 4.500 4.500L16 13l4 3.500M15.500 9h.01'],['right',{he:'מה נכון',en:'What’s right',ru:'Что верно'},'#58cc02','M5 12.500l4.500 4.500L19 7.500'],['how',{he:'איך משחקים',en:'How to play',ru:'Как играть'},'#8b46e0','M4 8h8M18 8h2M4 16h2M12 16h8M15 5.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5ZM9 13.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5Z'],['bg',{he:'הרקע',en:'Background',ru:'Фон'},'#ffb800','M2.500 19l6.500-9 4 5.500 2.500-3L21.500 19ZM17 5.500a1.800 1.800 0 1 1 0 3.600 1.800 1.800 0 0 1 0-3.600Z'],['done',{he:'השם',en:'Name',ru:'Название'},'#12b3a0','M4.500 19.500l1-4.500L16 4.500 19.500 8 9 18.500ZM13.500 7l3.500 3.500']];
const mk2=(n,o)=>TX(o);
