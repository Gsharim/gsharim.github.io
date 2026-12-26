/* The films that explain the site live in m/film/ and are fetched only when there is a chance they will be watched: when the page has rested, or when the button is approached */
const FILMV='FILM_VERSION',FILMO=(()=>{let job=null;const tag=(n,o)=>new Promise((ok,no)=>{const e=document.createElement(n);Object.assign(e,o);e.onload=ok;e.onerror=()=>{e.remove();no()};document.head.append(e)}),src=f=>'m/film/'+f+'?v='+FILMV;
 const warm=()=>job||(job=(async()=>{await tag('link',{rel:'stylesheet',href:src('film.css')});for(const f of['data.js','art.js','film.js','home.js'])await tag('script',{src:src(f)});new Image().src='m/film/games.webp'})().catch(e=>{job=null;throw e}));
 return{warm,open:(k,act)=>warm().then(()=>FILM.open(k,act))}})();
