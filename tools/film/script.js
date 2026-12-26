// [scene, he, en, ru, who] who=1: the board's own voice
exports.L=[
['kids','בכיתה אחת| יש ילדה שכבר קוראת,| ילד שעוד לא מדבר,| וילד שאוהב לזוז.','In one class| there’s a girl who already reads,| a boy who doesn’t speak yet,| and a boy who loves to move.','В одном классе| есть девочка, которая уже читает,| мальчик, который ещё не говорит,| и мальчик, который любит двигаться.'],
['night','ולכל אחד צריך להכין משהו אחר.| עד מחר בבוקר.','And each of them needs something different.| By tomorrow morning.','И каждому нужно приготовить что-то своё.| К завтрашнему утру.'],
['wake','בשביל זה,| יש גשרים.','That’s why| there’s Gsharim.','Для этого| есть Гшарим.'],
['five','חמישה אזורים,| במקום אחד.','Five areas,| in one place.','Пять разделов| в одном месте.'],
['games','משחקים.| בוחרים סוג,| מוסיפים תמונות,| ומשחקים.','Games.| Pick a type,| add pictures,| and play.','Игры.| Выбираете вид,| добавляете картинки| и играете.'],
['wall','שלושים סוגים שונים.','Thirty different types.','Тридцать разных видов.'],
['fit','ובכל משחק משנים הכול:| את התמונות,| איך משחקים,| איך זה נראה,| ומה שומעים.','And in every game you can change it all:| the pictures,| how it’s played,| how it looks,| and what you hear.','И в каждой игре можно изменить всё:| картинки,| правила,| внешний вид| и звук.'],
['board','לוחות תקשורת.| נוגעים בתמונה,| והלוח אומר אותה בקול.','Communication boards.| Touch a picture,| and the board says it out loud.','Доски общения.| Касаетесь картинки,| и доска произносит её вслух.'],
['board','מים.','Water.','Вода.',1],
['decks','מצגות,| שכל הכיתה משתתפת בהן.','Presentations| the whole class takes part in.','Презентации,| в которых участвует весь класс.'],
['weather','מה מזג האוויר היום?| נוגעים,| והכול משתנה.','What’s the weather today?| One touch,| and everything changes.','Какая сегодня погода?| Одно касание,| и всё меняется.'],
['look','וכל שקופית| נראית בדיוק כמו שרוצים.','And every slide| looks exactly the way you want.','И каждый слайд| выглядит именно так, как вы хотите.'],
['timer','טיימר.| ממשיכים עד הצלצול,| ורק אז מסיימים.','A timer.| Keep going until it rings,| and only then stop.','Таймер.| Продолжаем до звонка,| и только тогда заканчиваем.'],
['share','ובקהילה,| מה שמורה אחת הכינה,| כל המורים יכולים לקבל.','And in the community,| what one teacher makes,| every teacher can use.','А в сообществе| то, что сделал один учитель,| могут взять все.'],
['lesson','רוצים שיעור שלם?| עונים על כמה שאלות,| והוא מוכן.','Want a whole lesson?| Answer a few questions,| and it’s ready.','Нужен целый урок?| Ответьте на несколько вопросов,| и он готов.'],
['morning','ובבוקר,| לכל ילד יש משהו| שמתאים בדיוק לו.','And in the morning,| every child has something| that fits just right.','А утром| у каждого ребёнка есть то,| что подходит именно ему.'],
['end','גשרים.| מתחילים?','Gsharim.| Shall we begin?','Гшарим.| Начнём?']];
exports.say=(l,t)=>(t=t.replace(/\|/g,''),l=='en'?t.replace('Gsharim','Gesharim').replace(/’/g,"'"):l=='ru'?t.replace('Гшарим','Гешарим'):t);
