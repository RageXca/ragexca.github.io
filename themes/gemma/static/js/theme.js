/* Gemma theme — dark/light toggle. Params: themeToggle = true.
   Preference persists in localStorage("gemma-theme"); dark is the design
   default (the head FOUC script applies "light" before CSS paints). */
(function () {
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;
  var root = document.documentElement;
  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    if (next === 'dark') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', 'light');
    try { localStorage.setItem('gemma-theme', next); } catch (e) { /* private mode */ }
  });
})();
