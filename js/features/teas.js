/* Teas: tab switch between products (data-driven), box flip, accordions */
App.feature('teas', (App) => {
  const section = App.$('[data-teas]');
  if (!section) return;
  const teas = App.data.teas || [];
  const switchEl = App.$('[data-tea-switch]', section);
  const panel = App.$('[data-tea-panel]', section);
  const front = App.$('[data-tea-front]', section);
  const cup = App.$('[data-tea-cup]', section);
  const flip = App.$('[data-flipbox]', section);
  const flipBtn = App.$('[data-flip-toggle]', section);
  const dot = App.$('[data-liquor-dot]', section);

  // tabs
  switchEl.innerHTML = '<span class="switch__thumb" aria-hidden="true"></span>' + teas.map(t =>
    '<button class="switch__tab" role="tab" id="tab-' + t.id + '" aria-controls="tea-panel" data-id="' + t.id + '">' + App.escape(t.name) + '</button>'
  ).join('');
  panel.id = 'tea-panel';
  const tabs = App.$$('.switch__tab', switchEl);
  const thumb = App.$('.switch__thumb', switchEl);

  const moveThumb = (tab) => {
    thumb.style.width = tab.offsetWidth + 'px';
    thumb.style.transform = 'translateX(' + (tab.offsetLeft - 6) + 'px)';
  };

  const nutritionRows = (App.data.nutrition || []).map(([k, v]) => '<tr><th scope="row">' + k + '</th><td>' + v + '</td></tr>').join('');

  const render = (t) => {
    panel.setAttribute('aria-labelledby', 'tab-' + t.id);
    panel.innerHTML =
      '<div class="tea-panel">' +
        '<h3 class="tea-panel__name">' + App.escape(t.name) + '</h3>' +
        '<p class="tea-panel__style">' + App.escape(t.style) + ', 100 g</p>' +
        '<span class="tea-panel__tag">' + App.escape(t.tagline) + '</span>' +
        '<p>' + App.escape(t.description) + '</p>' +
        '<ul class="notes" aria-label="Tasting notes">' + t.notes.map(n => '<li>' + App.escape(n) + '</li>').join('') + '</ul>' +
        '<div class="accordion">' +
          acc('benefits-' + t.id, 'Why it is good for you', true,
            '<ul class="benefits">' + t.benefits.map(([b, d]) => '<li><span><b>' + b + '</b>: ' + d + '</span></li>').join('') + '</ul>') +
          acc('nutrition-' + t.id, 'Nutrition facts', false,
            '<table class="nutrition"><caption>Per 100 g of tea</caption><tbody>' + nutritionRows + '</tbody></table>' +
            '<p><small>Contains almost zero calories when brewed without sugar or milk. Not recommended for infants below 1 year of age.</small></p>') +
          acc('store-' + t.id, 'Storage and shelf life', false,
            '<p>Store in a cool, dry place. Best before 24 months from the date of packaging. Natural colour variations may occur.</p>') +
        '</div>' +
      '</div>';
    bindAcc();
  };

  function acc(id, title, open, body) {
    return '<button class="accordion__btn" aria-expanded="' + open + '" aria-controls="' + id + '">' + title + '<span class="accordion__icon" aria-hidden="true"></span></button>' +
      '<div class="accordion__panel" id="' + id + '" role="region"><div>' + body + '</div></div>';
  }
  function bindAcc() {
    App.$$('.accordion__btn', panel).forEach(b => b.addEventListener('click', () => {
      b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'));
    }));
  }

  let current = null;
  const select = (id, focus) => {
    const t = teas.find(x => x.id === id) || teas[0];
    if (!t || (current && current.id === t.id)) return;
    const first = !current;
    current = t;
    tabs.forEach(tab => {
      const on = tab.dataset.id === t.id;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on) { moveThumb(tab); if (focus) tab.focus(); }
    });
    section.dataset.tea = t.id;
    dot.style.background = t.liquor;
    liquorLabel.textContent = 'Liquor: ' + t.liquorName;
    front.alt = 'Haathko Chai ' + t.name + ' box';
    cup.alt = 'A glass cup of brewed ' + t.name;

    const swap = () => { front.src = t.boxImg; cup.src = t.cupImg; };
    if (first || App.reduced) swap();
    else {
      flip.classList.remove('is-swapping'); void flip.offsetWidth; flip.classList.add('is-swapping');
      setTimeout(swap, 400);
    }
    render(t);
    document.dispatchEvent(new CustomEvent('tea:change', { detail: t }));
  };

  const liquorLabel = document.createElement('span');
  liquorLabel.style.cssText = 'width:auto;height:auto;background:none;box-shadow:none;border-radius:0';
  App.$('.teas__liquor', section).appendChild(liquorLabel);

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab.dataset.id));
    tab.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      select(n.dataset.id, true);
    });
  });

  flipBtn.addEventListener('click', () => {
    const on = flip.classList.toggle('is-flipped');
    flipBtn.textContent = on ? 'See the box' : 'See the cup';
  });

  window.addEventListener('resize', () => {
    const on = tabs.find(t => t.getAttribute('aria-selected') === 'true');
    if (on) moveThumb(on);
  });

  // allow other features (e.g. brew) to select a tea
  document.addEventListener('tea:select', e => select(e.detail));

  select(teas[0] && teas[0].id);
  // fonts can change tab widths after first paint
  if (document.fonts) document.fonts.ready.then(() => {
    const on = tabs.find(t => t.getAttribute('aria-selected') === 'true');
    if (on) moveThumb(on);
  });
});
