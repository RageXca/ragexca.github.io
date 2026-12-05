/* Gemma theme — YouTube facade: swap the thumbnail for the real iframe
   (nocookie domain, autoplay) on click. Without JS the facade is a link. */
(function () {
  document.addEventListener('click', function (e) {
    var facade = e.target.closest('.yt-facade');
    if (!facade) return;
    e.preventDefault();
    var id = facade.getAttribute('data-yt-id');
    if (!id) return;
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1';
    iframe.title = facade.getAttribute('aria-label') || 'YouTube video';
    iframe.allowFullscreen = true;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    facade.replaceWith(iframe);
  });
})();
