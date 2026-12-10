'use client';

// Draggable image carousel with parallax: drag or swipe the strip, and each
// photo slides more slowly than its frame. Also works with the arrow buttons
// and the left/right keys. Built on GSAP Draggable + Inertia (both free).

import { useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(Draggable, InertiaPlugin, useGSAP);

const PARALLAX = 0.12; // how far the photo drifts inside its frame (share of frame width)

export default function ParallaxCarousel({ items, variant = 'cards', label = 'Gallery' }) {
  const root = useRef(null);
  const viewport = useRef(null);
  const track = useRef(null);
  const api = useRef({});
  const dragged = useRef(false);
  const [index, setIndex] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const slides = gsap.utils.toArray('.pc-slide', track.current);
    const imgs = slides.map((s) => s.querySelector('img'));
    const bar = root.current.querySelector('.pc-bar i');
    let maxX = 0;
    let snaps = [];

    const measure = () => {
      maxX = Math.max(0, track.current.scrollWidth - viewport.current.clientWidth);
      snaps = slides.map((s) => -Math.min(s.offsetLeft - slides[0].offsetLeft, maxX));
    };

    const update = () => {
      const x = gsap.getProperty(track.current, 'x');
      const vw = viewport.current.clientWidth;
      const pad = slides[0].offsetLeft;
      if (!reduce) {
        slides.forEach((s, i) => {
          const center = s.offsetLeft + s.offsetWidth / 2 + x - pad;
          const offset = (center - vw / 2) / vw; // -1 … 1 across the screen
          gsap.set(imgs[i], { xPercent: -offset * PARALLAX * 100 });
        });
      }
      const p = maxX ? -x / maxX : 0;
      gsap.set(bar, { width: `${Math.max(8, p * 100)}%` });
      let nearest = 0;
      snaps.forEach((sx, i) => { if (Math.abs(sx - x) < Math.abs(snaps[nearest] - x)) nearest = i; });
      setIndex(nearest);
      const start = x > -4;
      const end = x < -maxX + 4;
      setEdge((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    };

    measure();
    const drag = Draggable.create(track.current, {
      type: 'x',
      trigger: viewport.current,
      bounds: { minX: -maxX, maxX: 0 },
      inertia: !reduce,
      edgeResistance: 0.85,
      allowNativeTouchScrolling: true,
      dragClickables: true,
      minimumMovement: 6,
      snap: { x: (v) => gsap.utils.snap(snaps, v) },
      onPress() { dragged.current = false; },
      onDragStart() { dragged.current = true; },
      onDrag: update,
      onThrowUpdate: update,
      onThrowComplete: update,
    })[0];

    const goTo = (i) => {
      const n = gsap.utils.clamp(0, slides.length - 1, i);
      gsap.to(track.current, {
        x: snaps[n], duration: reduce ? 0 : 0.9, ease: 'power3.out',
        onUpdate: update, onComplete: () => { drag.update(); update(); },
      });
    };
    api.current.goTo = goTo;
    api.current.current = () => {
      const x = gsap.getProperty(track.current, 'x');
      let nearest = 0;
      snaps.forEach((sx, i) => { if (Math.abs(sx - x) < Math.abs(snaps[nearest] - x)) nearest = i; });
      return nearest;
    };

    const onResize = () => {
      measure();
      drag.applyBounds({ minX: -maxX, maxX: 0 });
      gsap.set(track.current, { x: gsap.utils.clamp(-maxX, 0, gsap.getProperty(track.current, 'x')) });
      drag.update();
      update();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(viewport.current);
    imgs.forEach((im) => im.complete || im.addEventListener('load', onResize, { once: true }));
    update();

    return () => ro.disconnect();
  }, { scope: root, dependencies: [items.length] });

  const step = (dir) => api.current.goTo?.(api.current.current() + dir);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  };

  // a drag must not count as a click on the link underneath
  const guardClick = (e) => { if (dragged.current) e.preventDefault(); };

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div className={`pc ${variant === 'gallery' ? 'gallery' : ''}`} ref={root}>
      <div className="pc-viewport" ref={viewport} tabIndex={0} role="region" aria-roledescription="carousel"
        aria-label={`${label}. Drag, swipe or use the arrow keys.`} onKeyDown={onKey} data-cursor="Drag">
        <div className="pc-track" ref={track}>
          {items.map((it, i) => {
            const inner = (
              <>
                <div className="pc-media">
                  <img src={it.image} alt={it.alt || it.title || ''} draggable={false} loading={i < 3 ? 'eager' : 'lazy'} />
                  {it.tag && <span className="tag">{it.tag}</span>}
                </div>
                {(it.title || it.meta) && (
                  <div className="pc-cap">
                    <div>
                      {it.title && <h3>{it.title}</h3>}
                      {it.meta && <div className="meta">{it.meta}</div>}
                    </div>
                    {it.href && <span className="arrow" aria-hidden="true">→</span>}
                  </div>
                )}
              </>
            );
            return it.href
              ? <Link key={it.href + i} href={it.href} className="pc-slide" onClick={guardClick} draggable={false}>{inner}</Link>
              : <div key={i} className="pc-slide">{inner}</div>;
          })}
        </div>
      </div>
      <div className="pc-ui">
        <div className="pc-count" aria-live="polite"><b>{pad(index + 1)}</b> / {pad(items.length)}</div>
        <div className="pc-bar" aria-hidden="true"><i /></div>
        <span className="pc-hint" aria-hidden="true">Drag to explore</span>
        <div className="pc-btns">
          <button type="button" aria-label="Previous" onClick={() => step(-1)} disabled={edge.start}>←</button>
          <button type="button" aria-label="Next" onClick={() => step(1)} disabled={edge.end}>→</button>
        </div>
      </div>
    </div>
  );
}
