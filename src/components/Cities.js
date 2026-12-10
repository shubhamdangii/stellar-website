'use client';

// Cities drawn as a constellation: each city is a star at its real map
// position, joined to the Delhi studio.

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { cities } from '@/data/site';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const X = (lon) => 70 + ((lon - 72.2) / (78 - 72.2)) * 440;
const Y = (lat) => 40 + ((29.4 - lat) / (29.4 - 18)) * 560;

// fixed "star dust" so server and browser draw the same picture
const dust = Array.from({ length: 70 }, (_, i) => {
  const r = (n) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
  return { cx: +(r(1) * 600).toFixed(1), cy: +(r(2) * 640).toFixed(1), r: +(r(3) * 1.2 + 0.3).toFixed(2) };
});

const home = cities[0];
const curves = cities.slice(1).map((c) => {
  const hx = X(home.lon), hy = Y(home.lat), cx = X(c.lon), cy = Y(c.lat);
  return `M${hx} ${hy} Q ${(hx + cx) / 2 + 40} ${(hy + cy) / 2} ${cx} ${cy}`;
});
const links = `M${X(73.71)} ${Y(24.58)} L${X(74.63)} ${Y(25.35)} L${X(75.79)} ${Y(26.91)} M${X(72.88)} ${Y(19.08)} L${X(73.86)} ${Y(18.52)}`;

export default function Cities() {
  const [active, setActive] = useState(0);
  const sky = useRef(null);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    sky.current.querySelectorAll('.ln.curve').forEach((p) => {
      const L = p.getTotalLength();
      gsap.set(p, { strokeDasharray: L, strokeDashoffset: L });
    });
    gsap.timeline({ scrollTrigger: { trigger: sky.current, start: 'top 75%' } })
      .from('.g', { opacity: 0, scale: 0, transformOrigin: 'center', stagger: 0.12, duration: 0.8, ease: 'back.out(2)' })
      .to('.ln.curve', { strokeDashoffset: 0, duration: 1.4, stagger: 0.1, ease: 'power2.inOut' }, '<.2');
    gsap.to('.halo', { attr: { r: '+=6' }, opacity: 0.2, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.3 });
  }, { scope: sky });

  return (
    <section className="cities on-dark" id="cities" data-note={'CITIES — "Stellar" as a constellation: each city is a star joined to the Delhi studio (real map positions).\nHover a city to light it up; later each opens a city page such as "Interior designer in Pune" for local Google search.'}>
      <div className="wrap grid">
        <div>
          <span className="eyebrow">Where we work</span>
          <h2 style={{ marginTop: 20 }}>One studio.<br /><em>Many cities.</em></h2>
          <p>Design is led by our core team in New Delhi. On site, trusted local contractors and a supervisor report to us daily.</p>
          <ul className="citylist">
            {cities.map((c, i) => (
              <li key={c.name} className={active === i ? 'on' : ''} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
                <b>{c.name}</b><span>{c.projects} projects</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="sky">
          <svg ref={sky} viewBox="0 0 600 640" role="img" aria-label="Map of cities served, joined to the Delhi studio">
            {dust.map((d, i) => <circle key={i} className="dust" cx={d.cx} cy={d.cy} r={d.r} />)}
            {curves.map((d) => <path key={d} className="ln curve" d={d} />)}
            <path className="ln" style={{ strokeDasharray: '3 5' }} d={links} />
            {cities.map((c, i) => {
              const x = X(c.lon), y = Y(c.lat), left = c.lon < 73;
              return (
                <g key={c.name} className={`g${active === i ? ' on' : ''}`} onMouseEnter={() => setActive(i)}>
                  <circle className="halo" cx={x} cy={y} r={8 + c.projects * 0.6} />
                  <circle className="st" cx={x} cy={y} r={c.home ? 6 : 4} />
                  <text x={x + (left ? -16 : 18)} y={y + 4} textAnchor={left ? 'end' : 'start'}>{c.name}</text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
