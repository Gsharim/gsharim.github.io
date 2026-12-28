/* Filling a list with the teacher's own pupils: names on a slide, the wheel of a slide and the wheel of a game.
   Nothing that was written is replaced without a question. KF.row(name) = the yellow button and the way to the pupils, KF.ask = the window, KF.go = to the pupils' area and back to the same place, KF.offer = what changed there and is not here yet.
   Names are compared as they are read, without spaces at the ends. A pupil who was renamed in the area is followed by KF.ren (called from pupils.js) */
Object.assign(I,{kf_ad:'M10 4a4 4 0 1 0 .01 0ZM3 20.500c.5-4 3.300-6 7-6 1.600 0 3 .4 4.100 1.100M18 14v7M14.500 17.500h7',kf_sw:'M4 8h14m-4-4 4 4-4 4M20 16H6m4 4-4-4 4-4'});
const KF={w:null,d:null,
 nk:t=>String(t??'').trim().replace(/\s+/g,' '),
 row:y=>KIDS.length?`<button class="ge-kd kf-k" data-y="${y}"><span>${KIDS.slice(0,4).map(k=>`<img src="${facePic(k)}" alt="">`).join('')}</span><b>למלא בתלמידים שלי</b>${ic('back')}</button><button class="lk kf-l" data-y="kidgo">${ic('user')}להוסיף או לערוך תלמידים</button>`
  :`<button class="ge-kd kf-k" data-y="kidgo"><i class="kf-i">${ic('kf_ad')}</i><b>להוסיף את התלמידים שלי</b>${ic('back')}</button>`,
 miss(have){const s=new Set(have.map(KF.nk));return KIDS.filter(k=>!s.has(KF.nk(k.n)))},
 say:(l,n=3)=>{const a=l.slice(0,n).map(x=>escW(x.n)),r=l.length-a.length;return r?`${a.join(', ')} ועוד ${r}`:a.length>1?`${a.slice(0,-1).join(', ')} ו${/^[א-ת]/.test(a.at(-1))?'':'־'}${a.at(-1)}`:a[0]||''},
 /* have: the names that are here, max: how many there is room for, free: only the example is here, one/many: what they are called */
 ask({have,max=1e9,free,one='תלמיד אחד',many='תלמידים',pics=1,add,rep}){const n=have.length,m=KF.miss(have),k=Math.min(m.length,Math.max(0,max-n)),r=Math.min(KIDS.length,max);if(free||!n)return rep();
  let d=document.getElementById('kfd');if(!d){d=document.createElement('dialog');d.id='kfd';d.setAttribute('aria-labelledby','kfdt');d.setAttribute('aria-describedby','kfdx');document.body.append(d);d.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(e.target!=d&&!b)return;const f=b&&d._f[b.value];d.close();f&&f()});d.addEventListener('cancel',e=>e.stopPropagation());d.addEventListener('close',e=>{e.stopPropagation();d._f={};const b=d._b;if(b?.isConnected&&b.offsetWidth)b.focus({preventScroll:true})})}
  d._b=document.activeElement;d._f={a:add,r:rep};
  d.innerHTML=`<h2 id="kfdt">יש כאן כבר ${n==1?one:n+' '+many}</h2><p id="kfdx">הכפתור מביא לכאן את הרשימה מ״התלמידים שלי״. מה לעשות עם מה שכבר כאן?</p>
<div class="kf-o">${m.length?`<button class="ok" value="a" ${k?'':'disabled'}><i>${ic('kf_ad')}</i><span><b>להוסיף רק את מי שחסר</b><small>${k?`${k<m.length?`יש מקום לעוד ${k}. `:''}נוסיף בסוף: ${KF.say(m.slice(0,k))}.<br>כל מה שכבר כאן נשאר כמו שהוא.`:`חסרים ${KF.say(m)}, אבל אין כאן מקום ליותר מ־${max}.`}</small></span></button>`:'<p class="kf-n">כל התלמידים שלכם כבר כאן.</p>'}
<button value="r"><i>${ic('kf_sw')}</i><span><b>להחליף את כל הרשימה</b><small>כל מה ששיניתם ברשימה הזאת יימחק: שמות, ${pics?'תמונות ':''}וסדר.<br>במקומה ${r==1?'ייכנס התלמיד שלכם':`ייכנסו ${r<KIDS.length?`${r} הראשונים מתוך ${KIDS.length} התלמידים שלכם`:`${r} התלמידים שלכם`}`}.</small></span></button></div><button class="go wt" value="n">ביטול, להשאיר כמו שזה</button>`;d.showModal();d.querySelector('[value=n]').focus({preventScroll:true})},
 /* ---------- to the pupils' area and back ---------- */
 sig:k=>JSON.stringify([k.photo,k.emoji,k.k,k.c,k.h]),
 go(t,back){KF.w={t,back,from:shown,was:new Map(KIDS.map(k=>[k.key,{n:k.n,s:KF.sig(k)}])),to:new Map};
  let b=document.getElementById('kfb');if(!b){b=document.createElement('div');b.id='kfb';b.setAttribute('role','region');b.setAttribute('aria-label','חזרה לעריכה');document.body.append(b);b.addEventListener('click',e=>{if(e.target.closest('button'))KF.home()})}
  b.innerHTML=`<span>סיימתם עם התלמידים?</span><button class="go">${ic('st_bk')}${t}</button>`;document.documentElement.classList.add('kf');b.hidden=false;
  if(shown!='prefs')goTo('prefs');PFS.kidsAll();/* this mark says that one step back is the editor */history.replaceState({kf:1},'')},
 off(){KF.w=null;document.documentElement.classList.remove('kf');const b=document.getElementById('kfb');if(b)b.hidden=true},
 home(){const w=KF.w;if(!w)return;if(w.from=='prefs')return KF.done();w.want=1;history.state?.kf?history.back():goTo(w.from)},
 /* the page changed (page.js): back to where the editor was open opens it again, any other place gives it up. The work was saved before leaving */
 moved(){const w=KF.w;if(!w||shown=='prefs')return;shown==w.from&&(w.want||history.state?.st)?KF.done():KF.off()},
 done(){const w=KF.w,add=[],chg=[],of=new Map([...w.to].map(([a,b])=>[b,a]));for(const k of KIDS){const o=w.was.get(of.get(k.key)??k.key);if(!o)add.push(k);else if(o.n!=k.n||o.s!=KF.sig(k))chg.push({was:o.n,k,face:o.s!=KF.sig(k)})}KF.off();w.back({add,chg})},
 ren(a,b){const w=KF.w;if(!w)return;for(const[o,n]of w.to)if(n==a)return void w.to.set(o,b);if(w.was.has(a))w.to.set(a,b)},
 /* on: "השקופית" or "הגלגל". put(add, chg) does it */
 offer({add,chg},{have,max=1e9,free,on,pics=1,put,fill}){if(!add.length&&!chg.length)return;if(free||!have.length)return sure(`למלא את ${on} בתלמידים שלכם?`,have.length?'הם ייכנסו במקום השמות לדוגמה.':'',`למלא`,fill,'לא עכשיו',1);
  const h=new Set(have.map(KF.nk));chg=chg.filter(c=>h.has(KF.nk(c.was))&&(pics||c.was!=c.k.n));add=add.filter(k=>!h.has(KF.nk(k.n))).slice(0,Math.max(0,max-have.length));if(!add.length&&!chg.length)return;
  sure(`לעדכן גם את ${on}?`,`${add.length?`להוסיף: ${KF.say(add)}.<br>`:''}${chg.length?`לעדכן: ${KF.say(chg.map(c=>c.k))}.<br>`:''}כל השאר נשאר כמו שהוא.`,'לעדכן',()=>put(add,chg),'לא עכשיו',1)}};
