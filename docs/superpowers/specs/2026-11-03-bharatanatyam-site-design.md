# Kathak Dance School Website — Design

Date: 2026-11-03
Status: Draft for approval

## Intent

A website for a traditional **Kathak** dance school (originally drafted as Bharatanatyam; corrected 2026-11-05). It should feel **grand, fresh and beautiful**, with soothing colours and graceful animations, while staying **relatable and welcoming** — a parent should think "this is a serious, beautiful art school" *and* "my child belongs here", never "this is too elite for us".

The owner (non-technical, comfortable with a GitHub account) must be able to **write blog posts and update all content themselves** through a simple web editor. Hosting must be **free**; the only cost is an optional custom domain.

## Audience

- **Primary: parents** enrolling children. They care about: a safe, nurturing environment; a qualified guru; visible progress (exams, stage performances, arangetram); clear timings and fees; easy contact.
- **Secondary: adult learners.** Served by a smaller "Adults welcome too" section/batch, not the main voice of the site.

## Goals

- A breathtaking homepage that makes a great first impression on mobile (most parents arrive via phone, WhatsApp links, Google).
- Every page converts toward one of two actions: **Register** or **WhatsApp us**.
- The owner can edit everything (blog, classes, timings, fees, gallery, testimonials, about, contact info) without touching code.
- Fast, accessible, SEO-friendly ("bharatanatyam classes near me").

## Non-goals

- Online payments, student logins, attendance, or class booking calendars.
- Multi-language site (English only for now; occasional Tamil/Sanskrit words as decorative accents).
- A custom admin panel or database.

## Anti-goals (would be a failure even if it "works")

- Looks like a generic template, or a loud, cluttered "temple red + heavy gold" site.
- Animations that are constant, distracting, or make the site slow/janky on phones.
- Feels exclusive or intimidating to ordinary families.
- Owner can't update it without calling a developer.

## Pages

1. **Home** — grand hero → why learn with us (for parents) → classes overview → gallery peek → testimonials → latest blog posts → final call to action (Register / WhatsApp).
2. **Classes** — levels/batches (e.g. Beginners 5–8 yrs, Juniors, Seniors, Adults), what each covers, age, duration.
3. **Timings** — weekly schedule per batch, clear on mobile.
4. **Fees** — per batch: monthly fee, admission fee, notes (costume/exam fees extra, etc.).
5. **Gallery** — photos (and optional YouTube video embeds), with a lightbox.
6. **About** — guru's story, lineage/training, school philosophy, achievements.
7. **Testimonials** — parent and student quotes.
8. **Blog** — list page + individual post pages.
9. **Register** — registration form.
- **WhatsApp button** — floating on every page, opens a chat with a prefilled message ("Hi, I'd like to know about Bharatanatyam classes for my child").

## Visual direction

- **Palette:** warm ivory / sandalwood base; deep peacock teal for depth; soft antique gold accents; a gentle lotus pink used sparingly. Calm, not saturated.
- **Typography:** elegant serif for headings, clean readable sans for body text. Decorative Devanagari/Tamil word accents used tastefully (e.g. "नृत्य" / "நடனம்").
- **Motifs:** kolam/rangoli line patterns, temple-arch shapes framing images, subtle mandala details.
- **Animations (only where they add meaning):**
  - Hero: slow graceful reveal of dancer image + headline.
  - Kolam/rangoli SVG line patterns that draw themselves in.
  - Gentle fade-up of sections on scroll.
  - Soft hover effects on gallery and cards.
  - All motion respects `prefers-reduced-motion`; nothing loops endlessly or blocks content.

## Content

All content is **placeholder** for now (school name, guru, location, photos, timings, fees, testimonials, blog posts). Placeholders should look realistic and polished so the site is demoable; the owner replaces them via the editor. Placeholder images: free-licence stock or tasteful illustrated/SVG placeholders — no images of real identifiable people presented as the school's own students.

## How it gets made (my calls, accepted by the user in principle)

