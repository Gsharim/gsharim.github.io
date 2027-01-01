/* "how it sounds": the teacher listens to a text, presses the word that is read wrong, and chooses another way to say it, points it herself or records it. The writing on the screen does not change.
   It works in the four languages. Hebrew: points. Arabic: vowel marks. Russian: where the stress is. In all but Hebrew a word can also be written the way it sounds, and on a board the translation itself can be corrected.
   What she chose is kept in the account (RC.setSay): for this sentence, or for the word everywhere. A name of a pupil never goes to the voice in the cloud: it has the ready list of names (m/names.js) or her recording */
Object.assign(I,{sf_mic:'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21',sf_pen:'m4.500 19.500 1-4L16 5l3 3L8.500 18.500ZM14 7l3 3',sf_more:'m6 9 6 6 6-6'});
const SFM=/[\u05b0-\u05bd\u05bf-\u05c7]/g,SFW=/[\u05d0-\u05ea][\u05b0-\u05bd\u05bf-\u05c7\u05d0-\u05ea\u05f3'"\u05f4]*/g,sfBare=s=>s.replace(SFM,'');
/* a row in another language: r.l is the language, r.v the text with the marks that the voice needs, r.f what was corrected before (the number of the word: how it is said) */
const SFH={read:['reed','red'],live:['liv','lyve'],wind:['winned','wined'],tear:['teer','tair'],lead:['leed','led'],bow:['boh','bough'],close:['kloze','klohss'],use:['yooz','yooss']};
const SFV=/[\u0430\u0435\u0451\u0438\u043e\u0443\u044b\u044d\u044e\u044f]/gi;
const SFX={
 W:r=>r.v.match(RC.wordRe(r.l))||[],
 form(r,n){const w=SFX.W(r)[n]||'';return r.ch.get(n)?.p||!r.back&&(r.f?.[n]||RC.says()[RC.wordKey(w,r.l)]?.p)||w},
 said(r){let n=-1;return r.v.replace(RC.wordRe(r.l),()=>{n++;return SFX.form(r,n)})},
 bare:(r,w)=>arOff(w).replace(/\u0301/g,''),
 /* the ways to say one word */
 ways(r,n){const w=SFX.W(r)[n],b=SFX.bare(r,w),o=[{p:w,h:r.l=='ar'&&b!=w?'כמו עכשיו':''}],has=p=>o.some(x=>x.p==p);
  if(r.l=='ru'){const V=[...b.matchAll(SFV)];if(V.length>1)for(const m of V){const i=m.index+1,p=b.slice(0,i)+'\u0301'+b.slice(i);if(!has(p))o.push({p,h:'הדגשה כאן'})}}
  if(r.l=='ar'&&b!=w)o.push({p:b,h:'בלי סימני תנועה'});
  if(r.l=='en')for(const p of SFH[b.toLowerCase()]||[])o.push({p,h:''});
  const c=SFX.form(r,n);if(!has(c))o.push({p:c,h:'התיקון שלך'});return o}};
const SF={W:null,rows:[],r:-1,w:-1,name:null,rec:null,
 dlg(){let W=SF.W;if(W)return W;W=SF.W=document.createElement('dialog');W.id='sf';W.setAttribute('aria-labelledby','sft');W.innerHTML=`<button class="dx" aria-label="סגירה">${cross}</button><h2 id="sft"></h2><p class="sf-h"></p><ul class="sf-l"></ul><footer><button class="go" data-s="save">שמירה</button></footer>`;document.body.append(W);
  W.addEventListener('close',()=>{if(W.open)return;SF.stop(1);SF.hush();for(const r of SF.rows)r.rec&&URL.revokeObjectURL(r.rec.url);SF.rows=[]});
  W.addEventListener('cancel',e=>{if(SF.dirty()){e.preventDefault();SF.leave()}});
  W.addEventListener('submit',e=>{e.preventDefault();const b=e.target.querySelector('[data-s]');b&&SF.act(b.dataset.s,'',b)});W.onclick=e=>{if(e.target==W||e.target.closest('.dx'))return SF.dirty()?SF.leave():W.close();const b=e.target.closest('[data-s]');if(b&&!b.disabled&&!b.form)SF.act(b.dataset.s,b.dataset.v,b)};return W},
 dirty:()=>SF.rows.some(r=>r.ch.size||r.rec||r.back||r.tr),
 leave:()=>sure('לצאת בלי לשמור?','מה ששינית בהקראה לא יישמר.','לצאת',()=>{SF.rows.forEach(r=>{r.ch.clear();r.back=0;r.tr=''});SF.W.close()},'להישאר'),
 /* ---------- hearing ---------- */
 hush(){vNo++;vox.pause();try{speechSynthesis.cancel()}catch{}SF.W?.querySelectorAll('.pls').forEach(b=>b.classList.remove('pls'))},
 async play(get,b,text,l='he'){SF.hush();const my=++vNo;b?.classList.add('pls');let u='';try{u=await get()}catch{}if(my!=vNo)return;
  if(u){const over=played();vox.src=u;vox.volume=1;try{await vox.play();await over}catch{}}
  else if(!text||!await devSay(sfBare(text),l,1))my==vNo&&SITE.say?.(navigator.onLine===false?'אין עכשיו חיבור לאינטרנט, ולכן אי אפשר להשמיע':'ההקראה לא זמינה כרגע. אפשר לנסות שוב בעוד רגע');
  b?.classList.remove('pls')},
 row(r,b){return SF.play(()=>r.rec?r.rec.url:r.a&&!r.ch.size&&!r.back?RC.recUrl(r.a):SF.name?RC.nameWay(SF.name,r.ch.get(0)?.v??(r.back?0:SF.v)):RC.sayAs(SF.said(r),r.l),b,r.t,r.l)},
 said:r=>{if(r.l)return SFX.said(r);let n=-1;return(r.back?r.base:r.now).replace(SFW,w=>{n++;return r.ch.get(n)?.p||w})},
 /* ---------- opening ---------- */
 /* the texts of a slide or of a game */
 async open(list,o={}){const all=list.flatMap(t=>{if(t?.l)return[t];t=String(t||'').replace(/\s+/g,' ').trim();/* a sentence that mixes languages is read in parts, each by its own voice, and so it is corrected in parts */if(!t||RC.says()[RC.sayKey(t)]||RC.named(t))return[{t}];return RC.parts(t,'he').map(([t,l])=>l=='he'?{t}:{t,l})}),
  T=[...new Map(all.filter(x=>/[A-Za-z\u00c0-\u024f\u0400-\u04ff\u05d0-\u05ea\u0620-\u06d3]/.test(x.t)).map(x=>[(x.l||'')+'|'+x.t,x])).values()].slice(0,60);if(!T.length)return SITE.say?.('אין כאן כתב להקראה');
  SF.name=null;SF.done=o.done;SF.r=SF.w=-1;const S=RC.says();
  SF.rows=await Promise.all(T.map(async({t:v,l,he})=>{if(l&&l!='he'){const k=RC.sayKey(v,l),s=S[k];return{l,he,v,v0:v,t:arOff(v).replace(/\u0301/g,''),k,now:v,base:v,a:s?.a,f:s?.f,own:!!s,name:RC.named(v),ch:new Map,rec:null,back:0,tr:'',own2:he&&!!S['t:'+l+'|'+he]}}const t=v,k=RC.sayKey(t),now=await RC.points(t),name=RC.named(t);return{t,k,now,base:now,a:S[k]?.a,own:!!S[k],name,ch:new Map,rec:null,back:0}}));
  const W=SF.dlg();W.querySelector('h2').innerHTML=`איך זה ${pill('נשמע')}`;W.querySelector('.sf-h').textContent='לוחצים על המילה שלא נקראה נכון.';if(!W.open)W.showModal();if(SF.rows.length==1&&!SF.rows[0].l&&(SF.rows[0].now.match(SFW)||[]).length==1&&!SF.rows[0].name)await SF.pick(0,0);else SF.draw()},
 /* the name of a pupil */
 async forName(n,o){n=n.trim();const s=o.now||{},V=await RC.nameWays(n);SF.name=n;SF.keep=o.keep;SF.r=0;SF.w=-1;SF.v=s.v||0;
  SF.rows=[{t:n,now:n,base:n,a:s.a,own:!!(s.a||s.v),name:1,ways:V,ch:new Map,rec:null,back:0}];const W=SF.dlg();W.querySelector('h2').innerHTML=`איך השם ${pill('נשמע')}`;W.querySelector('.sf-h').textContent=V.length?'בוחרים איך קוראים את השם, או מקליטים אותו.':'השם הזה עוד לא ברשימה המוכנה של האתר. אפשר להקליט אותו פעם אחת, וכך הוא יישמע בכל מקום.';if(!W.open)W.showModal();SF.draw()},
 async pick(r,w){const R=SF.rows[r];if(SF.r==r&&SF.w==w){SF.w=-1;return SF.draw()}SF.stop(1);SF.r=r;SF.w=w;SF.own=0;SF.all=0;SF.more=0;SF.ways=null;SF.wr=0;SF.at=0;if(R.l){SF.all=R.ch.get(w)?.all??SFX.W(R).length==1;SF.draw();return SF.W.querySelector('.sf-o button')?.focus({preventScroll:true})}SF.draw();const cur=SF.word(R,w),b=sfBare(cur),L=await RC.readings(b).catch(()=>({good:[],more:[]}));if(SF.r!=r||SF.w!=w)return;
  SF.ways=L;SF.more=!L.good.length;SF.all=R.ch.get(w)?.all??(R.now.match(SFW)||[]).length==1;SF.draw();SF.W.querySelector('.sf-o button')?.focus({preventScroll:true})},
 word:(R,w)=>R.l?SFX.form(R,w):R.ch.get(w)?.p||((R.back?R.base:R.now).match(SFW)||[])[w]||'',
 /* ---------- the window ---------- */
 draw(){const W=SF.W,L=W.querySelector('.sf-l'),pl=(s,v,l)=>`<button class="sf-p" data-s="${s}" data-v="${v}" aria-label="${escW(l)}" title="לשמוע">${spk}</button>`;
  L.innerHTML=SF.rows.map((r,i)=>{let n=-1;const words=r.l?r.v.split(/(\s+)/).filter(x=>x.trim()).map(x=>(x.match(RC.wordRe(r.l))||[]).map(w=>{n++;const c=r.ch.get(n),on=SF.r==i&&SF.w==n;return`<button class="sf-w${c?' ok':''}" data-s="w" data-v="${i}.${n}" aria-pressed="${on}">${escW(c?c.p:SFX.bare(r,w))}</button>`}).join('')||`<span>${escW(x)}</span>`).join(''):(r.back?r.base:r.now).split(/(\s+)/).filter(x=>x.trim()).map(x=>{const m=x.match(SFW);if(!m)return`<span>${escW(sfBare(x))}</span>`;return m.map(()=>{n++;const c=r.ch.get(n),on=SF.r==i&&SF.w==n;return`<button class="sf-w${c?' ok':''}" data-s="w" data-v="${i}.${n}" aria-pressed="${on}">${escW(c?c.p:sfBare(((r.back?r.base:r.now).match(SFW)||[])[n]))}</button>`}).join('')}).join('');
   return`<li class="${SF.r==i&&(SF.w>=0||SF.name)?'on':''}"><div class="sf-r">${pl('play',i,'לשמוע: '+r.t)}${r.he?`<span class="sf-he" translate="no">${escW(r.he)}</span>`:''}<div class="sf-ws"${r.l?` lang="${r.l}" dir="${r.l=='ar'?'rtl':'ltr'}"`:''}>${r.name?`<b>${escW(r.t)}</b>`:words}</div>${r.a&&!r.rec&&!r.back?'<small>הוקלט</small>':''}</div>${SF.name?SF.nameP(r):r.name?SF.namedP(r,i):SF.r==i&&SF.w>=0?SF.panel(r,i):''}</li>`}).join('');
  W.querySelector('footer .go').disabled=!SF.dirty()},
 opt:(p,h,on,v)=>`<button class="sf-c" data-s="o" data-v="${v}" aria-pressed="${on}"><i>${spk}</i><b>${escW(p)}</b>${h?`<small>${escW(h)}</small>`:''}</button>`,
 recB(r,i,one){const on=SF.rec&&SF.rec.i==i;return`<button class="wz-o sf-m${on?' live':''}" data-s="rec" data-v="${i}">${ic('sf_mic')}<span>${on?'מקליט… לסיום':r.rec?'להקליט שוב':one}</span></button>`},
 recN:r=>r.rec?'<p class="sf-n">ההקלטה מוכנה. אחרי השמירה היא תישמע במקום הקול של האתר.</p>':'',
 namedP:(r,i)=>`<div class="sf-o"><p class="sf-n">יש כאן שם של תלמיד, ולכן האתר לא שולח את המשפט לקול שלו. אפשר להקליט אותו.</p><div class="sf-2">${SF.recB(r,i,'להקליט את המשפט')}${SF.backB(r)}</div>${SF.recN(r)}</div>`,
 nameP:r=>`<div class="sf-o">${r.ways.map((p,i)=>SF.opt(p,'',!r.rec&&(!r.a||r.back||r.ch.size)&&(r.ch.get(0)?r.ch.get(0).v:r.back?0:SF.v)==i,i)).join('')}<div class="sf-2">${SF.recB(r,0,'להקליט את השם')}${SF.backB(r)}</div>${SF.recN(r)}</div>`,
 backB:r=>r.own&&!r.back?`<button class="lk" data-s="back" data-v="${SF.rows.indexOf(r)}">להחזיר כמו שהיה</button>`:'',
 panel(r,i){if(r.l)return SF.panelX(r,i);const cur=SF.word(r,SF.w),b=sfBare(cur),G=SF.ways,one=(r.now.match(SFW)||[]).length==1,L=G?[...G.good,...SF.more?G.more:[]]:[];SF.L=L;let hit=0;
  return`<div class="sf-o"><p class="sf-q">איך לקרוא את <b>${escW(b)}</b>?</p>${G?L.map((x,n)=>{const on=!hit&&(x.p==cur);if(on)hit=1;return SF.opt(x.p,x.h,on,n)}).join(''):'<p class="sf-n">רגע…</p>'}
  <div class="sf-2">${G&&!SF.more&&G.more.length?`<button class="wz-o" data-s="more">${ic('sf_more')}<span>עוד אפשרויות</span></button>`:''}<button class="wz-o" data-s="own" aria-expanded="${!!SF.own}">${ic('sf_pen')}<span>לנקד לבד</span></button>${SF.recB(r,i,one?'להקליט':'להקליט את המשפט')}</div>
  ${SF.own?SF.grid(cur):''}${SF.recN(r)}<button class="wz-sw" role="switch" data-s="all" aria-checked="${!!SF.all}"><span>לקרוא כך גם בשאר הדברים שלי</span><i></i></button>${SF.backB(r)||(RC.says()['w:'+b]&&!r.back?`<button class="lk" data-s="back" data-v="${i}">להחזיר כמו שהיה</button>`:'')}</div>`},
 panelX(r,i){const n=SF.w,cur=SFX.form(r,n),b=SFX.bare(r,SFX.W(r)[n]),L=SF.L=SFX.ways(r,n),one=SFX.W(r).length==1,dir=r.l=='ar'?'rtl':'ltr',
   inp=(k,v,p,g)=>`<form class="sf-i" data-k="${k}"><input lang="${r.l}" dir="${dir}" maxlength="80" value="${escW(v)}" aria-label="${p}" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="wz-o" data-s="${g}">${k=='wr'?`${spk}<span>לשמוע</span>`:'<span>להחליף</span>'}</button></form>`;
  return`<div class="sf-o"><p class="sf-q">איך לקרוא את <b lang="${r.l}">${escW(b)}</b>?</p>${L.map((x,k)=>SF.opt(x.p,x.h,x.p==cur,k)).join('')}
  <div class="sf-2">${r.l=='ar'?`<button class="wz-o" data-s="own" aria-expanded="${!!SF.own}">${ic('sf_pen')}<span>לבחור צליל לכל אות</span></button>`:''}<button class="wz-o" data-s="wr" aria-expanded="${SF.wr==1}">${ic('sf_pen')}<span>לכתוב כמו שזה נשמע</span></button>${SF.recB(r,i,one?'להקליט':'להקליט את המשפט')}${r.he?`<button class="wz-o" data-s="tr" aria-expanded="${SF.wr==2}">${ic('sf_pen')}<span>לשנות את התרגום</span></button>`:''}</div>
  ${SF.own&&r.l=='ar'?SF.gridX(cur):''}${SF.wr==1?inp('wr',cur,'איך המילה נשמעת','wrg'):SF.wr==2?`<p class="sf-n">התרגום של ״${escW(r.he)}״. מה שכותבים כאן יופיע בלוחות וגם יישמע.</p>`+inp('tr',r.t,'התרגום','trg'):''}${SF.recN(r)}<button class="wz-sw" role="switch" data-s="all" aria-checked="${!!SF.all}"><span>לקרוא כך גם בשאר הדברים שלי</span><i></i></button>${!r.back&&(r.own||r.own2||RC.says()[RC.wordKey(SFX.W(r)[n],r.l)])?`<button class="lk" data-s="back" data-v="${i}">להחזיר כמו שהיה</button>`:''}</div>`},
 /* Arabic: a letter, and then its sound */
 parseX:w=>[...w.matchAll(/([\u0620-\u064a\u066e-\u06d3])([\u064b-\u0652\u0670]*)/g)].map(m=>[m[1],m[2]]),
 gridX(cur){const l=SF.parseX(cur),at=Math.min(SF.at||0,l.length-1);if(at<0)return'';const[c,m]=l[at],b=(k,t,on,n)=>`<button data-s="vx" data-v="${k}" aria-pressed="${on}" aria-label="${n}">${t}</button>`;
  return`<div class="sf-g"><p>לוחצים על אות, ואחר כך על הצליל שלה.</p><div class="sf-a" lang="ar" dir="rtl">${l.map((x,n)=>`<button data-s="at" data-v="${n}" aria-pressed="${n==at}">${x[0]+x[1]}</button>`).join('')}</div>
  <div class="sf-v">${[['\u064e','אַ'],['\u0650','אִ'],['\u064f','אוּ'],['\u0652','אְ']].map(([k,t])=>b(k,c+k+' '+t,m.includes(k),t)).join('')}${b('',c+' בלי',!/[\u064b-\u0650\u0652]/.test(m),'בלי צליל')}</div><div class="sf-v">${b('\u0651',c+'\u0651 כפולה',m.includes('\u0651'),'אות כפולה')}${at==l.length-1?[['\u064b','אַן'],['\u064d','אִן'],['\u064c','אוּן']].map(([k,t])=>b(k,c+k+' '+t,m.includes(k),t)).join(''):''}</div></div>`},
 /* pointing by hand: a letter, and then its sound */
 parse:w=>[...w.matchAll(/([\u05d0-\u05ea\u05f3'"\u05f4])([\u05b0-\u05bd\u05bf-\u05c7]*)/g)].map(m=>[m[1],m[2]]),
 grid(cur){const l=SF.parse(cur),at=Math.min(SF.at||0,l.length-1),[c,m]=l[at],b=(k,t,on,n)=>`<button data-s="v" data-v="${k}" aria-pressed="${on}" aria-label="${n}">${t}</button>`,V=[['\u05b8','אַ','\u05b7\u05b8\u05b2'],['\u05b6','אֶ','\u05b5\u05b6\u05b1'],['\u05b4','אִ','\u05b4'],['\u05b9','אוֹ','\u05b9\u05c7\u05b3'],['\u05bb','אוּ','\u05bb'],['\u05b0','אְ','\u05b0']];
  return`<div class="sf-g"><p>לוחצים על אות, ואחר כך על הצליל שלה.</p><div class="sf-a">${l.map((x,n)=>`<button data-s="at" data-v="${n}" aria-pressed="${n==at}">${x[0]+x[1]}</button>`).join('')}</div>
  ${'בכפ'.includes(c)?`<div class="sf-v">${b('d1',c+'\u05bc',m.includes('\u05bc'),'חזק')}${b('d0',c,!m.includes('\u05bc'),'רך')}</div>`:c=='ש'?`<div class="sf-v">${b('s1','שׁ',!m.includes('\u05c2'),'כמו בשלום')}${b('s0','שׂ',m.includes('\u05c2'),'כמו בשמח')}</div>`:''}
  <div class="sf-v">${c=='ו'&&at?b('wo','וֹ',m=='\u05b9','או')+b('wu','וּ',m=='\u05bc','אוּ')+b('ww','ו',!/^[\u05b9\u05bc]$/.test(m),'ו רגילה'):V.map(([k,t,all])=>b(k,t,[...m].some(x=>all.includes(x)),t)).join('')+b('','בלי',!/[\u05b0-\u05bb\u05c7]/.test(m),'בלי צליל')}</div></div>`},
 put(p,h){const R=SF.rows[SF.r];if(SF.name){R.ch.set(0,h)}else R.ch.set(SF.w,{p,all:SF.all});if(R.rec){URL.revokeObjectURL(R.rec.url);R.rec=null}if(!SF.name&&R.a)R.a=null},
 /* ---------- presses ---------- */
 async act(s,v,b){const R=SF.rows[SF.r],keep=()=>{SF.draw();const q=v!==undefined&&v!==''?`[data-s="${s}"][data-v="${v}"]`:`[data-s="${s}"]`;SF.W.querySelector(q)?.focus({preventScroll:true})};
  if(s=='play')return SF.row(SF.rows[+v],b);
  if(s=='w'){const[r,w]=v.split('.').map(Number);return SF.pick(r,w)}
  if(s=='o'){if(SF.name){const p=R.ways[+v];SF.put(p,{v:+v,p});keep();return SF.play(()=>RC.nameWay(SF.name,+v),SF.W.querySelector(`[data-s="o"][data-v="${v}"]`))}
   const p=SF.L[+v].p;SF.put(p);keep();return SF.play(()=>RC.sayAs(p,R.l),SF.W.querySelector(`[data-s="o"][data-v="${v}"]`))}
  if(s=='more'){const n=SF.L.length;SF.more=1;SF.draw();return SF.W.querySelectorAll('.sf-c')[n]?.focus({preventScroll:true})}
  if(s=='own'){SF.own=!SF.own;SF.wr=0;SF.at=0;return keep()}
  if(s=='wr'||s=='tr'){const k=s=='wr'?1:2;SF.wr=SF.wr==k?0:k;SF.own=0;SF.draw();const q=SF.W.querySelector('.sf-i input');q?.focus();q?.select();return}
  if(s=='wrg'){const p=SF.W.querySelector('.sf-i input').value.replace(/\s+/g,' ').trim();if(!p)return;SF.put(p);SF.draw();return SF.play(()=>RC.sayAs(p,R.l),null,p,R.l)}
  if(s=='trg'){const p=SF.W.querySelector('.sf-i input').value.replace(/\s+/g,' ').trim();if(!p||p==R.t)return;R.tr=R.v=p;R.t=SFX.bare(R,p);R.k=RC.sayKey(p,R.l);R.ch.clear();R.f=null;R.a=null;if(R.rec){URL.revokeObjectURL(R.rec.url);R.rec=null}SF.wr=0;SF.w=-1;SF.draw();SF.W.querySelector(`[data-s=play][data-v="${SF.r}"]`)?.focus({preventScroll:true});return SF.play(()=>RC.sayAs(SF.said(R),R.l),null,R.t,R.l)}
  if(s=='vx'){const l=SF.parseX(SFX.form(R,SF.w)),x=l[Math.min(SF.at||0,l.length-1)],sh=x[1].includes('\u0651');if(v=='\u0651')x[1]=sh?x[1].replace(v,''):v+x[1];else x[1]=(sh?'\u0651':'')+v;const p=l.map(y=>y.join('')).join('');SF.put(p);keep();return SF.play(()=>RC.sayAs(p,'ar'))}
  if(s=='at'){SF.at=+v;return keep()}
  if(s=='v'){const l=SF.parse(SF.word(R,SF.w)),x=l[SF.at||0];let m=x[1];const vow=/[\u05b0-\u05bb\u05c7]/g;
   if(v=='d1')m=m.includes('\u05bc')?m:'\u05bc'+m;else if(v=='d0')m=m.replace('\u05bc','');else if(v=='s1')m='\u05c1'+m.replace(/[\u05c1\u05c2]/g,'');else if(v=='s0')m='\u05c2'+m.replace(/[\u05c1\u05c2]/g,'');else if(v=='wo')m='\u05b9';else if(v=='wu')m='\u05bc';else if(v=='ww')m=/^[\u05b9\u05bc]$/.test(m)?'':m;else{m=m.replace(vow,'')+v;if(x[0]=='ש'&&!/[\u05c1\u05c2]/.test(m))m='\u05c1'+m}
   x[1]=m;const p=l.map(y=>y.join('')).join('');SF.put(p);keep();return SF.play(()=>RC.sayAs(p))}
  if(s=='all'){SF.all=!SF.all;const c=R.ch.get(SF.w);if(c)c.all=SF.all;else if(SF.all)R.ch.set(SF.w,{p:SF.word(R,SF.w),all:1});return keep()}
  if(s=='back'){const r=SF.rows[+v];r.ch.clear();r.rec=null;r.back=1;if(r.l){const w=SF.w>=0&&SFX.W(r)[SF.w],k=w&&RC.wordKey(w,r.l);r.bk=k&&RC.says()[k]?k:'';r.f=null;r.a=null;if(r.own2){r.tr='';r.v=TRW?.[r.he]?.[LAT[r.l]]||r.he;r.t=SFX.bare(r,r.v);r.trb=1;SF.w=-1}return SF.draw()}if(!SF.name&&!r.name){const w=SF.w>=0?sfBare(SF.word(r,SF.w)):'';r.bw=w&&RC.says()['w:'+w]?w:'';r.base=await RC.pointsRaw(r.t)}return SF.draw()}
  if(s=='rec')return SF.rec?SF.stop():SF.start(+v);
  if(s=='save')return SF.save(b)},
 async save(b){b.disabled=true;SF.stop(1);const undo=[];
  try{for(const r of SF.rows){if(!(r.ch.size||r.rec||r.back||r.tr))continue;const a=r.rec?await RC.recPut(r.rec.blob):'';
   if(SF.name){const v=r.ch.get(0)?.v;SF.keep(a?{a}:v?{v}:null);continue}
   if(r.l){const old=RC.says()[r.k],L=[...r.ch.values()];if(r.back){undo.push(RC.setSay(r.k,null));if(r.bk)undo.push(RC.setSay(r.bk,null))}if(r.tr)undo.push(RC.setSay('t:'+r.l+'|'+r.he,{p:r.tr}));else if(r.trb)undo.push(RC.setSay('t:'+r.l+'|'+r.he,null));
    if(a)undo.push(RC.setSay(r.k,{a}));else if(L.length){const W=SFX.W(r),p=SFX.said(r),f={...r.back?{}:r.f};for(const[n,c]of r.ch){f[n]=c.p;if(c.all)undo.push(RC.setSay(RC.wordKey(W[n],r.l),{p:c.p}))}if(L.some(c=>!c.all)||old&&!r.back)undo.push(RC.setSay(r.k,{p,f}))}
    if(old?.a)SF.later(old.a,()=>RC.says()[r.k]?.a);continue}
   const old=RC.says()[r.k];if(r.back){undo.push(RC.setSay(r.k,null));if(r.bw)undo.push(RC.setSay('w:'+r.bw,null))}
   if(a)undo.push(RC.setSay(r.k,{a}));
   else if(r.ch.size){const L=[...r.ch.values()];for(const c of L)if(c.all)undo.push(RC.setSay('w:'+sfBare(c.p),{p:c.p}));if(L.some(c=>!c.all)||old&&!r.back)undo.push(RC.setSay(r.k,{p:SF.said(r)}))}
   if(old?.a)SF.later(old.a,()=>RC.says()[r.k]?.a)}}
  catch{b.disabled=false;return SITE.say?.('השמירה לא הצליחה. אפשר לנסות שוב')}
  const f=SF.done;if(SF.name){SF.rows=[];return SF.W.close()}SF.W.close();f?.();undoT('ההקראה נשמרה',()=>{undo.reverse().forEach(u=>u());f?.()})},
 /* a recording that was replaced goes away only after there is no way back */
 later:(id,now)=>setTimeout(()=>{if(now()!=id)RC.recDrop(id)},12000),
 /* ---------- recording: a small plain sound file, that every device can play ---------- */
 async start(i){SF.hush();if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return SITE.say?.('הדפדפן הזה לא יודע להקליט');let st;try{st=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,noiseSuppression:true,echoCancellation:true,autoGainControl:true}})}catch(e){return SITE.say?.(e?.name=='NotFoundError'?'לא נמצא מיקרופון במכשיר הזה':'כדי להקליט צריך לאשר לאתר להשתמש במיקרופון')}
  if(!SF.W.open)return st.getTracks().forEach(t=>t.stop());const m=new MediaRecorder(st),C=[],o=SF.rec={i,m,st};m.ondataavailable=e=>e.data.size&&C.push(e.data);
  m.onstop=async()=>{clearTimeout(o.k);st.getTracks().forEach(t=>t.stop());if(SF.rec==o)SF.rec=null;if(o.off||!SF.W.open)return;let w=null;try{w=await sfWav(new Blob(C,{type:m.mimeType}))}catch{}const r=SF.rows[i];if(!w||!r){SF.draw();return SITE.say?.('לא נשמע קול בהקלטה. אפשר לנסות שוב')}
   if(r.rec)URL.revokeObjectURL(r.rec.url);r.ch.clear();r.rec={blob:w,url:URL.createObjectURL(w)};SF.draw();SF.W.querySelector('[data-s=rec]')?.focus({preventScroll:true});SF.row(r,SF.W.querySelector(`[data-s=play][data-v="${i}"]`))};
  m.start();o.k=setTimeout(()=>SF.stop(),20000);SF.draw();SF.W.querySelector('.sf-m.live')?.focus({preventScroll:true})},
 stop(off){const o=SF.rec;if(!o)return;o.off=off;if(off)SF.rec=null;try{o.m.stop()}catch{}}};
/* one channel, 16,000 a second, without the quiet at both ends, and as loud as the voice of the site */
async function sfWav(blob){const A=new(window.AudioContext||window.webkitAudioContext)(),src=await new Promise((ok,no)=>{blob.arrayBuffer().then(b=>{const p=A.decodeAudioData(b,ok,no);p?.then?.(ok,no)},no)});A.close?.();
 const R=16000,oc=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,Math.max(1,Math.ceil(src.duration*R)),R),n=oc.createBufferSource();n.buffer=src;n.connect(oc.destination);n.start();const out=await new Promise((ok,no)=>{oc.oncomplete=e=>ok(e.renderedBuffer);const p=oc.startRendering();p?.catch?.(no)}),d=out.getChannelData(0);
 let top=0;for(const x of d)top=Math.max(top,Math.abs(x));if(top<.01)return null;const w=160,on=[];for(let i=0;i+w<=d.length;i+=w){let s=0;for(let j=i;j<i+w;j++)s+=d[j]*d[j];on.push(Math.sqrt(s/w)>top*.04)}const a=Math.max(0,on.indexOf(true)*w-1600),z=Math.min(d.length,(on.lastIndexOf(true)+1)*w+2400);if(z-a<2400)return null;
 const g=Math.min(8,.85/top),L=z-a,b=new DataView(new ArrayBuffer(44+L*2)),t=(o,s)=>[...s].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));t(0,'RIFF');b.setUint32(4,36+L*2,true);t(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,R,true);b.setUint32(28,R*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);t(36,'data');b.setUint32(40,L*2,true);
 for(let i=0;i<L;i++)b.setInt16(44+i*2,Math.max(-1,Math.min(1,d[a+i]*g*Math.min(1,i/80,(L-i)/160)))*32767,true);return new Blob([b.buffer],{type:'audio/wav'})}
/* every text of a slide or of a game that may be read */
const sfTexts=o=>{const out=[],no=/^(id|img|src|url|bg|theme|style|kind|type|font|color|col|e|emoji|look|fx|sticker|folder|praise|who|cat|key|mode|people|ts|v)$/,go=(x,k)=>{if(typeof x=='string'){if(!no.test(k)&&(/[\u05d0-\u05ea\u0400-\u04ff\u0620-\u06d3]/.test(x)||/^(text|title|sub|instr|t|q|say|speech|body|cap|label|word|w)$/.test(k)&&/[A-Za-z]{2}/.test(x)&&!/[:\/#]/.test(x))&&x.length<400&&!x.startsWith('data:'))out.push(x)}else if(Array.isArray(x))x.forEach(y=>go(y,k));else if(x&&typeof x=='object')for(const q in x)if(!no.test(q)||typeof x[q]=='object'&&!/^(style|look|people|ts)$/.test(q))go(x[q],q)};go(o,'');return out};
