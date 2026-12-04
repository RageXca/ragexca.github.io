/* Gemma theme — copy button for fenced code blocks (render-codeblock.html).
   Event delegation: one listener covers every block on the page. */
(function () {
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.copy-btn');
    if (!btn) return;
    var target = document.getElementById(btn.getAttribute('data-code-id'));
    var pre = target ? target.querySelector('pre') : null;
    if (!pre) return;
    var text = pre.innerText;
    function done() {
      btn.textContent = 'COPIED ✓';
      btn.classList.add('copied');
      setTimeout(function () {
        btn.textContent = 'COPY';
        btn.classList.remove('copied');
      }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(); });
    } else {
      fallback();
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { /* noop */ }
      document.body.removeChild(ta);
    }
  });
})();
