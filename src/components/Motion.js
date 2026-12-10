'use client';

// Page-wide motion: smooth scrolling, preloader, hero intro and the scroll
// animations for every section. Sections stay plain markup; this component
// finds them by class name once the page has mounted.

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Motion() {
  const loader = useRef(null);
  const cursor = useRef(null);
  const [notes, setNotes] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const q = (s) => document.querySelectorAll(s);
    let lenis = null;

    if (!reduce) {
      lenis = new Lenis({ lerp: 0.09 });
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // in-page links scroll smoothly
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      const el = id.length > 1 && document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      window.dispatchEvent(new Event('close-menu'));
      if (lenis) lenis.scrollTo(el, { offset: id === '#top' ? 0 : -20, duration: 1.4 });
      else el.scrollIntoView({ behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);

    // preloader + hero
    if (reduce) {
      gsap.set('.hero h1 .ln>span, .fade-up', { y: 0, opacity: 1 });
      gsap.set('.hero .bg img', { scale: 1 });
      setLoaded(true);
    } else {
      lenis.stop();
      gsap.set(loader.current, { clipPath: 'inset(0 0 0% 0)' });
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .to('#loader .logo', { opacity: 1, duration: 0.9 })
        .to('#loader .bar i', { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, '<')
        .to(loader.current, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, '+=.15')
        .to('.hero .bg img', { scale: 1, duration: 2.4, ease: 'power2.out' }, '<.2')
        .to('.hero h1 .ln>span', { y: 0, duration: 1.3, stagger: 0.12, ease: 'expo.out' }, '<.4')
        .to('.hero .fade-up', { y: 0, opacity: 1, duration: 1, stagger: 0.1 }, '<.5')
        .add(() => { setLoaded(true); lenis.start(); });
      gsap.to('.hero .bg', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }

    // statement words light up
    if (reduce) gsap.set('#stmt .w', { opacity: 1 });
    else gsap.to('#stmt .w', { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '#stmt', start: 'top 80%', end: 'bottom 45%', scrub: true } });

    // counters
    q('[data-count]').forEach((el) => {
      const o = { v: 0 };
      const end = +el.dataset.count;
      const suf = el.dataset.suffix || '';
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => gsap.to(o, { v: end, duration: reduce ? 0 : 1.8, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v) + suf; } }),
      });
    });

    // headings and cards rise in
    if (!reduce) {
      gsap.utils.toArray('h2, .svc article, .post, .step, .faq details, .est-card, .phone').forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
      });
    }

    // portfolio scrolls sideways on desktop
    const mm = gsap.matchMedia();
    mm.add('(min-width: 821px)', () => {
      if (reduce) return;
      const track = document.getElementById('ptrack');
      const dist = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#projects', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
    });

    // process line draws
    if (reduce) gsap.set('.steps .line i', { scaleY: 1 });
    else gsap.to('.steps .line i', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 60%', end: 'bottom 60%', scrub: true } });

    // portal progress bar
    ScrollTrigger.create({ trigger: '.phone', start: 'top 75%', once: true, onEnter: () => gsap.to('#prog', { width: '66%', duration: reduce ? 0 : 1.6, ease: 'power3.out' }) });

    // header: solid after the hero, hides while scrolling down
    const hdr = document.getElementById('hdr');
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      hdr.classList.toggle('solid', y > window.innerHeight * 0.8);
      hdr.classList.toggle('hide', y > lastY && y > window.innerHeight);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // cursor grows over project cards and posts
    const offs = [];
    if (window.matchMedia('(pointer:fine)').matches) {
      const xTo = gsap.quickTo(cursor.current, 'x', { duration: 0.35, ease: 'power3' });
      const yTo = gsap.quickTo(cursor.current, 'y', { duration: 0.35, ease: 'power3' });
      const move = (e) => { xTo(e.clientX); yTo(e.clientY); };
      window.addEventListener('pointermove', move);
      offs.push(() => window.removeEventListener('pointermove', move));
      q('[data-cursor]').forEach((el) => {
        const on = () => cursor.current.classList.add('big');
        const off = () => cursor.current.classList.remove('big');
        el.addEventListener('mouseenter', on);
        el.addEventListener('mouseleave', off);
        offs.push(() => { el.removeEventListener('mouseenter', on); el.removeEventListener('mouseleave', off); });
      });
    }

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('load', refresh);
      offs.forEach((f) => f());
      mm.revert();
      if (lenis) { lenis.destroy(); window.__lenis = null; }
    };
  });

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
      <div className="cursor" ref={cursor}><span>View</span></div>
      <button className={`notes-btn${notes ? ' on' : ''}`} onClick={toggleNotes}>
        {notes ? 'Hide build notes' : 'Show build notes'}
      </button>
    </>
  );
}
