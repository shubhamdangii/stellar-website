import { ProjectsCarousel } from '@/components/Projects';
import { Hero, Statement, HomeServices, Cta } from '@/components/Sections';

// The landing page is kept deliberately short: photo, one line, the work,
// three services, one call to action. Everything else has its own page.
export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <ProjectsCarousel />
      <HomeServices />
      <Cta />
    </>
  );
}
