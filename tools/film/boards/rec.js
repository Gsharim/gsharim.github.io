// several takes of every line at the final speed: node rec.js <lang> <speed> <tag>
const {chromium}=require('playwright'),fs=require('fs'),{L,say}=require('./script');const [,,l,sp,tag,only]=process.argv,C={he:'he-IL',en:'en-US',ru:'ru-RU'};fs.mkdirSync('tk',{recursive:true});
(async()=>{const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});try{const p=await b.newPage();
await p.route('**/v1/text:synthesize*',r=>{const j=JSON.parse(r.request().postData());const m=/^@(\w+)@/.exec(j.input.text||'');j.voice.name=`${C[l]}-Chirp3-HD-${m?m[1]:'Aoede'}`;if(m)j.input.text=j.input.text.slice(m[0].length);r.continue({postData:JSON.stringify(j)})});
await p.goto('https://gsharim.github.io/core.html',{waitUntil:'commit'});await p.waitForTimeout(3000);
const N=L.map((_,i)=>i).filter(i=>!only||only.split(',').includes(''+i));await Promise.all([0,1,2].map(async k=>{for(const i of N.filter((_,n)=>n%3==k)){const w=L[i][4]?'Leda':'Aoede',f=`tk/${l}-${i}-${tag}.mp3`;if(fs.existsSync(f))continue;const t=`@${w}@`+say(l,L[i][{he:1,en:2,ru:3}[l]]);
const x=await p.evaluate(async([t,l,q])=>{try{const u=await cloudAudio(t,l,q);const a=new Uint8Array(await(await fetch(u)).arrayBuffer());let o='';a.forEach(x=>o+=String.fromCharCode(x));return btoa(o)}catch(e){return 'ERR '+e.message}},[t,l,+sp]);
if(x.startsWith('ERR'))console.log(l,i,x);else fs.writeFileSync(f,Buffer.from(x,'base64'))}}));
}finally{await b.close()}})()
