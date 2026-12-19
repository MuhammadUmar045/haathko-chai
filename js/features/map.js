/* Origin map: river draws in when visible, pin drops, places explain themselves */
App.feature('map', (App) => {
  const map = App.$('[data-map]');
  if (!map) return;
  const river = App.$('[data-river]', map);
  const pin = App.$('[data-pin]', map);
  const note = App.$('[data-map-note]', map);

  const notes = {
    garden: ['Farabari Tea Garden', 'Our single estate. Every leaf in a Haathko Chai box is grown, plucked and made here.'],
    forest: ['Baikunthapur Forest', 'Old sal forest next to the garden keeps the air clean and the soil rich.'],
    siliguri: ['Siliguri', 'Our processing unit and office, where each batch is packed and sent out.'],
    river: ['Teesta river', 'Snow-fed water from the Himalayas. The bushes grow on its fertile, virgin banks.']
  };

  const len = river.getTotalLength();
  if (!App.reduced) {
    river.style.strokeDasharray = len;
    river.style.strokeDashoffset = len;
    pin.style.opacity = 0;
  }

  const play = () => {
    river.style.transition = 'stroke-dashoffset 2.4s cubic-bezier(.65,0,.35,1)';
    river.style.strokeDashoffset = 0;
    if (pin.animate) {
      pin.animate([
        { opacity: 0, transform: 'translate(300px, 240px)' },
        { opacity: 1, transform: 'translate(300px, 306px)', offset: .7 },
        { opacity: 1, transform: 'translate(300px, 300px)' }
      ], { duration: 900, delay: 1600, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
    } else pin.style.opacity = 1;
  };

  if (App.reduced || !('IntersectionObserver' in window)) play();
  else {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { play(); io.disconnect(); } }, { threshold: .35 });
    io.observe(map);
  }

  const show = (key, el) => {
    const [t, d] = notes[key];
    note.innerHTML = '<strong>' + t + '</strong><span>' + d + '</span>';
    note.classList.remove('is-swap'); void note.offsetWidth; note.classList.add('is-swap');
    App.$$('[data-map-spot]', map).forEach(s => s.classList.toggle('is-active', s === el));
  };

  river.setAttribute('data-map-spot', 'river');
  river.setAttribute('tabindex', '0');
  river.setAttribute('role', 'button');
  river.setAttribute('aria-label', 'Teesta river');
  river.style.cursor = 'pointer';

  App.$$('[data-map-spot]', map).forEach(el => {
    const key = el.getAttribute('data-map-spot');
    el.addEventListener('click', () => show(key, el));
    el.addEventListener('mouseenter', () => show(key, el));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(key, el); } });
  });
});
