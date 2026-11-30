# Agent instructions — Mehret Araya portfolio

This repo is Mehret Araya's personal portfolio site. The full plan is in
`ROADMAP.md`. Read the relevant section before making changes, and work
only on the phase you're asked about.

## Stack
- React 19 + Vite 8 + TypeScript (converting from JavaScript in Phase 3)
- Tailwind CSS v4; design tokens are CSS variables in
  `src/styles/globals.css` (ROADMAP section 7)
- React Router with prerendered routes; Vercel hosting; `api/contact.ts`
  Vercel function using Resend
- Vitest + React Testing Library; ESLint + Prettier

## Hard rules
1. Never invent content. No made-up projects, links, numbers, dates, job
   duties, images or testimonials. If data is missing, leave a
   `// TODO(Mehret): …` comment and render nothing.
2. All text comes from `src/content/*.ts`, typed by
   `src/types/content.ts`. Components never hard-code content.
3. Render a link or button only if its URL exists.
4. Accessibility: semantic HTML, one h1 per page, labelled controls,
   visible :focus-visible ring, 44 px minimum tap targets, alt text on
   every image, text contrast >= 4.5:1 in both themes, no movement when
   prefers-reduced-motion is set.
5. Use the design tokens, never raw hex values in components.
6. No secrets in code. Use process.env.RESEND_API_KEY and
   process.env.CONTACT_TO_EMAIL only inside `api/`. Keep `.env.example`
   with empty values.
7. Keep the existing look: dark green-charcoal background, mint accent
   #70e0a0, numbered mono section labels (01 / PROJECTS), MA. logo.
8. No new dependencies beyond ROADMAP section 6 without asking. No
   Framer Motion, no global state library, no Next.js.
9. Wrap localStorage access in try/catch.
10. Small changes, conventional commits (feat:, fix:, refactor:, test:,
    docs:, chore:). After each step, explain what changed and stop.

## Conventions
- Function components, named exports, one per file, PascalCase names.
- Hooks in `src/hooks/`, named useX.
- Dates stored as "YYYY-MM", formatted by `src/lib/format.ts`
  (e.g. "Jun 2026").
- Images: WebP in `public/images/`, with width/height or a fixed aspect
  ratio; loading="lazy" below the fold.
- Every page sets title, description and OG image via `src/lib/seo.ts`.
