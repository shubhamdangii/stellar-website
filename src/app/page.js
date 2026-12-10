import Header from '@/components/Header';
import Motion from '@/components/Motion';
import Projects from '@/components/Projects';
import BeforeAfter from '@/components/BeforeAfter';
import Cities from '@/components/Cities';
import Estimator from '@/components/Estimator';
import Testimonials from '@/components/Testimonials';
import {
  Hero, Marquee, Statement, Services, Process, Portal, Journal, Instagram, Faq, Cta, Footer, Floating,
} from '@/components/Sections';

export default function Home() {
  return (
    <>
      <Motion />
      <Header />
      <main id="top">
        <Hero />
        <Marquee />
        <Statement />
        <Projects />
        <BeforeAfter />
        <Services />
        <Process />
        <Cities />
        <Estimator />
        <Portal />
        <Testimonials />
        <Journal />
        <Instagram />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <Floating />
    </>
  );
}
