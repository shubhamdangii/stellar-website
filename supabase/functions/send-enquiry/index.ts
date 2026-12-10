// Supabase Edge Function: receives the website's consultation form.
// 1. checks the details and blocks spam (hidden field + 3 per 10 minutes per visitor)
// 2. saves the enquiry in the `leads` table
// 3. emails the studio (support@stellardesignco.in) through Resend
// 4. emails the visitor an acknowledgement, if they gave an email address
//
// Secrets (set with `supabase secrets set`, never in the code):
//   RESEND_API_KEY   required
//   MAIL_FROM        optional, default "Stellar Design Co. <support@stellardesignco.in>"
//   MAIL_TO          optional, comma-separated, default support@stellardesignco.in
//   SITE_URL         optional, link used in emails (ends with /)
//   ALLOWED_ORIGINS  optional, comma-separated websites allowed to send the form
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase.

import { createClient } from 'npm:@supabase/supabase-js@2';
import { clientEmail, studioEmail } from '../_shared/emails.mjs';

const env = (k: string, d = '') => Deno.env.get(k) ?? d;
const RESEND_API_KEY = env('RESEND_API_KEY');
const FROM = env('MAIL_FROM', 'Stellar Design Co. <support@stellardesignco.in>');
const STUDIO_TO = env('MAIL_TO', 'support@stellardesignco.in').split(',').map((s) => s.trim()).filter(Boolean);
const SITE_URL = env('SITE_URL', 'https://shubhamdangii.github.io/stellar-website/');
const ALLOWED = env(
  'ALLOWED_ORIGINS',
  'https://shubhamdangii.github.io,https://stellardesignco.in,https://www.stellardesignco.in,http://localhost:3000,http://localhost:5174',
).split(',').map((s) => s.trim());

const db = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), { auth: { persistSession: false } });

const cors = (origin: string | null) => ({
  'Access-Control-Allow-Origin': origin && ALLOWED.includes(origin) ? origin : ALLOWED[0],
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type',
  Vary: 'Origin',
});

const json = (body: unknown, status: number, origin: string | null) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(origin), 'Content-Type': 'application/json' } });

const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u0008\u000B-\u001F]/g, '').trim().slice(0, max);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function hash(s: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`stellar:${s}`));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function send(mail: { to: string[]; subject: string; html: string; text: string; replyTo?: string }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM, to: mail.to, subject: mail.subject, html: mail.html, text: mail.text,
      ...(mail.replyTo ? { reply_to: mail.replyTo } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin');
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors(origin) });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405, origin);
  if (origin && !ALLOWED.includes(origin)) return json({ error: 'Not allowed' }, 403, origin);
  if (!RESEND_API_KEY) return json({ error: 'Email is not set up yet' }, 500, origin);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: 'Bad request' }, 400, origin); }

  // hidden field that people never see: bots fill it in
  if (clean(body.company, 200)) return json({ ok: true }, 200, origin);

  const lead = {
    source: clean(body.source, 30) || 'contact',
    name: clean(body.name, 80),
    phone: clean(body.phone, 20),
    email: clean(body.email, 120).toLowerCase(),
    city: clean(body.city, 60),
    space_type: clean(body.type, 60),
    budget: clean(body.budget, 60),
    start_when: clean(body.when, 60),
    message: clean(body.message, 2000),
    page: clean(body.page, 200),
  };

  const digits = lead.phone.replace(/\D/g, '');
  if (!lead.name) return json({ error: 'Please add your name.' }, 400, origin);
  if (digits.length < 10 || digits.length > 13) return json({ error: 'Please add a valid mobile number.' }, 400, origin);
  if (lead.email && !EMAIL.test(lead.email)) return json({ error: 'Please check your email address.' }, 400, origin);
  if (body.consent !== true) return json({ error: 'Please agree to be contacted.' }, 400, origin);

  // at most 3 enquiries per visitor every 10 minutes
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  const ip_hash = await hash(ip);
  const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
  const { count } = await db.from('leads').select('id', { count: 'exact', head: true })
    .eq('ip_hash', ip_hash).gte('created_at', since);
  if ((count ?? 0) >= 3) return json({ error: 'Too many enquiries. Please try again in a few minutes or WhatsApp us.' }, 429, origin);

  const { data: saved, error: dbError } = await db.from('leads').insert({ ...lead, email: lead.email || null, ip_hash }).select('id').single();
  if (dbError) console.error('leads insert failed', dbError.message);

  const receivedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });

  try {
    await send({ to: STUDIO_TO, replyTo: lead.email || undefined, ...studioEmail(lead, { siteUrl: SITE_URL, receivedAt }) });
  } catch (e) {
    console.error('studio email failed', String(e));
    return json({ error: 'We could not send your enquiry. Please WhatsApp us instead.' }, 502, origin);
  }

  let autoReply = false;
  if (lead.email) {
    try {
      await send({ to: [lead.email], replyTo: STUDIO_TO[0], ...clientEmail(lead, { siteUrl: SITE_URL }) });
      autoReply = true;
    } catch (e) {
      console.error('client email failed', String(e));
    }
  }

  if (saved?.id) await db.from('leads').update({ emailed_at: new Date().toISOString() }).eq('id', saved.id);
  return json({ ok: true, autoReply }, 200, origin);
});
