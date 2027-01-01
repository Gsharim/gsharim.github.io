/* between the pages and what is really saved. The account, the storage and the sync are in core.html (window.CORE). Here every saved thing gets the shape the pages know, and goes back.
   CORE tells when something changed (also from another device), and then only what is on the screen is drawn again */
const RC=window.CORE,cp1=o=>JSON.parse(JSON.stringify(o));
/* AAC symbols and the ready scenes: here from our own files (they open without internet too), in what is saved by their public address, so they show on every device and for a pupil who got a link */
const SYMV='https://gesher-ronaramon.github.io/vendor/',SCN=['bathroom','body','classroom','kitchen','yard'];
/* our own moving scenes (tools/scenes): in what is saved by the public address, here as a picture that stands still */
const ROADU='https://gsharim.github.io/staging/m/p/';
const symUrl=k=>/^(road|lang|tale|safe|feel|buy|care|num|when|zoo|hue|cook|fest|town|body|school|mind|sense|home|trip|net|sci)-/.test(k)?ROADU+k+'.svg':SCN.includes(k)?SYMV+'scene/'+k+'.svg':/^\d+$/.test(k)?`https://static.arasaac.org/pictograms/${k}/${k}_300.png`:SYMV+'sym/'+k+'.png';
const symKey=u=>{const m=/^https:\/\/static\.arasaac\.org\/pictograms\/(\d+)\/\1_300\.png$/.exec(u)||/^https:\/\/gsharim\.github\.io\/(?:staging\/)?m\/p\/((?:road|lang|tale|safe|feel|buy|care|num|when|zoo|hue|cook|fest|town|body|school|mind|sense|home|trip|net|sci)-[\w-]+)\.svg(?:#still)?$/.exec(u)||/^https:\/\/gesher-ronaramon\.github\.io\/vendor\/(?:sym|scene)\/([\w-]+)\.(?:png|svg)$/.exec(u);return m&&window.PIC&&PIC[m[1]]?m[1]:''};
/* every picture inside a thing: f(address) gives the new one */
const eachImg=(o,f)=>{if(Array.isArray(o))o.forEach(x=>eachImg(x,f));else if(o&&typeof o=='object')for(const k in o)if(k=='img'&&typeof o[k]=='string'&&o[k])o[k]=f(o[k]);else if(typeof o[k]=='object')eachImg(o[k],f);return o};
const inPic=o=>eachImg(o,u=>{const k=symKey(u);return k?'@'+k:u}),outPic=o=>eachImg(o,u=>u[0]=='@'?symUrl(u.slice(1)):u.startsWith('m/p/')||/\/m\/p\/[\w-]+\.\w+(#still)?$/.test(u)?symUrl(u.replace(/.*\/([\w-]+)\.\w+(#still)?$/,'$1')):u);
/* the picture of a ready board's card, by the board and its place */
const cardImg=(b,i)=>RC.readyBoard(b)?.items[i]?.img||'';
/* may the teacher save now? Without an account the page of the account opens, and the thing itself waits as a draft */
const mayMake=()=>{const m=RC.me();if(m.can)return true;SITEOF().gate(m.state);return false};

/* ---------- games ---------- */
const GM={
 in(g){const f=inPic(cp1(g));f.items??=[];return{type:f.type,title:f.title||NAME[f.type]||'משחק',full:f}},
 fill(){const pl=RC.played(),l=RC.games().filter(g=>NAME[g.type]),at=g=>Math.max(g.updated||0,pl[g.id]||0);for(const k in MYG)delete MYG[k];l.sort((a,b)=>at(b)-at(a));for(const g of l)MYG[g.id]=GM.in(g);GO=l.map(g=>g.id)},
 /* what the maker made, as it is kept: together with what only the saved game knows (its folder, its star) */
 save(k,g){const c=outPic(cp1(g));for(const x of['nm','tpl','src'])delete c[x];c.items.forEach(i=>delete i.sy);const deep=o=>{if(o&&typeof o=='object'){delete o.sy;Object.values(o).forEach(deep)}};deep(c);const s=RC.saveGame({kind:'game',folder:'',...c,id:k,builtin:false});MYG[k]={type:g.type,title:s.title||g.title,full:{...inPic(cp1(s)),items:cp1(g).items,...(g.cols?{cols:cp1(g).cols}:{})}};return k},
 drop:id=>RC.dropGame(id)};
/* what a finished game tells: the progress, and that it was played */
const labLog=m=>{if(m.words)window.wordsBack?.(m.words);if(m.log){const k=WHO.kid;RC.log(k?{...m.log,student:k.key}:m.log)}if(m.played&&MYG[m.played])RC.setPlayed(m.played)};

/* ---------- boards. A saved board (a "category" with items) becomes a board of the pages: n name, w words, from where each picture comes, link: the board that a card opens ---------- */
/* a name that nobody typed is never the same as one that is already in the list: a number is added */
const freeN=(n,l)=>{let t=n,i=2;while(l.includes(t))t=`${n} ${i++}`;return t};
const dn=t=>String(t??'').replace(/"/g,'״').replace(/</g,'‹').replace(/&/g,'＆'),hashOf=t=>[...String(t)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
let BW0=null,SYMB=null;const BIDS=new Map,bidOf=(sc,id)=>{const k=sc+'|'+id;if(!BIDS.has(k))BIDS.set(k,'u'+BIDS.size);return BIDS.get(k)};
/* address of a symbol → the ready board it stands on, and its place there */
const symAt=u=>{if(!SYMB){SYMB=new Map;for(const id in BORG)(RC.readyBoard(id)?.items||[]).forEach((x,i)=>x.img&&!SYMB.has(x.img)&&SYMB.set(x.img,[id,i]))}return SYMB.get(u)};
const refOf=x=>x.img&&RC.safe(x.img)?symAt(x.img)||{photo:PIC[/pictograms\/(\d+)\//.exec(x.img)?.[1]]||RC.safe(x.img)}:x.emoji?{emoji:x.emoji}:null;
const BD={
 /* cards stand in the order they were laid out in */
 order(c){if(!Array.isArray(c.layout))return c.items||[];const m=new Map((c.items||[]).map(i=>[i.id,i])),l=[];for(const id of c.layout)if(m.has(id)){l.push(m.get(id));m.delete(id)}return[...l,...m.values()]},
 conv(o,c,sc,all){const it=BD.order(c),known=new Set(all.map(x=>x.id)),kids=all.filter(x=>x.parentId==c.id&&!it.some(i=>i.targetCategory==x.id)),id=x=>known.has(x)?BD.idOf(sc,all.find(y=>y.id==x)):null;
  Object.assign(o,{n:dn(c.text)||'לוח',w:[...it.map(i=>dn(i.text)),...kids.map(x=>dn(x.text))],from:[...it.map(refOf),...kids.map(x=>refOf(x)||(x.items?.[0]?refOf(x.items[0]):null))],items:it,link:[...it.map(i=>i.targetCategory?id(i.targetCategory):null),...kids.map(x=>id(x.id))],sc,cid:c.id,ready:c.ready||''});
  o.grp=moGrp(it);if(!o.w.length)Object.assign(o,{w:[''],from:[null],link:[null]});const k=o.w.length,lk=String(c.look||'').split('|');
  if(o.g==-2){const d=NBG[hashOf(c.id)%5];BW[o.id]=[SC[lk[0]]?lk[0]:d[0],SC[lk[0]]&&/^(#[0-9a-f]{6} ?){3,5}$/i.test(lk[1])?lk[1]:d[1],'',[Math.min(1,k-1),0,Math.min(2,k-1)]]}else{const p=BW0[o.id];BW[o.id]=[SC[lk[0]]?lk[0]:p[0],SC[lk[0]]&&lk[1]?lk[1]:p[1],SC[lk[0]]?'':p[2],p[3].every(i=>i<k)?p[3]:[Math.min(1,k-1),0,Math.min(2,k-1)]]}
  BHAY[o.id]=clean(o.n+' '+o.w.join(' '));return o},
 idOf:(sc,c)=>sc=='general'&&c.ready&&c.id=='ready-'+c.ready&&BORG[c.ready]?c.ready:bidOf(sc,c.id),
 fill(){BW0??=cp1(BW);const G=RC.general(),here=new Set;MINE_B.length=0;
  for(const b of BOARDS){const o=BORG[b.id];Object.assign(b,{n:o.n,w:o.w,from:undefined,items:undefined,link:undefined,sc:'general',cid:'ready-'+b.id,ready:b.id,off:true,mine:false});BW[b.id]=BW0[b.id]}
  const one=(c,sc,all)=>{const id=BD.idOf(sc,c);here.add(id);let o=BBY[id];if(BORG[id]){o.off=false;if(JSON.stringify({...c,topic1:undefined})==JSON.stringify({...RC.readyBoard(id),topic1:undefined}))return o;o.mine=true}else o=BBY[id]??={id,g:-2};return BD.conv(o,c,sc,all)},top=(c,all)=>!c.parentId||!all.some(x=>x.id==c.parentId);
  for(const c of G){const o=one(c,'general',G);if(top(c,G)&&(o.g==-2||o.mine))MINE_B.push(o)}
  const P=RC.people(),S=RC.studentBoards();KIDS.splice(0,KIDS.length,...P.names.map(key=>{const i=P.info[key]||{},l=S[key]||[],bs=l.filter(c=>top(c,l)).map(c=>{one(c,key,l);return BD.idOf(key,c)});for(const c of l)one(c,key,l);
   const f=LOOK[Number.isInteger(i.look)&&LOOK[i.look]?i.look:hashOf(key)%LOOK.length],pic=RC.safe(i.img||''),say=bs.flatMap(b=>BBY[b].w.map((w,n)=>[b,n])).filter(([b,n])=>BBY[b].w[n]);
   return{...f,key,n:dn(key),...(pic?{photo:pic}:i.emoji?{emoji:i.emoji}:{}),bs,say:[...(say.length?[say[0],say.find(x=>x[0]!=say[0][0])||say[1]||say[0],say.at(-1)]:[]),['core',0],['emotions',0],['snack',0]].slice(0,3)}}));
  for(const id in BBY)if(!BORG[id]&&!here.has(id)&&!BBY[id].com)delete BBY[id]},
 /* a board of the community, with the boards inside it. A whole set of boards opens as one board that leads to them */
 comm(p){const sc='comm:'+p.id;let all=cp1(p.board.categories),top=all.filter(c=>!c.parentId||!all.some(x=>x.id==c.parentId));if(!top.length)throw 0;if(top.length>1){all=[{id:'_top',text:p.title,parentId:'',items:[]},...all.map(c=>top.includes(c)?{...c,parentId:'_top'}:c)];top=[all[0]]}for(const c of all){const id=bidOf(sc,c.id);BBY[id]??={id,g:-2,com:1}}let r;for(const c of all){const o=BD.conv(BBY[bidOf(sc,c.id)],c,sc,all);if(c==top[0])r=o}r.n=dn(p.title)||r.n;return r},
 /* a board with all the boards that open from it, for sharing */
 tree(o){const l=BD.list(o.sc),ids=new Set([o.cid]);for(let more=1;more;){more=0;for(const c of l){if(ids.has(c.parentId)&&!ids.has(c.id)){ids.add(c.id);more=1}if(ids.has(c.id))for(const i of c.items||[])if(i.targetCategory&&!ids.has(i.targetCategory)&&l.some(x=>x.id==i.targetCategory)){ids.add(i.targetCategory);more=1}}}return l.filter(c=>ids.has(c.id)).map(c=>c.id==o.cid?{...c,parentId:''}:c)},
 list:sc=>sc=='general'?RC.general().map(({topic1,...c})=>c):RC.studentBoards()[sc]||[],
 put(sc,l){RC.setBoards(sc,l);BD.fill()},
 /* one card as it is kept: what the teacher did not touch stays exactly as it was */
 item(c){const r=c.raw,x=r?{...cp1(r)}:{id:RC.uid()};if(!r||dn(r.text)!=c.w){x.text=c.w;delete x.speech}if(c.b||c.photo||c.em){const img=c.b?cardImg(c.b,c.i):c.photo?outPic([{img:c.photo}])[0].img:'',was=r&&refOf(r),same=was&&(Array.isArray(was)?c.b==was[0]&&c.i==was[1]:was.photo?c.photo==was.photo:c.em==was.emoji);if(!same){x.img=img;x.emoji=c.em||'';delete x.plain}}else if(!r){x.img='';x.emoji='';x.plain=true}return x},
 /* ed: the board that was open. who: 'general' or a pupil. For another owner than before, a copy is made, and the first one stays as it was */
 save({ed,who,n,cards,look}){const l=BD.list(who),inp=ed&&ed.sc==who,at=inp?l.findIndex(c=>c.id==ed.cid):-1,c=at>=0?l[at]:{id:RC.uid(),parentId:'',emoji:'',img:'',...(who=='general'?{topic:'mine'}:ed?{from:ed.cid}:{})},items=cards.map(BD.item);if(at<0)items.forEach(x=>{x.id=RC.uid();delete x.targetCategory});
  if(at<0||dn(c.text)!=n)c.text=n;const ids=items.map(x=>x.id);if(Array.isArray(c.layout)&&c.layout.filter(Boolean).join()!=ids.join())delete c.layout;c.items=items;if(!c.columns)c.columns=4;if(look)c.look=look;if(at<0)l.unshift(c);BD.put(who,l);return BBY[BD.idOf(who,c)]},
 reset(o){const was=BD.list('general').find(c=>c.id==o.cid);BD.put('general',BD.list('general').map(c=>c.id==o.cid?RC.readyBoard(o.ready):c));return()=>was&&BD.put('general',BD.list('general').map(c=>c.id==was.id?was:c))},
 drop(o){const was=BD.list(o.sc),gone=new Set([o.cid]);for(let more=1;more;){more=0;for(const c of was)if(gone.has(c.parentId)&&!gone.has(c.id)){gone.add(c.id);more=1}}const l=cp1(was).filter(c=>!gone.has(c.id));for(const c of l)for(const i of c.items)if(gone.has(i.targetCategory))delete i.targetCategory;BD.put(o.sc,l);return()=>{/* only what was deleted comes back: what was made or changed since stays */const now=BD.list(o.sc);was.forEach((c,i)=>{if(gone.has(c.id)&&!now.some(x=>x.id==c.id))now.splice(Math.min(i,now.length),0,c)});for(const c of was)if(!gone.has(c.id))for(const i of c.items||[])if(gone.has(i.targetCategory)){const y=now.find(x=>x.id==c.id)?.items?.find(x=>x.id==i.id);if(y&&!y.targetCategory)y.targetCategory=i.targetCategory}BD.put(o.sc,now)}},
 has:(key,o)=>(RC.studentBoards()[key]||[]).some(c=>c.from==o.cid||o.ready&&c.ready==o.ready),
 /* a copy of a board, with the boards inside it, for one pupil */
 give(o,key){if(o.mom){const had=new Set(BD.list(key).map(c=>c.id));BD.save({ed:o,who:key,n:o.n,cards:moCards(o),look:BW[o.id].slice(0,2).join('|')});const nw=new Set(BD.list(key).filter(c=>!had.has(c.id)).map(c=>c.id));return()=>BD.put(key,BD.list(key).filter(c=>!nw.has(c.id)))}
  const l=BD.list(o.sc),ids=new Map([[o.cid,RC.uid()]]);for(let more=1;more;){more=0;for(const c of l)if(ids.has(c.parentId)&&!ids.has(c.id)){ids.set(c.id,RC.uid());more=1}}
  const cp=l.filter(c=>ids.has(c.id)).map(c=>{const x=cp1(c),nid=ids.get(c.id),m=new Map;x.id=nid;x.from=c.id;x.parentId=c.id==o.cid?'':ids.get(c.parentId);delete x.topic;x.items=x.items.map((i,n)=>{m.set(i.id,nid+'-'+n);const y={...i,id:nid+'-'+n};if(y.targetCategory)ids.has(y.targetCategory)?y.targetCategory=ids.get(y.targetCategory):delete y.targetCategory;return y});if(x.layout)x.layout=x.layout.map(i=>m.get(i)||null);return x});
  const nw=new Set(cp.map(c=>c.id));BD.put(key,[...cp,...BD.list(key)]);return()=>BD.put(key,BD.list(key).filter(c=>!nw.has(c.id)))}};

/* ---------- the storage: the teacher's own pictures ---------- */
const ST0='כללי',STR={
 fill(){const old=new Map(STO.map(x=>[x.mid,x])),l=RC.media().sort((a,b)=>b.created-a.created).map(m=>{const x=old.get(m.id)||{};return Object.assign(x,{mid:m.id,w:m.name=='תמונה'?'':m.name,photo:m.video?'':RC.safe(m.img),src:m.img,vid:m.video,f:m.folder==ST0?'':m.folder,c:undefined})}).filter(x=>x.photo||x.vid);STO.splice(0,STO.length,...l.map(reg));FOLD.splice(0,FOLD.length,...new Set([...RC.folders(),...STO.map(x=>x.f)].filter(f=>f&&f!=ST0)))},
 folders(){RC.setFolders([...FOLD])},
 async add(file,f){const u=await RC.pic(file);if(!u)throw 0;const id=RC.addMedia(u,'',f||ST0);STR.fill();return STO.find(x=>x.mid==id)},
 /* files that the teacher chose or dropped, one after another. bad: could not be opened, heic: a photo of an iPhone that this browser cannot open, room: the device is full (the teacher was already told) */
 async many(l,f,each){const r={N:[],bad:0,heic:0,room:0};for(const y of l){const h=/hei[cf]/i.test(y.type)||/\.hei[cf]$/i.test(y.name||'');if(!h&&!/^image\//.test(y.type)&&!/\.(jpe?g|png|webp|gif|avif|bmp)$/i.test(y.name||'')){r.bad++;continue}
  try{const x=await STR.add(y,f);if(!x)throw 0;if(!r.N.includes(x))r.N.push(x);each?.(x,y)}catch(e){if(e?.message=='room'){r.room++;break}h?r.heic++:r.bad++}}if(r.heic)STM.win('heic',{n:r.heic});return r}};
/* what is being made now and may not be saved yet, for whoever wants to delete a picture (cloudFree in core.html). Every window that makes something adds a line: [window, () => what is in it] */
const WORKS=[];window.WORKING=()=>WORKS.map(([q,f])=>{try{return document.querySelector(q)?.open?JSON.stringify(f())||'':''}catch{return''}}).join();

/* ---------- presentations. m: n name, th background, st style, sl slides, ls the lesson it was made in, pv small pictures of the slides (only on this device) ---------- */
const eachStr=(o,f)=>Array.isArray(o)?o.map(x=>eachStr(x,f)):o&&typeof o=='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,eachStr(v,f)])):typeof o=='string'?f(o):o;
const inSl=l=>eachStr(l,u=>{const m=/^https:\/\/static\.arasaac\.org\/pictograms\/(\d+)\/\1_[35]00\.png(#c=[\d.,]+)?$/.exec(u);if(m&&PIC[m[1]])return PIC[m[1]]+(m[2]||'');const k=/(road|lang|tale|safe|feel|buy|care|num|when|zoo|hue|cook|fest|town|body|school|mind|sense|home|trip|net|sci)-/.test(u)&&symKey(u);return k?PIC[k]:u}),outSl=l=>eachStr(l,u=>{const m=/^(?:https?:\/\/[^/]+(?:\/staging)?\/)?m\/p\/([\w-]+)\.\w+(?:#still)?(#c=[\d.,]+)?$/.exec(u);return m?symUrl(m[1])+(m[2]||''):u});
const pvKey=(s,d)=>{const{id,gid,...r}=s;return JSON.stringify(outSl(r))+'|'+d.th+JSON.stringify(d.st||{})},pvHash=t=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}return(a>>>0).toString(36)+(b>>>0).toString(36)};
/* the small pictures wait in the browser, and are made again when they are missing: by the engine, quietly, one deck after another */
const PV={m:new Map,db:null,n:'gesher-pv'+(window.STAGING?'-stg':''),q:[],E:null,
 async load(){try{PV.db=await new Promise((r,j)=>{const o=indexedDB.open(PV.n,1);o.onupgradeneeded=()=>o.result.createObjectStore('p');o.onsuccess=()=>r(o.result);o.onerror=o.onblocked=()=>j()});const t=PV.db.transaction('p').objectStore('p'),[k,v]=await Promise.all(['getAllKeys','getAll'].map(f=>new Promise((r,j)=>{const q=t[f]();q.onsuccess=()=>r(q.result);q.onerror=j})));k.forEach((x,i)=>PV.m.has(x)||PV.m.set(x,v[i]))}catch{}},
 of(d){const c=PV.m.get(d.id)||{};return d.sl.map(s=>c[pvHash(pvKey(s,d))]||'')},
 put(d){if(!d.id)return;const o={};(d.pv||[]).forEach((u,i)=>{if(u&&u.startsWith('data:')&&d.sl[i])o[pvHash(pvKey(d.sl[i],d))]=u});PV.m.set(d.id,o);try{PV.db?.transaction('p','readwrite').objectStore('p').put(o,d.id)}catch{}},
 drop(id){PV.m.delete(id);try{PV.db?.transaction('p','readwrite').objectStore('p').delete(id)}catch{}},
 wipe(){PV.m.clear();try{PV.db?.transaction('p','readwrite').objectStore('p').clear()}catch{}},
 /* n: how many slides of each are needed. done: when all of one deck are here */
 make(l,n,done){for(const d of l){d.pv??=PV.of(d);const at=d.sl.map((_,i)=>i).slice(0,n).filter(i=>!d.pv[i]);if(at.length&&!PV.q.some(x=>x.d==d&&x.at.length>=at.length))PV.q.push({d,at,done});else if(done&&at.length){const y=PV.q.find(x=>x.d==d);y.done??=done}}PV.go()},
 go(){const x=PV.x??=PV.q.shift();if(!x){clearTimeout(PV.t);PV.t=setTimeout(()=>{if(!PV.x){PV.E?.remove();PV.E=null;PV.up=false}},4000);return}
  if(!PV.E){const f=PV.E=document.createElement('iframe');f.src='m/deck.html';f.title='';f.tabIndex=-1;f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;left:-2000px;top:0;width:960px;height:540px;border:0;visibility:hidden';document.body.append(f)}if(!PV.up||x.on)return;x.on=x.at.length;PV.E.contentWindow.postMessage({deckIn:{snap:x.at.map(i=>({id:i+1,s:x.d.sl[i]})),theme:x.d.th,st:x.d.st,big:x.big}},'*')},
 /* large ones, for paper. r gets them one after another */
 paper(d,r,step){PV.stop();PV.q.unshift({d,at:d.sl.map((_,i)=>i),big:1,r,step});PV.go()},stop(){PV.q=PV.q.filter(x=>!x.big);if(PV.x?.big)PV.x.r=null},
 on(e){if(!PV.E||e.source!=PV.E.contentWindow)return;const m=e.data?.deck,x=PV.x;if(!m)return;if(m.ready){PV.up=true;PV.go()}if(m.snap&&x){const i=m.snap.id-1;if(x.big){if(x.r){x.r[i]=m.snap.u||x.d.pv[i]||'';x.step(i)}if(!--x.on){PV.x=null;PV.go()}return}if(x.d.sl[i])x.d.pv[i]=m.snap.u||`m/t-${x.d.sl[i].type}.webp`;if(!--x.on){PV.x=null;PV.put(x.d);x.done?.(x.d);if(x.d.id)document.querySelectorAll('[data-pv0]').forEach(e=>{if(e.dataset.pv0!=x.d.id)return;const p=e.parentElement;drop(p);e.outerHTML=sworld(x.d);watch(p)});PV.go()}}}};
addEventListener('message',e=>PV.on(e));
const DM={s:new Map,
 out:m=>({...(m.raw||{}),id:m.id,name:m.n,theme:m.th||'sky',style:{...outSl(m.st||{}),...(m.ls?{ls:m.ls}:{})},kind:m.kind||null,slides:outSl(m.sl)}),
 js:m=>{const{updated,_own,...o}=DM.out(m);return JSON.stringify(o)},
 fill(){const old=new Map(MYD.map(m=>[m.id,m]));DM.s.clear();MYD.splice(0,MYD.length,...RC.decks().filter(d=>d&&d.id&&Array.isArray(d.slides)&&d.slides.length).sort((a,b)=>(b.updated||0)-(a.updated||0)).map(d=>{const{slides,...raw}=d,{ls,...st}=d.style||{},m=Object.assign(old.get(d.id)||{},{id:d.id,n:d.name||'מצגת',th:d.theme||'sky',st:inSl(st),ls:ls&&ls.T&&Array.isArray(ls.it)?ls:undefined,sl:inSl(slides),kind:d.kind||null,raw,updated:d.updated||0});m.pv=PV.of(m);DM.s.set(m.id,DM.js(m));if(m.st.tale)RC.hideName(m.st.tale.n);return m}))},
 /* a presentation that is open here and was deleted on another device meanwhile: what is written now is not lost */
 hold(m){const i=MYD.findIndex(x=>x==m||m.id&&x.id==m.id);i<0?MYD.unshift(m):MYD[i]=m},
 /* what changed in the list since the last time is saved, and what is not there any more is deleted */
 keep(){const now=new Set;for(const m of MYD){if(!m.id){m.id=RC.uid();delete m.raw}m.pv??=PV.of(m);now.add(m.id);const j=DM.js(m);if(DM.s.get(m.id)==j)continue;const d=RC.saveDeck(DM.out(m));m.updated=d.updated;DM.s.set(m.id,j);PV.put(m)}for(const id of[...DM.s.keys()])if(!now.has(id)){RC.dropDeck(id);DM.s.delete(id);PV.drop(id)}}};

/* ---------- what was started and not saved: every area keeps all of them. The newest stands in the key that was always there, the older ones beside it ---------- */
const DRF=k=>{const rd=q=>{try{return JSON.parse(localStorage.getItem(q))}catch{return null}},K2=k+'s',
 put=l=>{const was=localStorage.getItem(K2);try{l.length>1?localStorage.setItem(K2,JSON.stringify(l.slice(1))):localStorage.removeItem(K2);l.length?localStorage.setItem(k,JSON.stringify(l[0])):localStorage.removeItem(k);return true}catch{try{was?localStorage.setItem(K2,was):localStorage.removeItem(K2)}catch{}return false}},
 all=()=>{const a=rd(k),l=rd(K2),r=[a,...(Array.isArray(l)?l:[])].filter(d=>d&&typeof d=='object');if(a&&!a.di){a.di=RC.uid();put(r)}return r},
 list=()=>all().filter(DRFOK[k]);
 return{list,get:id=>list().find(d=>d.di==id)||null,save(d,id){id=id||RC.uid();return put([{...d,di:id},...all().filter(x=>x.di!=id)])?id:''},drop(id){id&&put(all().filter(x=>x.di!=id))},
  row(name){const l=list(),d=l[0];return d?`<div class="wz-dr"><button data-z="draft" data-v="${d.di}">${ic('back')}להמשיך את ״${escT(name(d))}״</button>${l.length>1?`<button class="lk" data-z="drafts">עוד ${l.length-1}</button>`:''}<button class="wz-rm" data-z="nodraft" data-v="${d.di}" aria-label="למחוק את הטיוטה" title="למחוק את הטיוטה">${cross}</button></div>`:''},
  win(name,go,redo){const h=()=>`<h2 id="mot">מה שעוד ${pill('לא סיימתם')}</h2><ul class="drl">${list().map(d=>`<li><button class="wz-o" data-m="go" data-v="${d.di}">${escT(name(d))}</button><button class="wz-rm" data-m="rm" data-v="${d.di}" aria-label="למחוק את ״${escT(name(d))}״" title="למחוק">${cross}</button></li>`).join('')}</ul>`,o=openM('sml',h(),(m,v)=>{if(m=='go'){o.close();go(v)}if(m=='rm')this.ask(v,()=>{redo();if(!list().length)return o.close();const x=document.createElement('div');x.innerHTML=h();o.querySelector('.drl').replaceWith(x.lastChild)})})},
  ask(id,f){sure('למחוק את הטיוטה?','מה שהתחלתם ולא שמרתם יימחק. אי אפשר להחזיר.','למחוק',()=>{this.drop(id);f()})}}},
 DRFOK={'gs-draft':d=>d.g&&WZF[d.g.type],'gs-ddraft':d=>d.d&&Array.isArray(d.d.sl)&&d.d.sl.length,'gs-ldraft':d=>d.T},
 /* leaving something new that was not saved: asks if to keep a draft, and makes sure before it is thrown away. While it is being made it is kept by itself from time to time, because a page that closes, or a battery that ends, cannot ask.
    S: the state of the editor (di: its draft, b0: how it was when it began, was: the draft it went on from). o.on: something new is open here, o.now: how it is now, o.d: what is kept */
 LEAVE=(k,S,o)=>{const DR=DRF(k);let last=['',''];
  const park=()=>{const x=DR.save(o.d(),S.di);if(x){S.di=x;last=[x,o.now()]}return x},off=()=>{if(S.di&&S.was!=S.di)DR.drop(S.di);S.di=''},
   auto=()=>{if(!o.on())return;const s=o.now();if(s==S.b0&&(!S.di||last[0]!=S.di)||last[0]==S.di&&last[1]==s)return;s==S.b0&&S.was!=S.di?off():park()},
   end=()=>{S.dirty=false;o.close()};
  addEventListener('pagehide',auto);document.addEventListener('visibilitychange',()=>document.hidden&&auto());setInterval(auto,15000);
  return{DR,park,off,auto,out(){if(o.now()==S.b0){auto();return end()}
   const d=openM('sml mdq',`<h2 id="mot">לשמור ${pill('טיוטה?')}</h2><p class="mo-p">עוד לא סיימתם. עם טיוטה אפשר להמשיך אחר כך, דרך ״${o.from}״.</p><div class="su-b"><button class="go" data-m="y">לשמור טיוטה</button><button class="go wt" data-m="n">לא לשמור</button></div>`,m=>{if(m!='y'&&m!='n')return;d.close();if(m=='y')return park()?(end(),SITE.say('הטיוטה נשמרה. ממשיכים מ״'+o.from+'״')):noRoom(end);sure('בטוח שלא לשמור?','מה שהכנתם כאן יימחק. אי אפשר להחזיר.','למחוק',()=>{DR.drop(S.di);S.di='';end()},'חזרה לעריכה')});d.querySelector('[data-m=y]').focus({preventScroll:true})}}},
 noRoom=go=>sure('לצאת בלי לשמור?','אין במכשיר הזה מקום לטיוטה, ומה שהכנתם יימחק.','לצאת',go);

/* ---------- when something was saved, here or on another device: the lists that are on the screen follow ---------- */
const refill=()=>{STR.fill();BD.fill();DM.fill();window.reboard?.();window.rekid?.();window.redeck?.();window.recom?.();window.drawG?.();QK.fresh()};
