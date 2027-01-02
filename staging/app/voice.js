/* reading aloud for the games and the slides. They live in frames and cannot speak by themselves: they send the words, and the voice of the site reads them from here, each part by a voice of its language. A pupil's name is read only by the device */
const SND={on:true,v:Math.min(1,Math.max(.1,+(()=>{try{return JSON.parse(localStorage.getItem('gs-vol'))}catch{}})()||1)),deck:false,
 off:()=>A11y.S.sounds===false&&A11y.S.voice===false,
 lv(){return!SND.deck?1:SND.on&&!SND.off()?SND.v:0},
 /* a frame hears how loud to be, and the slides also hear what was chosen in the accessibility window */
 tell(f,deck){const w=f?.contentWindow;if(!w)return;w.postMessage({vol:SND.lv()},'*');if(deck)w.postMessage({deckIn:{ax:{sounds:A11y.S.sounds,voice:A11y.S.voice,captions:A11y.S.captions}}},'*')},
 btn(){const m=!SND.lv(),t=m?'להפעיל את הקול':'להשתיק';return`<span class="fsn"><button data-f="s" aria-pressed="${m}" aria-label="${t}" title="${t}">${m?ic('mute'):spk}</button><span class="fvl"><input type="range" min="0" max="100" step="5" value="${Math.round(SND.lv()*100)}" style="--v:${Math.round(SND.lv()*100)}%" aria-label="עוצמת הקול"></span></span>`}};
const UTT={src:null,my:0,id:0};
const devVoice=l=>{let V=[];try{V=speechSynthesis.getVoices()||[]}catch{}const sc=v=>(/natural|online|neural/i.test(v.name)?4:0)+(/google|microsoft/i.test(v.name)?2:0);return V.filter(v=>{const x=(v.lang||'').toLowerCase().replace('_','-');return x.startsWith(l)||l=='he'&&x.startsWith('iw')}).sort((a,b)=>sc(b)-sc(a))[0]};
/* true when the device read it to the end, false when it has no voice for this language */
const devSay=(t,l,rt,tell)=>new Promise(r=>{const v=devVoice(l);if(!v)return r(false);const u=devSay.u=new SpeechSynthesisUtterance(t);let k;const end=()=>{clearTimeout(k);r(true)};u.voice=v;u.lang=v.lang;u.rate=.95*rt;u.volume=SND.lv();u.onend=u.onerror=end;/* reading along (m/readalong.js): the voice of the device tells where it is, and until then it is worked out */if(tell){u.onstart=()=>tell({on:{t,ms:t.length*75/rt}});u.onboundary=e=>e.name!='sentence'&&tell({at:{t,c:e.charIndex}})}k=setTimeout(end,4000+t.length*220);try{speechSynthesis.cancel();speechSynthesis.speak(u)}catch{end()}});
const played=()=>new Promise(r=>{const f=()=>{vox.removeEventListener('ended',f);vox.removeEventListener('pause',f);vox.removeEventListener('error',f);r()};vox.addEventListener('ended',f);vox.addEventListener('pause',f);vox.addEventListener('error',f)});
const uttHush=src=>{if(UTT.src!=src||UTT.my!=vNo)return;vNo++;vox.pause();try{speechSynthesis.cancel()}catch{}};
async function utter(m,src){const my=++vNo,tell=o=>src.postMessage({uttered:{id:m.id,n:my,...o,...(A11y.S.follow===false?{on:0,at:0}:{})}},'*'),rt=Math.max(.7,Math.min(1.4,.95*(+m.rate||1)));UTT.src=src;UTT.my=my;vox.pause();try{speechSynthesis.cancel()}catch{}
 if(!SND.lv())return tell({end:1});tell({wait:9000,say:m.utter.trim()});
 let l=RC.parts(m.utter.trim(),m.lang||'he');
 /* a name: the teacher's recording or the ready list of names (m/names.js), and only then the voice of the device */
 if(m.name){const all=m.utter.trim(),r=(m.name.rest||'').trim(),n=(r&&all.endsWith(r)?all.slice(0,-r.length):all).replace(/[,\s]+$/,''),nu=await RC.nameVoice(n),rest=r?RC.parts(r,'he'):[];if(my!=vNo)return tell({end:1});l=nu?[[n,'he',1,nu],...rest]:devVoice('he')?[[all,'he',1]]:rest}
 /* the teacher's own recording of this press (MYV). Where it has not arrived yet, the words are read */
 else if(m.rec){const ru=await RC.recUrl(String(m.rec).replace(/^.*\/_blob\//,''));if(my!=vNo)return tell({end:1});if(ru)l=[[m.utter.trim(),'he',1,ru]]}
 else{const ru=await RC.recOf(m.utter);if(my!=vNo)return tell({end:1});if(ru)l=[[m.utter.trim(),'he',1,ru]];else if(RC.isName(m.utter)){const nu=await RC.nameVoice(m.utter);if(my!=vNo)return tell({end:1});if(nu)l=[[m.utter.trim(),'he',1,nu]]}}
 for(const[t,g,own,au]of l){let u=au||(own||RC.named(t)?'':await RC.voice(t,g,+rt.toFixed(2)));if(my!=vNo)break;
  if(u){const over=played();vox.src=u;vox.volume=SND.lv();try{await vox.play();if(vox.duration<60)tell({wait:vox.duration*1000+3000,on:{t,ms:vox.duration*1000}});await over}catch(e){if(my==vNo&&e.name!='NotAllowedError')u=''}}
  if(my!=vNo)break;
  if(!u&&!await devSay(t,g,rt,tell)){tell({fail:navigator.onLine===false?'אין עכשיו חיבור לאינטרנט, ולכן אי אפשר להקריא':g=='he'?'ההקראה לא זמינה כרגע. אפשר לנסות שוב בעוד רגע':'אין כרגע קול בשפה הזאת',t});break}
  if(my!=vNo)break}
 tell({end:1});if(my==vNo)vox.volume=1}
vox.addEventListener('pause',()=>{if(UTT.my!=vNo)vox.volume=1});
addEventListener('message',e=>{const m=e.data;if(!m||typeof m.utter!='string'||![...document.querySelectorAll('iframe')].some(f=>f.contentWindow==e.source))return;m.utter.trim()?utter(m,e.source):uttHush(e.source)});
/* an iPhone lets a page speak only after it made a sound inside a press. The first press anywhere makes a silent one, and from then on the same player may be used */
document.addEventListener('click',()=>{if(vox.src)return;vox.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';vox.play().catch(()=>{})},{capture:true,once:true});
/* the home page asks for words that were not recorded for it */
window.SITEVOICE=(t,l)=>RC.voice(t,l);
