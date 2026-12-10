import Link from 'next/link';
import { PageHero, Portal } from '@/components/Sections';
import { waLink } from '@/data/site';

export const metadata = { title: 'Client login', description: 'The Stellar Design Co. client portal.' };

export default function LoginPage() {
  return (
    <>
      <PageHero eyebrow="Client portal" lines={['Your project,', <><em>in your pocket.</em></>]}
        intro="Login with your mobile number opens soon. Until then, your project manager keeps you updated on WhatsApp."
        note={'CLIENT LOGIN — placeholder. Phase 2 adds mobile OTP login (Supabase Auth) and the private portal.'} />
      <section className="band sand"><div className="wrap" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        <a className="btn solid" href={waLink('Hi, I am a client and need an update on my project.')} target="_blank" rel="noopener"><span>Message your project manager</span></a>
        <Link className="btn" href="/contact/" style={{ color: 'var(--teal)' }}><span>Not a client yet? Book a consultation</span></Link>
      </div></section>
      <Portal />
    </>
  );
}
