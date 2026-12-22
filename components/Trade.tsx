'use client';

import Wordmark from './Wordmark';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { contact } from '@/lib/data';

type Field = 'name' | 'business' | 'type' | 'city' | 'phone' | 'email';
type Values = Record<Field, string> & { message: string; teas: string[] };

const empty: Values = { name: '', business: '', type: '', city: '', phone: '', email: '', message: '', teas: ['Black Tea'] };

const rules: Record<Field, (v: string) => true | string> = {
  name: (v) => v.trim().length >= 2 || 'Enter your name.',
  business: (v) => v.trim().length >= 2 || 'Enter your business name.',
  type: (v) => !!v || 'Choose your business type.',
  city: (v) => v.trim().length >= 2 || 'Enter your city.',
  email: (v) => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter a valid email address.',
  phone: (v) => /^\+?[\d -]+$/.test(v.trim()) && /^[0-9]{10,15}$/.test(v.replace(/\D/g, '')) || 'Enter a mobile number with 10 to 15 digits.'
};

const audiences = [
  { label: 'Retailers', value: 'Retailer' },
  { label: 'Tea boutiques', value: 'Tea boutique' },
  { label: 'Hotels', value: 'Hotel / restaurant' }
];

const types = ['Retailer', 'Tea boutique', 'Hotel / restaurant', 'Distributor', 'Other'];

/** Trade enquiry: validates, then opens WhatsApp with the message filled in.
    To send to a backend instead, replace the window.open call in submit(). */
export default function Trade() {
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const set = (k: keyof Values, val: string) => {
    setV((s) => ({ ...s, [k]: val }));
    if (k in rules && errors[k as Field] && rules[k as Field](val) === true) {
      setErrors((e) => ({ ...e, [k]: undefined }));
    }
  };

  const toggleTea = (t: string) =>
    setV((s) => ({ ...s, teas: s.teas.includes(t) ? s.teas.filter((x) => x !== t) : [...s.teas, t] }));

  const pickAudience = (value: string) => {
    set('type', value);
    setErrors((e) => ({ ...e, type: undefined }));
    form.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    form.current?.querySelector<HTMLInputElement>('#tf-name')?.focus({ preventScroll: true });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<Field, string>> = {};
    (Object.keys(rules) as Field[]).forEach((k) => {
      const ok = rules[k](v[k]);
      if (ok !== true) next[k] = ok;
    });
    setErrors(next);
    const first = (Object.keys(rules) as Field[]).find((k) => next[k]);
    if (first) { form.current?.querySelector<HTMLElement>(`#tf-${first}`)?.focus(); return; }

    const msg = [
      'Trade enquiry for Haathko Chai™',
      `Name: ${v.name.trim()}`,
      `Business: ${v.business.trim()} (${v.type})`,
      `City: ${v.city.trim()}`,
      `Mobile: ${v.phone.trim()}`,
      v.email.trim() ? `Email: ${v.email.trim()}` : '',
      `Teas: ${v.teas.join(', ') || 'Not sure yet'}`,
      v.message.trim() ? `Details: ${v.message.trim()}` : ''
    ].filter(Boolean).join('\n');

    window.open(`https://wa.me/${contact.phoneIntl}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    setDone(true);
  };

  const field = (k: Field, label: string, input: React.ReactNode) => (
    <div className={`field${errors[k] ? ' has-error' : ''}`}>
      <label htmlFor={`tf-${k}`}>{label}</label>
      {input}
      <p className="field__error" id={`err-${k}`}>{errors[k]}</p>
    </div>
  );
  const aria = (k: Field) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `err-${k}` : undefined });

  return (
    <section className="trade section section--dark" id="trade">
      <div className="wrap trade__grid">
        <div className="trade__copy" data-reveal>
          <p className="eyebrow">For retailers, tea boutiques and hotels</p>
          <h2>Stock <Wordmark /></h2>
          <p className="lead">
            We supply tea to retailers, tea boutiques and hotels directly from the factory.
            Tell us what you need and we&apos;ll reply with samples, pricing and lead times.
          </p>
          <ul className="audience">
            {audiences.map((a) => (
              <li key={a.value}>
                <button type="button" className={v.type === a.value ? 'is-active' : undefined} onClick={() => pickAudience(a.value)}>{a.label}</button>
              </li>
            ))}
          </ul>
          <div className="contact-card">
            <a className="contact-card__row" href={`tel:${contact.phoneTel}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
              <span><small>Call or WhatsApp</small>{contact.phoneDisplay}</span>
            </a>
            <a className="contact-card__row" href={`https://wa.me/${contact.phoneIntl}`} target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20z" /></svg>
              <span><small>WhatsApp</small>Message us directly</span>
            </a>
          </div>
        </div>

        <form className="trade-form" ref={form} onSubmit={submit} noValidate data-reveal>
          {field('name', 'Your name', <input id="tf-name" name="name" autoComplete="name" value={v.name} onChange={(e) => set('name', e.target.value)} {...aria('name')} />)}
          {field('business', 'Business name', <input id="tf-business" name="business" autoComplete="organization" value={v.business} onChange={(e) => set('business', e.target.value)} {...aria('business')} />)}
          <div className="field-row">
            {field('type', 'Business type', (
              <select id="tf-type" name="type" value={v.type} onChange={(e) => set('type', e.target.value)} {...aria('type')}>
                <option value="">Choose one</option>
                {types.map((t) => <option key={t}>{t}</option>)}
              </select>
            ))}
            {field('city', 'City', <input id="tf-city" name="city" autoComplete="address-level2" value={v.city} onChange={(e) => set('city', e.target.value)} {...aria('city')} />)}
          </div>
          {field('phone', 'Mobile number', <input id="tf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={(e) => set('phone', e.target.value)} {...aria('phone')} />)}
          {field('email', 'Your email (optional)', <input id="tf-email" name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => set('email', e.target.value)} {...aria('email')} />)}
          <fieldset className="field field--choices">
            <legend>Teas you&apos;re interested in</legend>
            {['Black Tea', 'Green Tea'].map((t) => (
              <label className="chip" key={t}>
                <input type="checkbox" checked={v.teas.includes(t)} onChange={() => toggleTea(t)} />
                <span>{t}</span>
              </label>
            ))}
          </fieldset>
          <div className="field">
            <label htmlFor="tf-msg">Quantity and anything else <span className="optional">(optional)</span></label>
            <textarea id="tf-msg" name="message" rows={3} placeholder="e.g. 200 boxes a month, need samples first" value={v.message} onChange={(e) => set('message', e.target.value)} />
          </div>
          <button className="btn btn--green btn--block" type="submit">Send enquiry on WhatsApp</button>
          <p className="trade-form__note">Opens WhatsApp with your details filled in, ready to send to {contact.phoneDisplay}.</p>

          {done && (
            <div className="trade-form__done">
              <span className="brand-seal"><Image src="/images/seal-green.png" alt="" width={80} height={80} /><sup aria-hidden="true">™</sup></span>
              <h3>Enquiry ready to send</h3>
              <p>WhatsApp has opened in a new tab. If it didn&apos;t, call us on <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>.</p>
              <button className="btn btn--outline" type="button" autoFocus onClick={() => { setV(empty); setErrors({}); setDone(false); }}>
                Write another enquiry
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
