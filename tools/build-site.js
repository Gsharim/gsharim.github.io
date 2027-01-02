#!/usr/bin/env node
/* Builds the new site from its sources in staging/app/:
     app.js, app.css     every source file one after another, in the order below
     h/base.js, base.css what the home page's frame shares with the site
     fonts.css           the fonts for the timer, the policies and the earlier presentations. The same fonts go into <style id="gfonts"> of core.html and h/m/play.html
     info-data           the words of the information pages, taken from legal/index.html, so that they are written in one place only
     index.html          app/index.src.html with the loading screen (boot.js) inside, and a version after each file name so that no old copy is used
   Usage: node tools/build-site.js        (no packages needed). The built files are committed: GitHub Pages only serves files */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const S = path.join(__dirname, '..', 'staging'), A = path.join(S, 'app');
const CSS = 'page shell timer community wizard gamedit deckwiz deckedit crop tale pickers hint voice lesson pupils prefs more remote ax states sizes boardfind touch moments howfilm studio maker rows kidfill sayfix picwait ontop doedit foot'.split(' ');
const JS = 'tongue emoji own again a11y touch guard glide crop road road-decks lang lang-decks safe safe-decks sets feel feel-decks buy buy-decks care care-decks num num-decks when when-decks zoo zoo-decks hue hue-decks cook cook-decks fest fest-decks town town-decks body body-decks school school-decks mind mind-decks sense sense-decks home home-decks trip trip-decks net net-decks sci sci-decks joy tales data quick names picwait rows topicons worlds templates-data feel-tpl buy-tpl care-tpl num-tpl when-tpl zoo-tpl hue-tpl cook-tpl fest-tpl town-tpl body-tpl school-tpl mind-tpl sense-tpl home-tpl trip-tpl net-tpl sci-tpl joy-tpl same templates-worlds templates boards-data boards-worlds moments-data moments boards voice emoji-data picfind boardfind paste newboard slides-data samedeck slides areas ax-art timer community last wizard-data pic-list feel-pics buy-pics care-pics num-pics when-pics zoo-pics hue-pics cook-pics fest-pics town-pics body-pics school-pics mind-pics sense-pics home-pics trip-pics net-pics sci-pics pickers hint studio kidfill sayfix gamedit wizard deck-data tale doing doedit deckedit deckwiz maker-card maker lesson-data lesson-topics lesson-mix feel-lessons buy-lessons care-lessons num-lessons when-lessons zoo-lessons hue-lessons cook-lessons fest-lessons town-lessons body-lessons school-lessons mind-lessons sense-lessons home-lessons trip-lessons net-lessons sci-lessons lesson who pupils info-data prefs more deckmore boardkeys remote states ontop shell live howfilm page'.split(' ');
const legal = () => {
  const s = fs.readFileSync(path.join(S, 'legal/index.html'), 'utf8'), sec = k => s.match(new RegExp('<section class="lcard" id="p-' + k + '">([\\s\\S]*?)</section>'))[1];
  const clean = h => h.replace(/<a href="#([a-z]+)(-[a-z]+)?">/g, '<a href="#info" data-if="$1">').replace(/<a href="(https:|\.\.\/vendor)/g, '<a target="_blank" rel="noopener" href="$1').replace(/\s*\n\s*/g, '').trim();
  const pages = [['privacy', 'פרטיות'], ['terms', 'תנאי שימוש'], ['parents', 'להורים'], ['access', 'נגישות'], ['credits', 'קרדיטים']].map(([k, n]) => {
    let h = clean(sec(k)); const t = h.match(/<h1>(.*?)<\/h1>/)[1]; h = h.replace(/<h1>.*?<\/h1>/, '');
    const w = h.match(/^<p class="when">(.*?)<\/p>/); if (w) h = h.slice(w[0].length);
    const q = h.match(/<div class="short"><b>(.*?)<\/b><ul>(.*?)<\/ul><\/div>/), short = q ? [...q[2].matchAll(/<li>(.*?)<\/li>/g)].map(x => x[1]) : []; if (q) h = h.replace(q[0], () => '');
    const f = h.match(/<div class="formbox">(.*)<\/div>(?=<p class="noprint)/); if (f) h = h.slice(0, f.index);
    const p = h.split(/<h2>(.*?)<\/h2>/), secs = []; for (let i = 1; i < p.length; i += 2) secs.push([p[i], p[i + 1]]);
    return { k, n, t, when: w ? w[1] : '', st: q ? q[1] : '', short, intro: p[0], secs, form: f ? f[1] : '' };
  }), c = clean(sec('contact')), at = c.lastIndexOf('<a href="tel'), direct = c.slice(c.lastIndexOf('<p', at), c.indexOf('</p>', at) + 4);
  if (at < 0 || pages.some(p => !p.secs.length && !p.form)) throw new Error('legal/index.html changed its shape: see legal() in tools/build-site.js');
  return 'const INFO=' + JSON.stringify(pages) + ',INFOC=' + JSON.stringify(direct) + ';\n';
};
/* the pages do not need the long lists of m/again-pool.js, only which ready games have more to show */
const again = () => { const w = {}; for (const f of ['again.js', 'again-pool.js']) new Function('window', fs.readFileSync(path.join(S, 'm', f), 'utf8').replace(/\bAGAIN\b/g, 'window.AGAIN').replace(/window\.window/g, 'window'))(w); return 'AGAIN.ids=' + JSON.stringify(' ' + Object.keys(w.AGAIN.P).map(k => 'b-' + k).join(' ') + ' ') + ';\n'; };
/* the words of the whole site (app/tongue.js): app/ui-words.json, and the words of the boards (m/tr.json) that it does not have, become one file for each language.
   The screen shows Arabic without its vowel marks and Russian without its stress marks */
const uiw = () => { const own = JSON.parse(fs.readFileSync(path.join(A, 'ui-words.json'), 'utf8')), tr = JSON.parse(fs.readFileSync(path.join(S, 'm/tr.json'), 'utf8')), bare = s => s.replace(/[\u0301\u064c-\u0652\u0670]/g, '').replace(/(\u064b\u0627|\u0627\u064b)|\u064b/g, (m, k) => k || ''), all = {};
  for (const [k, v] of Object.entries(tr)) if (/[\u05d0-\u05ea]/.test(k)) all[k] = v.map(bare); Object.assign(all, own);
  return ['en', 'ru', 'ar'].map((l, i) => [l, JSON.stringify(Object.fromEntries(Object.entries(all).map(([k, v]) => [k, v[i]])))]); };
const UI = uiw(), UIV = crypto.createHash('sha1').update(UI.join('')).digest('hex').slice(0, 8);
/* other ways to say each word, for the search of pictures (app/picfind.js). Loaded after the page, so its version goes into the address */
const MEANS = crypto.createHash('sha1').update(fs.readFileSync(path.join(S, 'm/means.txt'))).digest('hex').slice(0, 8);
const read = f => f == 'picfind.js' ? fs.readFileSync(path.join(A, f), 'utf8').trimEnd().replace('means.txt?v=MV', 'means.txt?v=' + MEANS) + '\n' : f == 'tongue.js' ? fs.readFileSync(path.join(A, f), 'utf8').trimEnd().replace("v:'V'", "v:'" + UIV + "'") + '\n' : f == 'info-data.js' ? legal() : /^((road|lang|safe|feel|buy|care|num|when|zoo|hue|cook|fest|town|body|school|mind|sense|home|trip|net|sci)(-decks)?|joy|doing|tales|sets|own|again|emoji)\.js$/.test(f) ? fs.readFileSync(path.join(S, 'm', f), 'utf8').trimEnd() + '\n' + (f == 'again.js' ? again() : '') /* also read by the engine and the player */ : fs.readFileSync(path.join(A, f), 'utf8').trimEnd() + '\n';
/* The fonts travel inside the files that use them, so a page never shows without them, and no other site is asked for them.
   ArialHe is Arial without its extra heavy face: on Windows a title of 800 or 900 in plain Arial gets Arial Black, which has no Hebrew, and the letters turn into Times. So write "ArialHe,Arial" and never Arial alone */
const HE = 'U+0307-0308,U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F', LA = 'U+0000-00FF,U+2000-206F';
const face = (n, f, w, r, at) => `@font-face{font-family:${n};src:url(${at ? at + f : 'data:font/woff2;base64,' + fs.readFileSync(path.join(S, 'h', f)).toString('base64')}) format('woff2');font-weight:${w};${at ? 'font-display:swap;' : ''}unicode-range:${r}}\n`;
const ARIAL = "@font-face{font-family:ArialHe;src:local('Arial'),local('ArialMT');font-weight:100 500}\n@font-face{font-family:ArialHe;src:local('Arial Bold'),local('Arial-BoldMT');font-weight:600 900}\n";
const both = (n, f, w, at) => face(n, f + '-la.woff2', w, LA, at) + face(n, f + '-he.woff2', w, HE, at);
/* Arabic letters. Heebo has none, so Rubik lends its own. Only who sees Arabic loads the file, and it is not inside the pages */
const AR = 'U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFC', CY = 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116', arab = at => face('Heebo', 'rubik-ar.woff2', '100 900', AR, at) + face('Heebo', 'rubik-cy.woff2', '100 900', CY, at) /* and Russian ones */;
const HEEBO = ARIAL + both('Heebo', 'heebo', '100 900'), RUBIK = ARIAL + both('Rubik', 'rubik', '300 900');
const PLAYF = RUBIK + face("'Noto Sans Hebrew'", 'noto-he.woff2', '100 900', HE) + face("'Varela Round'", 'varela-he.woff2', 400, HE) + face("'Secular One'", 'secular-he.woff2', 400, HE);
/* the fonts a teacher can choose for a game, for the buttons that show them */
const CHOICE = both('Rubik', 'rubik', '300 900', 'h/') + face("'Noto Sans Hebrew'", 'noto-he.woff2', '100 900', HE, 'h/') + face("'Varela Round'", 'varela-he.woff2', 400, HE, 'h/') + face("'Secular One'", 'secular-he.woff2', 400, HE, 'h/')
  + both("'Amatic SC'", 'amatic', 700, 'h/') + both("'Frank Ruhl Libre'", 'frank', '400 900', 'h/') + both("'Playpen Sans Hebrew'", 'playpen', '400 800', 'h/');
const used = new Set([...CSS.map(x => x + '.css'), ...JS.map(x => x + '.js'), 'boot.js', 'index.src.html', 'ui-words.json']);
for (const f of fs.readdirSync(A)) if (!used.has(f)) { console.error('not in the order list of tools/build-site.js: app/' + f); process.exitCode = 1; }
const note = f => '/* GENERATED by tools/build-site.js from ' + f + '. Do not edit */\n';
/* the look of the film's player (h/film.css) is needed in the pages too. What is only for the home page (.first .hello, .first .film) stays there */
const film = fs.readFileSync(path.join(S, 'h/film.css'), 'utf8').split('/* home page only */')[0].trimEnd() + '\n';
const css = note('staging/app/*.css, h/film.css') + HEEBO + arab('h/') + CHOICE + film + CSS.map(x => read(x + '.css')).join(''), js = note('staging/app/*.js') + JS.map(x => '/* ' + x + ' */\n' + read(x + '.js')).join('');
new (require('vm').Script)(js, { filename: 'app.js' }); /* a syntax error, or one name given twice, stops here */
const names = {}; for (const x of JS) for (const m of read(x + '.js').matchAll(/^(?:async )?function ([\w$]+)/gm)) { if (names[m[1]]) console.warn('the function ' + m[1] + ' is in both ' + names[m[1]] + '.js and ' + x + '.js'); names[m[1]] = x; }
const put = (f, t) => fs.writeFileSync(path.join(S, f), t);
for (const [l, t] of UI) put('h/ui-' + l + '.json', t);
const v = crypto.createHash('sha1').update(css + js + read('boot.js')).digest('hex').slice(0, 8);
put('app.css', css); put('app.js', js);
put('h/base.css', note('staging/app/ax.css, touch.css') + HEEBO + arab('./') + read('ax.css') + read('touch.css')); put('h/base.js', note('staging/app/tongue.js, m/emoji.js, app/a11y.js, touch.js') + read('tongue.js') + read('emoji.js') + read('a11y.js') + read('touch.js'));
put('fonts.css', note('the fonts in staging/h/') + RUBIK + both("'Varela Round'", 'varela', 400, 'h/') + both("'Amatic SC'", 'amatic', 700, 'h/'));
for (const f of ['core.html', 'h/m/play.html']) {
  const t = fs.readFileSync(path.join(S, f), 'utf8'), n = t.replace(/<style id="gfonts">[^<]*<\/style>/, () => '<style id="gfonts">\n' + PLAYF + '</style>');
  if (!/<style id="gfonts">/.test(t)) throw new Error(f + ': <style id="gfonts"> is missing'); if (n != t) put(f, n);
}
put('index.html', read('index.src.html').replace('/*BOOT*/', () => read('boot.js')).replace(/\?v=V/g, '?v=' + v));
console.log('built', v, Math.round(js.length / 1024) + 'KB js', Math.round(css.length / 1024) + 'KB css');
require('./build-view.js').stale(S).forEach(f => console.log('! ' + f + ' (the phone\'s copy) is out of date: node tools/build-view.js'));
