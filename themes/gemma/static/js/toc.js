/* Gemma theme — TOC scroll-spy: highlights the current heading in the
   sidebar table of contents (pairs with partials/toc.html). */
(function () {
  var links = document.querySelectorAll('.toc-list a');
  if (!links.length) return;

  var heads = [];
  for (var i = 0; i < links.length; i++) {
    var id = decodeURIComponent((links[i].hash || '').slice(1));
    if (!id) continue;
    var el = document.getElementById(id);
    if (el) heads.push({ el: el, link: links[i] });
  }
  if (!heads.length) return;

  var active = null;
  function onScroll() {
    var pos = window.scrollY + 120; /* clear the sticky nav */
    var current = heads[0];
    for (var i = 0; i < heads.length; i++) {
      var top = heads[i].el.getBoundingClientRect().top + window.scrollY;
      if (top <= pos) current = heads[i];
    }
    if (current !== active) {
      if (active) active.link.classList.remove('toc-active');
      active = current;
      if (active) active.link.classList.add('toc-active');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
