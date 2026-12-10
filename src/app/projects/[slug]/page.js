import Link from 'next/link';
import { notFound } from 'next/navigation';
import ParallaxCarousel from '@/components/ParallaxCarousel';
import BeforeAfter from '@/components/BeforeAfter';
import { PageHero, Cta } from '@/components/Sections';
import { projects } from '@/data/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.title}, ${p.city}`, description: p.summary } : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <PageHero crumbs={[{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects/' }, { label: p.title }]}
        lines={[p.title]} intro={p.summary} image={p.cover}
        note="PROJECT PAGE — one per project: facts, story, parallax photo gallery, before/after and the next project. Content is SAMPLE." />
      <section className="band dark on-dark" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="facts" style={{ marginTop: 0 }}>
            <div><small>City</small><b>{p.city}</b></div>
            <div><small>Type</small><b>{p.size}</b></div>
            <div><small>Area</small><b>{p.area}</b></div>
            <div><small>Service</small><b>{p.service}</b></div>
            <div><small>Year</small><b>{p.year}</b></div>
          </div>
        </div>
      </section>
      <section data-note="GALLERY — the same parallax gallery with every photo of the project.">
        <ParallaxCarousel variant="gallery" label={`${p.title} photos`}
          head={<div className="pc-head" style={{ paddingTop: 10 }}><span className="eyebrow">Gallery</span></div>}
          items={p.gallery.map((src, n) => ({ image: src, alt: `${p.title}, photo ${n + 1}` }))} />
      </section>
      <section className="band">
        <div className="wrap split">
          <div className="story">
            <span className="eyebrow">The story</span>
            <h3 style={{ marginTop: 20 }}>The brief</h3><p>{p.brief}</p>
            <h3>Our approach</h3><p>{p.approach}</p>
            <h3>Style</h3><p>{p.style}</p>
          </div>
          <div className="story">
            <span className="eyebrow">Scope</span>
            <ul className="scope" style={{ marginTop: 20 }}>{p.scope.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>
      {p.before && <BeforeAfter image={p.before} />}
      <Link href={`/projects/${next.slug}/`} className="next-proj" data-cursor="Next">
        <div className="img"><img src={next.cover} alt="" loading="lazy" /></div>
        <div className="txt"><span className="eyebrow">Next project</span><h3>{next.title}</h3><p style={{ opacity: 0.7, marginTop: 10 }}>{next.city} · {next.size}</p></div>
      </Link>
      <Cta />
    </>
  );
}
