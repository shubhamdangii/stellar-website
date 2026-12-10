// Sections with no interactivity of their own. They render to plain HTML
// at build time; Motion.js animates them in the browser.

import Link from 'next/link';
import {
  studio, waLink, heroImage, projectTypes, stats, services, singleRooms, steps,
  portalImage, posts, instagram, nav,
} from '@/data/site';

const WaIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.45 9.43m8.03-17.46A11.3 11.3 0 0 0 12.05.72C5.8.72.7 5.8.7 12.07c0 2 .52 3.95 1.52 5.67L.6 23.6l6-1.57a11.3 11.3 0 0 0 5.43 1.38h.01c6.25 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.33-8.02" /></svg>
);

/* ---------- shared ---------- */

// Dark banner at the top of every inner page.
export function PageHero({ eyebrow, lines, intro, image, crumbs, note }) {
  return (
    <section className="page-hero on-dark" data-note={note}>
      {image && <div className="bg"><img src={image} alt="" /></div>}
      <div className="wrap">
        {crumbs ? (
          <nav className="crumbs fade-up" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : c.label}{i < crumbs.length - 1 ? '  /' : ''}</span>
            ))}
          </nav>
        ) : <span className="eyebrow fade-up">{eyebrow}</span>}
        <h1>{lines.map((l, i) => <span key={i} className="ln"><span>{l}</span></span>)}</h1>
        {intro && <p className="intro fade-up">{intro}</p>}
      </div>
    </section>
  );
}

export function Cta({ title = <>Tell us about<br /><em>your space.</em></>, text = "Share your floor plan, a few photos and the feeling you're after. We reply within 48 hours." }) {
  return (
    <section className="cta on-dark" data-note={'CALL TO ACTION — ends every page. "Book a consultation" goes to the Contact page form; WhatsApp opens a chat with a pre-filled message.'}>
      <span className="mark" />
      <div className="wrap" style={{ position: 'relative' }}>
        <span className="eyebrow" style={{ justifyContent: 'center' }}>Let&apos;s begin</span>
        <h2 style={{ marginTop: 24 }}>{title}</h2>
        <p>{text}</p>
        <div className="ctas">
          <Link className="btn solid" href="/contact/"><span>Book a consultation</span></Link>
          <a className="btn" href={waLink()} target="_blank" rel="noopener"><span>WhatsApp {studio.phone}</span></a>
        </div>
      </div>
    </section>
  );
}

/* ---------- home ---------- */

export function Hero() {
  return (
    <section className="hero on-dark" data-note={'HERO — full-screen photo/video of her best project (slow zoom + parallax on scroll).\nHeadline reveals line by line after the logo preloader (first visit only).'}>
      <div className="bg"><img src={heroImage} alt="Living room designed by Stellar Design Co." /></div>
      <div className="scroll">Scroll</div>
      <div className="wrap">
        <span className="eyebrow fade-up">Interior design · New Delhi</span>
        <h1 style={{ marginTop: 22 }}>
          <span className="ln"><span>Desire</span></span>
          <span className="ln"><span><em>meets</em> design.</span></span>
        </h1>
        <div className="hero-foot">
          <p className="fade-up">Homes and select commercial spaces across India.</p>
          <div className="ctas fade-up">
            <Link className="btn solid" href="/contact/"><span>Book a consultation</span></Link>
            <Link className="more" href="/projects/" style={{ marginTop: 0, alignSelf: 'center' }}>View projects</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const row = [...projectTypes, ...projectTypes];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">{row.map((t, i) => <span key={i}>{t}</span>)}</div>
    </div>
  );
}

const statement = 'Every space begins with how you live, and ends with a home that feels unmistakably yours.';

