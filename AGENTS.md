# Project Guidelines for AI Agents

This repository is a personal portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS. Follow the conventions below before making changes.

## Stack & Environment

- Framework: Next.js (App Router)
- Language: TypeScript (strict)
- Styling: Tailwind CSS
- State: Zustand (`store/themeStore.ts`)
- Package manager: pnpm
- Deployment: Vercel (auto-deploy from `main`)

## Commands

```bash
pnpm dev       # start local development server
pnpm build     # production build check
pnpm lint      # run ESLint
```

## Coding Conventions

- Keep components small and focused. Use `"use client"` only when hooks, browser APIs, or event handlers are required.
- Preserve existing light/dark theme behavior via `useThemeStore`. Do not hardcode theme colors without checking both modes.
- Keep metadata in `app/layout.tsx` (or route-level `page.tsx`). Do not add `metadata` exports inside client components.
- Maintain existing SEO fields: canonical URL, Open Graph, Twitter cards, JSON-LD, sitemap, and robots configuration.
- Do not invent external URLs, client names, testimonials, metrics, or contact details.
- Keep dependencies minimal. Do not add packages unless strictly required and compatible with the current Next.js version.
- Do not commit secrets, tokens, `.env*` files, or local machine paths.

## UI & Accessibility

- Maintain responsive layouts across mobile, tablet, and desktop breakpoints.
- Use semantic HTML and include `alt`/`aria-label` attributes where appropriate.
- Preserve existing hover/focus transitions and animations unless specifically asked to change them.

## Before Submitting Changes

- Run `pnpm build` (or at minimum `pnpm lint`) and fix errors.
- Verify no TypeScript or ESLint errors were introduced.
- Keep commit messages clear and descriptive (e.g., `Update skills section icons`, `Refine footer layout`).
