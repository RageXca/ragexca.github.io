/* Gemma theme — series progress on the /series/ overview.
   Term cards carry data-posts (JSON array of member hrefs); read state
   comes from localStorage("gemma-read"), maintained by single.html. */
(function () {
  var cards = document.querySelectorAll('.series-card[data-posts]');
  if (!cards.length) return;
  var read = {};
  try { read = JSON.parse(localStorage.getItem('gemma-read') || '{}'); } catch (e) { read = {}; }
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
