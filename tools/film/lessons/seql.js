// the lesson as it is shown, and its memory game, 60 pictures a second: node seql.js show|mem|card frames press,press,...
const {start}=require('./gw'),fs=require('fs'),[,,M,n,PR='']=process.argv,T=PR.split(',').filter(Boolean).map(Number);(async()=>{
const x=await start({hash:'lessons',h:810,dpr:1.33334,clock:1,db0:JSON.parse(fs.readFileSync('Dl.json'))}),{p,cl}=x,dir='/tmp/w/gv/seq/'+M;fs.mkdirSync(dir,{recursive:true});
await p.evaluate(()=>document.querySelector('[data-ln]').click());await p.waitForTimeout(2000);await cl('^להציג',2500);
const seek=async k=>{for(let i=0;i<k;i++){await p.keyboard.press('ArrowLeft');await p.waitForTimeout(450)}await p.waitForTimeout(1500)};if(M!='show')await seek(M=='mem'?9:10);
let G,C;if(M=='card'){await p.mouse.click(567,446);await p.waitForTimeout(3000);for(const f of p.frames())if(await f.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.offsetWidth&&/^מתחילים/.test(b.textContent.trim()));if(b){b.click();return 1}}).catch(()=>0))G=f;await p.waitForTimeout(2500);
 for(let s=22;s<40;s++){await G.evaluate(s=>{Math.random=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(s*991+7);document.querySelector('[aria-label="מההתחלה"]').click()},s);await p.waitForTimeout(1500);await G.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.offsetWidth&&/^(מתחילים|להתחיל|כן)/.test(b.textContent.trim()));b&&b.click()});await p.waitForTimeout(300);
  C=await G.evaluate(()=>[...document.querySelectorAll('.mkc')].map((b,i)=>[i,b.outerHTML.includes('🥭')||/1f96d/i.test(b.outerHTML)]).filter(q=>q[1]).map(q=>q[0]));if(s==1)console.log((await G.evaluate(()=>document.querySelector('.mkc').outerHTML)).slice(0,500));console.log(s,C);
  if(C.length==2&&C.every(i=>i%6<3)&&C[0]%6!=C[1]%6&&C[0]<6&&C[1]>5)break}
 C.sort((a,b)=>a-b);await p.mouse.move(20,790);await p.waitForTimeout(1500)}
if(process.env.TRY){await p.screenshot({path:'/tmp/w/lv/try.png'});return x.b.close()}
await p.evaluate(()=>document.activeElement?.blur());
for(const f of p.frames())await f.evaluate(()=>{window.__me=1}).catch(()=>0);
const tick=(ms,first)=>Promise.all(p.frames().map(f=>f.evaluate(([ms,first])=>{if(!window.__me)return;for(const a of document.getAnimations()){if(!a.__h){a.__h=1;a.__t=first?+(a.currentTime||0):0;a.pause()}const e=a.effect?.getComputedTiming().endTime;a.__t+=ms*(a.playbackRate||1);if(e<Infinity&&a.__t>=e){try{a.finish()}catch{a.currentTime=a.__t}}else a.currentTime=a.__t}},[ms,first]).catch(()=>0)));
await p.clock.pauseAt(new Date(await p.evaluate(()=>Date.now())+900));await tick(0,true);let POS=C&&await G.evaluate(C=>C.map(i=>{const r=document.querySelectorAll('.mkc')[i].getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2].map(v=>+v.toFixed(1))}),C);
for(let i=0;i<+n;i++){const k=T.indexOf(i);if(k>=0){if(M=='card')await G.evaluate(i=>document.querySelectorAll('.mkc')[i].click(),C[k]);else await p.evaluate(()=>[...document.querySelectorAll('[aria-label="לשקופית הבאה"]')].find(b=>b.offsetWidth).click())}
 await p.clock.runFor(i%3==2?18:16);await tick(1000/60);await p.screenshot({path:`${dir}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}
console.log(M,fs.readdirSync(dir).length,JSON.stringify(POS),x.errs);fs.writeFileSync(dir+'.json',JSON.stringify({POS,T}));await x.b.close()})()
