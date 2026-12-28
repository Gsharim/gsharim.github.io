/* ---------- the shortcuts on the home page. They are kept in the account, in the same list as in the earlier site (META.shortcuts): {id, text, emoji, img, target}.
   target: {kind: game, id} · {kind: board, scope} · {kind: category, id, scope} · {kind: url, url} · {kind: deck, id} · {kind: idea, id: its name} (ready things, see THINGS in h/home.js) ---------- */
const QK={
 /* the switch is SHORTCUTS_ON in core.html. Off: nothing is drawn on the home page, and the saved list stays */
 get on(){return RC.shortcutsOn!==false},
 key:g=>g.kind=='url'?'url|'+g.url:[g.kind,g.id||'',g.kind=='game'||g.kind=='deck'?'':g.scope||'general'].join('|'),
 area:g=>({game:'games',board:'boards',category:'boards',deck:'slides',url:'url'})[g.kind],
 of(x){const g=x.target||{},t=g.kind=='game'&&MYG[g.id]?.type;return{id:x.id,t:String(x.text||''),e:x.emoji||(x.img?'':t&&QK.ic(t))||'💬',p:QK.pic(x.img),k:QK.area(g)||x.area||'games',g,x}},
 ic:()=>'🧩',pic:u=>u&&typeof u=='string'&&u.length<600&&RC.safe(u)||'',
 /* null: nothing was chosen yet, and the home page shows its ideas */
 list(){const l=RC.shortcuts().filter(x=>x&&x.id&&x.target);let was;try{was=localStorage.getItem('gs-qk')}catch{}return l.length||was?l.map(QK.of):null},
 set(l){try{localStorage.setItem('gs-qk','1')}catch{}RC.setShortcuts(l.map(o=>o.x||{id:o.id||RC.uid(),text:o.t,emoji:o.e||'',img:o.p||'',target:o.g,...(o.g.kind=='idea'?{area:o.k}:{})}))},
 /* what the teacher made, and can be pinned */
 mine(){const G=GO.filter(k=>MYG[k]).map(k=>{const g=gameOf(k),i=(g.items||[]).find(i=>i.emoji||QK.pic(i.img))||{};return{t:MYG[k].title,e:i.emoji||(QK.pic(i.img)?'':'🧩'),p:i.emoji?'':QK.pic(i.img),k:'games',g:{kind:'game',id:k}}}),
  D=MYD.map(m=>{const s=m.sl.find(s=>s.emoji&&!/[:/]/.test(s.emoji));return{t:m.n,e:s?s.emoji:'🖥️',k:'slides',g:{kind:'deck',id:m.id}}}),
  B=RC.general().filter(c=>!c.parentId&&!/^ready-/.test(c.id)).map(c=>({t:c.text,e:c.emoji||'💬',p:c.emoji?'':QK.pic(c.img),k:'boards',g:{kind:'category',id:c.id,scope:'general'}})),
  K=KIDS.filter(o=>o.bs.length).map(o=>({t:'הלוחות של '+o.n,e:o.emoji||'🙂',k:'boards',g:{kind:'board',scope:o.key}}));
  return[...G,...D,...B,...K]},
 go(o){const g=o.g,S=SITEOF(),no=t=>S.say(t+' כבר לא כאן. אפשר להוריד את הקיצור');
  if(g.kind=='idea')return S.home({go:g.id});
  if(g.kind=='game')return MYG[g.id]?QK.play(g.id):TBY[g.id]?openT(g.id):no('המשחק');
  if(g.kind=='deck'){const m=MYD.find(m=>m.id==g.id);return m?S.playD({n:m.n,custom:m.sl.map(x=>x.type),sl:m.sl,st:m.st,th:m.th,k:m.sl.length,d:DECKS.length+TK.length},0):no('המצגת')}
  if(g.kind=='board'||g.kind=='category'){const sc=g.scope||'general',kid=sc!='general'&&KIDS.find(k=>k.key==sc);if(sc!='general'&&!kid)return no('התלמיד');
   if(g.kind=='board')return kid?S.kid(kid):goTo('boards');const c=(sc=='general'?RC.general():RC.studentBoards()[sc]||[]).find(c=>c.id==g.id),b=c&&BBY[BD.idOf(sc,c)];return b?openB(b.id):no('הלוח')}
  if(g.kind=='url')try{const u=new URL(g.url);if(/^https?:$/.test(u.protocol))open(u.href,'_blank','noopener,noreferrer')}catch{no('הקישור')}},
 /* on a new device the list of the account comes a moment later, and must not be written over */
 wait(){const m=RC.me();if(/ok|off/.test(m.sync))QK.up=m.uid;const w=m.in&&QK.up!=m.uid&&navigator.onLine!==false&&performance.now()<2e4;if(w)SITEOF().say('הקיצורים שלכם נטענים. עוד רגע');return w},
 /* the same way as the play buttons of the games page */
 play(id){const b=document.createElement('button');b.hidden=true;b.dataset.play='';b.dataset.my1=id;document.body.append(b);b.click();b.remove()},
 fresh(){const m=RC.me();if(/ok|off/.test(m.sync))QK.up=m.uid;try{document.querySelector('#home iframe')?.contentWindow.qkFresh?.()}catch{}}};
window.QK=QK;
