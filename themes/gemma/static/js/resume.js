/* Gemma theme — "Resume transmission" chip on the home page.
   single.html stores the last post (path/title/progress %) in
   localStorage("gemma-last"); this renders it unless already on it. */
(function () {
  var slot = document.getElementById('resume-slot');
  if (!slot) return;
  var last = null;
  try { last = JSON.parse(localStorage.getItem('gemma-last') || 'null'); } catch (e) { return; }
  if (!last || !last.h || last.h === location.pathname || last.h === '/') return;
  var link = document.getElementById('resume-link');
  if (!link) return;
  link.href = last.h;
  var title = (last.t || '').split(/ [—–-] /)[0] || last.h;
  link.textContent = title + (last.p ? ' · ' + Math.round(last.p) + '%' : '');
  slot.hidden = false;
  var dismiss = document.getElementById('resume-dismiss');
  if (dismiss) dismiss.addEventListener('click', function () {
    slot.hidden = true;
    try { localStorage.removeItem('gemma-last'); } catch (e) { /* noop */ }
  });
})();
