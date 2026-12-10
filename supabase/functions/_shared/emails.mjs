// Email templates for Stellar Design Co. Plain JavaScript so the Supabase
// function (Deno) and the local preview script (Node) can both use it.
// Inline styles and tables only: that is what email apps understand.

const C = {
  teal: '#154046', tealDark: '#0E2E33', gold: '#D7B56D', goldDark: '#B8964F',
  ivory: '#F7F3EA', sand: '#ECE4D4', stone: '#C9BFAE', ink: '#1C2526', mute: '#5E6B6C',
};
const SERIF = "Georgia,'Times New Roman',serif";
const SANS = "Arial,Helvetica,sans-serif";

export const studio = {
  name: 'Stellar Design Co.',
  phone: '+91 97675 83436',
  whatsapp: '919767583436',
  email: 'support@stellardesignco.in',
  instagram: 'https://www.instagram.com/stellardesignbyalka',
};

export const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const wa = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

// Indian mobile numbers typed as 10 digits get the 91 country code.
export const waNumber = (phone) => {
  const d = String(phone).replace(/\D/g, '');
  return d.length === 10 ? `91${d}` : d.replace(/^0+/, '');
};

const button = (href, label, solid = true) => `
  <a href="${esc(href)}" style="display:inline-block;padding:14px 26px;margin:0 8px 10px 0;font-family:${SANS};font-size:13px;letter-spacing:2px;text-transform:uppercase;text-decoration:none;${solid ? `background:${C.gold};color:${C.tealDark};` : `border:1px solid ${C.teal};color:${C.teal};`}">${esc(label)}</a>`;

const rows = (pairs) => pairs.filter(([, v]) => v).map(([k, v]) => `
  <tr>
    <td style="padding:10px 16px 10px 0;border-bottom:1px solid ${C.sand};font-family:${SANS};font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:${C.mute};vertical-align:top;white-space:nowrap">${esc(k)}</td>
    <td style="padding:10px 0;border-bottom:1px solid ${C.sand};font-family:${SANS};font-size:15px;color:${C.ink};line-height:1.5">${esc(v).replace(/\n/g, '<br>')}</td>
  </tr>`).join('');

const layout = ({ preheader, body, siteUrl }) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(studio.name)}</title></head>
<body style="margin:0;padding:0;background:${C.ivory}">
<span style="display:none!important;opacity:0;color:transparent;height:0;width:0;overflow:hidden">${esc(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.ivory}"><tr><td align="center" style="padding:28px 12px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff">
    <tr><td style="background:${C.tealDark};padding:30px 36px">
      <div style="font-family:${SERIF};font-size:24px;letter-spacing:4px;color:${C.gold}">STELLAR DESIGN CO.</div>
      <div style="font-family:${SANS};font-size:11px;letter-spacing:3px;color:${C.ivory};opacity:.75;margin-top:6px">DESIRE MEETS DESIGN</div>
    </td></tr>
    <tr><td style="padding:36px">${body}</td></tr>
    <tr><td style="background:${C.sand};padding:24px 36px;font-family:${SANS};font-size:13px;line-height:1.7;color:${C.mute}">
      ${esc(studio.name)} · New Delhi<br>
      <a href="tel:${esc(studio.phone.replace(/\s/g, ''))}" style="color:${C.teal}">${esc(studio.phone)}</a> ·
      <a href="mailto:${esc(studio.email)}" style="color:${C.teal}">${esc(studio.email)}</a><br>
      <a href="${esc(siteUrl)}" style="color:${C.teal}">Website</a> ·
      <a href="${esc(studio.instagram)}" style="color:${C.teal}">Instagram</a>
    </td></tr>
  </table>
</td></tr></table>
</body></html>`;

const h1 = (t) => `<h1 style="margin:0 0 18px;font-family:${SERIF};font-weight:normal;font-size:30px;line-height:1.2;color:${C.teal}">${t}</h1>`;
const p = (t) => `<p style="margin:0 0 16px;font-family:${SANS};font-size:15px;line-height:1.7;color:${C.ink}">${t}</p>`;
const label = (t) => `<div style="margin:28px 0 8px;font-family:${SANS};font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:${C.goldDark}">${t}</div>`;

const details = (l) => [
  ['Name', l.name], ['Mobile', l.phone], ['Email', l.email], ['City', l.city],
  ['Space', l.space_type], ['Budget', l.budget], ['Start', l.start_when], ['About the project', l.message],
];

// 1. To the studio: a new enquiry, with one-tap ways to reply.
export function studioEmail(l, { siteUrl, receivedAt }) {
  const first = String(l.name).trim().split(/\s+/)[0];
  const replyWa = wa(waNumber(l.phone), `Hi ${first}, this is Stellar Design Co. Thank you for your enquiry about your ${l.space_type || 'space'}${l.city ? ` in ${l.city}` : ''}. When would be a good time for a short call?`);
  const subject = `New enquiry: ${l.name} · ${l.space_type || 'Space'}${l.city ? `, ${l.city}` : ''}`;
  const body = `
    ${h1('New website enquiry')}
    ${p(`Received ${esc(receivedAt)}. ${l.email ? 'Reply to this email to answer them directly.' : 'They did not leave an email, so reply on WhatsApp or call.'}`)}
    <div style="margin:22px 0 6px">
      ${button(replyWa, 'Reply on WhatsApp')}
      ${button(`tel:+${waNumber(l.phone)}`, 'Call', false)}
    </div>
    ${label('Details')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows(details(l))}</table>`;
  const text = [
    'New website enquiry', `Received ${receivedAt}`, '',
    ...details(l).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`), '',
    `Reply on WhatsApp: ${replyWa}`,
  ].join('\n');
  return { subject, html: layout({ preheader: `${l.name} · ${l.phone}`, body, siteUrl }), text };
}

