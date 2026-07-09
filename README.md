# Ashok K — SDET / QA Engineer Portfolio

A premium, production-ready personal portfolio for a Software Development Engineer in Test.
Built with **Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide · React Hook Form**.

## ✨ Highlights

- Animated loading screen, scroll-progress bar, mouse-follow lighting, particle field & aurora blobs
- Hero with a live-typing Playwright test console
- Scroll-triggered reveals and 3D tilt cards (Framer Motion)
- Sections: About + Education, Stats, Experience timeline, Adobe Projects (expandable), Skills dashboard with category filters + animated bars, AI-in-QA, Playwright framework flow, QA lifecycle, Achievements, Certifications, Contact (with form)
- Fully responsive (desktop / tablet / mobile), keyboard-focusable, honours `prefers-reduced-motion`
- SEO metadata + Open Graph out of the box

## 🚀 Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 🔧 Customise

- **Your details**: everything lives in `src/data/content.ts` (name, contact links, projects, skills, experience, achievements). Edit there — no component changes needed.
- **Resume**: replace `public/resume.pdf` with your real PDF.
- **Colors / theme**: CSS variables at the top of `src/app/globals.css`.

## 📦 Deploy on Vercel

1. Push this folder to a GitHub repo.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Framework preset auto-detects **Next.js** — no extra configuration needed. Deploy.

## 🗂 Structure

```
src/
  app/            layout.tsx · page.tsx · globals.css
  components/
    Chrome.tsx    loader, scroll progress, cursor glow, particles, back-to-top, aurora
    Navbar.tsx
    sections/     Hero · About · Experience · Projects · Skills · Flow · Achievements · Contact · Footer
    ui/           primitives.tsx (Reveal, SectionHeading, TiltCard)
  data/
    content.ts    all portfolio content
```

## 📝 Notes

- The contact form has no backend by design — on submit it opens the visitor's mail client
  pre-filled to your address. Wire it to an API route or a service (Formspree, Resend, etc.) if you prefer.
- GSAP and shadcn/ui from the original brief were intentionally left out to keep the dependency
  surface small and the build fast; every requested effect is delivered with Framer Motion + CSS.

## Recent updates
- Light / dark mode toggle in the navbar
- Redesigned hero identity (brand chip)
- "Courses & Certifications" section with completed full-stack SDET courses
- Extra motion: count-up stats, cursor spotlight on cards, magnetic buttons,
  parallax orbs, gradient shimmer, button shine, nav underlines

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
```

## Deploy to Vercel
1. Push this folder to a GitHub repo (or use the Vercel CLI / drag-and-drop).
2. Import the repo at https://vercel.com/new — it auto-detects Next.js.
3. No env vars or build config needed. Click Deploy.

Replace `public/resume.pdf` with your real resume and `public/profile.jpg`
with your photo any time; the file names are already wired up.