export function Statement() {
  const words = statement.split(' ');
  return (
    <section className="statement" data-note={'POSITIONING — words light up one by one as you scroll.\nNumbers count up (PLACEHOLDERS: client to confirm).'}>
      <div className="wrap">
        <span className="eyebrow">The studio</span>
        <div>
          <p className="big" id="stmt" aria-label={statement}>
            {words.map((w, i) => <span key={i} className="w" aria-hidden="true">{w}{i < words.length - 1 ? ' ' : ''}</span>)}
          </p>
          <Stats />
          <Link className="more" href="/about/" style={{ color: 'var(--teal)' }}>About the studio →</Link>
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <div className="stats">
      {stats.map((s) => (
        <div key={s.label}><b data-count={s.value} data-suffix={s.suffix || ''}>{s.value}{s.suffix || ''}</b><small>{s.label}</small></div>
      ))}
    </div>
  );
}

export function ServicesTeaser() {
  return (
    <section className="services" data-note={'SERVICES — the three ways to work with her. Card fills teal on hover; each opens the Services page.'}>
      <div className="wrap">
        <div className="svc-head">
          <div><span className="eyebrow">Ways to work with us</span><h2 style={{ marginTop: 20 }}>Choose how<br />involved <em>you&apos;d like to be.</em></h2></div>
          <p>Every project gets a clear written proposal with exactly what&apos;s included, before you commit. No hidden costs: everything is itemised.</p>
        </div>
        <div className="svc">
          {services.map((s, i) => (
            <Link key={s.title} href={`/services/#${s.slug}`} style={{ display: 'contents' }}>
              <article>
                <span className="no">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p className="best">{s.best}</p>
                <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </article>
            </Link>
          ))}
        </div>
        <div className="rooms"><b>Or just one space</b>{singleRooms.map((r) => <span key={r}>{r}</span>)}</div>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <div className="steps">
      <div className="line"><i /></div>
      {steps.map((s, i) => (
        <div key={s.title} className="step">
          <span className="k">Step 0{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          {s.pay && <span className="pay">{s.pay}</span>}
        </div>
      ))}
    </div>
  );
}

export function ProcessTeaser() {
  return (
    <section className="process" data-note={'PROCESS — her 6 steps. The gold line draws as you scroll; payment stages sit next to the step where they fall due.'}>
      <div className="wrap grid">
        <div className="sticky">
          <span className="eyebrow">How it works</span>
          <h2 style={{ marginTop: 20 }}>Six steps.<br /><em>No surprises.</em></h2>
          <p>A dedicated project manager, a project WhatsApp group, and photo updates at every milestone, whether you&apos;re next door or in another city.</p>
          <Link className="btn" href="/process/" style={{ color: 'var(--teal)' }}><span>See the full process</span></Link>
        </div>
        <Steps />
      </div>
    </section>
  );
}

export function Portal() {
  return (
    <section className="portal on-dark" data-note={'CLIENT PORTAL PREVIEW — the private half of the site (phase 2).\nClients log in with mobile OTP (Supabase Auth), see progress, approve designs, view invoices and pay by UPI.'}>
      <div className="wrap grid">
        <div>
          <span className="eyebrow">For our clients</span>
          <h2 style={{ marginTop: 20 }}>Your project,<br /><em>in your pocket.</em></h2>
          <ul>
            {['Live progress from site measurement to handover', 'Approve 2D layouts and 3D views with one tap', 'Proforma, invoices and receipts, always up to date', 'Pay instalments by UPI QR, UPI link or bank transfer', 'Updates on WhatsApp in English or Hindi'].map((t, i) => (
              <li key={t}><b>{['i.', 'ii.', 'iii.', 'iv.', 'v.'][i]}</b>{t}</li>
            ))}
          </ul>
          <span className="pill" style={{ fontSize: 12 }}>Opening for clients soon</span>
        </div>
        <div className="phone" aria-label="Example of the client portal on a phone">
          <div className="screen">
            <div className="top"><span className="mark" /><span className="muted">Hi, Priya</span></div>
            <div><div className="muted">Project SDC-024 · Gurugram</div><h4>The Courtyard Residence</h4></div>
            <div className="tile"><div className="row"><span>Carpentry</span><span className="muted">Stage 8 of 12</span></div><div className="prog" style={{ marginTop: 8 }}><i id="prog" /></div></div>
            <div className="tile">
              <div className="row"><span>Master bedroom · 3D view</span><span className="pill">Awaiting you</span></div>
              <div className="thumb"><img src={portalImage} alt="" /></div>
              <div className="btns"><span className="p">Approve</span><span>Request change</span></div>
            </div>
            <div className="tile"><div className="row"><span>3D views used</span><b style={{ fontWeight: 500 }}>7 of 8</b></div></div>
            <div className="tile">
              <div className="row"><div><div>Instalment 2 · 25%</div><div className="muted">Due 18 Dec</div></div><b style={{ fontWeight: 500 }}>₹1,25,000</b></div>
              <div className="btns"><span className="p">Pay by UPI</span><span>Invoice PDF</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PostCard({ p }) {
  return (
    <Link href={`/journal/${p.slug}/`} className="post" data-cursor="Read">
      <div className="img"><img loading="lazy" src={p.image} alt="" /></div>
      <p className="cat">{p.cat} · {p.read}</p>
      <h3>{p.title}</h3>
    </Link>
  );
}

export function JournalTeaser() {
  return (
    <section className="journal" data-note={'JOURNAL (BLOG) — room guides, material explainers, city tips. Brings Google traffic and Instagram content. Articles are SAMPLES.'}>
      <div className="wrap">
        <div className="jhead">
          <div><span className="eyebrow">Journal</span><h2 style={{ marginTop: 20 }}>Ideas &amp; <em>guides.</em></h2></div>
          <Link className="btn" href="/journal/" style={{ color: 'var(--teal)' }}><span>All articles</span></Link>
        </div>
        <div className="jgrid">{posts.map((p) => <PostCard key={p.slug} p={p} />)}</div>
      </div>
    </section>
  );
}

export function Instagram() {
  return (
    <section data-note="INSTAGRAM STRIP — latest posts from @stellardesignbyalka (live feed added later).">
      <div className="insta-bar">
        <span className="eyebrow">Follow the studio</span>
        <a href={studio.instagram} target="_blank" rel="noopener">{studio.instagramHandle} →</a>
      </div>
      <div className="insta">
        {instagram.map((src) => <a key={src} href={studio.instagram} target="_blank" rel="noopener" aria-label="Instagram post"><img loading="lazy" src={src} alt="" /></a>)}
      </div>
    </section>
  );
}

// Home: the three services as one quiet list.
export function HomeServices() {
  return (
    <section className="hsvc" data-note="SERVICES — three lines only on the home page; each opens the Services page.">
      <div className="wrap">
        <span className="eyebrow">Ways to work with us</span>
        <ul>
          {services.map((s, i) => (
            <li key={s.slug}>
              <Link href={`/services/#${s.slug}`}>
                <span className="no">0{i + 1}</span>
                <span className="t">{s.title}</span>
                <span className="b">{s.best}</span>
                <span className="a" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- site-wide ---------- */

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="grid">
          <div><Link href="/" aria-label="Home"><span className="logo" /></Link><p style={{ opacity: 0.7, maxWidth: 300 }}>Residential and commercial interiors across Delhi NCR, Mumbai, Pune and Rajasthan.</p></div>
          <div><h5>Studio</h5><ul>{nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}<li><Link href="/login/">Client login</Link></li></ul></div>
          <div><h5>Cities</h5><ul><li>Delhi NCR</li><li>Mumbai</li><li>Pune</li><li>Jaipur · Udaipur · Bhilwara</li></ul></div>
          <div><h5>Contact</h5><ul><li><a href={waLink()} target="_blank" rel="noopener">{studio.phone}</a></li><li><a href={`mailto:${studio.email}`}>{studio.email}</a></li><li><a href={studio.instagram} target="_blank" rel="noopener">Instagram</a></li><li>{studio.hours}</li></ul></div>
        </div>
        <div className="legal"><span>© {new Date().getFullYear()} {studio.name}</span><span>Privacy · Terms · Payment policy</span></div>
      </div>
    </footer>
  );
}

export function Floating() {
  return (
    <>
      <a className="wa" href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><span className="tip">Chat with us on WhatsApp</span><WaIcon /></a>
      <div className="mbar"><a href={waLink()} target="_blank" rel="noopener">WhatsApp</a><Link href="/contact/">Book consultation</Link></div>
    </>
  );
}
