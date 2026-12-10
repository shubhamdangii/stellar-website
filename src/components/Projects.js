'use client';

import { useState } from 'react';
import { filters, projects } from '@/data/site';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  return (
    <section className="projects on-dark" id="projects" data-note={'PORTFOLIO — pinned horizontal gallery on desktop, swipe on mobile.\nFilter by type. Each card will open a project page: gallery, before/after, scope, city, area.\nProjects will be added from the admin panel (Supabase), no developer needed.'}>
      <div className="wrap head">
        <div>
          <span className="eyebrow">Selected work</span>
          <h2 style={{ marginTop: 20 }}>Spaces with<br /><em>a story.</em></h2>
        </div>
        <div className="filters">
          {filters.map((f) => (
            <button key={f.id} className={filter === f.id ? 'on' : ''} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
          ))}
        </div>
      </div>
      <div className="ptrack" id="ptrack">
        {projects.map((p) => (
          <article key={p.title} className={`pcard${filter !== 'all' && !p.types.includes(filter) ? ' dim' : ''}`} data-cursor="">
            <div className="img">
              <img loading="lazy" src={p.image} alt={`${p.title}, ${p.city}`} />
              <span className="tag">{p.tag}</span>
            </div>
            <h3>{p.title}</h3>
            <div className="meta"><span>{p.city}</span><span>{p.size}</span><span>{p.area}</span></div>
          </article>
        ))}
        <div className="pcard end"><a href="#projects">View all<br />projects →</a></div>
      </div>
    </section>
  );
}
