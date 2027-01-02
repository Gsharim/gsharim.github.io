/* What the whole presentation gives: its words with their pictures (games from them, cards to cut out), and an easier copy of it */
/* every word that has a picture, once, in the order of the slides. People are not words, and a whole sentence is not one either */
const dkWords=sl=>{const o=[],seen=new Set,put=(t,e)=>{t=String(t||'').replace(/\s+/g,' ').trim();e=e||'';if(!t||!e||t.length>18||t.split(' ').length>3||seen.has(t))return;seen.add(t);o.push({t,e})};
 for(const s of sl||[]){if(/^(class|kidsin|staffin|guest|story|judge|truefalse|title|done|month|weather|outside|season|music|wheel|sgame)$/.test(s.type))continue;if(s.type=='word'&&!s.ne)put(s.title,s.emoji);if(s.a)put(s.a.t,s.a.e);if(s.b)put(s.b.t,s.b.e);for(const x of[...(s.items||[]),...(s.opts||[])])put(x.t,x.e);if(s.type=='album')for(const p of s.pics||[])put(p.t||p.c,p.v)}return o};
/* the games that can be made of them: from three words on */
const DKG=['memory','match','wheel','listen'],dkBase=l=>l.map(w=>/^(data:|m\/|https?:|\/_blob\/)/.test(w.e)?{emoji:'',img:CROP.base(w.e),text:w.t}:{emoji:w.e,img:'',text:w.t}),
 dkGame=(t,sl,n)=>{const g=convG(t,dkBase(dkWords(sl)).slice(0,12),{title:(n||'').trim()||'מהמצגת'});return g?addG(g,g.title):''},
 dkGames=sl=>{const l=dkWords(sl);return l.length<3?'':`<section class="dk-gm" aria-labelledby="dkgh"><h3 id="dkgh">מהמילים של המצגת</h3><p>${l.slice(0,6).map(w=>escW(w.t)).join(', ')}${l.length>6?' ועוד':''}</p><div>${DKG.map(t=>`<button class="wz-o" data-z="wg" data-v="${t}">${world(t)}<span>${NAME[t]}</span></button>`).join('')}</div></section>`};
/* the easier copy: two answers, fewer things on a slide, and so larger pictures. What is a fact of the day (the schedule, what to bring, who is here) and the steps of a task stay whole */
const dkLight=sl=>{const two=(l,n=2)=>{const ok=l.filter(x=>x.ok);if(!ok.length)return l.slice(0,n);const k=ok[0],no=l.find(x=>!x.ok);return l.filter(x=>x==k||x==no)};
 return cp(sl).map(s=>{const t=s.type;if(t=='question'||t=='judge')s.opts=two(s.opts||[]);if(/^(pick|vote)$/.test(t))s.opts=s.opts.slice(0,2);if(t=='feel'&&s.opts)s.opts=s.opts.slice(0,2);
  if(t=='gap'){s.gaps=(s.gaps||[]).slice(0,1);s.opts=(s.opts||[]).slice(0,1)}if(t=='spots'&&s.spots)s.spots=s.spots.slice(0,2);
  if(/^(three|learned)$/.test(t)&&s.items)s.items=s.items.slice(0,2);if(t=='album'&&s.pics){s.pics=s.pics.slice(0,2);delete s.big}
  if(t=='rules'&&s.items)s.items=[...s.items.filter(x=>x.ok).slice(0,2),...s.items.filter(x=>!x.ok).slice(0,2)];
  if(t=='sort'&&s.items)s.items=[0,1].flatMap(b=>s.items.filter(x=>+x.b==b).slice(0,1));
  if(/^(question|feel|three|learned)$/.test(t))s.lite='1';return s})};
/* d: {n,th,st,sl}. The copy is the first in "my presentations", and the one it came from does not change */
const dkEasy=d=>{if(!mayMake())return null;const m={n:`${d.n}, גרסה קלה`,th:d.th,st:cp(d.st||{}),sl:dkLight(d.sl).map(s=>({...s,id:sid()})),pv:[]},ids=new Map(d.sl.map((s,i)=>[s.id,m.sl[i].id])),js=JSON.stringify(m.sl).replace(/"([\w-]+)"/g,(a,k)=>ids.has(k)?`"${ids.get(k)}"`:a);m.sl=JSON.parse(js);MYD.unshift(m);keepD();return m};
