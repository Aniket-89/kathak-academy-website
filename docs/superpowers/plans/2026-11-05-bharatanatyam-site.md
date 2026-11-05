# Bharatanatyam School Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A static Astro site for a Bharatanatyam school (home, classes, timings, fees, gallery, about, testimonials, blog, register, WhatsApp button) whose content is entirely owner-editable through Pages CMS, running locally on the dev server with placeholder content.

**Architecture:** Astro static output. Repeating content lives in content collections (Markdown); one-off text lives in JSON data files under `src/data/`. Every page reads from those, so Pages CMS (`.pages.yml`) can edit everything. Tests are `node:test` checks run against the built `dist/` HTML.

**Tech Stack:** Astro 6.4.x (pinned, not 7: 7 is newer than the builder's verified knowledge), plain CSS with custom properties, Google Fonts, Web3Forms, Pages CMS, Node 24.

**Spec:** `docs/superpowers/specs/2026-11-03-bharatanatyam-site-design.md`

## Global Constraints

- Palette tokens: ivory `#FBF6EC`, sandalwood `#E9D8B8`, peacock teal `#0F4C5C`, antique gold `#B8913A`, lotus pink `#E8A6A1`, ink `#2B2320`.
- Headings: Cormorant Garamond; body: Mulish; accent script: Noto Serif Devanagari / Noto Serif Tamil (decorative only).
- All motion disabled under `prefers-reduced-motion: reduce`; nothing loops forever.
- Every page has the floating WhatsApp link `https://wa.me/<settings.whatsapp>?text=<encoded prefilled message>`.
- No image of a real identifiable person presented as the school's student; placeholders are SVG illustrations/patterns.
- Mobile-first; no horizontal scroll at 360px.
- English copy, parent-first voice.

## Review Focus

1. Owner deletes all blog posts / testimonials / gallery items → pages render a graceful empty state, build doesn't fail. (Test in Task 4.)
2. Owner enters WhatsApp number with `+`, spaces or dashes → link uses digits only. (Test in Task 2.)
3. Owner omits a blog cover image → post and card still render. (Test in Task 4.)
4. Register form submitted with JS disabled → still posts to Web3Forms (plain HTML form). (Test in Task 5.)
5. Blog post marked `draft: true` → not listed and no page generated. (Test in Task 4.)

---

### Task 1: Scaffold, design tokens, layout shell

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `src/styles/global.css`, `src/layouts/Base.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/Kolam.astro`, `src/data/settings.json`, `src/data/pages.json`, `src/lib/site.ts`, `tests/build.test.mjs`

**Interfaces:**
- Produces: `Base.astro` props `{ title: string; description: string }` (appends ` | ${settings.schoolName}`); `src/lib/site.ts` exports `settings`, `pages` (typed JSON imports) and `whatsappLink(number: string, message: string): string`; `Kolam.astro` props `{ variant?: 'border'|'corner'|'mandala'; class?: string }` renders an SVG whose paths animate stroke-dashoffset when `.in-view`.
- `settings.json` keys: `schoolName, tagline, guruName, phone, whatsapp, whatsappMessage, email, address, mapUrl, instagram, youtube, web3formsKey`.
- `pages.json`: one object per page (`home, classes, timings, fees, gallery, about, testimonials, blog, register`) each with `seoTitle, seoDescription, heading, intro`; `home` additionally has `heroEyebrow, heroTitle, heroSubtitle, whyTitle, whyPoints[{title,text}], adultsTitle, adultsText, ctaTitle, ctaText`.

- [ ] Step 1: `npm init` + `npm i astro@6.4.8`; scripts `dev`, `build`, `test` (`astro build && node --test tests/`).
- [ ] Step 2: Write `tests/build.test.mjs`: for each route `/`, `/classes/`, `/timings/`, `/fees/`, `/gallery/`, `/about/`, `/testimonials/`, `/blog/`, `/register/` assert `dist/<route>index.html` exists, contains `<title>`, a `meta name="description"`, and an `a[href^="https://wa.me/"]`. Unit test `whatsappLink('+91 98765-43210','Hi there')` === `https://wa.me/919876543210?text=Hi%20there`.
- [ ] Step 3: Run `npm test` → FAIL.
- [ ] Step 4: Implement shell: Base layout (fonts, global.css, header with nav + mobile menu, footer, floating WhatsApp button, IntersectionObserver script adding `.in-view` to `[data-reveal]`), plus stub pages so routes exist.
- [ ] Step 5: `npm test` → PASS. `git init`, commit.

### Task 2: Homepage

**Files:** Create `src/pages/index.astro`, `src/components/Hero.astro`, `src/components/SectionHeading.astro`.

- [ ] Step 1: Extend test: `/` contains `settings.schoolName`, `pages.home.heroTitle`, links to `/register/` and `/classes/`.
- [ ] Step 2: Run → FAIL.
- [ ] Step 3: Build hero (temple-arch framed SVG dancer illustration, slow reveal, self-drawing kolam, Devanagari "नृत्य" accent), why-learn points, classes preview (from Task 3 collection — stub until then), gallery peek, testimonials strip, adults section, latest 3 posts, final CTA.
- [ ] Step 4: `npm test` → PASS; commit.

### Task 3: Classes, timings, fees

**Files:** Create `src/content.config.ts`, `src/content/classes/*.md` (4: tiny-feet 5–8, juniors 9–12, seniors 13+, adults), `src/data/timings.json`, `src/data/fees.json`, `src/pages/classes.astro`, `src/pages/timings.astro`, `src/pages/fees.astro`.

**Interfaces:** collection `classes` schema `{ name, ageGroup, level, duration, order:number, summary, icon? }`. `timings.json`: `{ batches: [{ batch, days, time, note? }] }`. `fees.json`: `{ admissionFee, currency, plans:[{ batch, monthly, note? }], footnote }`.

- [ ] Step 1: Test: `/classes/` lists 4 class names in `order`; `/timings/` has a row per batch; `/fees/` shows each monthly fee with `₹`.
- [ ] Step 2–4: FAIL → implement → PASS; commit.

### Task 4: Blog, gallery, testimonials, about

**Files:** Create `src/content/blog/*.md` (3 posts), `src/content/testimonials/*.md` (4), `src/content/gallery/*.md` (8, image + caption + optional youtube id), `src/data/about.json`, `src/pages/blog/index.astro`, `src/pages/blog/[slug].astro`, `src/pages/gallery.astro`, `src/pages/testimonials.astro`, `src/pages/about.astro`, `public/images/placeholders/*.svg`.

**Interfaces:** `blog` `{ title, description, date:date, cover?:string, draft:boolean=false }`; `testimonials` `{ name, relation, quote, order }`; `gallery` `{ image, caption, youtube?, order }`; `about.json` `{ guruTitle, guruStory, lineage, philosophy, achievements:[string] }`.

- [ ] Step 1: Tests: non-draft posts get pages and appear on `/blog/` newest first; a fixture post with `draft: true` has no page; a post without `cover` renders; gallery has lightbox markup; empty-state text (`data-empty`) present in components (verified by unit-rendering with empty arrays via a helper `isEmptyList` or by checking component source handles `length === 0`).
- [ ] Step 2–4: FAIL → implement (lightbox: `<dialog>` with keyboard close) → PASS; commit.

### Task 5: Register form

**Files:** Create `src/pages/register.astro`, `src/components/RegisterForm.astro`.

- [ ] Step 1: Test: `/register/` has `<form method="POST" action="https://api.web3forms.com/submit">`, hidden `access_key`, honeypot `botcheck`, required inputs `parent_name, child_name, child_age, phone`, select `batch` with an option per class, textarea `message`, and a WhatsApp fallback link.
- [ ] Step 2–4: FAIL → implement (progressive enhancement: JS fetch shows inline thank-you; without JS it posts normally) → PASS; commit.

### Task 6: Pages CMS config + owner guide, run dev server

**Files:** Create `.pages.yml`, `OWNER-GUIDE.md`.

- [ ] Step 1: `.pages.yml` with `media: public/images`, collections blog/classes/testimonials/gallery, files settings/pages/timings/fees/about, field types matching schemas above.
- [ ] Step 2: `npm test` → PASS; `npx astro check` clean.
- [ ] Step 3: Start `npm run dev`, open `http://localhost:4321`, screenshot home on desktop (1440) and mobile (390); fix visual issues.
- [ ] Step 4: Commit.
