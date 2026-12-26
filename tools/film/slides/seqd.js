// the real presentation, one picture for one picture: node seqd.js wx|kd [every=1]
const {start}=require('./gw'),fs=require('fs'),[,,name,EV='1']=process.argv;(async()=>{
const x=await start({hash:'slides',db0:JSON.parse(fs.readFileSync('Dn.json')),kv:JSON.parse(fs.readFileSync('Dkv.json')),w:1600,h:978,dpr:1.2,clock:1}),{p}=x;const dir='/tmp/w/gv/seq/'+name;fs.mkdirSync(dir,{recursive:true});
await p.context().route('**/_blob/**',r=>r.fulfill({contentType:'image/png',body:fs.readFileSync('/tmp/w/gv/a/'+(r.request().url().match(/kid\d/)||['kid4'])[0]+'.png')}));
const deck=(fn,a)=>Promise.all(p.frames().filter(f=>/m\/deck\.html/.test(f.url())).map(f=>f.evaluate(fn,a).catch(e=>console.log(e.message.slice(0,200)))));
await p.evaluate(i=>{const m=MYD[0];SITEOF().playD({n:m.n,custom:m.sl.map(x=>x.type),sl:m.sl,st:m.st,th:m.th,k:m.sl.length,d:DECKS.length+TK.length},i)},name=='kd'?3:0);await p.waitForTimeout(3000);
await deck(()=>{Math.random=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);const s=document.createElement('style');s.textContent=':focus,:focus-visible{outline:0!important}';document.head.append(s)});
const nx=n=>p.evaluate(n=>{for(let i=0;i<n;i++)document.querySelector('#fs [data-f=n]').click();document.activeElement.blur()},n),wx=k=>deck(k=>{const e=[...document.querySelectorAll('.wpick')].find(e=>e.offsetWidth&&e.dataset.wx==k);console.log(!!e);e?.click()},k);
const kid=()=>deck(()=>{const e=[...document.querySelectorAll('.pers')].find(e=>e.offsetWidth&&/נועה/.test(e.textContent));e?.click()});
if(name=='kd'){await wx('rain');await p.waitForTimeout(2500)}
const acts=name=='wx'?{184:()=>nx(3),400:()=>wx('rain')}:{48:()=>nx(1),300:()=>kid()},N=name=='wx'?800:680;
const fr=()=>p.frames().filter(f=>/m\/deck\.html/.test(f.url())||f==p.mainFrame());
const tick=(ms,first)=>Promise.all(fr().map(f=>f.evaluate(([ms,first])=>{const now=document.getAnimations();for(const a of now){if(!a.__h){a.__h=1;a.__t=first?+(a.currentTime||0):0;a.pause()}const e=a.effect?.getComputedTiming().endTime;a.__t+=ms*(a.playbackRate||1);if(e<Infinity&&a.__t>=e){try{a.finish()}catch{a.currentTime=a.__t}}else a.currentTime=a.__t}},[ms,first]).catch(()=>0)));
await p.clock.pauseAt(new Date(await p.evaluate(()=>Date.now())+900));await tick(0,true);
const box=async()=>console.log(JSON.stringify(await deck(()=>[...document.querySelectorAll('.wpick,.pers')].filter(e=>e.offsetWidth).map(e=>{const r=e.getBoundingClientRect();return[e.textContent.trim().slice(0,8),r.x,r.y,r.width,r.height].map(v=>typeof v=='number'?Math.round(v):v)}))),JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('#fs iframe')].map(e=>{const r=e.getBoundingClientRect();return[e.title,r.x,r.y,r.width,r.height]}))));
for(let i=0;i<N;i++){if(acts[i]){await acts[i]();}await p.clock.runFor(16);await tick(1000/60);if(i==(name=='wx'?398:298))await box();if(i%+EV==0)await p.screenshot({path:`${dir}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92,clip:{x:0,y:+(process.env.Y||2),width:1600,height:900}})}
console.log(name,fs.readdirSync(dir).length,x.errs);await x.b.close()})()