- **Framework:** Astro (static site, content collections for blog and other content).
- **Editor for the owner:** Pages CMS (pagescms.org), logging in with GitHub. Config in `.pages.yml`. Editable collections: blog posts, classes, timings, fees, testimonials, gallery items; editable singletons: about page, site settings (school name, phone/WhatsApp number, address, map link, social links, hero text), and **page-content entries for every page's visible text** — homepage sections ("why learn with us", adults section, final call to action), intros on Classes/Timings/Fees/Gallery/Register, and per-page SEO title + description. *(Builder's call: "edit everything" means everything visible.)*
- **Hosting:** Cloudflare Pages free tier (generous build allowance), auto-deploys on every commit (every Save in Pages CMS). *(Builder's call: chosen over Netlify because Netlify's newer free plan uses a monthly credit allowance that limits how often the site can redeploy — an owner who saves often could hit it.)*
- **Registration form:** a native, on-brand HTML form posting to Web3Forms (free tier, emails each submission to the owner; access key stored in site settings). Includes a spam honeypot and a friendly thank-you state, with a "or just WhatsApp us" fallback. Fields: parent name, child name, child age, phone (WhatsApp), preferred batch, prior experience, message. *(Builder's call, follows from the hosting change.)*
- **Styling:** plain CSS with design tokens (custom properties); no heavy UI framework. Minimal JS.
- **Code location:** `C:\Users\drone\bharatanatyam-site`, git repo, later pushed to GitHub.

## Left to the builder

- Exact component structure, file layout, and CSS organisation.
- Specific fonts (from Google Fonts) within the direction above.
- Exact animation implementation (CSS vs. small JS), as long as it's smooth and reduced-motion-safe.
- Image optimisation approach (Astro's built-in image handling preferred).

## Revision 2026-11-05: Kathak, cinematic, wider

- The dance form is **Kathak**. All copy, class levels (tatkar, chakkars, tihais, manch pravesh, Prayag Sangeet Samiti exams) and motifs changed: Mughal multifoil arch, chakkar mandala, ghungroo string (no South Indian kolam).
- **Cinematic:** full-screen photo hero with a slow push-in, full-bleed quote band ("कथा कहे सो कथक कहावे") with letterbox lines and scroll parallax, photo-backed adults section and inner-page headers.
- **Wider:** content width 1440px.
- **Stock photos** from Wikimedia Commons (CC0 and CC BY-SA 4.0), credited on `/credits/`. They show dancers at public performances and are never captioned as the school's students or guru. A test fails if any stock photo is used without a credit.

## Revision 2026-12-08: monochrome overhaul (supersedes Visual direction and the 2026-11-05 look)

- **Why:** the previous look felt bland and generic. Grandeur must come from spacing and layout, not colour. Reference: milkhoneyla.com.
- **Palette:** black, white, neutral greys; alta red `#c8102e` used sparingly. No cream, teal, gold, arches, ornaments or rounded cards.
- **Type:** Bodoni Moda display, Hanken Grotesk text, Rozha One for Devanagari.
- **Layout:** ruled grid and a left rail; slim bar with full-screen menu; black and pale-grey sections alternate; photos and video stay in full colour; only the interface is monochrome.
- **Signature:** silent, dimmed hero loop; teental rail; a dancer who spins as you scroll.
- **Approaches considered:** rebuild the styling inside Astro (chosen); a bought template (generic again); recolouring the old layout (does not fix layout).
- Content editing, form, pages and URLs are unchanged.

## Revision 2026-12-08b: match the reference's proportions

Measured from milkhoneyla.com at 1440px and 390px. Playfair Display + Inter on one scale (284/112/72/52/32/23/16). Ink `#04080a`, warm paper `#f1efed`, one soft accent (antique gold; it was peacock green at first) on a few words only. Four ruled columns, small photos, centred openings, staggered numbers. Motion: letters light on scroll, giant words rise, numbers roll, grids fade in column by column. Menu: centred dimmed list over the page. Phone: brand left and menu right, chapter numbers in a bottom bar, swipe rows. Chapter numbers are Devanagari.
