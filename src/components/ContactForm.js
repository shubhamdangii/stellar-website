'use client';

// Consultation form. A static site has no server, so for now submitting
// opens WhatsApp with the details pre-filled. Phase 2: save to Supabase + email.

import { useState } from 'react';
import { waLink } from '@/data/site';

const types = ['Apartment', 'Villa / farmhouse', 'Builder floor', 'Single room', 'Office', 'Café / restaurant', 'Retail / showroom', 'Clinic', 'Other'];
const cityList = ['Delhi', 'Gurugram', 'Noida', 'Mumbai', 'Pune', 'Jaipur', 'Udaipur', 'Bhilwara', 'Other'];
const budgets = ['Under ₹10 lakh', '₹10–25 lakh', '₹25–50 lakh', '₹50 lakh – 1 crore', 'Above ₹1 crore', 'Not sure yet'];

export default function ContactForm() {
  const [f, setF] = useState({ name: '', phone: '', city: '', type: '', budget: '', when: '', message: '', consent: false });
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const digits = f.phone.replace(/\D/g, '');
    if (!f.name.trim()) return setErr('Please add your name.');
    if (digits.length < 10) return setErr('Please add a valid mobile number.');
    if (!f.city || !f.type) return setErr('Please pick your city and type of space.');
    if (!f.consent) return setErr('Please agree to be contacted.');
    setErr('');
    const text = [
      'Hi Stellar Design Co., I would like a consultation.',
      `Name: ${f.name}`, `Mobile: ${f.phone}`, `City: ${f.city}`, `Space: ${f.type}`,
      f.budget && `Budget: ${f.budget}`, f.when && `Start: ${f.when}`, f.message && `About the project: ${f.message}`,
    ].filter(Boolean).join('\n');
    window.open(waLink(text), '_blank', 'noopener');
    setSent(true);
  };

  if (sent) {
    return (
      <div className="sent" role="status">
        <span className="eyebrow">Thank you</span>
        <h3 style={{ marginTop: 16 }}>WhatsApp is opening with your details.</h3>
        <p style={{ color: 'var(--mute)', marginTop: 12 }}>Press send in WhatsApp and we&apos;ll reply within 48 hours. If it didn&apos;t open, <a href={waLink()} target="_blank" rel="noopener" style={{ textDecoration: 'underline' }}>tap here</a>.</p>
        <button className="more" style={{ background: 'none' }} onClick={() => setSent(false)}>Edit details</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div><label htmlFor="cf-name">Your name</label><input id="cf-name" autoComplete="name" value={f.name} onChange={set('name')} /></div>
      <div><label htmlFor="cf-phone">Mobile (WhatsApp)</label><input id="cf-phone" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} placeholder="+91" /></div>
      <div><label htmlFor="cf-city">City</label><select id="cf-city" value={f.city} onChange={set('city')}><option value="">Choose…</option>{cityList.map((c) => <option key={c}>{c}</option>)}</select></div>
      <div><label htmlFor="cf-type">Type of space</label><select id="cf-type" value={f.type} onChange={set('type')}><option value="">Choose…</option>{types.map((c) => <option key={c}>{c}</option>)}</select></div>
      <div><label htmlFor="cf-budget">Budget (optional)</label><select id="cf-budget" value={f.budget} onChange={set('budget')}><option value="">Choose…</option>{budgets.map((c) => <option key={c}>{c}</option>)}</select></div>
      <div><label htmlFor="cf-when">When to start (optional)</label><select id="cf-when" value={f.when} onChange={set('when')}><option value="">Choose…</option>{['Right away', 'In 1–3 months', 'In 3–6 months', 'Just exploring'].map((c) => <option key={c}>{c}</option>)}</select></div>
      <div className="full"><label htmlFor="cf-msg">Tell us about the project (optional)</label><textarea id="cf-msg" value={f.message} onChange={set('message')} placeholder="Size, rooms, the feeling you're after…" /></div>
      <label className="check full"><input type="checkbox" checked={f.consent} onChange={set('consent')} /> I agree to Stellar Design Co. contacting me on WhatsApp or phone about my enquiry.</label>
      {err && <p className="err full" role="alert">{err}</p>}
      <button className="btn full" type="submit"><span>Send on WhatsApp</span></button>
    </form>
  );
}
