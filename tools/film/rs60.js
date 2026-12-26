const q=require('./seq60'),W=process.argv[2],D={clock:1,hash:'slides'},C={x:0,y:2,width:1600,height:900},wx=k=>p=>q.inDeck(p,k=>{const e=[...document.querySelectorAll('.wpick')].find(e=>e.offsetWidth&&e.dataset.wx==k);e?.click()},k);
const V={w:1600,h:978,clip:C,dpr:1.2};
const clk=(re)=>async p=>{for(const f of p.frames())await f.evaluate(re=>{const b=[...document.querySelectorAll('button,[role=button]')].find(b=>b.offsetWidth&&new RegExp(re).test(b.textContent.trim()||b.ariaLabel||''));b&&b.click()},re).catch(()=>0)};
const game=(t,set)=>async p=>{await p.evaluate(([t,set])=>{const g=structuredClone(RC.games().find(g=>g.type==t));Object.assign(g,set||{});SITE.playG({game:g},'',g.title)},[t,set]);await p.waitForTimeout(2500);await clk('^מתחילים')(p);await p.waitForTimeout(2600)};
(async()=>{
if(W=='weather')await q.rec(D,W,q.deck('outside','sky'),{12:wx('rain'),66:wx('cold'),118:wx('sun')},170,V);
if(W=='wheel')await q.rec(D,W,q.deck('wheel','sky'),{8:p=>q.inDeck(p,()=>{[...document.querySelectorAll('button')].find(b=>b.offsetWidth&&/לסובב/.test(b.textContent))?.click()})},170,V);
if(W=='timer')await q.rec({clock:1,hash:'timer'},W,async p=>{await clk('^חצי דקה')(p);await clk('^להתחיל')(p);await p.waitForTimeout(700)},{},118,{w:1440,h:810,fps:4,dpr:1.5});
if(W=='ring')await q.rec({clock:1,hash:'timer'},W,async p=>{await clk('^חצי דקה')(p);await clk('^להתחיל')(p);await p.waitForTimeout(700);await p.clock.pauseAt(new Date(await p.evaluate(()=>Date.now())+900));await p.clock.runFor(28600)},{},130,{w:1440,h:810,dpr:1.5});
if(W=='board'){}
if(W=='balloon')await q.rec({clock:1,hash:'games'},W,game('balloon'),{},150,{w:1600,h:900,dpr:1.2});
if(W=='quiz')await q.rec({clock:1,hash:'games'},W,game('quiz'),{25:p=>clk('^כ')(p)},110,{w:1600,h:900,dpr:1.2});
if(W=='count')await q.rec({clock:1,hash:'games'},W,game('count'),{},60,{w:1600,h:900,dpr:1.2});
})()
