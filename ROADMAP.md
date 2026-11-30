# Mehret Araya — Portfolio Roadmap (final, v3)

> **How to use this file.** Put it in the root of the repo as `ROADMAP.md`. Put the companion file in the repo as `.github/copilot-instructions.md`, where GitHub Copilot reads it automatically on every request.
> Work **one phase at a time**. Each phase ends with a ready-to-paste **Copilot prompt**. Make one branch and one pull request per phase, and don't start the next phase until the current one meets its "Done when" list.

Repo: `github.com/Mehret-araya/mehret-araya-portfolio` · branch `main` · reviewed at commit `518fccf` (13 Oct 2026) · roadmap date 29 Nov 2026.

---

## 0. The non-negotiable rules

1. **Never invent content.** No made-up projects, links, numbers, dates, job duties, screenshots, testimonials or blog posts. If a fact is missing, leave a `TODO(Mehret)` comment and render nothing for it.
2. **No broken buttons.** A GitHub, Live demo or Case study button renders **only** when its URL exists in the data.
3. **One source of truth.** All text lives in `src/content/*.ts`. Components never hard-code content.
4. **The site and the CV must say the same thing.**
5. **Accessibility is a requirement.** Use semantic HTML, keyboard access, a visible focus ring, text contrast of at least 4.5:1 in both themes, alt text, and respect for `prefers-reduced-motion`.
6. **No secrets in the repo.** Keys live only in Vercel environment variables. Commit a `.env.example` with empty values.
7. **Small, reviewable changes.** Use conventional commits (`feat(projects): …`, `fix(nav): …`, `refactor: …`).

---

## 1. Who the site is for and what it says

- **Audience:** recruiters and hiring engineers deciding in under a minute.
- **Identity (approved):** *Full-stack web developer (MERN) building AI-powered products.* Second line: *Software Engineering student at Addis Ababa University.*
- **Tech line under the hero:** MongoDB · Express · React · Node.js · Next.js · AI integration.
- **Mobile:** no mobile projects are shown (decided). Whether a short "Mobile" skill group stays is still open (see section 10).
- **Order of proof:** projects → experience → skills → about. Proof first, background after.

---

## 2. What exists today (verified in the code)

| Area | Current state |
| --- | --- |
| Stack | React 19.2 + Vite 8, JavaScript, plain CSS. Only `react` and `react-dom` as dependencies. ESLint flat config. No TypeScript, Prettier, tests or CI |
| Files | `src/App.jsx` (232 lines, every section), `src/App.css` (368 lines), `src/index.css` (80 lines: 6 tokens + resets), `src/main.jsx` |
| Sections | Header (logo `MA.`, 5 links, "Get in touch") · Hero · 01 About · 02 Skills (12 chips) · 03 Projects (2 cards) · 04 Experience (Education, SyntecxHub, Volunteer Teacher) · 05 Contact (5 links) · Footer |
| SEO | `<title>` and meta description only |
| Assets | `public/favicon.svg` (Vite logo), `public/icons.svg`, `src/assets/hero.png`, `react.svg`, `vite.svg`. None of these are used except the favicon |
| Branches | `main` is now the GitHub default ✅. `master` (bare Vite starter) still exists |
| Deployed | No |
| Baseline | `BASELINE.md` has Lighthouse scores of the **Vite starter**, not the current site |

---

## 3. KEEP — preserve these

- **Colour identity:** background `#080d09`, surface `#101712`, accent mint `#70e0a0` (all measured contrast passes: muted text 9.9:1, footer text 6.1:1, button text on mint 11.5:1).
- **Visual rhythm:** numbered mono section labels (`01 / ABOUT`), the big hero headline with the mint highlight, the `MA.` logo with mint dot, the 1120 px content width, card and button styles, the hover lift on cards and buttons.
- **Accessibility basics:** semantic `header`/`main`/`nav`/`footer`, one `h1`, `aria-label` on the nav, `:focus-visible` outlines, `rel="noreferrer"` on external links, `lang="en"`, reduced-motion CSS.
- **Responsive groundwork:** `clamp()` type sizes and `overflow-wrap` on headings.
- **Repo hygiene:** `.gitignore` (ignores `.env`, allows `.env.example`), conventional commit history, `BASELINE.md` as the before/after record.
- **Real content to reuse:** the LinkedIn, GitHub, Instagram (`instagram.com/mehret.ar`) and X (`x.com/mehret_ara68441`) URLs, the two project repo URLs, the "Open to software engineering opportunities" status line, and the contact closing line "Let's build something useful."

