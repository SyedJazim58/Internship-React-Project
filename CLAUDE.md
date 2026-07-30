# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Workflow Rules

1. **Branch per prompt** — Before implementing anything, create a new branch from `main`. After completing the work for a prompt, push the branch before starting the next prompt.
2. **Manual installations** — Do not run `npm install` or any package manager commands automatically. Tell the user what needs to be run.
3. **Commit footer** — Always end commit messages with `Co-Authored-By: Claude <noreply@anthropic.com>`.

## Project Setup

```bash
npm install     # install dependencies (run manually)
npm run dev     # start Next.js dev server on http://localhost:3000
npm run build   # production build
npm run lint    # lint with next lint
npm run typecheck  # tsc --noEmit
```

## Project Structure

```
/
├── src/
│   └── app/              # Next.js App Router pages and layouts
│       ├── layout.tsx     # Root layout with metadata and global styles
│       ├── page.tsx       # Home page
│       ├── globals.css    # Global styles and CSS custom properties
│       └── page.module.css # Page-level CSS modules
├── public/               # Static assets
├── next.config.mjs       # Next.js configuration
├── tsconfig.json         # TypeScript config with @/* path alias to src/
└── package.json
```

## Architecture Conventions

- **Next.js App Router** — directory-based routing inside `src/app/`
- **CSS Modules** — co-located `.module.css` files per component/page
- **TypeScript strict mode** enabled; path alias `@/*` maps to `src/`
- All components are functional with TypeScript

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| UI Library | React 18 |
| Language | TypeScript (strict) |
| Styling | CSS Modules + CSS custom properties |

## Git & Naming

- Branch names: `feature/<short-description>` or `fix/<short-description>`
- Commit messages: conventional commits (`feat:`, `fix:`, `chore:`, etc.)
