/* The site's top menu: בית / תפריט / עדכונים. Shared by index.html, presentations/index.html and timer/index.html.
   To add an area to the site, add one line to AREAS. Everything else follows.
   Plain ES5 on purpose: old iPads load this file as is. */
(function () {
  'use strict';
  /* key, name, one short line, icon, colour, its darker edge, address from the site's root */
  var AREAS = [
    { key: 'games', name: 'משחקים', about: 'יוצרים ומשחקים בכיתה', icon: 'gamepad', c: '#1cb0f6', d: '#1289c3', href: '#games' },
    { key: 'boards', name: 'לוחות תקשורת', about: 'מילים ותמונות כדי לדבר', icon: 'chat', c: '#58cc02', d: '#46a302', href: '#boards' },
    { key: 'slides', name: 'מצגות', about: 'בונים ומציגים לכיתה', icon: 'screen', c: '#ff9600', d: '#d17a00', href: 'presentations/' },
    { key: 'timer', name: 'טיימר', about: 'רואים כמה זמן נשאר', icon: 'clock', c: '#f2636a', d: '#c23a41', href: 'timer/' },
    { key: 'community', name: 'קהילת המורים', about: 'רעיונות ממורות אחרות', icon: 'people', c: '#a560e8', d: '#8443c4', href: '#community' },
    { key: 'admin', name: 'ניהול', about: 'בקשות ודיווחים', icon: 'flag', c: '#6b8392', d: '#526674', href: '#admin', only: true } /* only: shown when the page allows it */
  ];
  /* the small line under the areas: pages of legal/index.html */
  var LEGAL = [['privacy', 'פרטיות'], ['terms', 'תנאי שימוש'], ['access', 'נגישות'], ['credits', 'קרדיטים']];
  var ICONS = {
    home: '<path F d="M4 10.5 12 4l8 6.5V19a2 2 0 0 1-2 2h-3.5v-6h-5v6H6a2 2 0 0 1-2-2Z"/>',
    menu: '<g class="sm-l1"><path d="M4 12h16"/></g><path class="sm-l2" d="M4 12h16"/><g class="sm-l3"><path d="M4 12h16"/></g>',
    bell: '<path F d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15Z"/><path F d="M9.5 20.5a2.5 2.5 0 0 0 5 0Z"/>',
    gamepad: '<path F d="M7.5 6h9a5.5 5.5 0 0 1 5.4 6.5l-.8 4.3a2.5 2.5 0 0 1-4.3 1.2l-2.3-2.5h-5L7.2 18a2.5 2.5 0 0 1-4.3-1.2l-.8-4.3A5.5 5.5 0 0 1 7.5 6Z"/><path d="M8 9.5v4M6 11.5h4"/><circle cx="15.5" cy="10.3" r="1.1" fill="currentColor" stroke="none"/><circle cx="17.7" cy="12.7" r="1.1" fill="currentColor" stroke="none"/>',
    chat: '<path F d="M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-5 3.5V18a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z"/><path d="M8 9h8M8 13h5"/>',
    screen: '<path F d="M3.5 5.5h17a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1Z"/><path d="M9 21h6M12 17.5V21"/><path d="M10.3 9.2v4.6l4-2.3Z" fill="currentColor"/>',
    clock: '<circle F cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2" stroke="#fff"/><path d="m3 6 3-2.5M21 6l-3-2.5M7 20l-1.5 1.5M17 20l1.5 1.5"/>',
    people: '<circle F cx="9" cy="8" r="3.5"/><path F d="M3 20v-.5a6 6 0 0 1 12 0v.5Z"/><circle F cx="17" cy="9" r="2.5"/><path F d="M17 14a4.5 4.5 0 0 1 4.5 4.5V20H17.5v-.5c0-2-.6-3.8-1.8-5.2A4.4 4.4 0 0 1 17 14Z"/>',
    flag: '<path d="M5 3v18"/><path F d="M5 4h12l-2.5 4.5L17 13H5Z"/>'
  };
  function icon(k, filled) {
    return '<svg' + (filled ? ' class="site-icon-filled"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      ICONS[k].replace(/ F /g, filled ? ' fill="currentColor" ' : ' ') + '</svg>';
  }

  var CSS = [
    /* marked text, on every page that loads this file: a soft marker pen instead of the browser's blue */
    '::selection{background:#ffe08a;color:#22313b;text-shadow:none}',
    /* titles, buttons and cards cannot be marked. Only what people type or copy: fields, links, names and mails in the admin page */
    'html body,html body .ami,html body .scard b,html body .student-workspace-heading h3{-webkit-user-select:none;user-select:none}',
    'html body input,html body textarea,html body [contenteditable],html body [contenteditable] *,html body code,html body pre,html body .selectable,html body .selectable *,html body #adm small{-webkit-user-select:text;user-select:text}',
    /* names next to the icons in a top bar; the bottom bar (phones, tablets) is icons only, names stay for screen readers */
    'html body .site-nav.sm-nav .site-nav-label{position:static!important;display:inline!important;width:auto!important;height:auto!important;min-height:0!important;margin:0!important;overflow:visible!important;clip:auto!important;white-space:nowrap!important}',
    '@media(min-width:1001px){html body #site-nav.sm-nav .site-nav-label{font-size:14px}html body .site-nav.sm-nav{gap:8px}}',
    '@media(max-width:1000px){html body #site-nav.sm-nav .site-nav-label{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important}html body #site-nav.sm-nav a{justify-content:center!important}html body #site-nav.sm-nav svg{width:28px!important;height:28px!important}}',
    '.sm-nav [data-site=menu]{cursor:pointer;-webkit-user-select:none;user-select:none}',
    /* two even steps: the lines meet in the middle, then open into an X (and back the same way) */
    '.sm-nav .sm-l1{transform:translateY(-5px)}.sm-nav .sm-l3{transform:translateY(5px)}',
    '.sm-nav .sm-l1,.sm-nav .sm-l3{transition:transform .13s ease-out .13s}.sm-nav .sm-l2{transition:opacity .01s linear .13s}',
    '.sm-nav .sm-l1 path,.sm-nav .sm-l3 path{transform-origin:12px 12px;transition:transform .15s ease-in}',
    '.sm-nav .sm-open .sm-l1,.sm-nav .sm-open .sm-l3{transform:translateY(0);transition:transform .12s ease-in}',
    '.sm-nav .sm-open .sm-l2{opacity:0;transition-delay:.12s}',
    '.sm-nav .sm-open .sm-l1 path{transform:rotate(45deg)}.sm-nav .sm-open .sm-l3 path{transform:rotate(-45deg)}',
    '.sm-nav .sm-open .sm-l1 path,.sm-nav .sm-open .sm-l3 path{transition:transform .2s cubic-bezier(.2,.8,.3,1) .11s}',
    /* only the lines move: no pop or lift of the whole icon at the same time */
    'html body .sm-nav [data-site=menu] .site-nav-icon,html body .sm-nav [data-site=menu] .site-nav-icon svg{animation:none!important;transform:none!important}',
    '.sm-nav [data-site=menu].sm-open:not(.on){color:#146c96}',
    'html body .site-nav.sm-nav .nbadge{inset-inline-end:auto}html body .shead .sm-nav .nbadge{display:none}',
    /* the header stays bright above the dimmed page, so the same button also closes */
    'html.sm-on header.top,html.sm-on .shead{z-index:131!important}',
    'html.sm-on :is(.site-feedback,.fb-tip,#qwfab,#qwsheet){visibility:hidden}',
    '.sm-back{position:fixed;top:0;right:0;bottom:0;left:0;z-index:130;background:rgba(18,40,54,.38);animation:sm-fade .2s ease;touch-action:none}',
    '.sm-panel{position:absolute;box-sizing:border-box;width:580px;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;direction:rtl;background:#fff;border:2px solid #e1e9ee;border-bottom-width:6px;border-radius:28px;padding:16px;box-shadow:0 22px 50px rgba(18,50,70,.24);transform-origin:var(--sm-x,50%) var(--sm-y,0);animation:sm-pop .36s cubic-bezier(.2,1.35,.4,1)}',
    '.sm-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0;padding:0 0 4px}',
    '.sm-tile{position:relative;display:flex;align-items:center;gap:14px;min-width:0;box-sizing:border-box;padding:14px;border:2px solid #e1e9ee;border-radius:22px;box-shadow:0 4px 0 #e1e9ee;background:#fff;color:#22313b;text-decoration:none;text-align:start;-webkit-tap-highlight-color:transparent;transition:transform .16s,box-shadow .16s,border-color .16s,background .16s;animation:sm-tile .38s cubic-bezier(.2,1.4,.4,1) backwards}',
    '.sm-ic{flex:none;display:grid;place-items:center;width:56px;height:56px;border-radius:18px;background:var(--c);box-shadow:0 4px 0 var(--d);color:#fff;transition:transform .25s cubic-bezier(.3,1.6,.5,1)}',
    '.sm-ic svg{width:30px;height:30px}',
    '.sm-tx{min-width:0;flex:1}.sm-tx b{display:block;font-size:18px;font-weight:800;line-height:1.25}.sm-tx small{display:block;margin-top:3px;font-size:14px;line-height:1.35;color:#5f727e}',
    '.sm-tile:focus{outline:none}.sm-tile:focus-visible{outline:3px solid #1686b5;outline-offset:3px}',
    '@media(hover:hover){.sm-tile:hover{transform:translateY(-3px);border-color:var(--c);box-shadow:0 7px 0 #e1e9ee}.sm-tile:hover .sm-ic{transform:rotate(-7deg) scale(1.07)}}',
    '.sm-tile:active{transform:translateY(3px);box-shadow:0 1px 0 #e1e9ee}',
    '.sm-tile.on{border-color:var(--c);box-shadow:0 4px 0 var(--c);background:#f7fbfd}',
    '.sm-n{flex:none;min-width:24px;height:24px;box-sizing:border-box;padding:0 7px;border-radius:12px;background:#e5454c;color:#fff;font-size:13px;font-weight:800;line-height:24px;text-align:center}',
    'html.a11y-contrast .sm-tile,html.a11y-contrast .sm-panel{border-color:#111}html.a11y-contrast .sm-tx small{color:#222}',
    '.sm-legal{display:flex;justify-content:center;flex-wrap:wrap;gap:0 18px;margin-top:10px}.sm-legal a{display:inline-flex;align-items:center;min-height:44px;color:#5b6b75;font-size:14px;text-decoration:none}.sm-legal a:hover{text-decoration:underline}.sm-legal a:focus-visible{outline:3px solid #1686b5;outline-offset:2px;border-radius:8px}',
    '.sm-back.closing{animation:sm-fade .15s ease reverse forwards}.sm-back.closing .sm-panel{animation:sm-out .15s ease forwards}.sm-back.closing .sm-tile{animation:none}',
    '@media(max-width:600px){.sm-panel{padding:12px;border-radius:26px}.sm-grid{gap:10px}.sm-tile{flex-direction:column;justify-content:flex-start;gap:12px;padding:16px 8px 12px;text-align:center}.sm-tx{flex:none;width:100%}.sm-tx b{font-size:17px}.sm-tx small{font-size:13px}.sm-n{position:absolute;top:8px;inset-inline-start:8px}}',
    /* an odd last area takes the whole row, so no tile stands alone */
    '.sm-tile:last-child:nth-child(odd){grid-column:1/-1}@media(max-width:600px){.sm-tile:last-child:nth-child(odd){flex-direction:row;justify-content:center;padding:14px;text-align:start}.sm-tile:last-child:nth-child(odd) .sm-tx{width:auto}}',
    '@keyframes sm-fade{from{opacity:0}}',
    '@keyframes sm-pop{from{opacity:0;transform:scale(.72)}}',
    '@keyframes sm-out{to{opacity:0;transform:scale(.88)}}',
    '@keyframes sm-tile{from{opacity:0;transform:translateY(14px) scale(.9)}}',
    'html.a11y-nomotion :is(.sm-back,.sm-panel,.sm-tile){animation:none!important}html.a11y-nomotion .sm-nav [data-site=menu] :is(g,path){transition:none!important}',
    '@media(prefers-reduced-motion:reduce){.sm-back,.sm-panel,.sm-tile{animation:none!important}.sm-tile,.sm-ic,.sm-nav [data-site=menu] g,.sm-nav [data-site=menu] path{transition:none!important}}'
  ].join('\n');


  /* ---------- the top bar itself: one look on every page ----------
     index.html draws its own bar (header.top) and is the model. Every other page has <header class="shead">, and these rules give it
     the same sizes, places and colours to the pixel. Change them only together, and compare the pages after it. */
  var HEAD = [
    'html body .shead{display:block;flex:none;box-sizing:border-box;height:66px;padding:0;background:#fff;border:0;border-bottom:2px solid #e1e7eb;box-shadow:0 1px 0 #e1e7eb;position:-webkit-sticky;position:sticky;top:0;z-index:40;font-family:Rubik,"Segoe UI",Arial,sans-serif;font-size:16px;line-height:1.5;color:#2f3a40;direction:rtl}',
    'html[data-az-own] body .shead{zoom:var(--az,1)}',
    'html body .shead .swrap{max-width:1440px;height:auto;min-height:64px;margin:0 auto;padding:0 max(16px,calc(4vw / var(--az,1)));box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:18px}',
    'html body .shead .slogo{display:flex;align-items:center;gap:10px;grid-column:1;grid-row:1;justify-self:start;font-size:22px;font-weight:800;line-height:1.5;color:#2f3a40;text-decoration:none}html body .shead .slogo img{display:block;width:40px;height:40px;flex:none}',
    'html body .shead .site-nav{display:flex;align-items:center;justify-content:center;grid-column:2;grid-row:1;justify-self:center;gap:8px;min-width:0;margin:0;visibility:visible}',
    'html body .shead .site-nav a{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;min-width:48px;min-height:44px;box-sizing:border-box;padding:10px 14px;border-radius:12px;color:#66808e;font-size:14px;font-weight:600;line-height:1.5;text-decoration:none;white-space:nowrap;background:none}',
    'html body .shead .site-nav a:hover{background:#f0f6fa}html body .shead .site-nav a.on{background:#e7f4fc;color:#146c96}html body .shead .site-nav a:focus-visible{outline:3px solid #1686b5;outline-offset:2px}',
    'html body .shead .site-nav-icon{position:relative;display:grid;place-items:center;width:auto;height:auto}html body .shead .site-nav svg{width:25px;height:25px}html body .shead .site-nav .site-icon-filled,html body .shead .site-nav a.on .site-nav-icon>svg:not(.site-icon-filled){display:none}html body .shead .site-nav a.on .site-icon-filled{display:block}',
    'html body .shead .site-nav a.has-new .site-nav-icon::after{content:"";position:absolute;top:-4px;inset-inline-start:-4px;width:10px;height:10px;border-radius:50%;background:#ff4b4b;border:2px solid #fff}',
    'html body .shead .tact{display:flex;gap:10px;align-items:center;grid-column:3;grid-row:1;justify-self:end}',
    '.shead .acct{display:flex;align-items:center;gap:8px;max-width:240px;min-height:44px;margin:0;box-sizing:border-box;padding:4px 14px 4px 4px;border:2px solid #e1e7eb;border-radius:99px;background:#fff;color:#2f3a40;font:700 14px/1.5 Rubik,"Segoe UI",Arial,sans-serif;cursor:pointer}.shead .acct.in{padding-inline-end:16px}',
    '.shead .acct .av{display:grid;place-items:center;flex:none;box-sizing:border-box;width:32px;height:32px;border-radius:50%;background:#58cc02;color:#fff;font-weight:800}.shead .acct .av.gw{background:#fff;border:1px solid #e1e7eb}.shead .acct .glogo{width:20px;height:20px}.shead .acct .av.pic{object-fit:cover;padding:0}.shead .acct .avw{position:relative;display:grid;flex:none}',
    '.shead .acct .av.spin{background:none;border:3px solid #e1e7eb;border-top-color:#1cb0f6;animation:sm-spin .8s linear infinite}@keyframes sm-spin{to{transform:rotate(360deg)}}',
    '.shead .acct>span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.shead .acct:focus-visible,.shead .hpill button:focus-visible{outline:3px solid #17739c;outline-offset:2px}',
    '.shead .hpill{display:inline-flex;flex:none;height:48px;box-sizing:border-box;border:2px solid #e1e7eb;border-radius:16px;background:#fff;box-shadow:0 3px 0 #e1e7eb;direction:rtl}',
    '.shead .hpill button{display:inline-flex;align-items:center;justify-content:center;gap:7px;width:auto;min-width:46px;min-height:0;height:100%;margin:0;padding:0 11px;border:0;border-radius:0;background:none;color:#0f6f9c;font:800 15px Rubik,Arial,sans-serif;cursor:pointer;transition:background .15s,color .15s}',
    '.shead .hpill button:first-child{border-start-start-radius:13px;border-end-start-radius:13px}.shead .hpill button:last-child{border-start-end-radius:13px;border-end-end-radius:13px;color:#3f6a80}.shead .hpill button+button{border-inline-start:2px solid #e1e7eb}',
    '.shead .hpill svg{width:25px;height:25px;flex:none}@media(hover:hover){.shead .hpill button:hover{background:#eaf6fd}}.shead .hpill button:active{background:#d9effb}.shead .hpill button.open{background:#1cb0f6;color:#fff}',
    'html.no-qw .shead .hpill [data-qwopen]{display:none}html.no-qw .shead .hpill button:last-child{border:0;border-radius:13px}',
    '@media(max-width:1180px){.shead .hpill b{display:none}}',
    '@media(max-width:1000px){html body .shead .swrap{grid-template-columns:1fr auto}html body .shead .tact{grid-column:2}html body{--site-nav-height:calc(60px + env(safe-area-inset-bottom,0px))}html.has-bar body{padding-bottom:calc(var(--site-nav-height)*var(--sm-z,1))}html[data-az-own].has-bar body{--sm-z:var(--az,1)}',
    'html body .shead .site-nav{position:fixed;inset:auto 0 0;z-index:95;width:calc(100vw / var(--az,1));height:var(--site-nav-height);box-sizing:border-box;justify-content:space-around;gap:0;padding:4px 4px calc(4px + env(safe-area-inset-bottom,0px));background:#fff;border-top:1px solid #dfe8ee;box-shadow:0 -3px 14px rgba(29,62,81,.04)}',
    'html body .shead .site-nav a{flex:1;min-width:0;height:100%;flex-direction:column;gap:3px;padding:6px 2px;font-size:13px}html.mopen body .shead .site-nav{display:none}}',
    '@media(max-width:700px){html body .shead .tact{gap:7px}.shead .hpill button{min-width:44px;padding:0 8px}}@media(max-width:600px){.shead .acct{max-width:150px}}',
    '@media(max-width:480px){html[data-az] body .shead .swrap{gap:8px}html[data-az="150"] body .shead .slogo{font-size:0;gap:0}}',
    '@media(max-width:700px){html:is([data-az="130"],[data-az="150"]) .shead .acct{padding:4px}html:is([data-az="130"],[data-az="150"]) .shead .acct>span:last-child:not(.av){display:none}}',
    'html body .site-nav.sm-nav a{transition:background .18s,color .18s}'
  ].join('\n');

  /* the account menu and the fixed words, on pages with <header class="shead">. index.html has its own */
  var WINS = [
    '#amenu{position:fixed;z-index:120;width:300px;box-sizing:border-box;background:#fff;border:2px solid #e1e7eb;border-radius:18px;box-shadow:0 18px 44px rgba(0,0,0,.16);padding:8px;display:flex;flex-direction:column;gap:2px;animation:popIn .15s;direction:rtl}',
    '#amenu .amh{display:flex;align-items:center;gap:12px;padding:10px 10px 12px;border-bottom:1px solid #e1e7eb;margin-bottom:4px}',
    '#amenu .amh b{display:block;font-size:16px;color:#2f3a40}',
    '#amenu .amh span{display:block;direction:ltr;text-align:right;font-size:13px;color:#66737c}',
    '#amenu .amh>div{min-width:0}#amenu .amh>div span{overflow:hidden;text-overflow:ellipsis}',
    '#amenu .amh .av.gw{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#fff;border:2px solid #e3edf3;flex:none;box-sizing:border-box}',
    '#amenu .amh .av.gw svg{width:26px;height:26px}',
    '#amenu .amh .acm-av{width:46px;height:46px;border-radius:50%;background:#58cc02;color:#fff;display:grid;place-items:center;font-size:20px;font-weight:800;line-height:1;direction:rtl;flex:none;object-fit:cover}',
    '#amenu .ami{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:12px;padding:10px;border-radius:12px;font-weight:700;font-size:15px;width:100%;color:#2f3a40}',
    '#amenu .ami:hover,#amenu .ami:focus-visible{background:#f4f7fa}',
    '#amenu .aoi{width:32px;height:32px;display:grid;place-items:center;flex:none}',
    '#amenu .aoi svg{width:20px;height:20px}',
    '#amenu .amsec{display:flex;flex-direction:column;border-top:1px solid #e3edf3;margin-top:6px;padding-top:6px}',
    '#amenu .amh+.amsec{border-top:0;margin-top:0;padding-top:0}',
    '#amenu .ami.aout{color:#d63b3b;border-top:1px solid #eef1f4;margin-top:4px;padding-top:12px;border-radius:0 0 12px 12px}',
    '#amenu .ami.aout .aoi{width:32px;height:32px;border-radius:50%;background:#fdecec;color:#d63b3b}',
    '#amenu .ami.aout:hover{background:#fff4f4}',
    '#qwsheet{position:fixed;z-index:8900;width:min(380px,calc(100vw / var(--az,1) - 24px));box-sizing:border-box;padding:14px;background:#fff;color:#22313b;border:2px solid #dbe8f1;border-bottom-width:6px;border-radius:24px;box-shadow:0 18px 50px rgba(0,0,0,.25);transform-origin:var(--qx,50%) 0;animation:qwin .3s cubic-bezier(.2,1.3,.4,1) both;direction:rtl;outline:none}',
    '@keyframes qwin{from{opacity:0;transform:scale(.6)}}',
    '#qwsheet.out{animation:qwout .22s ease-in both;pointer-events:none}@keyframes qwout{to{opacity:0;transform:scale(.8)}}',
    '#qwsheet .qws-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}',
    '#qwsheet .qws-h>b{font-size:17px}',
    '#qwsheet .qws-h>span{display:flex;gap:6px}',
    '#qwsheet .qws-h button{display:grid;place-items:center;width:42px;height:42px;border:0;border-radius:14px;background:#eef3f6;color:#4b6677;cursor:pointer}',
    '#qwsheet .qws-h button svg{width:22px;height:22px;stroke-width:2.4}',
    '#qwsheet .qws-h button.off{background:#ffe9e9;color:#d33}',
    '#qwsheet .qws-h button.on{background:#58cc02;color:#fff}',
    '#qwsheet .qws-g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-height:min(300px,42vh);overflow-y:auto;padding:8px;margin:-4px -8px 0;scrollbar-width:none;overscroll-behavior:contain}',
    '#qwsheet .qws-g::-webkit-scrollbar{display:none}',
    '#qwsheet .qwc{position:relative;animation:qwtile .38s cubic-bezier(.2,1.4,.4,1) both}',
    '#qwsheet .qwc:nth-child(1){animation-delay:.06s}#qwsheet .qwc:nth-child(2){animation-delay:.1s}#qwsheet .qwc:nth-child(3){animation-delay:.14s}#qwsheet .qwc:nth-child(4){animation-delay:.18s}#qwsheet .qwc:nth-child(5){animation-delay:.22s}#qwsheet .qwc:nth-child(n+6){animation-delay:.26s}',
    '@keyframes qwtile{0%{opacity:0;transform:scale(.4) translateY(10px)}}',
    '#qwsheet .qwb{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:92px;width:100%;padding:10px 6px;border-radius:20px;border:2px solid #dbe8f1;border-bottom-width:5px;background:#fff;font:800 15px Rubik,Arial,sans-serif;color:#22313b;text-align:center;cursor:pointer;box-sizing:border-box}',
    '#qwsheet .qwb:hover{border-color:#1cb0f6}',
    '#qwsheet .qwb:active,#qwsheet .qwb.said{transform:translateY(2px);border-bottom-width:3px}',
    '#qwsheet .qwb span{font-size:36px;line-height:1}',
    '#qwsheet .qwb b{font-size:15px;line-height:1.15;word-break:break-word}',
    '#qwsheet .qwb .qwimg{max-width:64px;height:48px;object-fit:contain}',
    '#qwsheet .qwx{position:absolute;top:-6px;left:-6px;width:28px;height:28px;border-radius:50%;border:0;background:#e2574c;color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.2)}',
    '#qwsheet .qwx svg{width:14px;height:14px;stroke-width:3}',
    '#qwsheet .qws-add{display:flex;gap:8px;margin-top:12px}',
    '#qwsheet .qws-add input{min-width:0;height:44px;border:2px solid #dbe8f1;border-radius:12px;padding:0 10px;font:inherit;font-size:15px;box-sizing:border-box}',
    '#qwsheet .qws-add #qw-e{width:52px;flex:none;text-align:center;font-size:22px;padding:0}',
    '#qwsheet .qws-add #qw-t{flex:1}',
    '#qwsheet .qws-add .pri{height:44px;padding:0 16px;font:800 15px Rubik,Arial,sans-serif;box-shadow:0 3px 0 #46a302}',
    '#qwsheet .hint{grid-column:1/-1;color:#6b7f8c;font-size:13.5px}',
    'body.presenting #qwsheet{display:none}'
  ].join('\n');

  var back = null, btn = null, opts = null;

  function item(key, name, ic, href, extra) {
    return '<a href="' + href + '" data-site="' + key + '"' + (extra || '') + '><span class="site-nav-icon" aria-hidden="true">' + icon(ic) + icon(ic, true) + '</span><span class="site-nav-label">' + name + '</span>' +
      (key === 'menu' ? '<i class="nbadge" id="admbadge" hidden></i>' : '') + '</a>';
  }
  function plain(e) { return !(e.ctrlKey || e.metaKey || e.shiftKey || e.button); }

  /* o.root: path to the site's root. o.current(): key of the open area.
     o.state(key): {hidden, about, count}. o.go(key): true when the page itself did the navigation. */
  function mount(nav, o) {
    css();
    close(true);
    nav.classList.add('sm-nav');
    nav.innerHTML = item('home', 'בית', 'home', o.root + '#site-home') +
      item('menu', 'תפריט', 'menu', o.root + '#site-home', ' role="button" aria-haspopup="dialog" aria-expanded="false"') +
      item('updates', 'עדכונים', 'bell', o.root + '#updates');
    if (nav.closest('.shead')) document.documentElement.classList.add('has-bar');
    if (get('mk_news') === '1' && nav.closest('.shead')) nav.querySelector('[data-site=updates]').classList.add('has-new');
    var b = nav.querySelector('[data-site=menu]');
    if (inArea(o.current())) b.classList.add('on');
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (back) close(); else open(b, o); });
    b.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); b.click(); } });
    nav.addEventListener('click', function () { close(true); });
  }
  function inArea(key) { return AREAS.some(function (a) { return a.key === key; }); }

  /* pages that do not check the account themselves (presentations, timer) show ניהול when the last sign-in on this device was an admin's.
     It is only a link: the admin page checks the account again, and so does the server */
  function wasAdmin() { try { return localStorage.getItem((!window.STAGING && /^\/staging(\/|$)/.test(location.pathname) ? 'stg:' : '') + 'mk_adm') === '1'; } catch (e) { return false; } }

  function open(b, o) {
    btn = b; opts = o;
    var cur = o.current();
    back = document.createElement('div'); back.className = 'sm-back';
    back.innerHTML = '<div class="sm-panel" role="dialog" aria-modal="true" aria-label="תפריט: כל האזורים באתר"><div class="sm-grid">' + AREAS.map(function (a) {
      var s = o.state && o.state(a.key) || {};
      if (s.hidden || a.only && !(o.state ? s.show : wasAdmin())) return '';
      return '<a class="sm-tile' + (a.key === cur ? ' on" aria-current="page' : '') + '" data-area="' + a.key + '" href="' + o.root + a.href + '" style="--c:' + a.c + ';--d:' + a.d + '"><span class="sm-ic" aria-hidden="true">' + icon(a.icon) + '</span><span class="sm-tx"><b>' + a.name + '</b><small>' + (s.about || a.about) + '</small></span>' +
        (s.count ? '<span class="sm-n">' + s.count + '</span>' : '') + '</a>';
    }).join('') + '</div><nav class="sm-legal" aria-label="מידע על האתר">' + LEGAL.map(function (l) { return '<a href="' + o.root + 'legal/#' + l[0] + '">' + l[1] + '</a>'; }).join('') + '</nav></div>';
    document.body.appendChild(back);
    document.documentElement.classList.add('sm-on');
    b.classList.add('sm-open'); b.setAttribute('aria-expanded', 'true');
    tiles().forEach(function (t, i) { t.style.animationDelay = (0.05 + i * 0.045) + 's'; });
    place();
    back.addEventListener('click', onClick);
    back.addEventListener('wheel', function (e) { if (e.target === back) e.preventDefault(); }, { passive: false });
    (back.querySelector('.sm-tile.on') || tiles()[0]).focus({ preventScroll: true });
  }
  function tiles() { return Array.prototype.slice.call(back.querySelectorAll('.sm-tile')); }

  /* opens next to the button: under a top bar, above a bottom bar */
  function place() {
    var p = back.querySelector('.sm-panel'), z = back.getBoundingClientRect().width / back.offsetWidth || 1;
    var W = back.offsetWidth, H = back.offsetHeight, r = btn.getBoundingClientRect(), bar = (btn.closest('.sm-nav')).getBoundingClientRect();
    var head = btn.closest('header').getBoundingClientRect(), up = r.top > window.innerHeight / 2;
    var w = Math.min(580, W - 24), mid = (r.left + r.width / 2) / z, left = Math.max(12, Math.min(W - w - 12, mid - w / 2));
    var edge = up ? H - bar.top / z + 10 : head.bottom / z + 10;
    p.style.width = w + 'px'; p.style.left = left + 'px';
    p.style.top = up ? 'auto' : edge + 'px'; p.style.bottom = up ? edge + 'px' : 'auto';
    p.style.maxHeight = (H - edge - (up ? Math.max(0, head.bottom / z) : 0) - 12) + 'px';
    p.style.setProperty('--sm-x', (mid - left) + 'px'); p.style.setProperty('--sm-y', up ? '100%' : '0');
  }

  function onClick(e) {
    if (e.target === back) return close();
    var t = e.target.closest('.sm-tile'); if (!t || !plain(e)) return;
    var key = t.getAttribute('data-area'), o = opts;
    if (key === o.current() && !o.go) { e.preventDefault(); return close(); }
    if (o.go) { e.preventDefault(); close(); o.go(key); }
  }
  function close(now) {
    if (!back) return;
    var b = back, inside = b.contains(document.activeElement); back = null;
    document.documentElement.classList.remove('sm-on');
    btn.classList.remove('sm-open'); btn.setAttribute('aria-expanded', 'false');
    if (inside) btn.focus({ preventScroll: true });
    if (now === true) return b.remove();
    b.classList.add('closing'); b.style.pointerEvents = 'none';
    setTimeout(function () { b.remove(); }, 150);
  }

  document.addEventListener('keydown', function (e) {
    if (!back) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return close(); }
    var list = tiles(), i = list.indexOf(document.activeElement), step = { ArrowLeft: 1, ArrowRight: -1, ArrowDown: 2, ArrowUp: -2 }[e.key], n;
    if (e.key === 'Tab') { /* the tiles and the button itself, in a loop */
      e.preventDefault(); list = list.concat([].slice.call(back.querySelectorAll('.sm-legal a')), btn); i = list.indexOf(document.activeElement);
      return list[(i + (e.shiftKey ? -1 : 1) + list.length) % list.length].focus();
    }
    if (step) { e.preventDefault(); n = i < 0 ? 0 : i + step; if (list[n]) list[n].focus(); }
  }, true);
  window.addEventListener('resize', function () { if (back) place(); });
  window.addEventListener('popstate', function () { close(true); });

  function css() { if (document.getElementById('sm-css')) return; var st = document.createElement('style'); st.id = 'sm-css'; st.textContent = CSS + '\n' + HEAD + (document.querySelector('header.top') ? '' : '\n' + WINS); document.head.appendChild(st); }

  /* ---------- the left side of the bar: account, fixed words, accessibility ----------
     The last known name is kept on this device, so every page shows the same bar from its first moment.
     It is only a picture of the account: nothing is opened by it. */
  function key(k) { return (!window.STAGING && /^\/staging(\/|$)/.test(location.pathname) ? 'stg:' : '') + k; }
  function get(k) { try { return localStorage.getItem(key(k)); } catch (e) { return null; } }
  function put(k, v) { try { if (v == null) localStorage.removeItem(key(k)); else localStorage.setItem(key(k), v); } catch (e) {} }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function who(n) { /* who(): the last account. who({n, p}): signed in. who(null): signed out */
    if (n === undefined) { try { n = JSON.parse(get('mk_who') || 'null'); } catch (e) { n = null; } return n && typeof n.n === 'string' ? n : null; }
    put('mk_who', n ? JSON.stringify({ n: String(n.n || '').slice(0, 80), p: /^https:\/\//.test(n.p || '') ? n.p : '' }) : null);
  }
  /* the red dot on עדכונים: index.html knows if there is something new and tells the others */
  function news(on) {
    if (on !== undefined) put('mk_news', on ? '1' : null);
    var n = get('mk_news') === '1';
    [].forEach.call(document.querySelectorAll('.shead .site-nav [data-site=updates]'), function (a) { a.classList.toggle('has-new', n); });
  }
  var GOOGLE = '<svg class="glogo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
  var DRAW = {
    words: '<path d="M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-5 3.5V18a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z"/><path d="M8 9h8M8 13h5"/>',
    a11y: '<circle cx="12" cy="4.5" r="2"/><path d="M5 8.5l7 1.5 7-1.5M12 10v5m0 0l-3.5 5.5M12 15l3.5 5.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>', out: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M9 16l-4-4 4-4"/><path d="M5 12h10"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/>'
  };
  function line(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + DRAW[k] + '</svg>'; }
  function pill() {
    return '<div class="hpill" role="group" aria-label="מילים ונגישות"><button type="button" data-qwopen aria-haspopup="dialog" aria-expanded="false" aria-label="מילים קבועות" title="מילים קבועות">' + line('words') + '<b>מילים</b></button>' +
      '<button type="button" data-a11y aria-label="נגישות" title="נגישות">' + line('a11y') + '</button></div>';
  }
  function face(w, cls) { return w.p ? '<img class="' + cls + ' pic" src="' + esc(w.p) + '" alt="" referrerpolicy="no-referrer">' : '<span class="' + cls + '">' + esc(w.n.trim().charAt(0) || '✓') + '</span>'; }
  function paint(a, w) { /* the account button, from what is known on this device */
    a.className = 'acct ' + (w ? 'in' : 'loc');
    a.setAttribute('aria-label', w ? 'החשבון שלי: ' + w.n : 'התחברות עם Google');
    a.innerHTML = w ? '<span class="avw">' + face(w, 'av') + '</span><span>' + esc(w.n.trim().split(/\s+/)[0] || 'החשבון שלי') + '</span>' : '<span class="av gw">' + GOOGLE + '</span><span>התחברות</span>';
    var im = a.querySelector('img'); if (im) im.onerror = function () { im.outerHTML = face({ n: w.n }, 'av'); };
  }
  /* index.html calls this right after its header, before the rest of the page is read */
  function early(o) {
    css();
    var n = document.getElementById('site-nav'), t = document.querySelector('header .tact'), a = document.getElementById('acct'), h = location.hash.slice(1).split(/[-/?]/)[0] || 'home';
    if (h === 'site') h = 'home';
    mount(n, { root: '', current: function () { return h; } });
    var on = n.querySelector('[data-site=' + (h === 'updates' ? h : inArea(h) ? 'menu' : 'home') + ']'); on.classList.add('on');
    if (get('mk_news') === '1') n.querySelector('[data-site=updates]').classList.add('has-new');
    paint(a, who()); t.insertAdjacentHTML('beforeend', pill());
  }

  /* pages with no sign-in of their own (timer, legal): the same buttons. What needs the account is opened on the home page */
  function tools(wrap, root) {
    css();
    var t = document.createElement('div'); t.className = 'tact'; t.innerHTML = '<button type="button" class="acct" id="acct"></button>' + pill(); wrap.appendChild(t);
    var a = t.querySelector('#acct'), q = t.querySelector('[data-qwopen]'), again = function () { paint(a, who()); };
    again(); window.addEventListener('storage', again); window.addEventListener('pageshow', again);
    a.addEventListener('click', function (e) { e.stopPropagation(); shut(); menu(a, root); });
    q.addEventListener('click', function (e) { e.stopPropagation(); if (document.getElementById('qwsheet')) return shut(); shut(); sheet(q); });
    document.addEventListener('click', function (e) { if (!e.target.closest('#amenu,#qwsheet')) shut(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
    window.addEventListener('resize', shut);
  }
  function shut() {
    ['amenu', 'qwsheet'].forEach(function (i) { var m = document.getElementById(i); if (m) m.remove(); });
    var q = document.querySelector('.shead [data-qwopen]'); if (q) { q.classList.remove('open'); q.setAttribute('aria-expanded', 'false'); }
  }
  function under(m, b, w) { /* under its button, inside the screen */
    var own = document.documentElement.hasAttribute('data-az-own'), z = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--az')) || 1, r = b.getBoundingClientRect();
    if (own) { m.style.zoom = z; }
    var W = window.innerWidth / z, mid = (r.left + r.width / 2) / z, left = Math.max(12, Math.min(W - w - 12, m.id === 'amenu' ? r.left / z : mid - w / 2));
    m.style.left = left + 'px'; m.style.top = (r.bottom / z + (m.id === 'amenu' ? 8 : 10)) + 'px'; m.style.setProperty('--qx', (mid - left) + 'px');
  }
  function menu(a, root) {
    var w = who(), m = document.createElement('div'); m.id = 'amenu'; m.setAttribute('role', 'menu');
    var row = function (go, ic, t, c) { return '<button type="button" role="menuitem" class="ami' + (c || '') + '" data-go="' + go + '"><span class="aoi">' + ic + '</span>' + t + '</button>'; };
    m.innerHTML = '<div class="amh">' + (w ? face(w, 'acm-av') + '<div><b>' + esc(w.n || 'החשבון שלי') + '</b></div>' : '<span class="av gw">' + GOOGLE + '</span><div><b>אורח</b></div>') + '</div>' + (w ? '' : row('login', GOOGLE, 'התחברות עם Google')) +
      '<div class="amsec">' + row('set', line('gear'), 'הגדרות') + row('help', line('words'), 'עזרה ויצירת קשר') + '</div>' + (w ? row('out', line('out'), 'התנתקות', ' aout') : '');
    document.body.appendChild(m); under(m, a, 300);
    m.addEventListener('click', function (e) {
      var b = e.target.closest('[data-go]'); if (!b) return; var go = b.getAttribute('data-go');
      try { sessionStorage.setItem(go === 'out' ? 'mk_out' : 'mk_go', go === 'out' ? '1' : go); } catch (x) {}
      location.href = root;
    });
  }
  function sheet(q) {
    var list = null; try { list = JSON.parse(get('mk_qw') || 'null'); } catch (e) {}
    list = Array.isArray(list) ? list.filter(function (x) { return x && x.t; }) : [['🙋', 'אני רוצה'], ['➕', 'עוד'], ['✋', 'די'], ['🆘', 'עזרה'], ['✅', 'כן'], ['❌', 'לא']].map(function (x) { return { e: x[0], t: x[1] }; });
    var m = document.createElement('div'); m.id = 'qwsheet'; m.tabIndex = -1; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'מילים קבועות');
    m.innerHTML = '<div class="qws-h"><b>מילים קבועות</b><span><button type="button" data-qwclose aria-label="סגירה">' + line('x') + '</button></span></div><div class="qws-g">' + list.map(function (w, i) {
      return '<div class="qwc"><button type="button" class="qwb" data-qwf="' + i + '"><span aria-hidden="true">' + (/^https:\/\//.test(w.img || '') ? '<img class="qwimg" src="' + esc(w.img) + '" alt="">' : esc(w.e || '')) + '</span><b>' + esc(w.t) + '</b></button></div>'; }).join('') + '</div>';
    document.body.appendChild(m); under(m, q, m.offsetWidth); q.classList.add('open'); q.setAttribute('aria-expanded', 'true'); m.focus({ preventScroll: true });
    m.addEventListener('click', function (e) {
      if (e.target.closest('[data-qwclose]')) { shut(); return q.focus({ preventScroll: true }); }
      var b = e.target.closest('[data-qwf]'); if (!b) return;
      b.classList.add('said'); setTimeout(function () { b.classList.remove('said'); }, 500);
      if (window.A11yKit && A11yKit.S.qwSound === false) return;
      try { var u = new SpeechSynthesisUtterance(list[+b.getAttribute('data-qwf')].t); u.lang = 'he-IL'; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (x) {}
    });
  }

  window.SiteMenu = { AREAS: AREAS, mount: mount, close: close, inArea: inArea, who: who, news: news, early: early, tools: tools, pill: pill, paint: paint };
})();