---

## 4. FIX — problems in the current code

| # | Problem | Where | Severity | Fix |
| --- | --- | --- | --- | --- |
| 1 | "Email me" button text is grey `#b0bbb3` on mint: **1.21:1** contrast (1.17:1 on hover). `.contact-links a` overrides `.primary-button` | `App.css` 247–256 | High | Scope the link style to non-button links; button keeps dark text |
| 2 | Experience disagrees with the CV: Swenetix, HH Consulting and Future Interns are missing; Education is filed as an experience card | `App.jsx` 137–171 | High | Timeline from `experience.ts`; Education moves to About |
| 3 | Only 2 of 4 projects shown; AI Resume Coach says "in development" although it's deployed; both cards claim the same stack | `App.jsx` 90–135 | High | Four cards from `projects.ts` with real stacks and links |
| 4 | No skip-to-content link | Header | Medium | Add one as the first focusable element |
| 5 | Hero eyebrow and `<title>` don't match the approved identity | Hero, `index.html` | Medium | Use the identity in section 1 |
| 6 | Nav links ~20 px tall; on phones they wrap into a second row | Header | Medium | 44 px tap targets; menu button below 768 px |
| 7 | Skills list differs from the CV | `App.jsx` 74–87 | Medium | Grouped skills from `skills.ts` |
| 8 | Content hard-coded in JSX; hex colours repeated ~30 times; reduced-motion block duplicated in two files | Code | Medium | Content files, tokens everywhere, one reduced-motion rule |
| 9 | `master` branch is a leftover starter | GitHub | Low | Archive or delete `master` |
| 10 | Inter font named but never loaded (visitors see Arial) | `index.css` | Low | Self-host the fonts in section 7 |
| 11 | Vite favicon; 4 unused starter assets; README is the Vite template | `public/`, `src/assets/`, `README.md` | Low | New favicon; delete unused files; real README |
| 12 | Hero `h1` letter-spacing −4 px | `App.css` 104–111 | Low | Use about `-0.03em` |

---

## 5. ADD — what is missing

- Live demo links and 2–4 screenshots for each of the 4 projects
- Cross-Language Agent and UniClubs project cards
- Case-study page per project at `/projects/<slug>`, a router and a 404 page
- "Download CV" button, with the current PDF in `public/cv/`
- Profile photo in the hero
- About section with Education and Certifications
- Contact form backed by a Vercel serverless function + Resend (honeypot, validation, rate limit)
- Mobile menu and skip link
- Light theme toggle (dark stays the default; respect `prefers-color-scheme` on first visit)
- Open Graph and Twitter meta tags, preview images, `robots.txt`, `sitemap.xml`, canonical URL
- Prerendered HTML per route, so each case study has its own title and link preview
- TypeScript, Prettier, Vitest, React Testing Library, a GitHub Actions CI workflow
- Vercel deployment; a new Lighthouse run on the real site
- A real `README.md` for the repo

**Not in v1:** a blog/journal (add once 3+ real posts exist), project filtering (only 4 projects), Framer Motion, a global state library.

---

## 6. Target architecture

### Stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + Vite 8 (keep). **Convert to TypeScript** |
| Styling | **Tailwind CSS v4** via `@tailwindcss/vite`, with the tokens in section 7 defined in `@theme` (default; switch to plain CSS modules only if Mehret says so) |
| Routing | React Router (latest stable) |
| Prerendering | A static prerender step so `/` and every `/projects/<slug>` ships its own HTML. Use React Router's framework-mode `prerender` with `ssr: false` (SPA mode). **Check the current React Router docs** before setting it up |
| Motion | CSS transitions + a small `useReveal` hook (IntersectionObserver). No Framer Motion |
| Icons | `lucide-react` for UI icons; individual Simple Icons SVGs copied into `src/assets/icons/` for tech logos |
| Contact | `api/contact.ts` Vercel function + Resend |
| Analytics | Vercel Web Analytics (optional, cookie-free) |
| Hosting | Vercel: `main` deploys to production; every PR gets a preview URL |
| Quality | `tsc --noEmit`, ESLint, Prettier, Vitest + React Testing Library, GitHub Actions |

