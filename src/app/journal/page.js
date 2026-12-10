import { PageHero, PostCard, Instagram, Cta } from '@/components/Sections';
import { posts, img } from '@/data/site';

export const metadata = { title: 'Journal', description: 'Room guides, material explainers and city tips from Stellar Design Co.' };

export default function JournalPage() {
  return (
    <>
      <PageHero eyebrow="Journal" lines={['Ideas &', <><em>guides.</em></>]}
        intro="Room guides, material explainers and city-specific tips, from our studio to your home."
        image={img('1505691938895-1758d7feb511', 2000)}
        note="JOURNAL (BLOG) — every article gets its own page, which helps Google find the site. Articles are SAMPLES." />
      <section className="journal"><div className="wrap"><div className="jgrid all">{posts.map((p) => <PostCard key={p.slug} p={p} />)}</div></div></section>
      <Instagram />
      <Cta />
    </>
  );
}
