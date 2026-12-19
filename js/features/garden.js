/* Garden: YouTube Short loads only on click; photo slots fall back
   to box artwork until real photos are added to assets/img/gallery/ */
App.feature('garden', (App) => {
  const film = App.$('[data-film]');
  const playBtn = App.$('[data-film-play]');
  if (film && playBtn) {
    playBtn.addEventListener('click', () => {
      const id = film.dataset.videoId;
      const f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1';
      f.title = 'Haathko Chai at Farabari Tea Garden';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      f.allowFullscreen = true;
      film.innerHTML = '';
      film.appendChild(f);
    });
  }

  // poster: try the video's own thumbnails, then a local image
  const poster = App.$('[data-poster-fallbacks]');
  if (poster) {
    const queue = poster.dataset.posterFallbacks.split('|');
    const next = () => { if (queue.length) poster.src = queue.shift(); };
    poster.addEventListener('error', next);
    // YouTube serves a 120px grey image instead of a 404 for missing sizes
    poster.addEventListener('load', () => { if (poster.naturalWidth <= 120) next(); });
    if (poster.complete && poster.naturalWidth === 0) next();
  }

  const wrap = App.$('[data-gallery]');
  if (!wrap) return;
  const steam = '<svg class="photo__steam" viewBox="0 0 100 120" aria-hidden="true"><path d="M30 120 C 15 95, 45 80, 30 50 S 40 15, 30 0"/><path d="M50 120 C 35 92, 65 78, 50 46 S 60 12, 50 -4"/><path d="M70 120 C 55 95, 85 80, 70 50 S 80 15, 70 0"/></svg>';
  wrap.innerHTML = (App.data.gallery || []).map(g =>
    '<figure class="photo' + (g.wide ? ' photo--wide' : '') + '" data-reveal>' +
      '<img src="' + g.src + '" data-fallback="' + g.fallback + '" alt="' + App.escape(g.caption) + '" loading="lazy">' +
      (g.steam ? steam : '') +
      '<figcaption>' + App.escape(g.caption) + '</figcaption>' +
    '</figure>'
  ).join('');

  App.$$('img[data-fallback]', wrap).forEach(img => {
    const fail = () => {
      if (img.dataset.failed) return;
      img.dataset.failed = '1';
      img.src = img.dataset.fallback;
      img.closest('.photo').classList.add('is-placeholder');
    };
    img.addEventListener('error', fail);
    if (img.complete && img.naturalWidth === 0) fail();
  });

  // gentle parallax inside each frame
  if (!App.reduced) {
    const photos = App.$$('.photo', wrap);
    App.onScroll(() => {
      photos.forEach(p => {
        const r = p.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        p.style.setProperty('--par', (c * -30).toFixed(1) + 'px');
      });
    });
  }
});
