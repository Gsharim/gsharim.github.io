// node render.js lang outdir [from to] : every frame of the film, 60 a second, 1920x1080, with real motion blur where something moves fast. Frames that exist are kept
const fs=require('fs'),{execFile}=require('child_process'),{open}=require('./still'),{tl}=require('./tl'),{promisify}=require('util'),run=promisify(execFile);
const [l,out,a=0,b=1e9,step=1]=process.argv.slice(2),F=60,SH=.0095;fs.mkdirSync(out,{recursive:true});(async()=>{const E=tl(l).end,N=[];for(let n=Math.round(a*F);n<Math.min(E,+b)*F;n+=+step)if(!fs.existsSync(`${out}/${String(n).padStart(5,'0')}.jpg`))N.push(n);
const Q=[];while(N.length)Q.push(N.splice(0,20));const T0=Date.now();let c=0,sub=0;
await Promise.all([...Array(4)].map(async()=>{const {b:br,p}=await open(l,1.5),cd=await p.context().newCDPSession(p);
 await p.evaluate(()=>{window.boxes=()=>[...document.querySelectorAll('#r div,#r svg')].filter(e=>e._c&&e.offsetParent!==null||e._c&&e.tagName=='svg').map(e=>{const r=e.getBoundingClientRect();return[e,r.x+r.width/2,r.y+r.height/2,r.width,r.right>0&&r.left<1280&&r.bottom>0&&r.top<720&&r.width>0]});
  window.moves=async(t,s)=>{await draw(t+s);const B=new Map(boxes().map(q=>[q[0],q]));await draw(t);let m=0;for(const q of boxes()){const z=B.get(q[0]);if(z&&q[4]&&z[4])m=Math.max(m,Math.hypot(q[1]-z[1],q[2]-z[2])+Math.min(Math.abs(q[3]-z[3])/2,200))}return m}});
 const shot=async f=>fs.writeFileSync(f,Buffer.from((await cd.send('Page.captureScreenshot',{format:'jpeg',quality:96})).data,'base64'));
 while(Q.length)for(const n of Q.shift()){const t=n/F,f=`${out}/${String(n).padStart(5,'0')}`,m=await p.evaluate(([t,s])=>moves(t,s),[t,SH]),k=m<1.6?1:Math.min(14,Math.ceil(m/2));c++;sub+=k;
  if(k<2){await shot(f+'.jpg');continue}const L=[];for(let j=0;j<k;j++){if(j)await p.evaluate(t=>draw(t),t+SH*j/k);L.push(`${f}_${j}.jpeg`);await shot(L[j])}
  await run('ffmpeg',['-v','error','-y',...L.flatMap(x=>['-i',x]),'-filter_complex',L.map((_,i)=>`[${i}]`).join('')+`mix=inputs=${k},format=yuvj444p`,'-frames:v','1','-q:v','1',f+'.jpg']);L.forEach(x=>fs.unlinkSync(x))}
 await br.close()}));console.log(l,c,'frames',sub,'pictures',((Date.now()-T0)/1e3).toFixed(0)+' s')})();
