'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav } from '@/data/site';

export default function Header() {
  const pathname = usePathname();
  // the menu remembers the page it was opened on, so changing page closes it
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const setOpen = (v) => setOpenOn(v ? pathname : null);
  const norm = (p) => (p || '/').replace(/\/$/, '') || '/';
  const isActive = (href) => norm(pathname) === norm(href) || norm(pathname).startsWith(norm(href) + '/');

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header id="hdr">
        <div className="wrap">
          <Link href="/" aria-label="Stellar Design Co. home"><span className="logo" /></Link>
          <nav className="main" aria-label="Main">
            {nav.filter((n) => n.href !== '/contact/').map((n) => (
              <Link key={n.href} href={n.href} className={isActive(n.href) ? 'active' : ''}>{n.label}</Link>
            ))}
          </nav>
          <div className="hdr-cta">
            <Link className="login" href="/login/">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
              Client login
            </Link>
            <Link className="btn" href="/contact/"><span>Book consultation</span></Link>
            <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><i /><i /></button>
          </div>
        </div>
      </header>

      <div id="menu" className={open ? 'open' : ''} role="dialog" aria-label="Menu" aria-hidden={!open} inert={!open}>
        <button className="close" onClick={() => setOpen(false)}>Close ✕</button>
        <div>
          <Link className={`big${norm(pathname) === '/' ? ' active' : ''}`} href="/">Home</Link>
          {nav.map((n) => <Link key={n.href} className={`big${isActive(n.href) ? ' active' : ''}`} href={n.href}>{n.label}</Link>)}
          <Link className={`big${isActive('/login/') ? ' active' : ''}`} href="/login/">Client login</Link>
        </div>
        <Link className="btn solid" href="/contact/"><span>Book a consultation</span></Link>
      </div>
    </>
  );
}
