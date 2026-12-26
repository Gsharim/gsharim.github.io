// the timeline: every scene starts on a beat (120 bpm, half a second), and everything inside it hangs on the narrator's phrases
const fs=require('fs'),C=JSON.parse(fs.readFileSync('/tmp/w/fv/cues.json')),L=require('./script').L;
// [scene, quiet before the voice, quiet after the voice]
const G=[['kids',.95,.3],['night',.3,.35],['wake',.35,1.05],['five',.25,.45],['games',.45,.55],['wall',.1,.55],['fit',.2,1.3],['board',.45,.2],['water',.25,1.7],['decks',.45,1.1],['weather',.15,1.2],['look',.1,.9],['timer',.45,1.4],['share',.4,.6],['lesson',.4,.8],['morning',.45,.95],['end',.35,2.7]];
exports.tl=l=>{let T=0;const S=G.map(([k,a,z],i)=>{const q={he:1.06,en:1,ru:1.1}[l],z0=C[l][i],c={a:z0.a/q,b:z0.b/q,p:z0.p.map(v=>v/q)},off=T+a-c.a,V=T,end=off+c.b+z;T=Math.max(V+1,Math.round(end*2)/2);return{k,q,t:V,e:T,off,b:off+c.b,c:c.p.map(p=>+(p+off).toFixed(3)),txt:L[i][1+['he','en','ru'].indexOf(l)],who:L[i][4]?1:0,i}});return{l,end:T,S}};
if(require.main==module)for(const l of ['he','en','ru']){const t=exports.tl(l);console.log(l,t.end,t.S.map(s=>s.k+' '+s.t).join(', '))}