### Folder structure

```
src/
  app/            App.tsx, routes, Layout.tsx (SkipLink, Nav, Footer)
  pages/          Home.tsx, ProjectPage.tsx, NotFound.tsx
  sections/       Hero.tsx, Projects.tsx, Experience.tsx, Skills.tsx, About.tsx, Contact.tsx
  components/
    ui/           Button.tsx, Tag.tsx, Card.tsx, SectionHeading.tsx, ThemeToggle.tsx, SkipLink.tsx
    project/      ProjectCard.tsx, ProjectLinks.tsx, ProjectGallery.tsx
    layout/       Nav.tsx, MobileMenu.tsx, Footer.tsx
  content/        profile.ts, projects.ts, experience.ts, skills.ts, education.ts   ← single source of truth
  types/          content.ts
  hooks/          useTheme.ts, useActiveSection.ts, useReveal.ts
  lib/            seo.ts, validation.ts, format.ts (date formatting)
  styles/         globals.css (Tailwind import, @theme tokens, fonts, base styles)
api/
  contact.ts      validate → honeypot → rate limit → Resend
public/
  cv/Mehret_Araya_Gebreslassie_CV.pdf
  images/projects/<slug>/cover.webp, 1.webp, 2.webp …
  images/profile.webp
  og/default.png, og/<slug>.png   (1200 × 630)
  fonts/          self-hosted woff2 files
  favicon.svg, robots.txt, sitemap.xml
.github/
  copilot-instructions.md
  workflows/ci.yml
```

### Content model (`src/types/content.ts`)

```ts
export interface Links { github?: string; live?: string }

export interface Project {
  slug: string;
  name: string;
  category: "Web" | "AI" | "Backend";
  summary: string;          // one-line outcome for the card
  problem?: string;
  built: string[];          // 4–6 feature bullets
  stack: string[];          // 3–5 tags on the card
  role?: string;            // solo/team, what Mehret owned
  challenge?: string;
  limitations?: string;
  links: Links;             // no URL → no button
  images: { cover?: string; gallery: { src: string; alt: string; caption?: string }[] };
  featured: boolean;
  order: number;
}

export interface Experience {
  role: string;
  company: string;
  type: "Paid" | "Unpaid" | "Volunteer";
  location: "Remote" | "On-site" | "Hybrid";
  start: string;            // "2026-06"
  end: string;              // "2026-08" or "Present"
  bullets: string[];
  tags: string[];
  link?: string;
}

export interface SkillGroup { title: string; skills: string[] }
export interface Education { degree: string; school: string; start: string; end: string; expected: boolean }
export interface Certification { name: string; issuer: string; url?: string }
export interface Social { label: "GitHub" | "LinkedIn" | "Email" | "Instagram" | "X"; href: string }
export interface Profile {
  name: string; headline: string; intro: string; email: string;
  cvPath: string; photo?: string; available: boolean; socials: Social[];
}
```

### Known content (put this in the content files exactly; keep the TODOs)

**Profile**
- Name: Mehret Araya · Email: mehretaraya499@gmail.com
- Headline: Full-stack web developer (MERN) building AI-powered products
- Intro (draft, Mehret to approve): "Software Engineering student at Addis Ababa University with internship experience. I build and deploy full-stack web apps with React, Node.js and AI integrations."
- Socials, in this order: GitHub `https://github.com/Mehret-araya` · LinkedIn `https://www.linkedin.com/in/mehret-araya` · Email · Instagram `https://www.instagram.com/mehret.ar/` · X `https://x.com/mehret_ara68441`
- Photo: `TODO(Mehret)`

