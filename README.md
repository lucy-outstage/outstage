# Outstage Portfolio Website

A premium, Stripe-inspired portfolio site for Outstage — built with Next.js,
TypeScript, and Tailwind CSS. Designed for the simplest possible GitHub →
Vercel deployment flow.

---

## Table of contents

1. [Quick start](#quick-start)
2. [Going live (GitHub → Vercel)](#going-live-github--vercel)
3. [How to update content](#how-to-update-content)
4. [How to add a new case study](#how-to-add-a-new-case-study)
5. [Project structure](#project-structure)
6. [Design system at a glance](#design-system-at-a-glance)
7. [Troubleshooting](#troubleshooting)

---

## Quick start

You only need to do this once on your computer.

### 1. Install Node.js

Download and install **Node.js (LTS)** from
[nodejs.org](https://nodejs.org). After installing, restart your terminal.

### 2. Install the project's packages

Open Terminal, navigate to this folder, and run:

```bash
cd /Users/lucykoleva/outstage
npm install
```

That downloads everything the site needs into a `node_modules` folder. It
takes a minute or two.

### 3. Run the site locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Any edit
you make to a file will hot-reload automatically.

To stop: press `Ctrl + C` in the terminal.

---

## Going live (GitHub → Vercel)

This site is set up for the simplest possible deploy: no servers, no databases,
no environment variables.

### Step 1 — Put the project on GitHub

1. Create a free [GitHub](https://github.com) account if you don't have one.
2. Create a new repository called `outstage` (or whatever you like). Choose
   **Private** if you don't want it visible.
3. On GitHub's "quick setup" page, copy the URL — it looks like
   `https://github.com/your-username/outstage.git`.
4. In Terminal, from the project folder, run:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/outstage.git
   git push -u origin main
   ```

   If git asks you to log in, follow the prompts. You only have to do this once.

### Step 2 — Connect Vercel

1. Sign up for a free [Vercel](https://vercel.com) account using "Continue with
   GitHub".
2. Click **Add New → Project**.
3. Pick the `outstage` repository you just pushed.
4. Vercel auto-detects Next.js. Don't change any settings.
5. Click **Deploy**.

Two to three minutes later your site is live, with a URL like
`outstage-abc123.vercel.app`.

### Step 3 — Future updates

Whenever you change content (or anything else), it goes live by pushing to
GitHub:

```bash
git add .
git commit -m "Update Conferma metrics"
git push
```

Vercel rebuilds and redeploys automatically. Usually under 60 seconds.

### Custom domain (optional)

In Vercel: **Project → Settings → Domains → Add**. Vercel will tell you the
DNS records to add at your domain registrar. Free SSL is automatic.

---

## How to update content

Almost everything you'll want to change lives in two files:

| File                          | What's in it                                         |
| ----------------------------- | ---------------------------------------------------- |
| `content/site.ts`             | Brand name, tagline, nav, logo strip, what-we-do, industries, problems, methodology, contact email |
| `content/case-studies.ts`     | All case studies and the data that drives them       |

You can edit these in any text editor (TextEdit, Notes, VS Code, etc.).
The format is plain English wrapped in a tiny bit of structure — see the
existing entries as a guide.

After editing locally, refresh the browser tab — changes appear instantly.
When ready to publish, `git add → git commit → git push`.

### What lives where

- **Hero headline / subheadline / contact email / book-call link:**
  `content/site.ts` → `site` object.
- **Logo strip on homepage and About page:**
  `content/site.ts` → `logos` array.
- **"What Outstage does" three columns:**
  `content/site.ts` → `whatWeDo`.
- **Industry list:**
  `content/site.ts` → `industries`.
- **10 problem cards:**
  `content/site.ts` → `problems`.
- **Five-step methodology:**
  `content/site.ts` → `methodology`.

---

## How to add a new case study

1. Open `content/case-studies.ts`.
2. Copy any existing case study object (everything between the `{` and `},`).
3. Paste it at the end of the `caseStudies` array (before the closing `]`).
4. Edit the fields:

   ```ts
   {
     slug: "new-company",                  // becomes /work/new-company
     company: "New Company",
     industry: "Short industry label",
     industries: ["Fintech"],              // for the portfolio filter
     workTypes: ["GTM Foundations"],       // for the portfolio filter
     category: "Infrastructure & Payments GTM",  // pick one of the five
     acquiredBy: "AcquirerCo",             // optional — remove the line if not relevant
     engagementType: "How we worked together",
     oneLineChallenge: "One sentence the case study card will show.",
     description: "A 1-2 sentence summary shown at the top of the page.",
     context: "Paragraph of context.",
     audience: "Who we needed to reach.",
     challenge: "The brief.",
     methodology: [
       "Step one of how we worked.",
       "Step two.",
       "Step three.",
     ],
     metrics: [
       { value: "10x",   label: "Pipeline lift" },
       { value: "$500k", label: "Sourced ARR" },
     ],
     focusAreas: [
       "Topic one",
       "Topic two",
     ],
     featured: true,                       // optional
   },
   ```

5. Save the file. The new case study appears on the portfolio page and the
   homepage automatically.

### Allowed values for filter fields

To keep filters consistent, `industries`, `workTypes`, and `category` must use
values from this list (defined in `content/case-studies.ts`):

- **Industries:** Fintech, Payments, Telecom, AI, SaaS, Travel Tech,
  Digital Assets, Workforce Software
- **Work types:** GTM Foundations, Ecosystem GTM, Employee Advocacy,
  Event-Led GTM, AI Enablement, Outbound Systems, Thought Leadership
- **Category (homepage grouping):** Infrastructure & Payments GTM,
  Enterprise & AI Enablement, LinkedIn & Employee Advocacy,
  Event-Led GTM Activations, Startup GTM Foundations

If you need a new filter option, add it to the `Industry`, `WorkType`, or
`Category` type at the top of `content/case-studies.ts` and to the
corresponding list (`INDUSTRIES`, `WORK_TYPES`, or `CATEGORIES`).

---

## Project structure

```
outstage/
├── app/                          ← Pages (one folder = one URL)
│   ├── page.tsx                  ← Homepage
│   ├── layout.tsx                ← Site shell (nav, footer, fonts)
│   ├── globals.css               ← Theme tokens + base styles
│   ├── not-found.tsx             ← 404 page
│   ├── portfolio/page.tsx        ← /portfolio (with filters)
│   ├── work/[slug]/page.tsx      ← /work/<slug> case study template
│   ├── approach/page.tsx         ← /approach
│   └── about/page.tsx            ← /about
├── components/                   ← Reusable building blocks
│   ├── Nav.tsx, Footer.tsx
│   ├── Hero.tsx, LogoStrip.tsx, CTA.tsx
│   ├── CaseStudyCard.tsx, MetricCard.tsx, Tag.tsx
│   ├── WhatWeDo.tsx, Industries.tsx, Problems.tsx, Methodology.tsx
│   ├── FeaturedCaseStudies.tsx, EventGTMFeature.tsx
│   ├── PortfolioExplorer.tsx     ← Filter + search UI
│   ├── SectionHeading.tsx, Container.tsx
├── content/                      ← All editable site copy
│   ├── site.ts
│   └── case-studies.ts
├── lib/utils.ts
├── public/                       ← Static files (favicons, og images)
├── package.json                  ← Project dependencies
├── tailwind.config.ts            ← (none — Tailwind v4 uses globals.css)
└── tsconfig.json                 ← TypeScript settings
```

---

## Design system at a glance

The look and feel is controlled in two places:

- **`app/globals.css`** — colour tokens (`--color-ink`, `--color-accent`,
  etc.), font, base styles, gradient utilities, fade-in animation.
- **Tailwind utility classes** in each component — spacing, typography,
  layout.

If you want to adjust the accent colour or the surface colours, edit the
`@theme` block at the top of `app/globals.css`. Everything else inherits from
those tokens.

Typography is **Inter** (loaded from Google Fonts via `next/font` — no setup
required).

---

## Troubleshooting

**`command not found: npm`** — Node.js isn't installed yet. Go back to
[Quick start → step 1](#quick-start).

**`Module not found` / red squiggles in the editor** — run `npm install` again
in the project folder.

**`Port 3000 is already in use`** — another `npm run dev` is still running.
Close that terminal window or run `npm run dev -- -p 3001`.

**Vercel build fails** — open the failing build's logs in Vercel. The most
common cause is a typo in `content/case-studies.ts` (a missing comma or a
filter value that doesn't match the allowed list). Fix it locally, push again.

**I broke something and want to start over** — your last working version is
on GitHub. Run `git status` to see your changes, then
`git checkout -- <filename>` to revert a single file, or
`git reset --hard origin/main` to revert everything (this is destructive).

---

## Built with

- [Next.js 15](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)

No CMS, no database, no backend. Pure static site, fast everywhere.
