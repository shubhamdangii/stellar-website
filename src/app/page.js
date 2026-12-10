import { ProjectsCarousel } from '@/components/Projects';
import BeforeAfter from '@/components/BeforeAfter';
import Testimonials from '@/components/Testimonials';
import {
  Hero, Marquee, Statement, ServicesTeaser, ProcessTeaser, JournalTeaser, Instagram, Cta,
} from '@/components/Sections';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Statement />
      <ProjectsCarousel />
      <BeforeAfter />
      <ServicesTeaser />
      <ProcessTeaser />
      <Testimonials />
      <JournalTeaser />
      <Instagram />
      <Cta />
    </>
  );
}