**Projects** (all four are deployed; order = display order)
1. **Cross-Language Agent** · Backend · featured · "A Java-to-Python process bridge with mapped HTTP errors and 62 passing tests." Built: working Java↔Python process bridge; HTTP errors mapped to consistent responses; 62 passing automated tests; documented limitations. Stack: Java, Python (`TODO`: frameworks and test tools from its README). Links: `TODO`.
2. **AI Farmer Assistant** · AI · featured · "An AI assistant for farmers with offline-first data capture." GitHub: `https://github.com/Mehret-araya/AI-farmer-assistant`. Stack and AI API: `TODO`. Live: `TODO`.
3. **AI Resume & Interview Coach** · AI · "Parses PDF and DOCX resumes and coaches candidates for interviews." GitHub: `https://github.com/Mehret-araya/ai-resume-interview-coach`. Stack and AI API: `TODO`. Live: `TODO`.
4. **UniClubs** · Web · summary, stack, links: `TODO`.

**Experience** (newest first)
1. Full-stack Developer Intern · SyntecxHub · Unpaid · Remote · Jun 2026 – Aug 2026 · bullets: `TODO`
2. Software Development Intern (confirm title) · Swenetix Tech · Paid · Jun 2026 – Jul 2026 · bullets: `TODO`
3. Web Developer (confirm title) · HH Consulting · Volunteer · May 2026 · "Built and shipped the company website for a consulting firm with 30 years in business."
4. Web Development Intern · Team Lead (confirm title) · Future Interns · Paid · Remote · May 2025 – Jun 2025 · "Led the intern team building the Kids Hub and CRM websites."
5. Volunteer Teacher · organization, dates, details: `TODO` (the old site says 6 months, teaching children)

**Skills** (grouped, no levels or percentages)
- Frontend: React, Next.js, Tailwind CSS, HTML & CSS
- Backend: Node.js, Express, FastAPI
- Databases: MongoDB, Supabase, Firebase (+ SQL, PostgreSQL if confirmed)
- AI: `TODO` (APIs/models used)
- Languages: JavaScript, Python, Java (+ TypeScript if confirmed)
- Tools: Git, GitHub (+ more from the CV)
- Mobile (only if kept): Kotlin, Jetpack Compose, Flutter

**Education and certifications**
- B.Sc. Software Engineering · Addis Ababa University · 2024 – 2029 (expected)
- Android Development · Udacity
- 5 Million Coders · issuer `TODO`
- W3Schools certificate · exact name `TODO`

---

## 7. Design system

**Direction:** dark-first, quiet and technical. Content is the decoration; colour marks only what you can click.

### Colour tokens (CSS variables, swapped by `[data-theme]` on `<html>`)

| Token | Dark (default) | Light | Use |
| --- | --- | --- | --- |
| `--bg` | `#080d09` | `#F6F8F7` | Page background |
| `--surface` | `#101712` | `#FFFFFF` | Cards, nav |
| `--raised` | `#121a15` | `#EEF3F0` | Tags, inputs |
| `--border` | `#252b27` | `#DCE3E0` | Dividers |
| `--border-strong` | `#303a32` | `#C9D3CE` | Card borders |
| `--text` | `#f4f7f4` | `#0F1A16` | Headings, body |
| `--muted` | `#b0bbb3` | `#4F5D55` | Body copy, dates |
| `--quiet` | `#87938a` | `#66736C` | Footer, captions |
| `--accent` | `#70e0a0` | `#0E7A45` | Buttons, links, focus ring |
| `--accent-hover` | `#91edb5` | `#0B6439` | Hover |
| `--on-accent` | `#07140c` | `#FFFFFF` | Text on accent |

Verify every text pair is ≥ 4.5:1 in both themes before merging Phase 2.

### Typography (self-hosted woff2, `font-display: swap`, only these weights)

| Role | Font | Weight | Size mobile → desktop |
| --- | --- | --- | --- |
| Hero name / headline | Manrope | 700 | 40 → 64 px |
| H2 section titles | Manrope | 700 | 28 → 40 px |
| H3 card titles | Manrope | 600 | 18 → 22 px |
| Body | Inter | 400 / 500 | 16 → 17 px, line-height 1.6 |
| Labels, tags, dates | JetBrains Mono | 500 | 12 → 13 px, uppercase eyebrows |

### Layout

- Content max width 1120 px; text blocks max 68 characters.
- Section padding 96 px desktop / 64 px mobile; 8 px spacing scale.
- Breakpoints: 640, 768, 1024, 1280.
- Project grid: 2 columns from 768 px, 1 below. Skills grid: 3 / 2 / 1.

