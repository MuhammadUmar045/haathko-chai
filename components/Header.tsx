'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { nav } from '@/lib/data';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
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
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-header__inner wrap">
        <a className="brand" href="#top" aria-label="Haathko Chai home">
          <Image src="/images/seal-green.png" alt="" width={40} height={40} priority />
          <span>Haathko Chai</span>
        </a>
        <nav className={`nav${open ? ' is-open' : ''}`} id="site-nav" aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} onClick={() => setOpen(false)}>{n.label}</a></li>
            ))}
            <li className="nav__cta"><a className="btn btn--primary btn--sm" href="#trade" onClick={() => setOpen(false)}>Trade enquiries</a></li>
          </ul>
        </nav>
        <button className="nav-toggle" aria-controls="site-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
          <span className="sr-only">Menu</span>
        </button>
      </div>
    </header>
  );
}
