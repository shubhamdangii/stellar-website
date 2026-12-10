'use client';

import { useState } from 'react';
import Link from 'next/link';
import ParallaxCarousel from './ParallaxCarousel';
import { filters, projects } from '@/data/site';

const toSlide = (p) => ({
  image: p.cover, title: p.title, tag: p.tag, href: `/projects/${p.slug}/`,
  meta: `${p.city} · ${p.size}`, alt: `${p.title}, ${p.city}`,
});

// Home page: the parallax gallery of featured projects.
export function ProjectsCarousel() {
  return (
    <section data-note={'PORTFOLIO — parallax gallery. On PC the section holds and scrolling moves it sideways; on phones it is a sideways swipe.\nPhotos drift inside their frames as they move. Each card opens its project page. Photos are SAMPLES.'}>
      <ParallaxCarousel
        items={projects.map(toSlide)}
        label="Selected projects"
        head={(
          <div className="pc-head">
            <div><span className="eyebrow">Selected work</span><h2 style={{ marginTop: 16 }}>Spaces with <em>a story.</em></h2></div>
            <Link className="more" href="/projects/" style={{ marginTop: 0 }}>All projects →</Link>
          </div>
        )}
      />
    </section>
  );
}

// Projects page: filterable grid of every project.
export function ProjectsGrid() {
  const [filter, setFilter] = useState('all');
  return (
    <>
      <div className="filters light" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f.id} className={filter === f.id ? 'on' : ''} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
        ))}
      </div>
      <div className="pgrid">
        {projects.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}/`} data-cursor="View"
            className={`card${filter !== 'all' && !p.types.includes(filter) ? ' hidden' : ''}`}>
            <div className="img"><img loading="lazy" src={p.cover} alt={`${p.title}, ${p.city}`} /><span className="tag">{p.tag}</span></div>
            <h3>{p.title}</h3>
            <div className="meta"><span>{p.city}</span><span>{p.size}</span><span>{p.area}</span></div>
          </Link>
        ))}
      </div>
    </>
  );
}
