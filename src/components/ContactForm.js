'use client';

// Consultation form.
// When NEXT_PUBLIC_ENQUIRY_URL is set (the Supabase "send-enquiry" function),
// the enquiry is saved and emailed to support@stellardesignco.in, and the
// visitor gets an acknowledgement email. Until then, or if sending fails,
// the form opens WhatsApp with the details filled in.

import { useState } from 'react';
import { waLink } from '@/data/site';

const ENQUIRY_URL = process.env.NEXT_PUBLIC_ENQUIRY_URL || '';

const types = ['Apartment', 'Villa / farmhouse', 'Builder floor', 'Single room', 'Office', 'Café / restaurant', 'Retail / showroom', 'Clinic', 'Other'];
const cityList = ['Delhi', 'Gurugram', 'Noida', 'Mumbai', 'Pune', 'Jaipur', 'Udaipur', 'Bhilwara', 'Other'];
const budgets = ['Under ₹10 lakh', '₹10–25 lakh', '₹25–50 lakh', '₹50 lakh – 1 crore', 'Above ₹1 crore', 'Not sure yet'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const empty = { name: '', phone: '', email: '', city: '', type: '', budget: '', when: '', message: '', consent: false, company: '' };

export default function ContactForm() {
  const [f, setF] = useState(empty);
  const [err, setErr] = useState('');
  const [state, setState] = useState('form'); // form | sending | sent | whatsapp
  const [autoReply, setAutoReply] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const whatsappText = () => [
    'Hi Stellar Design Co., I would like a consultation.',
    `Name: ${f.name}`, `Mobile: ${f.phone}`, f.email && `Email: ${f.email}`, `City: ${f.city}`, `Space: ${f.type}`,
    f.budget && `Budget: ${f.budget}`, f.when && `Start: ${f.when}`, f.message && `About the project: ${f.message}`,
  ].filter(Boolean).join('\n');

  const openWhatsapp = () => {
    window.open(waLink(whatsappText()), '_blank', 'noopener');
    setState('whatsapp');
  };

  const submit = async (e) => {
    e.preventDefault();
    const digits = f.phone.replace(/\D/g, '');
    if (!f.name.trim()) return setErr('Please add your name.');
    if (digits.length < 10) return setErr('Please add a valid mobile number.');
    if (f.email && !EMAIL.test(f.email.trim())) return setErr('Please check your email address.');
    if (!f.city || !f.type) return setErr('Please pick your city and type of space.');
    if (!f.consent) return setErr('Please agree to be contacted.');
    setErr('');

    if (!ENQUIRY_URL) return openWhatsapp();

    setState('sending');
    try {
      const res = await fetch(ENQUIRY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, source: 'contact', page: window.location.pathname }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setAutoReply(!!data.autoReply);
      setState('sent');
    } catch (ex) {
      setState('form');
      setErr(/whatsapp/i.test(ex.message) ? ex.message : `${ex.message} You can also send it on WhatsApp below.`);
    }
  };

  if (state === 'sent') {
    return (
      <div className="sent" role="status">
        <span className="eyebrow">Thank you</span>
        <h3 style={{ marginTop: 16 }}>We&apos;ve received your enquiry.</h3>
        <p style={{ color: 'var(--mute)', marginTop: 12 }}>
          We&apos;ll get back to you within 48 hours to set up your free consultation.
          {autoReply ? ' A confirmation is on its way to your email.' : ''}
        </p>
        <a className="more" href={waLink(`Hi Stellar Design Co., I just sent an enquiry on your website (${f.name}).`)} target="_blank" rel="noopener">Share your floor plan on WhatsApp →</a>
      </div>
    );
  }

  if (state === 'whatsapp') {
    return (
      <div className="sent" role="status">
        <span className="eyebrow">Thank you</span>
        <h3 style={{ marginTop: 16 }}>WhatsApp is opening with your details.</h3>
        <p style={{ color: 'var(--mute)', marginTop: 12 }}>Press send in WhatsApp and we&apos;ll reply within 48 hours. If it didn&apos;t open, <a href={waLink(whatsappText())} target="_blank" rel="noopener" style={{ textDecoration: 'underline' }}>tap here</a>.</p>
        <button className="more" style={{ background: 'none' }} onClick={() => setState('form')}>Edit details</button>
      </div>
    );
  }

  const sending = state === 'sending';
  return (
    <form className="form" onSubmit={submit} noValidate aria-busy={sending}>
      <div><label htmlFor="cf-name">Your name</label><input id="cf-name" autoComplete="name" value={f.name} onChange={set('name')} /></div>
      <div><label htmlFor="cf-phone">Mobile (WhatsApp)</label><input id="cf-phone" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} placeholder="+91" /></div>
      <div className="full"><label htmlFor="cf-email">Email (optional, for a confirmation)</label><input id="cf-email" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={set('email')} /></div>
      <div><label htmlFor="cf-city">City</label><select id="cf-city" value={f.city} onChange={set('city')}><option value="">Choose…</option>{cityList.map((c) => <option key={c}>{c}</option>)}</select></div>
      <div><label htmlFor="cf-type">Type of space</label><select id="cf-type" value={f.type} onChange={set('type')}><option value="">Choose…</option>{types.map((c) => <option key={c}>{c}</option>)}</select></div>
      <div><label htmlFor="cf-budget">Budget (optional)</label><select id="cf-budget" value={f.budget} onChange={set('budget')}><option value="">Choose…</option>{budgets.map((c) => <option key={c}>{c}</option>)}</select></div>
      <div><label htmlFor="cf-when">When to start (optional)</label><select id="cf-when" value={f.when} onChange={set('when')}><option value="">Choose…</option>{['Right away', 'In 1–3 months', 'In 3–6 months', 'Just exploring'].map((c) => <option key={c}>{c}</option>)}</select></div>
      <div className="full"><label htmlFor="cf-msg">Tell us about the project (optional)</label><textarea id="cf-msg" value={f.message} onChange={set('message')} placeholder="Size, rooms, the feeling you're after…" /></div>
      {/* hidden from people; bots fill it in and get ignored */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor="cf-company">Company</label><input id="cf-company" tabIndex={-1} autoComplete="off" value={f.company} onChange={set('company')} />
      </div>
      <label className="check full"><input type="checkbox" checked={f.consent} onChange={set('consent')} /> I agree to Stellar Design Co. contacting me by WhatsApp, phone or email about my enquiry.</label>
      {err && <p className="err full" role="alert">{err}</p>}
      <div className="full" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
        <button className="btn" type="submit" disabled={sending} style={{ color: 'var(--teal)' }}>
          <span>{sending ? 'Sending…' : ENQUIRY_URL ? 'Send enquiry' : 'Send on WhatsApp'}</span>
        </button>
        {ENQUIRY_URL && <button type="button" className="more" style={{ marginTop: 0, background: 'none' }} onClick={openWhatsapp}>or send on WhatsApp</button>}
      </div>
    </form>
  );
}
