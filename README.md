# SCAELIFY website

Multi-page site for **SCAELIFY — Scale Smarter**, a creative and digital marketing agency in Ahmedabad.

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · Lenis · Lucide · WebGL2

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production: `npm run build`, then `npm run start`. Lint: `npm run lint`.

## Deploy to Vercel

Root Directory `.`, Next.js preset, build command `npm run build`, Output Directory unset. Add the environment variables you need from `.env.example`.

## Pages

| Route | File | Content |
|---|---|---|
| `/` | `src/app/page.tsx` | `src/data/content.ts` |
| `/services` | `src/app/services/page.tsx` | `src/data/services.ts` |
| `/work` | `src/app/work/page.tsx` | `src/data/work.ts` |
| `/work/[slug]` | `src/app/work/[slug]/page.tsx` | `src/data/work.ts` |
| `/about` | `src/app/about/page.tsx` | `src/data/about.ts` |
| `/careers` | `src/app/careers/page.tsx` | `src/data/careers.ts` |
| `/contact` | `src/app/contact/page.tsx` | `src/data/contact.ts` |
| 404, sitemap, robots | `src/app/not-found.tsx`, `sitemap.ts`, `robots.ts` | |

Menu and footer links come from `src/data/navigation.ts`. Social links are in `site.socials` in `content.ts`.

## Common edits

- **Open or close a job:** set `status` to `"open"` or `"closed"` in `careers.ts`. The form's role list follows. If every role is closed, the page switches to a "no open roles" message.
- **Update a project:** edit its entry in `projects` in `src/data/content.ts`. Each entry has one `thumbnail` path and nine gallery slots (`stills`). Put the files in `public/assets/projects/<id>/` as `thumbnail.jpg` and `still-01.jpg` through `still-09.jpg`, then add those paths and descriptive alt text to the entry. Project details are all in this same file; `/work` pages are generated from it.
- **Change budget ranges:** `budgetOptions` in `contact.ts`.
- **Colours:** `tailwind.config.ts` and the variables at the top of `globals.css`.

## Forms

`/contact`, `/careers` and the homepage form share one path: `src/components/forms/useEnquiry.ts` → `src/lib/enquiry.ts` → `src/app/api/enquiry/route.ts`. The rules in `enquiry.ts` run in the browser and again on the server.

Form submission does not open the visitor's email app. The API route sends project enquiries and career applications server-side using the configured email service; the email includes a branded HTML layout and a plain-text fallback. `ENQUIRY_TO` is set to `inquiry.scaelify@gmail.com` in `.env.example`.

**Email delivery needs server credentials.** Configure these environment variables in `.env.local` for local development and in Vercel under **Project Settings → Environment Variables** for each environment you deploy:

- `RESEND_API_KEY` — a Resend API key; keep it private and never prefix it with `NEXT_PUBLIC_`.
- `ENQUIRY_TO` — recipient inbox; the example defaults to `inquiry.scaelify@gmail.com`.
- `ENQUIRY_FROM` — sender address on a domain verified with Resend, e.g. `SCAELIFY <website@yourdomain.com>`.

In Resend, create an API key and verify the sender domain first. Add all three variables in Vercel's **Production**, **Preview**, and **Development** environments as needed, then redeploy. Never add the API key to a `NEXT_PUBLIC_` variable or commit it to source control. `.env.example` contains placeholders only; `.env*` files are ignored except `.env.example`.

Until delivery is configured, visitors see "Not sent" with a button to copy their message and links to your social accounts. Alternatively, configure one of the other supported delivery methods in `.env.example`:

1. Webhook: `ENQUIRY_WEBHOOK_URL`
2. Hosted form service: `NEXT_PUBLIC_CONTACT_ENDPOINT`

`NEXT_PUBLIC_` values are fixed at build time, so rebuild after changing them. All three forms use server-side field validation, a hidden spam-trap field, same-origin JSON requests, a 20 KB request limit, and a limit of five valid submissions per IP per ten minutes. The default limiter is bounded and per serverless instance. For a shared limit across Vercel instances, configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`; if the distributed store is configured but unavailable, submissions fail closed instead of bypassing the limit. Applicants send a link to a CV or portfolio, as there is no file upload.

## Interactive background

`src/components/motion/FluidBackground.tsx` runs a small fluid simulation (`src/lib/fluid/`) on one fixed canvas that never receives clicks. It sits above each section's background colour and below its content.

- Reacts to the pointer, to hovering links and buttons, to touch and scroll, and drifts when idle.
- Lowers its own quality on slow devices and pauses in hidden tabs.
- Shows a still gradient when the visitor prefers reduced motion or WebGL2 is missing.
- Use `<Band tone="ink | paper">` for new full-width sections. A `.band` must stay unpositioned with no transform, or the light will not show behind it.
- Add `data-swirl` to any element that should spin the light on hover.

Colour, strength and reach are the constants at the top of `FluidBackground.tsx`.

## Animation hooks

`src/components/motion/ScrollAnimations.tsx` reads these attributes on every page: `data-reveal` (optional `data-delay`), `data-clip`, `data-parallax`, `data-words`, `data-progress`.

## Folders

| Folder | Holds |
|---|---|
| `src/components/layout` | Navbar, footer |
| `src/components/ui` | Page hero, buttons, container, section band, call to action |
| `src/components/motion` | Background, page transition, smooth scroll, scroll animation |
| `src/components/media` | Video players that load only near the screen |
| `src/components/forms` | Fields, status notice, submit logic |
| `src/components/{sections,services,work,about,careers,contact}` | Parts used by one page |
| `src/lib` | Fluid engine, scroll, dialog, metadata and enquiry helpers |
| `public/assets` | Logos, images, stills, thumbnails, videos |

## Asset notes

- `studio-cards.jpg`, `studio-paper.jpg` and `studio-table.jpg` are AI-generated mood images. Swap in real studio photos under the same names when you have them.
- `site-*.jpg` are captures of this site. Retake them after a visual change.
- `hero-reel.mp4` is an 8-bit copy of the original 10-bit file, for wider browser support.
- `scaelify-logo-black.png`, `scaelify-logo-dark.png`, `scaelify-mark.png` and `portrait-alt.jpg` are original files kept for reference; the site does not load them.
