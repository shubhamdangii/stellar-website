import { PageHero, Cta } from '@/components/Sections';
import { faqGroups } from '@/data/faq';
import { img } from '@/data/site';

export const metadata = { title: 'FAQ', description: 'Answers about working with Stellar Design Co.: cities, services, timelines, fees, materials and aftercare.' };

const id = (t) => t.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" lines={['Good', <><em>questions.</em></>]}
        intro="Everything clients usually ask before starting. Can't find yours? Message us on WhatsApp."
        image={img('1513694203232-719a280e022f', 2000)}
        note="FAQ PAGE — all 40 answers from her FAQ document, grouped by topic with a jump menu." />
      <section className="band">
        <div className="wrap faq-layout">
          <nav className="faq-nav" aria-label="FAQ topics">{faqGroups.map((g) => <a key={g.title} href={`#${id(g.title)}`}>{g.title}</a>)}</nav>
          <div>
            {faqGroups.map((g) => (
              <div key={g.title} id={id(g.title)} className="faq-group">
                <h2>{g.title}</h2>
                {g.items.map((it) => (
                  <details key={it.q}>
                    <summary>{it.q}</summary>
                    <div className="ans">
                      {it.a.map((t) => <p key={t.slice(0, 30)}>{t}</p>)}
                      {it.table && (
                        <div className="scroll-x"><table><thead><tr>{it.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                          <tbody>{it.table.rows.map((r) => <tr key={r[0]}>{r.map((c, n) => <td key={n}>{c}</td>)}</tr>)}</tbody></table></div>
                      )}
                      {it.after && <p>{it.after}</p>}
                    </div>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta title={<>Still have<br /><em>questions?</em></>} text="Book a free consultation, or send us a message on WhatsApp. We reply within 48 hours." />
    </>
  );
}
