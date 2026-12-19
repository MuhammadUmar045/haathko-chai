/* Header: shrink on scroll, hide on scroll down, progress bar, mobile menu, active link */
App.feature('header', (App) => {
  const header = App.$('[data-header]');
  const bar = App.$('[data-scroll-progress]');
  const toggle = App.$('[data-nav-toggle]');
  const nav = App.$('#site-nav');
  const links = App.$$('.nav__list a');
  let lastY = 0;

  App.onScroll((y) => {
    header.classList.toggle('is-scrolled', y > 30);
    const goingDown = y > lastY && y > 400;
    header.classList.toggle('is-hidden', goingDown && !nav.classList.contains('is-open'));
    lastY = y;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
  });

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  links.forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });

  // highlight the section in view
  if ('IntersectionObserver' in window) {
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach(a => a.classList.remove('is-active'));
        const a = map.get(e.target.id);
        if (a) a.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  const yr = App.$('[data-year]');
  if (yr) yr.textContent = new Date().getFullYear();
});
