import ContactForm from '@/components/ContactForm';
import { PageHero } from '@/components/Sections';
import { studio, waLink, img } from '@/data/site';

export const metadata = { title: 'Contact', description: 'Book a free consultation with Stellar Design Co. Call, WhatsApp or send your details.' };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" lines={['Tell us about', <><em>your space.</em></>]}
        intro="Share a few details and we'll get back within 48 hours to book a free 20–30 minute consultation."
        image={img('1616594039964-ae9021a400a0', 2000)}
        note={'CONTACT PAGE — the consultation form. For now it sends the details to her WhatsApp, pre-filled.\nIn the full build it also saves the lead in Supabase and sends an email alert.'} />
      <section className="band">
        <div className="wrap contact-grid">
          <ContactForm />
          <aside className="cinfo on-dark">
            <span className="eyebrow">Reach the studio</span>
            <dl style={{ marginTop: 20 }}>
              <div><dt>WhatsApp / call</dt><dd><a href={waLink()} target="_blank" rel="noopener">{studio.phone}</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${studio.email}`}>{studio.email}</a></dd></div>
              <div><dt>Instagram</dt><dd><a href={studio.instagram} target="_blank" rel="noopener">{studio.instagramHandle}</a></dd></div>
              <div><dt>Studio</dt><dd>{studio.base}</dd></div>
              <div><dt>Hours</dt><dd>{studio.hours}</dd></div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
