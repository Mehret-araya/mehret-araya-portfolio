# Agent instructions

## Project rules

- Never invent portfolio content: projects, links, numbers, dates, duties, screenshots, testimonials, or posts. For missing facts, leave a `TODO(Mehret)` comment and render nothing for that fact.
- Render GitHub, Live demo, and Case study buttons only when their URLs exist in the content data.
- Keep all site copy in `src/content/*.ts`; components must not hard-code portfolio content.
- Keep the website and CV consistent.
- Treat accessibility as required: use semantic HTML, keyboard access, visible focus rings, at least 4.5:1 text contrast in both themes, alt text, and respect `prefers-reduced-motion`.
- Never commit secrets. Store keys only in Vercel environment variables and keep empty values in `.env.example`.
- Make small, reviewable changes and use conventional commits (for example, `feat(projects): ...`, `fix(nav): ...`, `refactor: ...`).

## Stack and conventions

- Keep React 19 and Vite 8; use TypeScript for application code.
- Use Tailwind CSS v4 through `@tailwindcss/vite`, with design tokens defined in `@theme` based on ROADMAP.md section 7.
- Use React Router for routes. Check current official React Router documentation before configuring prerendering.
- Use CSS transitions and a small `useReveal` hook; do not add Framer Motion.
- Use `lucide-react` for UI icons. Keep copied individual Simple Icons SVGs under `src/assets/icons/` when needed.
- Keep portfolio content and types under `src/content/` and `src/types/`, following the data models and known content in ROADMAP.md section 6. Preserve every TODO and omit fields that are not known.
- Follow the folder structure in ROADMAP.md section 6. Keep SEO, validation, and date formatting helpers in `src/lib/`; hooks in `src/hooks/`; global styles in `src/styles/`.
- For contact delivery, use a Vercel function at `api/contact.ts` and Resend via environment variables; never hard-code credentials.
- Prefer the roadmap's existing visual identity and design tokens. Do not add sections or fabricate content beyond the active phase's scope.
- Keep changes small and reviewable. When the user requests review checkpoints, stop after each requested step and report what changed before continuing.
