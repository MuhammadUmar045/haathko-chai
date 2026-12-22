'use client';

import Wordmark from './Wordmark';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { contact, nav } from '@/lib/data';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <div className="announce">
        <p className="wrap">
          <span className="announce__lead">Now taking trade orders for the new season.{' '}</span>
          <a href={`tel:${contact.phoneTel}`}>Call {contact.phoneDisplay}</a>
        </p>
      </div>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
        <div className="site-header__inner wrap">
          <a className="brand" href="#top" aria-label="Haathko Chai™ home">
            <span className="brand-seal"><Image src="/images/seal-green.png" alt="" width={44} height={44} priority /><sup aria-hidden="true">™</sup></span>
            <span className="brand__text">
              <span className="brand__name"><Wordmark /></span>
              <span className="brand__sub">Farabari Tea™ Garden</span>
            </span>
          </a>
          <nav className={`nav${open ? ' is-open' : ''}`} id="site-nav" aria-label="Main">
            <ul>
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} onClick={() => setOpen(false)}>{n.label}</a></li>
              ))}
            </ul>
            <a className="btn btn--primary btn--sm nav__cta" href="#trade" onClick={() => setOpen(false)}>Trade enquiries</a>
          </nav>
          <button className="nav-toggle" aria-controls="site-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </header>
    </>
  );
}
