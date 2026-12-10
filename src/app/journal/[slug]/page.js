import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, PostCard, Cta } from '@/components/Sections';
import { posts } from '@/data/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.intro } : {};
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = posts.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHero crumbs={[{ label: 'Journal', href: '/journal/' }, { label: p.cat }, { label: p.read }]} lines={[p.title]}
        note="ARTICLE PAGE — one per journal post. SAMPLE text." />
      <section className="band">
        <div className="article-img" style={{ padding: '0 var(--pad)' }}><img src={p.image} alt="" /></div>
        <article className="article wrap">
          <p className="lede">{p.intro}</p>
          {p.body.map(([h, t]) => (<div key={h}><h2>{h}</h2><p>{t}</p></div>))}
          <p className="sample">Sample article. The studio will replace this with her own writing.</p>
          <p style={{ marginTop: 30 }}><Link className="more" href="/journal/">← All articles</Link></p>
        </article>
      </section>
      <section className="journal" style={{ background: 'var(--sand)' }}>
        <div className="wrap"><span className="eyebrow">Keep reading</span><div className="jgrid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}>{others.map((o) => <PostCard key={o.slug} p={o} />)}</div></div>
      </section>
      <Cta />
    </>
  );
}
