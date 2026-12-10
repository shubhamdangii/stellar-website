import { PageHero, Steps, Portal, Cta } from '@/components/Sections';
import { payments, img } from '@/data/site';

export const metadata = { title: 'Process', description: 'Six clear steps from first call to handover, with payment stages, a project manager and WhatsApp updates.' };

export default function ProcessPage() {
  return (
    <>
      <PageHero eyebrow="How it works" lines={['Six steps.', <><em>No surprises.</em></>]}
        intro="A dedicated project manager, a project WhatsApp group, and photo updates at every milestone, whether you're next door or in another city."
        image={img('1600494603989-9650cf6ddd3d', 2000)}
        note="PROCESS PAGE — her six steps with payment stages, the payment schedule by service, and the client portal preview." />
      <section className="process" style={{ background: 'var(--ivory)' }}>
        <div className="wrap grid">
          <div className="sticky"><span className="eyebrow">From call to keys</span><h2 style={{ marginTop: 20 }}>The<br /><em>journey.</em></h2>
            <p>Your brief is confirmed in writing, in English and Hindi, before design begins. Every stage ends with your sign-off.</p></div>
          <Steps />
        </div>
      </section>
      <section className="band sand">
        <div className="wrap">
          <span className="eyebrow">Payment schedule</span>
          <h2 style={{ marginTop: 20 }}>Pay in <em>stages.</em></h2>
          <p className="lead-p">Pay by UPI, bank transfer or cheque. A proforma comes before each stage and a GST invoice after payment.</p>
          <div className="scroll-x"><table className="dtable"><thead><tr><th>Service</th><th>On accepting proposal</th><th>Design finalisation</th><th>Handover</th></tr></thead>
            <tbody>{payments.map((r) => <tr key={r.type}><td>{r.type}</td><td>{r.advance}</td><td>{r.design}</td><td>{r.handover}</td></tr>)}</tbody></table></div>
        </div>
      </section>
      <Portal />
      <Cta />
    </>
  );
}