// 2. To the client: a warm acknowledgement and what happens next.
export function clientEmail(l, { siteUrl }) {
  const first = esc(String(l.name).trim().split(/\s+/)[0]);
  const about = [l.space_type && esc(l.space_type.toLowerCase()), l.city && `in ${esc(l.city)}`].filter(Boolean).join(' ');
  const chat = wa(studio.whatsapp, `Hi Stellar Design Co., I sent an enquiry on your website (${l.name}).`);
  const subject = 'We have received your enquiry · Stellar Design Co.';
  const body = `
    ${h1(`Thank you, ${first}.`)}
    ${p(`We have received your enquiry${about ? ` about your ${about}` : ''}. Someone from our studio will get back to you within 48 hours to set up your free 20–30 minute consultation.`)}
    ${label('To make the most of our first call')}
    ${p('It helps to have these ready, if you can:')}
    <ul style="margin:0 0 16px;padding-left:20px;font-family:${SANS};font-size:15px;line-height:1.8;color:${C.ink}">
      <li>Your floor plan or builder layout (a phone photo is fine)</li>
      <li>Photos or a short video of the space</li>
      <li>A few images of interiors you like (Pinterest and Instagram saves are welcome)</li>
      <li>Your approximate budget and timeline</li>
    </ul>
    ${p('Prefer to chat now? Message us on WhatsApp and share your floor plan there.')}
    <div style="margin:22px 0 6px">${button(chat, 'Chat on WhatsApp')}${button(siteUrl + 'projects/', 'See our projects', false)}</div>
    ${label('What you sent us')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows(details(l))}</table>
    ${p(`<br>Warm regards,<br><span style="font-family:${SERIF};font-size:20px;color:${C.teal}">Team Stellar Design Co.</span>`)}`;
  const text = [
    `Thank you, ${l.name}.`, '',
    `We have received your enquiry. Someone from our studio will get back to you within 48 hours to set up your free 20–30 minute consultation.`, '',
    'To make the most of our first call, it helps to have:',
    '- Your floor plan or builder layout (a phone photo is fine)',
    '- Photos or a short video of the space',
    '- A few images of interiors you like',
    '- Your approximate budget and timeline', '',
    `Chat on WhatsApp: ${chat}`, '',
    'Warm regards,', 'Team Stellar Design Co.', `${studio.phone} · ${studio.email}`,
  ].join('\n');
  return { subject, html: layout({ preheader: 'We will get back to you within 48 hours.', body, siteUrl }), text };
}
