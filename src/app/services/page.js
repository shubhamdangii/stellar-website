import Estimator from '@/components/Estimator';
import { PageHero, Cta } from '@/components/Sections';
import { services, deliverables, singleRooms, img } from '@/data/site';

export const metadata = { title: 'Services', description: 'Design only, design with supervision, or full turnkey interiors. Clear proposals, itemised BOQs and no hidden costs.' };

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" lines={['Choose how', <>involved <em>you&apos;d like</em></>, 'to be.']}
        intro="Every project gets a clear written proposal with exactly what's included, before you commit. No hidden costs: everything is itemised."
        image={img('1617806118233-18e1de247200', 2000)}
        note="SERVICES PAGE — the three ways to work with her, what each design package includes, single rooms and the cost estimator." />
      <section className="band">
        <div className="wrap">
          {services.map((s, i) => (
            <div key={s.slug} id={s.slug} className="svc-row" style={{ scrollMarginTop: 110 }}>
              <span className="no">0{i + 1}</span>
              <div><h3>{s.title}</h3><p className="best">{s.best}</p><p>{s.intro}</p></div>
              <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section className="band dark on-dark">
        <div className="wrap split">
          <div>
            <span className="eyebrow">What you receive</span>
            <h2 style={{ marginTop: 20 }}>Every design<br /><em>package includes</em></h2>
            <p className="lead-p" style={{ color: 'inherit', opacity: 0.75 }}>Extra revisions or 3D views beyond the package are charged per view or room, agreed in writing before work.</p>
          </div>
          <div className="scroll-x">
            <table className="dtable"><thead><tr><th>Deliverable</th><th>What it includes</th></tr></thead>
              <tbody>{deliverables.map((d) => <tr key={d.name}><td>{d.name}</td><td>{d.what}</td></tr>)}</tbody></table>
          </div>
        </div>
      </section>
      <section className="band sand">
        <div className="wrap split">
          <div><span className="eyebrow">Smaller projects</span><h2 style={{ marginTop: 20 }}>Or just<br /><em>one space.</em></h2></div>
          <div><p className="lead-p" style={{ marginTop: 0 }}>Not redoing the whole home? We design single rooms too, and offer e-design anywhere in India.</p>
            <div className="rooms" style={{ marginTop: 24 }}>{singleRooms.map((r) => <span key={r}>{r}</span>)}</div></div>
        </div>
      </section>
      <Estimator />
      <Cta />
    </>
  );
}
