import { ProjectsGrid } from '@/components/Projects';
import BeforeAfter from '@/components/BeforeAfter';
import { PageHero, Cta } from '@/components/Sections';
import { img } from '@/data/site';

export const metadata = { title: 'Projects', description: 'Homes, villas, offices and cafés designed by Stellar Design Co. across Delhi NCR, Mumbai, Pune and Rajasthan.' };

export default function ProjectsPage() {
  return (
    <>
      <PageHero eyebrow="Our work" lines={['Spaces with', <><em>a story.</em></>]}
        intro="Homes, villas and select commercial spaces. Filter by type, then open any project to see the full story."
        image={img('1600607687939-ce8a6c25118c', 2000)}
        note={'PROJECTS PAGE — every project as a grid with filters. Each card opens its own page.\nProjects are SAMPLES; later added from the admin panel.'} />
      <section className="band"><div className="wrap"><ProjectsGrid /></div></section>
      <BeforeAfter />
      <Cta title={<>Picture your<br /><em>space here.</em></>} />
    </>
  );
}