### Components

- **SectionHeading:** mono eyebrow (`01 / PROJECTS`), H2, optional one-line intro.
- **Button:** primary (accent fill, `--on-accent` text), secondary (outline), ghost link. Minimum height 44 px. Focus ring 2 px accent, 2 px offset.
- **ProjectCard:** 16:10 cover image (fixed aspect ratio; branded placeholder if missing) · category label · name · one-line summary · 3–5 tags · buttons: Case study, GitHub, Live demo (each only if available). Hover: lift 2 px, border to accent, image scale 1.03.
- **Tag:** mono, small, bordered pill, no fill.
- **Timeline:** vertical line with accent dots; each entry shows role, company, type, dates, location, 2–3 bullets, tags. One column on mobile.
- **SkillGroup:** a card per category, icon + name chips.
- **Contact form:** name, email, subject, message, each with a visible label and inline error; hidden honeypot field; loading state on submit; one success or error banner (`role="status"` / `role="alert"`).
- **Nav:** sticky, blurred background, `MA.` logo → home, links Projects · Experience · Skills · About · Contact, "CV" button, theme toggle. Below 768 px: menu button opening a full-screen menu (focus trapped, closes on Escape, link click and route change). Active section highlighted.

### Motion

- Hero fades and rises once (400 ms, staggered).
- Sections reveal on scroll once (fade + 16 px rise).
- Hover transitions 150–200 ms.
- `prefers-reduced-motion: reduce` → no movement, opacity only.
- No parallax, cursor effects or scroll-jacking.

---

## 8. Page structure

### Home (`/`), in this order

1. **Skip link** → `#main`
2. **Nav**
3. **Hero** — eyebrow (identity line), H1 headline (default: keep "I build software to solve real problems."), two-sentence intro, buttons **View projects** (primary) and **Download CV** (secondary), icon links (GitHub, LinkedIn, Email), availability line, profile photo.
4. **01 / Projects** — 4 cards, Cross-Language Agent first.
5. **02 / Experience** — timeline, newest first.
6. **03 / Skills** — grouped: Frontend → Backend → Databases → AI → Languages → Tools (→ Mobile if kept).
7. **04 / About** — short story, education card, certifications list.
8. **05 / Contact** — closing line, email, social links, contact form.
9. **Footer** — name, quick links, socials (GitHub, LinkedIn, Email, then Instagram, X), © year, back to top.

### Case study (`/projects/<slug>`)

Header (name, category, summary, links, cover) → Problem → What I built → Stack (+ why 1–2 key choices) → My role → One challenge (problem, what was tried, result) → Screenshots (2–4, captioned) → Limitations / next → Prev / next project. Each page has its own `<title>`, description and OG image. Any block whose data is missing is not rendered.

### 404

A friendly message plus links to Home and Projects.

---

## 9. Phases

Approval gates: **Gate 1** after Phase 1 (content freeze), **Gate 2** after Phase 2 (design), **Gate 3** after Phase 8 (launch go/no-go). Responsiveness and accessibility are built into every phase.

### Phase 0 — Audit (Mehret, ~1 hour)

- [x] Code review (this document)
- [x] `main` is the default branch
- [ ] Run locally: `npm install`, `npm run build`, `npm run lint`. Note any errors
- [ ] Run Lighthouse (mobile) on the **current** site; add the scores to `BASELINE.md`
- [ ] Archive or delete the `master` branch

**Done when:** build and lint results and the new Lighthouse scores are in `BASELINE.md`.

### Phase 1 — Content (Mehret)

- [ ] Answer the open questions in section 10
- [ ] Fill every `TODO(Mehret)` listed in section 6 "Known content"
- [ ] Add assets: `public/cv/…pdf`, `public/images/profile.webp`, 2–4 screenshots per project (WebP, 1600 px wide, 16:10)
- [ ] Draft the Cross-Language Agent and AI Farmer Assistant case-study text (problem, role, one challenge)

**Gate 1:** Mehret approves every fact. Nothing is invented.

### Phase 2 — Design

- [ ] Confirm tokens and contrast in both themes; confirm fonts
- [ ] Wireframe each section at 375 px and 1280 px

