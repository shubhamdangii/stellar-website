'use client';

import { useState } from 'react';
import { estimator, waLink } from '@/data/site';

const lakh = (n) => (n / 100000).toFixed(1);

function Chips({ label, items, value, onPick, text }) {
  return (
    <div className="field">
      <label>{label}</label>
      <div className="chips" role="group" aria-label={label}>
        {items.map((it, i) => (
          <button key={text(it)} className={value === i ? 'on' : ''} aria-pressed={value === i} onClick={() => onPick(i)}>{text(it)}</button>
        ))}
      </div>
    </div>
  );
}

export default function Estimator() {
  const [city, setCity] = useState(0);
  const [home, setHome] = useState(2);
  const [finish, setFinish] = useState(1);
  const [area, setArea] = useState(estimator.homes[2].area);
  const [shown, setShown] = useState(false);

  const base = area * estimator.finishes[finish].rate * estimator.cities[city].factor;
  const range = `₹${lakh(base * 0.88)} – ₹${lakh(base * 1.12)} lakh`;
  const message = `Hi, I'd like a detailed estimate: ${estimator.homes[home].label}, ${area} sq ft, ${estimator.finishes[finish].label} finish, ${estimator.cities[city].label}.`;

  return (
    <section className="est" id="estimate" data-note={'COST ESTIMATOR — visitor picks city, home type, size and finish and sees an indicative range.\nIn the full build the figure unlocks after they leave name + WhatsApp number, which saves a lead in Supabase and sends an email + WhatsApp alert.\nRates are PLACEHOLDERS for the client to set.'}>
      <div className="wrap grid">
        <div>
          <span className="eyebrow">Plan your budget</span>
          <h2 style={{ marginTop: 20 }}>What could your<br />home <em>cost?</em></h2>
          <p className="lead">Get an indicative range in under a minute. We&apos;ll send a detailed breakdown on WhatsApp, and help you see where to save and where to invest.</p>
        </div>
        <div className="est-card">
          <Chips label="City" items={estimator.cities} value={city} onPick={setCity} text={(c) => c.label} />
          <Chips label="Home type" items={estimator.homes} value={home} text={(h) => h.label}
            onPick={(i) => { setHome(i); setArea(estimator.homes[i].area); }} />
          <div className="field">
            <label htmlFor="area">Carpet area</label>
            <div className="range-row">
              <input type="range" id="area" min="300" max="8000" step="50" value={area} onChange={(e) => setArea(+e.target.value)} />
              <output htmlFor="area">{area.toLocaleString('en-IN')} sq ft</output>
            </div>
          </div>
          <Chips label="Finish level" items={estimator.finishes} value={finish} onPick={setFinish} text={(f) => f.label} />
          <div className="result">
            <div>
              <small>Indicative range</small>
              <div className={`amt${shown ? '' : ' blur'}`} aria-live="polite">{shown ? range : '₹00.0 – ₹00.0 lakh'}</div>
            </div>
            {shown
              ? <a className="btn solid" href={waLink(message)} target="_blank" rel="noopener"><span>Get full breakdown</span></a>
              : <button className="btn solid" onClick={() => setShown(true)}><span>Reveal estimate</span></button>}
          </div>
          <p className="note">Indicative only. Your exact quote comes as an itemised BOQ after the site visit.</p>
        </div>
      </div>
    </section>
  );
}
