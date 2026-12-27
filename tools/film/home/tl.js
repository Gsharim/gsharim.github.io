// the timeline: every scene starts on a beat (120 bpm, half a second), and everything inside it hangs on the narrator's words
const fs=require('fs'),C=JSON.parse(fs.readFileSync('/tmp/w/fv/cues.json')),L=require('./script').L;
// scene: [quiet before the voice, quiet after it]
const G={mi1:[.55,.2],mi2:[.12,.2],mi3:[.15,.55],mi4:[.3,.3],mi5:[.15,1.35],da1:[.25,.2],da2:[.1,.2],da3:[.12,.45],da4:[.3,.2],da5:[.1,.3],da6:[.12,.95],da7:[.12,.55],yo1:[.25,.3],yo2:[.3,.15],yo3:[.12,.8],no1:[.35,.15],no2:[.12,.45],no3:[.25,.1],wat:[.05,1.7],no4:[.15,.25],no5:[.12,1.0],en1:[.3,.25],en2:[.12,.25],en3:[.12,.35],en4:[.35,3]};
// the pauses of the recording he approved, scene by scene; the next scene starts so that they stay
const PA={mi1:.85,mi2:.8,mi3:1,mi4:.85,mi5:1.3,da1:.75,da2:.8,da3:1,da4:.65,da5:.8,da6:.8,da7:1.3,yo1:.8,yo2:.7,yo3:1.3,no1:.8,no2:.95,no3:.35,wat:1.75,no4:.8,no5:1.4,en1:.8,en2:.8,en3:1.1,en4:0};
exports.tl=l=>{let T=0;const S=L.map((s,i)=>{const k=s[0],[a,z]=G[k],c=C[l][i],off=T+a-c.a,V=T,e0=off+c.b,nx=L[i+1];T=nx?Math.max(V+.5,Math.ceil((e0+PA[k]-G[nx[0]][0]-.1)*2)/2):Math.round((e0+z)*2)/2;return{k,q:1,t:V,e:T,off,b:off+c.b,c:c.p.map(p=>+(p+off).toFixed(3)),txt:s[1+['he','en','ru'].indexOf(l)],who:s[4]?1:0,i}});return{l,end:T,S}};
if(require.main==module)for(const l of Object.keys(C)){const t=exports.tl(l);console.log(l,t.end,t.S.map(s=>s.k+' '+s.t).join(', '))}
