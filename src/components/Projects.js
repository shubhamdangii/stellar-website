'use client';

import { useState } from 'react';
import Link from 'next/link';
import ParallaxCarousel from './ParallaxCarousel';
import { filters, projects } from '@/data/site';

const toSlide = (p) => ({
  image: p.cover, title: p.title, tag: p.tag, href: `/projects/${p.slug}/`,
  meta: `${p.city} · ${p.size} · ${p.area}`, alt: `${p.title}, ${p.city}`,
});

// Home page: the parallax carousel of featured projects.
export function ProjectsCarousel() {
  return (
    <section className="projects on-dark" data-note={'PORTFOLIO — draggable parallax carousel: drag or swipe the strip, photos drift inside their frames.\nArrows, keyboard and the progress bar also move it. Each card opens its own project page.\nPhotos are SAMPLES until the client sends real ones.'}>
      <div className="wrap head">
        <div>
          <span className="eyebrow">Selected work</span>
          <h2 style={{ marginTop: 20 }}>Spaces with<br /><em>a story.</em></h2>
        </div>
        <Link className="btn" href="/projects/"><span>All projects</span></Link>
      </div>
      <ParallaxCarousel items={projects.map(toSlide)} label="Selected projects" />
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
