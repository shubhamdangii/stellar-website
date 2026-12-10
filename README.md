# Stellar Design Co. — Website

Website for **Stellar Design Co.**, an interior design studio serving Delhi NCR, Mumbai, Pune and Rajasthan.

Built with **Next.js** (static export), **GSAP** + **Lenis** for animation, and hosted free on **GitHub Pages**.

## Work on it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Change the content

All homepage text, projects, services, FAQs and photos are in [`src/data/site.js`](src/data/site.js). Edit that file and push: the site rebuilds itself.

| File | What it holds |
| --- | --- |
| `src/data/site.js` | All content (text, projects, cities, FAQs, image links) |
| `src/app/globals.css` | All styling, brand colours and fonts |
| `src/components/` | One file per section of the homepage |
| `src/assets/logo.svg` | The logo |

## Publishing

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages. No server and no hosting bill.

When the domain **stellardesignco.in** is connected, set `NEXT_PUBLIC_BASE_PATH` in the workflow to an empty string and add the domain under **Settings → Pages**.

## Still placeholder

- Project photos (Unsplash stand-ins until the client sends real ones)
- Stats, testimonials and estimator rates
- Studio address and working hours

## Coming next

- Onboarding form, client portal and admin panel on **Supabase** (free tier)
- Email automation and WhatsApp messages

> Never commit passwords, API keys or bank details. Keep secrets in `.env.local`, which git ignores.
