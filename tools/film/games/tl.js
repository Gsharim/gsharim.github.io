// the timeline: every scene starts on a beat (120 bpm, half a second), and everything inside it hangs on the narrator's phrases
const fs=require('fs'),C=JSON.parse(fs.readFileSync('/tmp/w/gv/cues.json')),L=require('./script').L;
// [scene, quiet before the voice, quiet after the voice]
const G=[['boy',.8,.55],['page',.5,.35],['w1',.35,.7],['w2',.3,.7],['w3',.35,.9],['mine',.4,.6],['new',.3,.8],['type',.6,.9],['pics',.4,2.9],['right',.35,1],['live',.35,1.5],['how',.35,1],['bg',.35,1],['done',.35,1.1],['play',.7,.1],['play',0,1.9],['saved',.3,.8],['edit',.25,.8],['same',.25,1.1],['copy',.25,.8],['send',.25,.8],['tpl',.4,1.1],['end',.4,2.9]];
exports.tl=l=>{let T=0;const S=G.map(([k,a,z],i)=>{const q=1,z0=C[l][i],c={a:z0.a/q,b:z0.b/q,p:z0.p.map(v=>v/q)},off=T+a-c.a,V=T,end=off+c.b+z;T=Math.max(V+1,Math.round(end*2)/2);return{k,q,t:V,e:T,off,b:off+c.b,c:c.p.map(p=>+(p+off).toFixed(3)),txt:L[i][1+['he','en','ru'].indexOf(l)],who:L[i][4]?1:0,i}});return{l,end:T,S}};
if(require.main==module)for(const l of ['he','en','ru']){const t=exports.tl(l);console.log(l,t.end,t.S.map(s=>s.k+' '+s.t).join(', '))}
