/* Gemma theme — client-side search (fuse.js over /index.json).
   Activated with params.search = true + [outputs] home = ["HTML","JSON"]. */
(function () {
  var overlay = document.getElementById('search-overlay');
  var btn = document.getElementById('search-toggle');
  var input = document.getElementById('search-input');
  var results = document.getElementById('search-results');
  if (!overlay || !input || !results) return;

  var fuse = null;
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };

  fetch(overlay.getAttribute('data-index'))
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      fuse = new Fuse(data, {
        keys: [
          { name: 'title', weight: 3 },
          { name: 'tags', weight: 2 },
          { name: 'summary', weight: 1 },
          { name: 'content', weight: 0.5 }
        ],
        threshold: 0.35,
        ignoreLocation: true,
        minMatchCharLength: 2
      });
    })
    .catch(function () { /* index missing — box stays inert */ });

  function render(items, q) {
    if (!items.length) {
      results.innerHTML = q ? '<div class="search-empty">no signal — try another query</div>' : '';
      return;
    }
    results.innerHTML = items.map(function (i) {
      return '<a class="search-result" href="' + esc(i.href) + '">' +
        '<span class="search-result-title">' + hl(i.title, q) + '</span>' +
        '<span class="search-result-sub">' + hl(i.section + (i.tags && i.tags.length ? ' · ' + i.tags.join(', ') : ''), q) + '</span>' +
        '</a>';
    }).join('');
  }

  /* wrap query terms in <mark> (input is escaped first; terms escaped too) */
  function hl(s, q) {
    var e = esc(s);
    if (!q) return e;
    q.split(/\s+/).filter(function (t) { return t.length > 1; }).forEach(function (t) {
      var re = new RegExp('(' + esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
      e = e.replace(re, '<mark>$1</mark>');
    });
    return e;
  }

  function open() { overlay.classList.add('open'); input.focus(); }
  function close() { overlay.classList.remove('open'); input.value = ''; render([], ''); }

  if (btn) btn.addEventListener('click', open);
  document.querySelectorAll('[data-search-open]').forEach(function (b) {
    b.addEventListener('click', open);
  });
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      overlay.classList.contains('open') ? close() : open();
    }
    if (e.key === 'Escape') close();
  });
  input.addEventListener('input', function () {
    if (!fuse) return;
    var q = input.value.trim();
    render(q ? fuse.search(q).slice(0, 12).map(function (x) { return x.item; }) : [], q);
  });
})();
