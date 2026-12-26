// [scene, he, en, ru, who] who=1: another voice. "|" = where a new thing happens on the screen
exports.L=[
['two','המורה הזאת מחפשת משחק למחר.| ומורה אחרת כבר בנתה בדיוק כזה.| בקהילה, הן נפגשות.','This teacher needs a game for tomorrow.| Another teacher has already made one.| In the community, they meet.','Этой учительнице нужна игра на завтра.| А другая учительница такую уже сделала.| В сообществе они встречаются.'],
['page','זה דף הקהילה.| ויש בו שני כיוונים.','This is the community page.| It works in two directions.','Это страница сообщества.| Она работает в две стороны.'],
['w1','לקחת לכיתה| מה שהכינו מורים אחרים.','Take into your class| what other teachers have made.','Взять в свой класс| то, что подготовили другие учителя.'],
['w2','ולשתף| משהו שאתם בניתם.','And share| something you have built.','И поделиться| тем, что сделали вы.'],
['tabs','נתחיל בלקחת.| בוחרים סוג, משחקים,| לוחות,| מצגות,| או קבצים.','Let’s start with taking.| Choose a type: games,| boards,| presentations,| or files.','Начнём с того, как взять.| Выберите вид: игры,| доски,| презентации| или файлы.'],
['find','מחפשים מילה, או שם של מורה,| ואפשר לסנן גם לפי נושא.','Search for a word, or a teacher’s name,| and you can also filter by topic.','Ищите по слову или по имени учителя,| а ещё можно выбрать тему.'],
['open','לוחצים, ורואים הכול.| מי הכין,| ולמי זה מתאים.','Press, and you see it all.| Who made it,| and who it’s good for.','Нажимаете, и всё видно.| Кто это сделал| и кому подойдёт.'],
['try','אפשר לנסות מיד,| עוד לפני ששומרים.','You can try it right away,| before you save anything.','Можно сразу попробовать,| ещё до сохранения.'],
['take','מתאים? שומרים אצלכם,| והוא מחכה במשחקים שלי.','Does it fit? Save it,| and it’s waiting in My games.','Подходит? Сохраняйте,| и игра ждёт вас в моих играх.'],
['own','עכשיו זה עותק שלכם.| משנים בו כל דבר,| והמקור של המורה לא משתנה.','Now it’s your own copy.| Change anything in it,| and the teacher’s original stays the same.','Теперь это ваша копия.| Меняйте в ней что угодно,| а оригинал останется прежним.'],
['play','ומחר, הכיתה כבר משחקת.','And tomorrow, the class is already playing.','А завтра класс уже играет.'],
['share','ועכשיו הכיוון השני, לשתף.| שלושה צעדים קצרים.','And now the other direction, sharing.| Three short steps.','А теперь в другую сторону, делимся.| Три коротких шага.'],
['s1','צעד ראשון, מה משתפים.','Step one, what to share.','Первый шаг, чем делимся.'],
['s2','צעד שני, בוחרים איזה.','Step two, choose which one.','Второй шаг, выбираем, что именно.'],
['s3','צעד שלישי, הפרטים.| שם,| נושא,| ומה כדאי לדעת.','Step three, the details.| A name,| a topic,| and what’s good to know.','Третий шаг, подробности.| Название,| тема| и что полезно знать.'],
['priv','התמונות שלכם נשארות אצלכם,| אלא אם תבחרו לצרף אותן.| ומאשרים, שאין כאן שם או תמונה של תלמיד.','Your own pictures stay with you,| unless you choose to add them.| And you confirm there’s no student’s name or photo here.','Ваши фотографии остаются у вас,| если вы сами их не добавите.| И подтверждаете, что здесь нет имени или фото ученика.'],
['done','לוחצים לשתף עם כולם,| וזה בקהילה.','Press Share with everyone,| and it’s in the community.','Нажимаете поделиться со всеми,| и это уже в сообществе.'],
['mine','מה ששיתפתם מופיע כאן, למעלה.| בשלוש הנקודות| משנים פרטים,| או מפסיקים לשתף.','What you’ve shared shows up here, at the top.| With the three dots| you change the details,| or stop sharing.','То, чем вы поделились, видно здесь, наверху.| Под тремя точками| можно изменить подробности| или больше не делиться.'],
['flag','ואם משהו לא נראה לכם מתאים,| מספרים לנו מכאן.','And if something doesn’t seem right,| tell us from here.','А если что-то кажется неподходящим,| сообщите нам отсюда.'],
['end','משחק אחד שבניתם| יכול להגיע לעוד הרבה כיתות.| מה תשתפו ראשון?','One game you’ve made| can reach many more classrooms.| What will you share first?','Одна ваша игра| может попасть ещё во много классов.| Чем поделитесь первым?']];
exports.say=(l,t)=>(t=t.replace(/\|/g,''),l=='en'?t.replace(/’/g,"'"):l=='he'?t.replace(/תשתפו/,'תְּשַתְּפוּ'):t);
