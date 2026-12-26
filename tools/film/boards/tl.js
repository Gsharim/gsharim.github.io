// the timeline: every scene starts on a beat (120 bpm, half a second), and everything inside it hangs on the narrator's phrases
const fs=require('fs'),C=JSON.parse(fs.readFileSync('/tmp/w/gv/cues.json')),L=require('./script').L;
// [scene, quiet before the voice, quiet after the voice]
const G=[['boy',.8,.55],['page',.5,.35],['w1',.35,.8],['w2',.3,.8],['w3',.35,1.1],['mine',.4,.7],['new',.3,.8],['pics',.6,2.6],['find',.35,1.3],['own',.35,2.2],['words',.35,1.5],['look',.35,1.1],['who',.35,1],['open',.35,1.1],['play',.6,.35],['play',0,.55],['play',0,1.5],['got',.2,1.2],['opt',.4,.5],['opt',0,1.2],['menu',.4,1],['give',.3,1.3],['dots',.3,.9],['tpl',.4,1.1],['end',.4,2.9]];
exports.tl=l=>{let T=0;const S=G.map(([k,a,z],i)=>{const q=1,z0=C[l][i],c={a:z0.a/q,b:z0.b/q,p:z0.p.map(v=>v/q)},off=T+a-c.a,V=T,end=off+c.b+z;T=Math.max(V+1,Math.round(end*2)/2);return{k,q,t:V,e:T,off,b:off+c.b,c:c.p.map(p=>+(p+off).toFixed(3)),txt:L[i][1+['he','en','ru'].indexOf(l)],who:L[i][4]?1:0,i}});return{l,end:T,S}};
if(require.main==module)for(const l of ['he','en','ru']){const t=exports.tl(l);console.log(l,t.end,t.S.map(s=>s.k+' '+s.t).join(', '))}
