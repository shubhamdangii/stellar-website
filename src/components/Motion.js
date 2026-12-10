'use client';

// Site-wide motion, mounted once in the root layout:
// - smooth scrolling (Lenis), reset to the top on every page change
// - the logo preloader, on the first visit only
// - scroll animations, re-run for each page after it renders
// Pages stay plain markup; this finds elements by class name.

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);
// iPhone/Android: the address bar growing and shrinking must not re-measure
// every animation mid-scroll (that made reveals jump or never fire).
ScrollTrigger.config({ ignoreMobileResize: true });

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Motion() {
  const pathname = usePathname();
  const loader = useRef(null);
  const cursor = useRef(null);
  const lenisRef = useRef(null);
  const firstRun = useRef(true);
  const [loaded, setLoaded] = useState(false);
  const [notes, setNotes] = useState(false);

  // smooth scroll + header + cursor + in-page links: set up once
  useEffect(() => {
    const reduce = reduced();
    let lenis = null;
    let tick = null;
    // smooth scrolling only with a mouse/trackpad; phones keep their own native
    // scrolling, which is smoother on iPhone and works with every animation
    const touch = window.matchMedia('(pointer: coarse)').matches;
    if (!reduce && !touch) {
      lenis = new Lenis({ lerp: 0.09 });
      lenisRef.current = lenis;
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      const el = id.length > 1 && document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.2 });
      else el.scrollIntoView({ behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);

    const hdr = document.getElementById('hdr');
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      hdr?.classList.toggle('solid', y > Math.min(window.innerHeight * 0.6, 420));
      hdr?.classList.toggle('hide', y > lastY && y > window.innerHeight);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let offMove = () => {};
    if (window.matchMedia('(pointer:fine)').matches) {
      const xTo = gsap.quickTo(cursor.current, 'x', { duration: 0.35, ease: 'power3' });
      const yTo = gsap.quickTo(cursor.current, 'y', { duration: 0.35, ease: 'power3' });
      const move = (e) => {
        xTo(e.clientX); yTo(e.clientY);
        const t = e.target.closest?.('[data-cursor]');
        cursor.current.classList.toggle('big', !!t);
        if (t) cursor.current.firstChild.textContent = t.dataset.cursor || 'View';
      };
      window.addEventListener('pointermove', move);
      offMove = () => window.removeEventListener('pointermove', move);
    }

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('load', refresh);
      offMove();
      if (tick) gsap.ticker.remove(tick);
      if (lenis) { lenis.destroy(); window.__lenis = null; }
    };
  }, []);

  // per-page animations: re-run whenever the page changes
  useGSAP(() => {
    const reduce = reduced();
    const first = firstRun.current;
    firstRun.current = false;

    // new page starts at the top, with the header visible
    if (!first) {
      lenisRef.current?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      document.getElementById('hdr')?.classList.remove('hide', 'solid');
    }

    const heroLines = '.hero h1 .ln>span, .page-hero h1 .ln>span';
    if (reduce) {
      gsap.set(`${heroLines}, .fade-up`, { y: 0, opacity: 1 });
      gsap.set('.hero .bg img', { scale: 1 });
      gsap.set('#stmt .w', { opacity: 1 });
      gsap.set('.steps .line i', { scaleY: 1 });
      setLoaded(true);
    } else {
      const intro = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
        .to('.hero .bg img', { scale: 1, duration: 2.4, ease: 'power2.out' }, 0)
        .to(heroLines, { y: 0, duration: 1.3, stagger: 0.12, ease: 'expo.out' }, 0.2)
        .to('.fade-up', { y: 0, opacity: 1, duration: 1, stagger: 0.08 }, 0.5);

      // safety net: if anything stalls (slow phone, tab in background), show the page anyway
      const safety = setTimeout(() => { intro.progress(1); setLoaded(true); lenisRef.current?.start(); }, 4500);
      intro.eventCallback('onComplete', () => clearTimeout(safety));

      if (first && loader.current) {
        lenisRef.current?.stop();
        gsap.set(loader.current, { clipPath: 'inset(0 0 0% 0)' });
        gsap.timeline({ defaults: { ease: 'power3.out' } })
          .to('#loader .logo', { opacity: 1, duration: 0.8 })
          .to('#loader .bar i', { scaleX: 1, duration: 1, ease: 'power2.inOut' }, '<')
          .to(loader.current, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, '+=.1')
          .add(() => intro.play(), '<.3')
          .add(() => { setLoaded(true); lenisRef.current?.start(); });
      } else {
        intro.play();
      }

      gsap.utils.toArray('.hero .bg, .page-hero .bg').forEach((bg) => {
        gsap.to(bg, { yPercent: 18, ease: 'none', scrollTrigger: { trigger: bg.parentElement, start: 'top top', end: 'bottom top', scrub: true } });
      });

      if (document.getElementById('stmt')) {
        gsap.to('#stmt .w', { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '#stmt', start: 'top 80%', end: 'bottom 45%', scrub: true } });
      }

      gsap.utils.toArray('main h2, .svc article, .post, .step, .faq details, .est-card, .phone, .pgrid .card, .svc-row, .values div, .about-img, .story, .dtable, .cinfo').forEach((el) => {
        gsap.from(el, { y: 44, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });

      if (document.querySelector('.steps')) {
        gsap.to('.steps .line i', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 60%', end: 'bottom 60%', scrub: true } });
      }
    }

    document.querySelectorAll('[data-count]').forEach((el) => {
      const o = { v: 0 };
      const end = +el.dataset.count;
      const suf = el.dataset.suffix || '';
      ScrollTrigger.create({
        trigger: el, start: 'top 92%', once: true,
        onEnter: () => gsap.to(o, { v: end, duration: reduce ? 0 : 1.8, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v) + suf; } }),
      });
    });

    if (document.getElementById('prog')) {
      ScrollTrigger.create({ trigger: '.phone', start: 'top 80%', once: true, onEnter: () => gsap.to('#prog', { width: '66%', duration: reduce ? 0 : 1.6, ease: 'power3.out' }) });
    }

    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(t);
  }, { dependencies: [pathname], revertOnUpdate: true });

  const toggleNotes = () => {
    const on = !notes;
    setNotes(on);
    document.body.classList.toggle('notes', on);
  };

  return (
    <>
      {!loaded && (
        <div id="loader" ref={loader} aria-hidden="true">
          <span className="logo" />
          <div className="bar"><i /></div>
        </div>
      )}
      <div className="cursor" ref={cursor} aria-hidden="true"><span>View</span></div>
      <button className={`notes-btn${notes ? ' on' : ''}`} onClick={toggleNotes}>
        {notes ? 'Hide build notes' : 'Show build notes'}
      </button>
    </>
  );
}
