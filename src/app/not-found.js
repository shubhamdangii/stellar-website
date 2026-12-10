import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="nf on-dark">
      <div><span className="eyebrow" style={{ justifyContent: 'center' }}>404</span><h1>Lost in <em>space.</em></h1>
        <p style={{ opacity: 0.75, margin: '16px 0 30px' }}>This page doesn&apos;t exist, or it has moved.</p>
        <Link className="btn solid" href="/"><span>Back to home</span></Link></div>
    </section>
  );
}
