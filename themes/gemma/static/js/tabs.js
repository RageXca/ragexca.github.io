/* Gemma theme — tabs shortcode (shortcodes/tabs.html + tab.html).
   Builds the button bar from the rendered panels; hides non-active
   panels only after JS runs, so content stays visible without JS. */
(function () {
  document.querySelectorAll('.tabs').forEach(function (box) {
    var panels = box.querySelectorAll(':scope > .tab-panel');
    if (!panels.length) return;
    box.classList.add('js');
    var bar = document.createElement('div');
    bar.className = 'tabs-bar';
    panels.forEach(function (panel, i) {
      if (i === 0) panel.classList.add('active');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tabs-btn' + (i === 0 ? ' active' : '');
      btn.textContent = panel.getAttribute('data-title') || 'Tab ' + (i + 1);
      btn.addEventListener('click', function () {
        panels.forEach(function (p) { p.classList.remove('active'); });
        bar.querySelectorAll('.tabs-btn').forEach(function (b) { b.classList.remove('active'); });
        panel.classList.add('active');
        btn.classList.add('active');
      });
      bar.appendChild(btn);
    });
    box.insertBefore(bar, box.firstChild);
  });
})();
