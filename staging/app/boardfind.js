/* finding a word, and not only a board (the owner, Dec 29 2026: "the search is what will solve it"). One search for the boards page and for a board on the whole screen.
   It gives the words themselves, every one can be pressed and is said, and under them the boards that hold them. What fits is decided by picfind.js. Another way to say a word goes into m/means.txt.
     BF.find(q)        {w:[words], b:[boards and situations, as bcard wants them]}
     BF.html(q, n)     the results; n words are shown first
     BF.topics()       the twelve topics as large tiles
     BF.on(root, o)    presses inside root. o.word(x) a word was pressed, o.board(id, at), o.topic(g), o.more() */
const BF=(()=>{
 let W=null;const at=x=>OWN.pic(cardImg(...x.pic));
 /* every word of the ready boards and of the situations, and after them our symbols and the drawings of the ready games that no board has */
 const words=()=>{if(W)return W;const m=new Map,by=new Map(OWN.list.map(s=>[OWN.at(s.id),s.w])),url=new Set;
  const add=(w,o)=>{if(!w||m.has(w))return;m.set(w,{w,say:w,...o})};
  for(const b of BOARDS)b.w.forEach((_,i)=>{const w=wordOf(b,i),u=OWN.pic(cardImg(b.id,i));url.add(u);add(w,{pic:[b.id,i],a:(by.get(u)||[]).filter(x=>x!=w),say:b.items?.[i]?.speech||w})});
  for(const x of MOM)BBY['m-'+x.id].w.forEach((w,i)=>{const b=BBY['m-'+x.id];i&&add(w,{pic:b.from[i],a:[],say:b.items[i].speech||w})});
  for(const s of OWN.list){const u=OWN.at(s.id);if(s.w.length&&!url.has(u)){url.add(u);add(s.w[0],{pic:{photo:u},a:s.w.slice(1)})}}
  for(const s of PFIND.scenes)add(s.w,{pic:{photo:`m/p/${s.k}.svg#still`},a:s.a,far:1});
  return W=[...m.values()]};
 /* the teacher's own boards, and those of the pupils: looked at anew each time, for they change */
 const own=()=>{const o=[],on=new Set;for(const b of[...MINE_B,...KIDS.flatMap(k=>k.bs.map(i=>BBY[i]))])if(b)b.w.forEach((_,i)=>{const w=wordOf(b,i);if(w&&!on.has(w)){on.add(w);o.push({w,a:[],own:1,pic:b.from?b.from[i]:[b.id,i],say:b.items?.[i]?.speech||w})}});return o};
 const all=()=>[...new Set([...BOARDS,...MINE_B])].filter(b=>!b.off),moms=()=>MOM.map(m=>BBY['m-'+m.id]);
 const BN=new Map,nameOf=b=>{let x=BN.get(b.id);if(!x||x.w!=b.n)BN.set(b.id,x={w:b.n,a:[],b});return x};
 /* what fits, and how well, is worked out by picfind.js (PFIND.score): the words themselves, other ways to say them, every form, a mistake in typing, a whole sentence */
 const find=raw=>{if(!raw)return{w:[],b:[]};const O=own(),nm=[...all(),...moms()].map(nameOf),L=[...O,...words()],num=/\d/.test(raw)||/^(מספר|לספור|חשבון|מתמטיקה)/.test(raw),[B0,S0,E]=PFIND.score([nm,L,EMOL().flatMap(g=>g.l)],raw),fixed=PFIND.info.fixed;
  const S=S0.map(x=>x[1]).filter(x=>num||!/^\d+$/.test(x.w)),B=B0.filter(x=>x[0]>=.78).map(x=>x[1]),B9=B0.filter(x=>x[0]<.78&&x[0]>.5).slice(0,3).map(x=>x[1]);
  const seen=new Set,pics=new Set,w=S.filter(x=>!seen.has(x.w)&&seen.add(x.w));/* the same drawing under two names is shown once, under the name that fits better */
  const w2=w.filter(x=>{const k=x.own?x.w:Array.isArray(x.pic)?at(x):x.pic?.photo||x.pic?.emoji;if(pics.has(k))return false;pics.add(k);return true});
  if(w2.length<6)for(const[,e]of E){if(w2.length>=6)break;if(!seen.has(e.w)&&!/WC|^סמל /.test(e.w)){seen.add(e.w);w2.push({w:e.w,say:e.w,pic:{emoji:e.em}})}}
  /* the boards: first by their name, then those with the best words in them */
  const rank=new Map(w.slice(0,14).map((x,i)=>[x.w,i])),hit=b=>{let r=99,at=null;b.w.forEach((_,i)=>{const k=rank.get(wordOf(b,i));if(k<r){r=k;at=i}});return[r,at]};
  const l=[],on=new Set,put=(b,i)=>{if(on.has(b.id))return;on.add(b.id);l.push([b,i==null?null:[i,...BW[b.id][3].filter(x=>x!=i)].slice(0,3)])};
  for(const x of B)put(x.b,hit(x.b)[1]);[...all(),...moms()].map(b=>[b,...hit(b)]).filter(x=>x[1]<99).sort((a,b)=>a[1]-b[1]).forEach(x=>put(x[0],x[2]));for(const x of B9)put(x.b,null);
  return{w:w2,b:l,fixed}};
 let last=[];const tile=(x,i)=>`<li><button data-wd="${i}">${symI({from:[x.pic]},0)}<span>${escT(x.w)}</span></button></li>`;
 /* the words that were typed can be said also when no picture fits them */
 const exact=q=>last.some(x=>PFIND.norm(x.w)==PFIND.norm(q));
 const html=(q,n)=>{const r=find(q);last=r.w;const l=r.w.slice(0,n),B=r.b.slice(0,n>12?99:8);
  return`${r.fixed?`<p class="sw-nr bfx">הנה מה שמצאנו ל״${escT(r.fixed)}״</p>`:''}<div class="bfh"><h2>${last.length?'מילים':'לא מצאנו תמונה'}</h2>${exact(q)?'':`<button class="go wt" data-wq="${escT(q)}">${spk}<span>להשמיע ״${escT(q)}״</span></button>`}</div>${l.length?`<ul class="bfw">${l.map(tile).join('')}</ul>`:''}${r.w.length>n?`<div class="mr0"><button class="go wt" data-wm>עוד מילים</button></div>`:''}${B.length?`<div class="bfh"><h2>לוחות</h2></div><ul class="tg">${B.map(x=>bcard(x)).join('')}</ul>`:''}`};
 const TC=['#ffecb0','#ffd9cf','#cfe9ff','#d9f4c8','#ffe3b8','#e7dcff','#ffd6e2','#c9f1ee','#ffd0cb','#ffe9a8','#d5e6ff','#daf2d0'];
 const topics=()=>`<ul class="tpx">${BTOPIC.map((t,i)=>`<li><button data-tg="${i}" style="--tc:${TC[i%12]}"><i aria-hidden="true">${t.e}</i><b>${t.n}</b></button></li>`).join('')}</ul>`;
 const pop=k=>mstill()||k.animate([{transform:'scale(.93)'},{transform:'none'}],{duration:260,easing:SP});
 const on=(root,o)=>root.addEventListener('click',e=>{const k=e.target.closest('button');if(!k)return;const d=k.dataset;
  if(d.wd!=null){root.querySelector('.bfw .on')?.classList.remove('on');k.classList.add('on');pop(k);o.word(last[+d.wd],k)}
  else if(d.wq!=null)o.word({w:d.wq,say:d.wq,my:1},k);else if('wm'in d)o.more();else if(d.tg!=null)o.topic(+d.tg);
  else if(d.board){e.stopPropagation();o.board(d.board,d.at===''||d.at==null?null:+d.at)}});
 /* what is typed in the language of the board: the words whose translation begins with it, or has a word that does */
 const TN=s=>s.toLowerCase().replace(/[\u064b-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ё/g,'е').replace(/[^a-zа-я\u0621-\u064a0-9 ]/g,' ').replace(/\s+/g,' ').trim();
 const by=(raw,l)=>{const q=TN(raw),e=q.split(' ').at(-1),o=[];if(!q)return o;for(const x of[...own(),...words()]){const t=trW(x.w,l);if(t==x.w)continue;const n=TN(t),w=n.split(' ').map(y=>l=='ar'?y.replace(/^ال/,''):y),r=n==q?0:n.startsWith(q)?1:e.length>1&&w.some(y=>y==e)?2:e.length>1&&(w.some(y=>y.startsWith(e))||n.startsWith(e))?3:9;if(r<9)o.push([r+n.length/100,x])}const on=new Set;return o.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).filter(x=>!on.has(x.w)&&on.add(x.w))};
 return{find,by,html,topics,on,words}})();
/* the meanings of the words come after the page itself, so that they do not hold it */
setTimeout(()=>PFIND.load(),3500);