**Gate 2:** Mehret approves the visual direction.

### Phase 3 — Foundation (the refactor)

Goal: rebuild **today's** site from components and data, with the bugs fixed, before adding anything new.

- [ ] Convert to TypeScript (`tsconfig.json`, rename to `.tsx`/`.ts`, `typescript-eslint`)
- [ ] Add Prettier and npm scripts: `typecheck`, `format`, `test`
- [ ] Add Tailwind v4 with `@theme` tokens from section 7; self-host fonts
- [ ] Create `src/types/content.ts` and `src/content/*.ts` with the known content
- [ ] Split `App.jsx` into `sections/` and `components/`
- [ ] Fix items 1, 4, 5, 6, 8, 10, 11, 12 from section 4
- [ ] Delete unused starter assets; new favicon (`MA.` monogram)
- [ ] Add the router, `Layout`, `NotFound`, an empty `ProjectPage`
- [ ] Add theme system (`useTheme`: `data-theme` on `<html>`, localStorage with try/catch, `prefers-color-scheme` default, no flash on load)
- [ ] Add skip link and mobile menu
- [ ] Add `lib/seo.ts` and the prerender setup; OG tags, `robots.txt`, `sitemap.xml`
- [ ] Connect the repo to Vercel; first preview deploy

**Done when:** the preview looks like today's site minus the bugs; zero type, lint and console errors; the Email button passes contrast; `/projects/anything-wrong` shows the 404.

> **Copilot prompt — Phase 3**
> Read `ROADMAP.md` sections 0, 3, 4, 6 and 7. Refactor this React + Vite project in place. Convert to TypeScript, add Tailwind CSS v4 with the tokens from section 7, create the content types and content files from section 6 using only the "Known content" (keep every TODO as a comment), and split `src/App.jsx` into the folder structure in section 6. Keep the current look (section 3) and fix the problems in section 4. Add React Router with a 404 page and an empty project page, the theme system, the skip link and the mobile menu. Don't add new sections or invent any content. Work in small commits and tell me after each step what you changed.

### Phase 4 — Home sections

- [ ] Hero with photo and Download CV
- [ ] Projects: 4 `ProjectCard`s with conditional buttons and image placeholders
- [ ] Experience timeline
- [ ] Grouped skills
- [ ] About with education and certifications
- [ ] Contact section UI (form not wired yet)
- [ ] Footer

**Done when:** every section matches its wireframe at 375, 768 and 1280 px; everything works by keyboard; no horizontal scroll.

> **Copilot prompt — Phase 4**
> Using `ROADMAP.md` sections 7 and 8, build the home page sections in this order: Hero, Projects, Experience, Skills, About, Contact (UI only), Footer. Every piece of text must come from `src/content/*.ts`. Buttons and links render only when their URL exists. Use the components from section 7. Make each section responsive (375/768/1280 px) and keyboard accessible as you build it. Do one section per commit.

### Phase 5 — Case studies

- [ ] `ProjectPage` template following section 8, rendering only the blocks that have data
- [ ] `ProjectGallery` with captions and alt text
- [ ] Prev/next project links
- [ ] Per-page title, description, canonical URL and OG image; add each slug to the prerender list and `sitemap.xml`
- [ ] Full content for Cross-Language Agent and AI Farmer Assistant first

**Done when:** each project page prerenders with its own title, description and preview image.

> **Copilot prompt — Phase 5**
> Build `src/pages/ProjectPage.tsx` from the case-study structure in `ROADMAP.md` section 8. Look up the project by slug from `src/content/projects.ts`; unknown slug → 404. Skip any block whose field is empty. Add a captioned gallery, prev/next links and per-page SEO via `lib/seo.ts`. Make sure every project route is prerendered and listed in `sitemap.xml`.

### Phase 6 — Interactions

- [ ] `api/contact.ts`: validate fields (name 2–80 chars, valid email, message 10–5000 chars), reject a filled honeypot silently, basic rate limit per IP, send via Resend to `CONTACT_TO_EMAIL`, return clean JSON errors
- [ ] Wire the form: loading, success and error states
- [ ] `.env.example` with `RESEND_API_KEY=` and `CONTACT_TO_EMAIL=`; set the real values in Vercel only
- [ ] `useReveal` scroll reveals, `useActiveSection` nav highlight, reduced-motion respected
- [ ] Optional: Vercel Web Analytics

