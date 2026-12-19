/* =========================================================
   Core: a tiny feature registry plus shared helpers.
   Each file in js/features/ calls App.feature(name, initFn).
   ========================================================= */
(function () {
  const features = [];
  const scrollSubs = [];
  let ticking = false;

  const App = {
    data: window.SITE || {},
    reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,

    feature(name, init) { features.push({ name, init }); },

    start() {
      document.documentElement.classList.remove('no-js');
      features.forEach(({ name, init }) => {
        try { init(App); } catch (err) { console.error('[feature:' + name + ']', err); }
      });
      App.reveal();
      App.emitScroll();
    },

    $(sel, root) { return (root || document).querySelector(sel); },
    $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); },
    clamp(v, min, max) { return Math.min(max, Math.max(min, v)); },
    lerp(a, b, t) { return a + (b - a) * t; },

    /* one shared rAF-throttled scroll loop */
    onScroll(fn) { scrollSubs.push(fn); },
    emitScroll() {
      const y = window.scrollY;
      scrollSubs.forEach(fn => fn(y));
    },

    /* reveal-on-scroll for [data-reveal] */
    reveal() {
      const els = App.$$('[data-reveal]');
      if (!('IntersectionObserver' in window) || App.reduced) {
        els.forEach(el => el.classList.add('is-in'));
        return;
      }
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
      els.forEach(el => io.observe(el));
    },

    el(tag, attrs, html) {
      const n = document.createElement(tag);
      Object.entries(attrs || {}).forEach(([k, v]) => {
        if (k === 'class') n.className = v; else n.setAttribute(k, v);
      });
      if (html != null) n.innerHTML = html;
      return n;
    },

    escape(s) {
      return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
  };

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { App.emitScroll(); ticking = false; });
  }, { passive: true });
  window.addEventListener('resize', () => App.emitScroll());

  window.App = App;
})();
