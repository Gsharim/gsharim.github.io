// records every line of script.js through the site's own voice function: node rec.js <voice> <he|en|ru>
const {chromium}=require('playwright'),fs=require('fs'),{L,say}=require('./script');const [,,V,l]=process.argv,C={he:'he-IL',en:'en-US',ru:'ru-RU'};
(async()=>{const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});try{const p=await b.newPage();let v='';
await p.route('**/v1/text:synthesize*',r=>{const j=JSON.parse(r.request().postData());j.voice.name=v;r.continue({postData:JSON.stringify(j)})});
await p.goto('https://gsharim.github.io/core.html',{waitUntil:'commit'});await p.waitForTimeout(3000);
for(let i=0;i<L.length;i++){const w=L[i][4]?'Leda':V,f=`vo/${l}-${i}-${w}.mp3`;if(fs.existsSync(f))continue;v=`${C[l]}-Chirp3-HD-${w}`;const t=say(l,L[i][{he:1,en:2,ru:3}[l]]);
const x=await p.evaluate(async([t,l,q])=>{try{const u=await cloudAudio(t,l,q);const a=new Uint8Array(await(await fetch(u)).arrayBuffer());let o='';a.forEach(x=>o+=String.fromCharCode(x));return btoa(o)}catch(e){return 'ERR '+e.message}},[t,l,1.02]);
if(x.startsWith('ERR'))console.log(l,i,x);else fs.writeFileSync(f,Buffer.from(x,'base64'))}
}finally{await b.close()}})()
