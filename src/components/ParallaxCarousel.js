'use client';

// Parallax gallery: tall rounded photos that drift inside their frames as the
// strip moves. No dragging needed:
// - PC (mouse/trackpad, 900px+): the section holds in place and normal page
//   scrolling moves the strip sideways. A sideways trackpad swipe works too.
// - Phones/tablets: a native sideways swipe with snapping (smooth on iPhone).

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DESKTOP = '(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const INTENSITY = 14; // how far (in %) each photo drifts inside its frame

export default function ParallaxCarousel({ items, head, variant = 'cards', label = 'Gallery' }) {
  const root = useRef(null);
  const viewport = useRef(null);
  const track = useRef(null);

  useGSAP(() => {
    const slides = gsap.utils.toArray('.pc-slide', track.current);
    const imgs = slides.map((s) => s.querySelector('img'));
    const bar = root.current.querySelector('.pc-bar i');
    const count = root.current.querySelector('.pc-count b');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // drift each photo by its distance from the screen centre, update counter
    const update = (progress) => {
      const vw = window.innerWidth;
      let nearest = 0;
      let best = Infinity;
      slides.forEach((s, i) => {
        const r = s.getBoundingClientRect();
        const off = (r.left + r.width / 2 - vw / 2) / vw;
        if (!still) imgs[i].style.transform = `translate3d(${(-off * INTENSITY).toFixed(2)}%,0,0)`;
        if (Math.abs(off) < best) { best = Math.abs(off); nearest = i; }
      });
      if (bar) bar.style.transform = `scaleX(${Math.max(0.04, progress)})`;
      if (count) count.textContent = String(nearest + 1).padStart(2, '0');
    };

    const mm = gsap.matchMedia();

    // PC: hold the section and turn page scroll into sideways movement
    mm.add(DESKTOP, () => {
      const distance = () => Math.max(0, track.current.scrollWidth - viewport.current.clientWidth);
      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (st) => update(st.progress),
          onRefresh: (st) => update(st.progress),
        },
      });

      // a sideways trackpad swipe scrolls the page, which moves the strip
      const el = root.current;
      const onWheel = (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        const st = tween.scrollTrigger;
        const y = window.scrollY;
        if ((e.deltaX < 0 && y <= st.start) || (e.deltaX > 0 && y >= st.end)) return;
        e.preventDefault();
        if (window.__lenis) window.__lenis.scrollTo(window.__lenis.targetScroll + e.deltaX);
        else window.scrollBy(0, e.deltaX);
      };
      el.addEventListener('wheel', onWheel, { passive: false });
      return () => el.removeEventListener('wheel', onWheel);
    });

    // phones/tablets: native sideways scroll, parallax follows it
    mm.add(`not all and ${DESKTOP}`, () => {
      gsap.set(track.current, { x: 0 });
      const vp = viewport.current;
      let raf = 0;
      const onScroll = () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const max = vp.scrollWidth - vp.clientWidth;
          update(max > 0 ? vp.scrollLeft / max : 0);
        });
      };
      vp.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
      return () => {
        cancelAnimationFrame(raf);
        vp.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      };
    });

    // re-measure once photos have loaded
    const refresh = () => ScrollTrigger.refresh();
    imgs.forEach((im) => im.complete || im.addEventListener('load', refresh, { once: true }));

    return () => mm.revert();
  }, { scope: root, dependencies: [items.length] });

  return (
    <div className={`pc pc-${variant}`} ref={root}>
      {head}
      <div className="pc-viewport" ref={viewport} role="region" aria-roledescription="carousel"
        aria-label={`${label}. Scroll or swipe sideways.`} tabIndex={0}>
        <div className="pc-track" ref={track}>
          {items.map((it, i) => {
            const inner = (
              <>
                <div className="pc-media">
                  <img src={it.image} alt={it.alt || it.title || ''} loading={i < 4 ? 'eager' : 'lazy'} />
                </div>
                {it.title && (
                  <div className="pc-cap">
                    <h3>{it.title}</h3>
                    {it.meta && <span>{it.meta}</span>}
                  </div>
                )}
              </>
            );
            return it.href
              ? <Link key={it.href} href={it.href} className="pc-slide" data-cursor="View">{inner}</Link>
              : <div key={i} className="pc-slide">{inner}</div>;
          })}
        </div>
      </div>
      <div className="pc-ui" aria-hidden="true">
        <span className="pc-count"><b>01</b> / {String(items.length).padStart(2, '0')}</span>
        <span className="pc-bar"><i /></span>
        <span className="pc-hint">Scroll</span>
      </div>
    </div>
  );
}
