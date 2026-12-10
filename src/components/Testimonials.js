'use client';

import { useEffect, useState } from 'react';
import { testimonials } from '@/data/site';

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [fade, setFade] = useState(false);

  const go = (n) => {
    setFade(true);
    setTimeout(() => { setI(n); setFade(false); }, 350);
  };

  useEffect(() => {
    const t = setTimeout(() => go((i + 1) % testimonials.length), 6500);
    return () => clearTimeout(t);
  }, [i]);

  const t = testimonials[i];
  const style = { transition: 'opacity .35s, transform .35s', opacity: fade ? 0 : 1, transform: fade ? 'translateY(-10px)' : 'none' };

  return (
    <section className="testi" data-note={'TESTIMONIALS — rotating quotes (PLACEHOLDERS, replace before launch). Later: Google reviews + short video testimonials.\nAfter handover, an automated WhatsApp/email asks happy clients for a review and a referral.'}>
      <div className="wrap">
        <span className="eyebrow">Kind words</span>
        <p className="q" style={style}>“{t.quote}”</p>
        <div className="who" style={style}>{t.who}</div>
        <div className="dots">
          {testimonials.map((_, n) => (
            <button key={n} className={n === i ? 'on' : ''} aria-label={`Testimonial ${n + 1}`} onClick={() => go(n)} />
          ))}
        </div>
      </div>
    </section>
  );
}
