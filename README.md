# SCAELIFY — Premium Digital Agency Website

A production-quality recreation of a premium, Hobro-style agency experience for **SCAELIFY — Scale Smarter**, built with SCAELIFY's real logo, brand films and creative videos (from the `scaelify videos` Google Drive folder).

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

## Deploying to Vercel

Set the Vercel project's Root Directory to the repository root (`.`), where
`package.json` lives. Use the Next.js framework preset and `npm run build` as
the build command; leave the Output Directory unset so Vercel detects Next.js'
`.next` output automatically.

## Stack

Next.js 14 · React 18 · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · Lenis smooth scroll · Lucide icons

## Where everything lives

| What | Where |
|---|---|
| All text, projects, services, links | `src/data/content.ts` — edit here, no component surgery needed |
| Sections | `src/components/sections/` |
| Header / footer / mobile menu | `src/components/layout/` |
| Animations (Lenis + GSAP reveals, parallax, clip reveals) | `src/components/ui/Effects.tsx` |
| Colours & fonts | `tailwind.config.ts` + `src/app/globals.css` |
| Logo files | `public/assets/logo/` (original + transparent white/dark variants derived from it) |
| Videos | `public/assets/videos/` (web-optimised H.264, muted, fast-start) |
| Posters / images | `public/assets/thumbnails/`, `public/assets/images/` |

## Brand assets included (from Google Drive)

- `IMG_1237.PNG` → the SCAELIFY logo (used throughout; `scaelify-logo-black.png` is the untouched original, the white/dark files are transparent variants made from it)
- `IMG_5605 / 5608 / 5609 / 5623 / 5633.MOV` → transcoded from HEVC to H.264 and edited into `hero-reel.mp4` (the hero brand film) + still frames in `assets/images/`
- The 7 vertical creative edits in `video edit/` → `assets/videos/*.mp4` with poster frames (the duplicate "old money outfit" file and the low-res WhatsApp clip were left out of the site, originals remain in Drive)

## Making the contact form deliver email

The form validates and gives real success/error feedback. Two ways to make it send:

1. **Mail app hand-off (zero backend):** copy `.env.example` to `.env.local` and set
   `NEXT_PUBLIC_CONTACT_EMAIL=you@youragency.com` — submitting opens the visitor's mail app with the enquiry pre-filled.
2. **Real endpoint:** set `NEXT_PUBLIC_CONTACT_ENDPOINT` to any URL that accepts a JSON POST (Formspree, a Next.js API route with Resend/SendGrid, etc.) — the form will POST `{ name, company, email, details }` to it.

Until one is configured, the form honestly tells the visitor their message is composed and where to connect delivery — it never fakes a send.

## Customising

- **Change a video/image:** replace the file in `public/assets/...` (keep the name) or point the project at a new file in `src/data/content.ts`
- **Add a project:** add one object to `projects` in `src/data/content.ts` (categories: Branding / Marketing / Creative / Web)
- **Change colours:** `tailwind.config.ts` (`ink`, `paper`, `accent`) and the CSS variables in `globals.css`
- **Social links:** `site.socials` in `src/data/content.ts` (currently pointing at the platforms' homepages — paste your profile URLs)

## Notes

- Videos are muted/playsInline, lazy posters everywhere, only hero + FreshDrop autoplay
- `prefers-reduced-motion` disables smooth scroll and heavy animation
- No client logos or invented results are shown — the "Where We Create" section lists real content themes from the studio library instead
