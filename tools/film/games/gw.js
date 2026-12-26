// helpers for walking through the games area
const {login}=require('./t5'),fs=require('fs');
exports.start=async(o={})=>{const db=o.db0||JSON.parse(fs.readFileSync('D.json')).filter(x=>!/papq2ao3hmg/.test(x[0]));const x=await login({hash:'games',db,w:1440,h:810,...o}),p=x.p;
x.list=async n=>console.log(n,'::',await p.evaluate(()=>{const d=[...document.querySelectorAll('dialog[open]')].at(-1);return[...document.querySelectorAll('button,input,a')].filter(b=>(b.offsetWidth||b.type=='file')&&(!d||d.contains(b))).map(b=>{const r=b.getBoundingClientRect();return (b.tagName=='INPUT'?'['+b.type+']':'')+(b.textContent.trim()||b.getAttribute('aria-label')||b.placeholder||'-').replace(/\s+/g,' ').slice(0,18)+'@'+[r.x+r.width/2,r.y+r.height/2].map(Math.round)}).slice(0,60).join(' | ')}));
x.cl=async(re,w=900)=>{const r=await p.evaluate(re=>{const d=[...document.querySelectorAll('dialog[open]')].at(-1);const b=[...document.querySelectorAll('button,a')].filter(b=>b.offsetWidth&&(!d||d.contains(b))).find(b=>new RegExp(re).test(b.textContent.trim()||b.getAttribute('aria-label')||''));b&&b.click();return b?1:0},re);if(!r)console.log('no',re);await p.waitForTimeout(w)};
return x};
