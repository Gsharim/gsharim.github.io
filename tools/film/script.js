// [scene, he, en, ru, who] who=1: the board's own voice
exports.L=[
['open','בכל כיתה יש ילדים שונים,| וכל אחד לומד אחרת.','Every class is full of different children,| and each one learns in their own way.','В каждом классе дети разные,| и каждый учится по-своему.'],
['open','בגשרים| מכינים לכל ילד בדיוק את מה שמתאים לו.','With Gsharim,| you make exactly what fits each child.','В Гшарим| вы готовите для каждого ребёнка именно то, что ему подходит.'],
['games','מתחילים מרעיון אחד.| למשל,| תפוח.','It starts with one idea.| Let’s say,| an apple.','Всё начинается с одной идеи.| Например,| с яблока.'],
['games','בוחרים אחד משלושים סוגי משחקים,| מוסיפים תמונות,| והמשחק מוכן.','Pick one of thirty kinds of games,| add pictures,| and your game is ready.','Выберите один из тридцати видов игр,| добавьте картинки,| и игра готова.'],
['fit','קשה מדי?| משאירים פחות תשובות,| מגדילים את התמונות,| ומדליקים הקראה.','Too hard?| Show fewer answers,| make the pictures bigger,| and turn on the voice.','Слишком сложно?| Оставьте меньше ответов,| увеличьте картинки| и включите озвучку.'],
['boards','ומי שעוד לא מדבר,| יכול לבקש עם לוח תקשורת.','And a child who doesn’t speak yet| can ask with a communication board.','А ребёнок, который ещё не говорит,| может попросить с помощью доски общения.'],
['boards','אני רוצה תפוח.','I want an apple.','Я хочу яблоко.',1],
['decks','רוצים ללמד את כל הכיתה?| בונים מצגת שכולם משתתפים בה.','Teaching the whole class?| Build a presentation that everyone takes part in.','Учите весь класс?| Сделайте презентацию, в которой участвуют все.'],
['decks','גוררים,| מסובבים גלגל,| ומגלים של מי התור.','Drag,| spin the wheel,| and see whose turn it is.','Перетаскивайте,| крутите колесо| и узнавайте, чья очередь.'],
['lessons','אין זמן?| בוחרים נושא,| ומקבלים שיעור שלם,| שאפשר לשנות בו הכול.','Short on time?| Choose a topic| and get a whole lesson,| where you can change everything.','Нет времени?| Выберите тему| и получите целый урок,| в котором можно изменить всё.'],
['remote','בכיתה,| הטלפון הופך לשלט.| נוגעים בו,| והמסך הגדול מגיב.','In class,| your phone becomes the remote.| Touch it,| and the big screen responds.','В классе| телефон становится пультом.| Касаетесь его,| и большой экран отвечает.'],
['timer','הטיימר מראה כמה זמן נשאר,| גם למי שעוד לא קורא שעון.','The timer shows how much time is left,| even to a child who can’t read a clock yet.','Таймер показывает, сколько времени осталось,| даже тем, кто ещё не знает часов.'],
['share','ובקהילה מוצאים רעיונות של מורים אחרים,| ושומרים אותם בלחיצה אחת.','And in the community you’ll find ideas from other teachers,| and save them with one tap.','А в сообществе вы найдёте идеи других учителей| и сохраните их одним нажатием.'],
['end','רעיון אחד,| והיום כולו מוכן.','One idea,| and the whole day is ready.','Одна идея,| и весь день готов.'],
['end','אז מה מכינים היום?','So, what shall we make today?','Итак, что приготовим сегодня?']];
exports.say=(l,t)=>(t=t.replace(/\|/g,''),l=='en'?t.replace('Gsharim','Gesharim').replace(/’/g,"'"):l=='ru'?t.replace('Гшарим','Гешарим'):t);
