# Stellar Design Co. — Website

Website for **Stellar Design Co.**, an interior design studio serving Delhi NCR, Mumbai, Pune and Rajasthan.

Built with **Next.js** (static export), **GSAP** + **Lenis** for animation, and hosted free on **GitHub Pages**.

## Work on it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Pages

| Address | Page |
| --- | --- |
| `/` | Home: hero, featured projects carousel, before/after, services, process, testimonials, journal |
| `/projects/` | All projects, with filters |
| `/projects/<name>/` | One page per project: facts, photo carousel, story, scope, before/after |
| `/services/` | The three services, what a design package includes, single rooms, cost estimator |
| `/process/` | The six steps, payment schedule, client portal preview |
| `/about/` | Studio story, values, cities, testimonials |
| `/journal/` and `/journal/<name>/` | Blog list and one page per article |
| `/faq/` | All 40 questions from the client's FAQ document |
| `/contact/` | Consultation form (sends the details to WhatsApp for now) |
| `/login/` | Client login placeholder until the portal is built |

Adding a project or article to `src/data/site.js` creates its page automatically.

## Change the content

All text, projects, services and photos are in [`src/data/site.js`](src/data/site.js); FAQs are in [`src/data/faq.js`](src/data/faq.js). Edit and push: the site rebuilds itself.

| File | What it holds |
| --- | --- |
| `src/data/site.js` | All content (text, projects, articles, cities, image links) |
| `src/data/faq.js` | The FAQ, taken from the client's document |
| `src/app/` | One folder per page |
| `src/app/globals.css` | All styling, brand colours and fonts |
| `src/components/` | Shared sections, header, motion and the parallax carousel |
| `src/assets/logo.svg` | The logo |

The project gallery is our own parallax carousel (`src/components/ParallaxCarousel.js`), built on GSAP Draggable and Inertia, which are free. Drag or swipe it; arrows and keyboard work too.

`scripts/flatten-prefetch.mjs` runs after every build. It fixes a Next.js 16 static-export quirk that otherwise logs 404s when visitors hover links.

## Publishing

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages. No server and no hosting bill.

When the domain **stellardesignco.in** is connected, set `NEXT_PUBLIC_BASE_PATH` in the workflow to an empty string and add the domain under **Settings → Pages**.

## Still placeholder

- Project photos (Unsplash stand-ins until the client sends real ones)
- Stats, testimonials, estimator rates, the About story and journal articles
- Studio address and working hours

## Coming next

- Onboarding form, client portal and admin panel on **Supabase** (free tier)
- Email automation and WhatsApp messages

> Never commit passwords, API keys or bank details. Keep secrets in `.env.local`, which git ignores.
