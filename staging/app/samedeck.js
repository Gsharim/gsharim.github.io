/* One subject, one card, for the ready presentations too (the scan of Jan 1 2027, finding 28; approved by the owner). Presentations about the same thing show as ONE card on the two pages of presentations, and the choice is inside the window that opens.
   No presentation was removed: each keeps its id, so saved copies, links, lessons, "לאחרונה" and the search of the whole site go on working.
   dg(name, "id label|id label|...")   the first one is what opens. A new presentation about a subject that is here joins its line */
const DGOF={};
const dg=(n,s)=>{const o=s.split('|').map(x=>{const i=x.indexOf(' ');return[x.slice(i+1),+x.slice(0,i)]}).filter(([,i])=>dkBy(i));if(o.length<2)return;const G={n,o};o.forEach(([,i])=>DGOF[i]=G)};
dg('מחכים לתור','50 סיפור חברתי|10 סיפור קצר|107 במגלשה|138 בקופה');
dg('נוסעים בהסעה','56 סיפור חברתי|484 צעד אחר צעד|485 מצבים בדרך');
dg('הולכים לשירותים','58 סיפור חברתי|166 צעד אחר צעד');
dg('ישנים אצל סבתא','328 סיפור חברתי|616 מה עוזר להירדם');
dg('הולכים לקולנוע','341 סיפור חברתי|433 איך מתנהגים');
dg('אוכלים במסעדה','340 סיפור חברתי|432 צעד אחר צעד');
dg('מסתפרים','48 סיפור חברתי|426 צעד אחר צעד');
dg('אצל רופאת השיניים','47 סיפור חברתי|425 צעד אחר צעד');
dg('אצל הרופאה','49 סיפור חברתי|424 צעד אחר צעד');
dg('טסים במטוס','342 סיפור חברתי|607 צעד אחר צעד');
dg('יש לנו תינוק חדש','325 סיפור חברתי|573 מה מותר לי?');
dg('נגמר הזמן בטאבלט','59 סיפור חברתי|631 צעד אחר צעד');
dg('מצטרפים למשחק','54 סיפור חברתי|108 צעד אחר צעד');
dg('לא ניצחתי, וזה בסדר','55 סיפור חברתי|110 מנצחים ומפסידים');
dg('כשאני כועס','52 סיפור חברתי|102 צעד אחר צעד');
dg('כשיש רעש חזק','51 סיפור חברתי|489 בכיתה|546 מה עוזר לי');
dg('היום יש שינוי','53 סיפור חברתי|618 בטיול');
dg('שוטפים ידיים','2 עם טיימר|161 צעד אחר צעד|160 קל מאוד');
dg('מצחצחים שיניים','3 עם טיימר|162 בבוקר ובערב');
dg('מה לובשים היום?','168 גשם ושמש|230 חם או קר');
dg('עוזרים בבית','173 שומרים על סדר|581 עוזרים לאמא');
dg('שיחת וידאו עם סבתא','588 ארבעה צעדים|647 איך מדברים');
dg('מציירים מצורות','290 בית ואיש שלג|291 דג וחתול|292 סירה, קטר וחללית|293 גלידה ופרח');
dg('צף או שוקע?','661 ניחושים ראשונים|662 הפתעות');
/* the presentations of a list, one card for each subject. Only those that are in this list are counted, so a topic or a search never leads to something outside it */
const dkCards=l=>{const seen=new Map;return l.filter(d=>{const G=DGOF[d.id];if(!G)return true;if(seen.has(G)){seen.get(G).push(d.id);return false}seen.set(G,[d.id]);return true}).map(d=>{const m=seen.get(DGOF[d.id]);return m?.length>1?{...d,mem:m}:d})};
const dgcard=(d,w)=>{const m=d.mem;if(!m)return dcard(d,w);const G=DGOF[d.id],all=m.every(i=>TALE.is(i)||TL.more.includes(i));return`<li><button class="card mny" data-deck="${d.id}" data-dmem="${m.join(' ')}">${w||dworld(d)}<b>${G.n}</b><small class="sms">${smIc}<span>${m.length} ${all?'סיפורים':'מצגות'}</span></small></button></li>`};
/* the choice inside the window */
const dgRow=id=>{const G=DGOF[id];return G?`<div class="smr" role="group" aria-label="איזו מצגת?"><b>איזו מצגת?</b><span>${G.o.map(([t,i])=>`<button class="wz-o" data-dg="${i}" aria-pressed="${i==id}">${t}</button>`).join('')}</span></div>`:''};
