// Writes the two enquiry emails, filled with sample details, to
// email-previews/ so they can be opened in a browser. Run: node scripts/preview-emails.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { studioEmail, clientEmail } from '../supabase/functions/_shared/emails.mjs';

const sample = {
  name: 'Priya Sharma', phone: '98765 43210', email: 'priya@example.com', city: 'Gurugram',
  space_type: 'Apartment', budget: '₹25–50 lakh', start_when: 'In 1–3 months',
  message: '3 BHK in Sector 65, possession next month. We like warm wood and lots of storage.',
};
const opts = { siteUrl: 'https://shubhamdangii.github.io/stellar-website/', receivedAt: '11 Dec 2026, 4:05 pm' };

mkdirSync('email-previews', { recursive: true });
for (const [file, mail] of [['to-studio.html', studioEmail(sample, opts)], ['to-client.html', clientEmail(sample, opts)]]) {
  writeFileSync(`email-previews/${file}`, mail.html);
  console.log(`${file}: "${mail.subject}"`);
}