**Done when:** a real test message arrives; errors show clearly; reduced motion shows no movement.

> **Copilot prompt — Phase 6**
> Create a Vercel serverless function at `api/contact.ts` that validates the contact form (rules in `ROADMAP.md` Phase 6), drops honeypot submissions, applies a simple rate limit and sends the message with Resend using the `RESEND_API_KEY` and `CONTACT_TO_EMAIL` environment variables. Never hard-code keys. Shared validation goes in `src/lib/validation.ts`. Wire the Contact form with accessible loading, success and error states. Then add the `useReveal` and `useActiveSection` hooks, respecting `prefers-reduced-motion`.

### Phase 7 — Device pass

- [ ] Real Android (Chrome) and iPhone (Safari); desktop Chrome, Firefox, Edge
- [ ] No horizontal scroll at 360, 768, 1024, 1440 px; menu, form and theme all work

### Phase 8 — QA and tests

- [ ] Vitest: content data has required fields, unique slugs, image paths exist
- [ ] Vitest: contact validation rejects bad email, empty fields, filled honeypot
- [ ] React Testing Library: mobile menu opens/closes, theme toggles, form shows its states
- [ ] GitHub Actions `ci.yml`: install → typecheck → lint → test → build on every PR
- [ ] Link check on the built site; axe scan (no serious issues); Lighthouse mobile 90+ on home and one case study; update `BASELINE.md`

**Gate 3:** every item in section 11 passes.

> **Copilot prompt — Phase 8**
> Add Vitest and React Testing Library. Write the tests listed in `ROADMAP.md` Phase 8, then create `.github/workflows/ci.yml` that runs install, typecheck, lint, test and build on every pull request and push to `main`.

### Phase 9 — Launch

- [ ] Production deploy from `main`; optional custom domain with HTTPS
- [ ] Submit `sitemap.xml` to Google Search Console; test link previews with LinkedIn Post Inspector
- [ ] Write the real `README.md` (what it is, stack, how to run, screenshot, live link)
- [ ] Add the live URL to the CV PDF and LinkedIn; tag `v1.0.0`
- [ ] After launch: add the AI Resume Coach and UniClubs case studies

---

## 10. Open questions (Mehret must answer before Gate 1)

- [ ] Year of study: the site says "third-year", the earlier plan said "second-year". Which is right?
- [ ] Skills: list TypeScript, SQL and PostgreSQL? Keep the Mobile skill group or drop it?
- [ ] Hero headline: keep "I build software to solve real problems." or write a new one?
- [ ] Styling: Tailwind v4 (default in this roadmap) or plain CSS?
- [ ] Live URLs for all 4 projects; UniClubs GitHub URL, summary and stack; the AI model/API each AI project uses; Cross-Language Agent GitHub URL
- [ ] SyntecxHub: 2–3 things you did and the tech used
- [ ] Swenetix: exact title, location and one concrete contribution
- [ ] Future Interns and HH Consulting: exact titles, stacks, team size, live link if public
- [ ] Volunteer Teacher: organization, dates, what you taught and to whom
- [ ] 5 Million Coders issuer; W3Schools certificate name
- [ ] Profile photo, screenshots and the current CV PDF

---

## 11. Definition of done

- [ ] Every fact matches the CV; the CV download is the current version
- [ ] All 4 projects have cards; at least 2 have full case studies
- [ ] No button points to a missing or broken URL (link check passes)
- [ ] The contact form delivers a real email, shows success and error states, blocks honeypot submissions
- [ ] No horizontal scroll at 360, 768, 1024, 1440 px and on a real Android and iPhone
- [ ] Fully keyboard usable with a visible focus ring; axe shows no serious issues; contrast ≥ 4.5:1 in both themes
- [ ] Reduced-motion users get no movement
- [ ] Lighthouse mobile ≥ 90 for Performance, Accessibility, Best Practices and SEO on home and one case study
- [ ] Each page has its own title, description and preview image; sitemap, robots.txt and favicon present
- [ ] Production build has zero type, lint and console errors
- [ ] No secrets in the repo