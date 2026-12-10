import Cities from '@/components/Cities';
import Testimonials from '@/components/Testimonials';
import { PageHero, Stats, Cta } from '@/components/Sections';
import { about, cityNotes, img } from '@/data/site';

export const metadata = { title: 'About', description: 'Stellar Design Co. is an interior design studio in New Delhi working across Delhi NCR, Mumbai, Pune and Rajasthan.' };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="The studio" lines={['Desire', <><em>meets</em> design.</>]}
        intro="An interior design studio in New Delhi, designing homes and select commercial spaces across India."
        image={img('1600573472550-8090b5e0745e', 2000)}
        note={'ABOUT PAGE — her story, values, numbers, the cities constellation and testimonials.\nStory text is a PLACEHOLDER until she fills the "About you" tab of the details form.'} />
      <section className="band">
        <div className="wrap split">
          <div className="about-img"><img src={about.image} alt="The Stellar Design Co. studio" /></div>
          <div className="about-text">
            {about.story.map((t) => <p key={t.slice(0, 20)}>{t}</p>)}
            <Stats />
          </div>
        </div>
      </section>
      <section className="band sand">
        <div className="wrap">
          <span className="eyebrow">How we work</span>
          <h2 style={{ marginTop: 20 }}>What you can<br /><em>count on.</em></h2>
          <div className="values">{about.values.map((v) => <div key={v.title}><h3>{v.title}</h3><p>{v.text}</p></div>)}</div>
        </div>
      </section>
      <Cities />
      <section className="band dark on-dark" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="citynotes" style={{ marginTop: 0 }}>{cityNotes.map((c) => <div key={c.city}><h4>{c.city}</h4><p>{c.text}</p></div>)}</div>
        </div>
      </section>
      <Testimonials />
      <Cta />
    </>
  );
}
