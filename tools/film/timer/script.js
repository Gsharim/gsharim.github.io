// [scene, he, en, ru, who]. "|" = where a new thing happens on the screen
exports.L=[
['girl','הילדה הזאת אוהבת לצייר.| אבל קשה לה לעצור באמצע.| בואו נראה לה כמה זמן נשאר.','This girl loves to draw.| But it’s hard for her to stop in the middle.| Let’s show her how much time is left.','Эта девочка любит рисовать.| Но ей трудно остановиться.| Давайте покажем ей, сколько времени осталось.'],
['page','זה דף הטיימר.| כאן השעון, שהילדים רואים.| וכאן הכפתורים שלכם.| יש שלוש דרכים לבחור זמן.','This is the timer page.| Here’s the clock the children see.| And here are your buttons.| There are three ways to set the time.','Это страница таймера.| Вот часы, которые видят дети.| А вот ваши кнопки.| Выбрать время можно тремя способами.'],
['w1','הראשונה, זמן מוכן.| לוחצים פעם אחת, וזהו.','The first one, a ready time.| One press, and that’s it.','Первый способ, готовое время.| Одно нажатие, и всё.'],
['w2','השנייה, פלוס ומינוס.| מוסיפים דקה,| או עשר שניות.','The second, plus and minus.| Add a minute,| or ten seconds.','Второй способ, плюс и минус.| Добавляем минуту| или десять секунд.'],
['w3','והשלישית, פשוט להקליד.| לוחצים על המספרים, וכותבים.','And the third, just type it.| Press the numbers, and write.','А третий способ, просто напечатать.| Нажимаем на цифры и пишем.'],
['fit','ארבע דקות ועשרים?| לכל ילד, הזמן שמתאים לו.','Four minutes and twenty seconds?| Every child gets the time that fits.','Четыре минуты двадцать?| Каждому ребёнку своё время.'],
['opts','לפני שמתחילים,| אפשר לכבות את הצליל,| או לפתוח את השעון על כל המסך.','Before you start,| you can turn the sound off,| or open the clock on the whole screen.','Перед началом| можно выключить звук| или открыть часы на весь экран.'],
['start','לוחצים להתחיל.| והעיגול הכחול מתרוקן, לאט לאט.','Press Start.| And the blue ring empties, little by little.','Нажимаем начать.| И синее кольцо понемногу пустеет.'],
['see','היא לא צריכה לקרוא שעון.| היא רואה כמה נשאר.','She doesn’t need to read a clock.| She can see how much is left.','Ей не нужно понимать часы.| Она видит, сколько осталось.'],
['pause','צריך הפסקה קטנה?| לוחצים עצירה,| ואחר כך להמשיך.','Need a little break?| Press Pause,| and then Continue.','Нужен перерыв?| Нажимаем паузу,| а потом продолжить.'],
['more','היא עוד לא סיימה?| מוסיפים עוד דקה.','She isn’t finished yet?| Add another minute.','Она ещё не закончила?| Добавляем минуту.'],
['endd','אפשר להתחיל מחדש,| או לסיים מוקדם.| לחצתם בטעות? פשוט מחזירים.','You can start over,| or end early.| Pressed it by mistake? Just bring it back.','Можно начать сначала| или закончить раньше.| Нажали случайно? Просто верните назад.'],
['away','ואם עוברים לדף אחר,| השעון ממשיך, כאן למעלה.| וכשהזמן נגמר, הוא קופץ.','And if you go to another page,| the clock keeps going, up here.| And when the time is up, it pops out.','А если перейти на другую страницу,| часы идут дальше, вот здесь, наверху.| Когда время выйдет, они появятся сами.'],
['last','עשר שניות אחרונות.| העיגול כתום, והשעון מתקתק.','The last ten seconds.| The ring turns orange, and the clock ticks.','Последние десять секунд.| Кольцо оранжевое, и часы тикают.'],
['ring','הזמן נגמר!| ועכשיו היא מסיימת.','Time’s up!| And now, she finishes.','Время вышло!| И теперь она заканчивает.'],
['stop','הצלצול נעצר בלחיצה.| ואפשר להתחיל עוד פעם.','One press stops the ringing.| And you can start again.','Звонок выключается одним нажатием.| И можно начать ещё раз.'],
['use','קוראים עד הצלצול.| זזים עד הצלצול.| מחכים עד הצלצול.','Read until it rings.| Move until it rings.| Wait until it rings.','Читаем до звонка.| Двигаемся до звонка.| Ждём до звонка.'],
['end','זמן מוכן,| פלוס ומינוס,| או להקליד.| כמה זמן צריך?','A ready time,| plus and minus,| or just type it.| How much time do you need?','Готовое время,| плюс и минус| или просто напечатать.| Сколько времени нужно?']];
exports.say=(l,t)=>(t=t.replace(/\|/g,''),l=='en'?t.replace(/’/g,"'"):l=='ru'?t:t.replace(/סיימה/g,'סִיְּמָה').replace(/נעצר /g,'נֶעֱצָר ').replace(/כתום/g,'כָּתֹם').replace(/מתקתק/g,'מְתַקְתֵּק'));
