/* Trade enquiry: validate, then open WhatsApp with a filled-in message.
   To use a backend later, replace send() with a fetch() call. */
App.feature('trade', (App) => {
  const form = App.$('[data-trade-form]');
  if (!form) return;
  const done = App.$('[data-trade-done]', form);
  const c = App.data.contact || {};

  // audience pills preselect the business type
  App.$$('[data-aud]').forEach(b => b.addEventListener('click', () => {
    App.$$('[data-aud]').forEach(x => x.classList.toggle('is-active', x === b));
    form.elements.type.value = b.dataset.aud;
    clearErr('type');
    form.elements.name.focus({ preventScroll: true });
    form.scrollIntoView({ behavior: App.reduced ? 'auto' : 'smooth', block: 'center' });
  }));

  const rules = {
    name: v => v.trim().length >= 2 || 'Enter your name.',
    business: v => v.trim().length >= 2 || 'Enter your business name.',
    type: v => !!v || 'Choose your business type.',
    city: v => v.trim().length >= 2 || 'Enter your city.',
    phone: v => /^[+\d][\d\s-]{8,15}$/.test(v.trim()) || 'Enter a mobile number with at least 10 digits.'
  };

  function setErr(name, msg) {
    const f = form.elements[name].closest('.field');
    f.classList.add('has-error');
    form.elements[name].setAttribute('aria-invalid', 'true');
    form.elements[name].setAttribute('aria-describedby', 'err-' + name);
    const p = App.$('[data-error-for="' + name + '"]', form);
    p.id = 'err-' + name; p.textContent = msg;
  }
  function clearErr(name) {
    const f = form.elements[name].closest('.field');
    f.classList.remove('has-error');
    form.elements[name].removeAttribute('aria-invalid');
    App.$('[data-error-for="' + name + '"]', form).textContent = '';
  }

  Object.keys(rules).forEach(n => form.elements[n].addEventListener('input', () => {
    if (form.elements[n].closest('.field').classList.contains('has-error') && rules[n](form.elements[n].value) === true) clearErr(n);
  }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    let first = null;
    Object.entries(rules).forEach(([n, rule]) => {
      const ok = rule(form.elements[n].value);
      if (ok === true) clearErr(n); else { setErr(n, ok); first = first || form.elements[n]; }
    });
    if (first) { first.focus(); return; }

    const teas = App.$$('input[name="teas"]:checked', form).map(i => i.value).join(', ') || 'Not sure yet';
    const msg = [
      'Trade enquiry for Haathko Chai',
      'Name: ' + form.elements.name.value.trim(),
      'Business: ' + form.elements.business.value.trim() + ' (' + form.elements.type.value + ')',
      'City: ' + form.elements.city.value.trim(),
      'Mobile: ' + form.elements.phone.value.trim(),
      'Teas: ' + teas,
      form.elements.message.value.trim() ? 'Details: ' + form.elements.message.value.trim() : ''
    ].filter(Boolean).join('\n');

    window.open('https://wa.me/' + c.phoneIntl + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    done.hidden = false;
    App.$('button', done).focus();
  });

  App.$('[data-trade-again]', form).addEventListener('click', () => {
    form.reset(); done.hidden = true; form.elements.name.focus();
  });

  // footer licences from data
  const dl = App.$('[data-licences]');
  if (dl) dl.innerHTML = (App.data.licences || []).map(l =>
    '<div><dt>' + App.escape(l.label) + '</dt><dd class="' + (l.value ? '' : 'is-empty') + '">' + (l.value ? App.escape(l.value) : 'To be added') + '</dd></div>'
  ).join('');
});
