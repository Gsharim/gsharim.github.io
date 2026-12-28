/* כיף על כל המסך: the touch games of m/joy.js as templates. Their cards are pictures of the scenes, and a card that is looked at plays the scene itself (play in worlds.js).
   One from every group in turn, after the fish and the fireworks, so that the first rows already show how different they are */
{const G=JOYS.map(([n,l])=>l),L=[];for(let i=0;G.some(l=>l[i]);i++)for(const l of G)if(l[i])L.push(l[i]);
 tplAdd('sense',L.map(([k,,,n])=>({id:'b-joy-'+k,k:'touch',n,lv:'e',i:[],o:{sc:'m/p/joy-'+k+'.webp',joy:k,p:0}})));
 const t=TOPIC.find(t=>t.id=='sense'),top=['b-touch-fish','b-touch-fire'];t.t=[...top,...t.t.filter(x=>!top.includes(x))]}
/* run and jump, first in the topic of movement */
tplAdd('move',RUNS.map(([id,n,o])=>({id,k:'run',n,lv:'e',i:[],o:{sc:joyRunPic(o.runAt),run:o,p:0}})));
