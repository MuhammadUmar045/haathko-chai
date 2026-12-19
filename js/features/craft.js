/* Craft: five process cards. On wide screens the section pins and
   the rail slides sideways as you scroll down. */
App.feature('craft', (App) => {
  const section = App.$('[data-craft]');
  const rail = App.$('[data-craft-rail]');
  const bar = App.$('[data-craft-bar]');
  if (!section) return;

  const icons = {
    pluck: '<path class="draw" d="M46 86 C46 60 46 40 46 22"/><path class="draw" d="M46 40 C30 36 18 22 20 8 C34 10 46 22 46 40Z"/><path class="draw" d="M46 52 C62 48 76 34 74 18 C58 20 46 34 46 52Z"/><path class="draw" d="M46 22 C42 14 44 6 48 2 C52 8 52 16 46 22Z"/>',
    wither: '<rect class="draw" x="8" y="58" width="76" height="14" rx="3"/><path class="draw" d="M18 58 C22 48 30 46 34 52 M40 58 C44 46 54 46 58 54 M62 58 C66 48 74 48 76 56"/><path class="draw" d="M30 34 C34 26 26 20 30 12 M46 34 C50 26 42 20 46 12 M62 34 C66 26 58 20 62 12"/>',
    roll: '<path class="draw" d="M22 66 C10 54 14 30 34 26 C54 22 72 36 66 54 C60 70 38 70 34 56 C30 44 46 38 52 48"/><path class="draw" d="M8 82 H84"/>',
    oxidise: '<circle class="draw" cx="46" cy="46" r="32"/><path class="draw" d="M46 14 A32 32 0 0 1 46 78 C34 66 34 26 46 14Z"/>',
    dry: '<path class="draw" d="M10 70 H82 M16 70 V56 H76 V70"/><path class="draw" d="M28 44 C24 36 32 32 28 24 M46 44 C42 36 50 32 46 24 M64 44 C60 36 68 32 64 24"/><path class="draw" d="M16 82 H76"/>'
  };

  const steps = App.data.craft || [];
  rail.innerHTML = steps.map((s, i) =>
    '<article class="step-card" data-step>' +
      '<span class="step-card__num" aria-hidden="true">' + (i + 1) + '</span>' +
      '<h3><span class="sr-only">Step ' + (i + 1) + ': </span>' + App.escape(s.title) + '</h3>' +
      '<p>' + App.escape(s.text) + '</p>' +
      '<svg class="step-card__icon" viewBox="0 0 92 92" aria-hidden="true">' + (icons[s.icon] || '') + '</svg>' +
    '</article>'
  ).join('');
  const cards = App.$$('[data-step]', rail);

  const pinned = () => !App.reduced && matchMedia('(min-width: 801px)').matches;

  // vertical layout: just draw icons as they appear
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-seen'); });
  }, { threshold: .4 }) : null;
  cards.forEach(c => io ? io.observe(c) : c.classList.add('is-seen'));

  App.onScroll(() => {
    if (!pinned()) { rail.style.transform = ''; return; }
    const r = section.getBoundingClientRect();
    const total = section.offsetHeight - innerHeight;
    const p = App.clamp(-r.top / total, 0, 1);
    const distance = rail.scrollWidth - innerWidth;
    rail.style.transform = 'translate3d(' + (-p * Math.max(0, distance)).toFixed(1) + 'px,0,0)';
    bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    const idx = Math.min(cards.length - 1, Math.floor(p * cards.length * 0.999));
    cards.forEach((c, i) => {
      c.classList.toggle('is-current', i === idx);
      if (i <= idx) c.classList.add('is-seen');
    });
  });
});
