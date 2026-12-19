/* Brew timer: pour, steep with a live colour change, then "ready" */
App.feature('brew', (App) => {
  const root = App.$('[data-brew]');
  if (!root) return;
  const teas = App.data.teas || [];
  const teaGroup = App.$('[data-brew-tea]', root);
  const range = App.$('[data-brew-range]', root);
  const minsEl = App.$('[data-brew-mins]', root);
  const clock = App.$('[data-brew-clock]', root);
  const startBtn = App.$('[data-brew-start]', root);
  const resetBtn = App.$('[data-brew-reset]', root);
  const status = App.$('[data-brew-status]', root);
  const liquor = App.$('[data-brew-liquor]', root);
  const surface = App.$('.brewer__surface', root);
  const cupWrap = App.$('.brewer', root);

  const WATER = [232, 226, 184];
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',') + ')';

  teaGroup.innerHTML = teas.map((t, i) =>
    '<label class="chip"><input type="radio" name="brew-tea" value="' + t.id + '"' + (i ? '' : ' checked') + '><span>' + App.escape(t.name) + '</span></label>'
  ).join('');

  let tea = teas[0];
  let total = range.value * 60, left = total, timer = null, endAt = 0;

  const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const setFill = (full) => {
    liquor.style.setProperty('--fill', full ? '0px' : '170px');
    surface.style.setProperty('--fill-s', full ? '0px' : '170px');
  };
  const paint = () => {
    clock.textContent = fmt(Math.ceil(left));
    const p = 1 - left / total;
    liquor.style.fill = mix(WATER, hex(tea.liquor), Math.pow(p, .7));
  };

  const stop = () => { clearInterval(timer); timer = null; cupWrap.classList.remove('is-brewing'); };
  const reset = () => {
    stop();
    total = range.value * 60; left = total;
    setFill(true); paint();
    startBtn.textContent = 'Start steeping';
    status.textContent = 'Pick a tea and a steep time.';
  };

  const tick = () => {
    left = Math.max(0, (endAt - Date.now()) / 1000);
    paint();
    if (left <= 0) {
      stop();
      status.textContent = 'Your ' + tea.name.toLowerCase() + ' is ready. Strain and enjoy.';
      startBtn.textContent = 'Brew again';
      if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
    }
  };

  startBtn.addEventListener('click', () => {
    if (timer) { // pause
      stop(); startBtn.textContent = 'Resume';
      status.textContent = 'Paused at ' + fmt(Math.ceil(left)) + '.';
      return;
    }
    if (left <= 0) { reset(); }
    setFill(true);
    cupWrap.classList.add('is-brewing');
    endAt = Date.now() + left * 1000;
    timer = setInterval(tick, 250);
    startBtn.textContent = 'Pause';
    status.textContent = 'Steeping ' + tea.name.toLowerCase() + ' at 90–100 °C.';
  });
  resetBtn.addEventListener('click', reset);

  range.addEventListener('input', () => {
    minsEl.textContent = range.value;
    if (!timer) reset();
  });

  teaGroup.addEventListener('change', e => {
    tea = teas.find(t => t.id === e.target.value) || tea;
    range.value = tea.steep; minsEl.textContent = tea.steep;
    reset();
  });

  // keep in step with the tea chosen in "Our teas"
  document.addEventListener('tea:change', e => {
    if (timer) return;
    const input = App.$('input[value="' + e.detail.id + '"]', teaGroup);
    if (input && !input.checked) { input.checked = true; input.dispatchEvent(new Event('change', { bubbles: true })); }
  });

  reset();
});
