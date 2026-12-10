'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { beforeAfterImage } from '@/data/site';

gsap.registerPlugin(ScrollTrigger);

export default function BeforeAfter({ image = beforeAfterImage }) {
  const box = useRef(null);
  const drag = useRef(false);
  const [pos, setPos] = useState(50);

  const fromEvent = (e) => {
    const r = box.current.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const o = { p: 85 };
    const st = ScrollTrigger.create({
      trigger: box.current, start: 'top 70%', once: true,
      onEnter: () => gsap.to(o, { p: 50, duration: 1.6, ease: 'power3.inOut', onUpdate: () => setPos(o.p) }),
    });
    return () => st.kill();
  }, []);

  const onKey = (e) => {
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5));
    if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5));
  };

  return (
    <section className="ba" data-note={'BEFORE / AFTER — drag to compare. The most convincing proof of work.\nShown on the home page and on every project page that has "before" photos.'}>
      <div className="wrap grid">
        <div>
          <span className="eyebrow">Transformation</span>
          <h2 style={{ marginTop: 20 }}>From bare shell<br />to <em>home.</em></h2>
          <p>Drag across to see a builder-handover flat before we started, and the day we handed back the keys.</p>
          <a className="btn" href="#projects" style={{ color: 'var(--teal)' }}><span>See the full project</span></a>
        </div>
        <div
          className="slider" ref={box} tabIndex={0} role="slider" aria-label="Before and after comparison"
          aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)} onKeyDown={onKey}
          onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); fromEvent(e); }}
          onPointerMove={(e) => drag.current && fromEvent(e)}
          onPointerUp={() => { drag.current = false; }}
        >
          <div className="before"><img src={image} alt="Before" draggable={false} /></div>
          <div className="after" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}><img src={image} alt="After" draggable={false} /></div>
          <span className="lab l">Before</span><span className="lab r">After</span>
          <div className="handle" style={{ left: `${pos}%` }}><i>‹ ›</i></div>
        </div>
      </div>
    </section>
  );
}
