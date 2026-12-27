/* live site only, together with rows-live.css. The wheel over a row of categories moves the row, but only when it began there and there is more on that side. A page that is being scrolled goes on */
(function () {
  var Q = '#slides .tps,#templates .tps,#games .tps,#boards .tps,#dw .wz-sg,.ln-cs', last = 0, on = null;
  addEventListener('wheel', function (e) {
    var s = e.target.closest ? e.target.closest(Q) : null;
    if (e.timeStamp - last > 260) on = s;
    last = e.timeStamp;
    if (!s || e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    var x = Math.abs(s.scrollLeft), m = s.scrollWidth - s.clientWidth;
    e.stopPropagation();
    if (on !== s || m < 5 || (e.deltaY > 0 ? x >= m - 2 : x <= 2) || document.querySelector('dialog[open]') && !s.closest('dialog')) return;
    e.preventDefault();
    s.scrollLeft -= e.deltaY * (e.deltaMode === 1 ? 30 : 1);
  }, { passive: false, capture: true });
})();
