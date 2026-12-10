# Email automation setup

When someone fills in the **Contact** form:

1. the enquiry is saved in Supabase (table `leads`)
2. **support@stellardesignco.in** gets an email with all the details and one-tap **Reply on WhatsApp** and **Call** buttons; pressing Reply answers the visitor by email
3. the visitor gets a branded **"We have received your enquiry"** email, if they gave an email address

Emails are sent **from support@stellardesignco.in** through [Resend](https://resend.com) and replies land in the normal GoDaddy mailbox. Until the steps below are done, the form keeps working by opening WhatsApp.

Everything here is on free plans: Resend allows 100 emails a day and 3,000 a month; Supabase allows 500,000 function calls a month.

Preview the two emails any time: `node scripts/preview-emails.mjs`, then open the files in `email-previews/`.

## Why DNS records are needed

The domain's email is on GoDaddy, and its DNS currently tells the world "only GoDaddy may send as @stellardesignco.in, reject everything else" (`SPF -all`, `DMARC p=reject`). Resend's DNS records add Resend as an approved sender. They **do not change** the existing GoDaddy mailbox: receiving mail keeps working as it does today.

## Steps (about 30 minutes, done once)

Never paste keys or passwords into chat, code or GitHub. Each one goes only where its step says.

### 1. Resend: verify the domain
1. Create a free account at resend.com (use the studio's email).
2. **Domains → Add domain →** `stellardesignco.in`.
3. Resend shows 3–4 DNS records (a DKIM `TXT` named `resend._domainkey`, and an `MX` and a `TXT` for the `send` subdomain).
4. In GoDaddy: **My Products → stellardesignco.in → DNS → Add new record**. Add each record exactly as Resend shows it. Do **not** edit or delete the existing MX, SPF or DMARC records.
5. Back in Resend, press **Verify**. It can take from a few minutes to a few hours.
6. **API Keys → Create API key** with "Sending access" only. Copy it for step 3 (it is shown once).

### 2. Supabase: create the project
1. Create a free account at supabase.com and a new project (region: **Mumbai**, ap-south-1). Save the database password in a password manager.
2. **SQL Editor → New query**: paste everything from `supabase/migrations/20261211000000_leads.sql` and press **Run**.
3. Note the **Project ref** from **Project Settings → General** (looks like `abcdefghijklmnop`).

### 3. Deploy the function (in a terminal, inside the `stellar-website` folder)
```
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase secrets set RESEND_API_KEY=PASTE_THE_RESEND_KEY
npx supabase functions deploy send-enquiry
```
Optional secrets (same `secrets set` command):
- `MAIL_TO=support@stellardesignco.in,another@address.com` to notify more than one inbox
- `SITE_URL=https://stellardesignco.in/` once the domain points to the website

### 4. Connect the website
1. GitHub → **stellar-website → Settings → Secrets and variables → Actions → Variables → New repository variable**
2. Name `ENQUIRY_URL`, value `https://YOUR_PROJECT_REF.supabase.co/functions/v1/send-enquiry`
   (this is an address, not a secret, so it is a *variable*)
3. **Actions → Deploy to GitHub Pages → Run workflow**. The Contact button now says **Send enquiry**.

### 5. Test
Send an enquiry from the live Contact page with your own email address. Check that both emails arrive, including in spam the first time. Enquiries appear in Supabase under **Table Editor → leads**.

## If something goes wrong
- **Form says it could not send**: Supabase → **Edge Functions → send-enquiry → Logs**. "Resend 403" usually means the domain is not verified yet.
- **Emails go to spam**: wait until Resend shows all records verified; the first few emails from a new sender are sometimes filtered.
- **"Too many enquiries"**: the form allows 3 enquiries per visitor every 10 minutes, to stop spam.

## What can be automated next
- Estimator leads: email the estimate to the visitor and the studio
- Client portal: welcome email, "design ready for approval", payment due reminders and receipts
- A daily summary of new enquiries to the studio
