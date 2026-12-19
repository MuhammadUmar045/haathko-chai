/* Hero: engraved tea-garden drawing that sketches itself on load,
   pointer tilt on the boxes, scroll parallax and drifting leaves. */
App.feature('hero', (App) => {
  const hero = App.$('[data-hero]');
  const svg = App.$('[data-garden]');
  const NS = 'http://www.w3.org/2000/svg';
  const W = 1600, H = 900, HORIZON = 470, VPX = 980;

  const add = (d, cls) => {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d); p.setAttribute('class', cls);
    svg.appendChild(p); return p;
  };

  // seeded random so the drawing is the same on every load
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  // distant Himalayan ridges
  [[330, 70], [380, 46], [425, 26]].forEach(([base, amp], i) => {
    let d = 'M0 ' + base;
    for (let x = 0; x <= W; x += 40 + rnd() * 50) {
      const y = base - rnd() * amp - (i === 0 && x > 900 && x < 1300 ? 40 : 0);
      d += ' L' + x.toFixed(0) + ' ' + y.toFixed(0);
    }
    add(d, 'g-ridge');
  });

  // shade trees along the horizon
  for (let i = 0; i < 14; i++) {
    const x = 60 + i * 115 + rnd() * 40, h = 30 + rnd() * 34, y = HORIZON - 2;
    const r = h * .5;
    add('M' + x + ' ' + y + ' L' + x + ' ' + (y - h * .55) +
        ' M' + (x - r) + ' ' + (y - h * .6) + ' q' + r * .4 + ' ' + -r * 1.2 + ' ' + r + ' ' + -r * .9 +
        ' q' + r * .6 + ' ' + -r * .5 + ' ' + r + ' ' + r * .5 + ' q' + r * .4 + ' ' + r * .5 + ' ' + -r * .2 + ' ' + r * .7 +
        ' q' + -r * .9 + ' ' + r * .3 + ' ' + -r * 1.8 + ' ' + -r * .3, 'g-tree');
  }

  // horizon line
  add('M0 ' + HORIZON + ' L' + W + ' ' + HORIZON, 'g-ridge');

  // rows of tea bushes converging to the vanishing point
  const rows = 17;
  for (let r = 0; r < rows; r++) {
    const endX = -1100 + r * (3800 / (rows - 1));
    const sx = VPX + (endX - VPX) * 0.04, sy = HORIZON + 4;
    const ex = endX, ey = H + 40;
    let d = 'M' + sx.toFixed(1) + ' ' + sy.toFixed(1);
    const steps = 26;
    for (let s = 1; s <= steps; s++) {
      const t0 = Math.pow((s - 1) / steps, 1.6), t1 = Math.pow(s / steps, 1.6);
      const x0 = sx + (ex - sx) * t0, y0 = sy + (ey - sy) * t0;
      const x1 = sx + (ex - sx) * t1, y1 = sy + (ey - sy) * t1;
      const amp = 2 + t1 * 34;
      d += ' Q' + ((x0 + x1) / 2).toFixed(1) + ' ' + ((y0 + y1) / 2 - amp).toFixed(1) + ' ' + x1.toFixed(1) + ' ' + y1.toFixed(1);
    }
    add(d, r % 2 ? 'g-row' : 'g-bush');
  }

  // draw-in
  const paths = App.$$('path', svg);
  if (!App.reduced) {
    paths.forEach((p, i) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = len;
      p.style.strokeDashoffset = len;
      p.style.transition = 'stroke-dashoffset ' + (1.8 + rnd() * 1.4) + 's cubic-bezier(.16,1,.3,1) ' + (0.1 + i * 0.035) + 's';
    });
  }

  // page-load sequence
  const ready = () => {
    document.body.classList.remove('is-loading');
    requestAnimationFrame(() => {
      hero.classList.add('is-ready');
      document.body.classList.add('is-ready');
      paths.forEach(p => { p.style.strokeDashoffset = 0; });
    });
  };
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 900))]).then(ready);
  } else ready();

  // pointer tilt on the boxes
  const zone = App.$('[data-tilt-zone]');
  const boxes = App.$$('[data-tilt]');
  if (!App.reduced && matchMedia('(hover: hover)').matches) {
    hero.addEventListener('pointermove', (e) => {
      const r = zone.getBoundingClientRect();
      const nx = (e.clientX - (r.left + r.width / 2)) / innerWidth;
      const ny = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      boxes.forEach((b, i) => {
        const k = i ? 1.3 : 0.8;
        b.style.setProperty('--ry', (nx * 18 * k).toFixed(2) + 'deg');
        b.style.setProperty('--rx', (-ny * 14 * k).toFixed(2) + 'deg');
        b.style.setProperty('--px', (nx * 30 * k).toFixed(1) + 'px');
      });
      svg.style.transform = 'translate3d(' + (-nx * 20).toFixed(1) + 'px,0,0)';
    });
    hero.addEventListener('pointerleave', () => {
      boxes.forEach(b => ['--ry', '--rx', '--px'].forEach(v => b.style.setProperty(v, v === '--px' ? '0px' : '0deg')));
      svg.style.transform = '';
    });
  }

  // scroll parallax
  if (!App.reduced) {
    const copy = App.$('.hero__copy');
    const sun = App.$('.hero__sun');
    App.onScroll((y) => {
      if (y > innerHeight * 1.2 || innerWidth < 900) return;
      copy.style.transform = 'translate3d(0,' + (y * 0.18).toFixed(1) + 'px,0)';
      sun.style.translate = '0 ' + (y * 0.35).toFixed(1) + 'px';
      boxes.forEach((b, i) => b.style.setProperty('--py', (-y * (i ? 0.22 : 0.12)).toFixed(1) + 'px'));
    });
  }

  // drifting leaves
  const field = App.$('[data-leaf-field]');
  if (!App.reduced && field) {
    const colors = ['#3F7D2C', '#5E9A2F', '#B9CF3C', '#22512D'];
    const n = innerWidth < 700 ? 6 : 11;
    for (let i = 0; i < n; i++) {
      const l = document.createElement('span');
      l.className = 'leaf';
      l.style.left = (rnd() * 100).toFixed(1) + '%';
      l.style.setProperty('--size', (16 + rnd() * 22).toFixed(0) + 'px');
      l.style.setProperty('--dur', (12 + rnd() * 12).toFixed(1) + 's');
      l.style.setProperty('--delay', (-rnd() * 20).toFixed(1) + 's');
      l.style.setProperty('--sway', ((rnd() - 0.5) * 220).toFixed(0) + 'px');
      l.style.setProperty('--c', colors[i % colors.length]);
      field.appendChild(l);
    }
  }
});
