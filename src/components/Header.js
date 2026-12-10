'use client';

import { useEffect, useState } from 'react';
import { nav } from '@/data/site';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('close-menu', close);
    return () => window.removeEventListener('close-menu', close);
  }, []);

  return (
    <>
      <header id="hdr">
        <div className="wrap">
          <a href="#top" aria-label="Stellar Design Co. home"><span className="logo" /></a>
          <nav className="main" aria-label="Main">
            {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
          <div className="hdr-cta">
            <a className="login" href="#portal">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
              Client login
            </a>
            <a className="btn" href="#contact"><span>Book consultation</span></a>
            <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><i /><i /></button>
          </div>
        </div>
      </header>

      <div id="menu" className={open ? 'open' : ''} role="dialog" aria-label="Menu" aria-hidden={!open}>
        <button className="close" onClick={() => setOpen(false)}>Close ✕</button>
        <div>
          {nav.map((n) => <a key={n.href} className="big" href={n.href}>{n.label}</a>)}
          <a className="big" href="#portal">Client login</a>
        </div>
        <a className="btn solid" href="#contact"><span>Book a consultation</span></a>
      </div>
    </>
  );
}
