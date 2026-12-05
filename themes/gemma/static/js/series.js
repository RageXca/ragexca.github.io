/* Gemma theme — series progress on the /series/ overview.
   Term cards carry data-posts (JSON array of member hrefs); read state
   comes from localStorage("gemma-read"), maintained by single.html. */
(function () {
  var read = {};
  try { read = JSON.parse(localStorage.getItem('gemma-read') || '{}'); } catch (e) { read = {}; }

  /* next-unread button in the per-post series box */
  var next = document.querySelector('.series-next[data-posts]');
  if (next) {
    var posts;
    try { posts = JSON.parse(next.getAttribute('data-posts')); } catch (e) { posts = []; }
    var here = next.getAttribute('data-here');
    var target = null;
    for (var i = 0; i < (posts || []).length; i++) {
      if (posts[i] !== here && !read[posts[i]]) { target = posts[i]; break; }
    }
    if (target) {
      next.href = target;
    } else {
      next.textContent = 'SERIES COMPLETE ✓';
      next.classList.add('series-done');
      next.href = next.getAttribute('data-index') || '#';
    }
  }

  var cards = document.querySelectorAll('.series-card[data-posts]');
  if (!cards.length) return;
  cards.forEach(function (card) {
    var posts;
    try { posts = JSON.parse(card.getAttribute('data-posts')); } catch (e) { return; }
    if (!posts || !posts.length) return;
    var done = posts.filter(function (h) { return read[h]; }).length;
    var pct = Math.round(done / posts.length * 100);
    var label = card.querySelector('.series-progress-label');
    var bar = card.querySelector('.series-progress-bar');
    if (label) label.textContent = done + '/' + posts.length + ' READ';
    if (bar) bar.style.width = pct + '%';
    card.classList.toggle('series-complete', done === posts.length);
  });
})();
