# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Workflow Rules

1. **Branch per prompt** — Before implementing anything, create a new branch from `main`. After completing the work for a prompt, publish (push) the branch before starting the next prompt.
2. **Manual installations** — Do not run `npm install`, `npm init`, or any package manager commands automatically. Instead, tell the user what command needs to be run (e.g., "You'll need to run `npm install <package>`").
3. **Commit message footer** — Always end commit messages with `Co-Authored-By: Claude <noreply@anthropic.com>`.

## Project Overview

Movie app built for an internship. Uses a monorepo-style structure:

- **Backend** — NestJS (API server)
- **Frontend** — React (with TypeScript)
- **Language** — TypeScript throughout

## Commands

| Command | Purpose |
|---------|---------|
| `npm run start:dev` | Start NestJS backend in watch mode |
| `npm run build` | Build the project |
| `npm run test` | Run tests |
| `npm run lint` | Lint code |

> (These are placeholders — commands will be updated once the project is scaffolded with actual config files.)

## Architecture (Expected)

```
/
├── apps/
│   ├── api/          # NestJS backend
│   └── web/          # React frontend
├── libs/             # Shared libraries
├── ...
```

Or alternatively a flat structure with `server/` and `client/` directories. Either way, shared TypeScript types live in a common location referenced by both packages.

## Backend (NestJS)

- Follow NestJS module/service/controller conventions
- Use DTOs and validation (class-validator / class-transformer) at API boundaries
- Use Prisma or TypeORM for database access (to be decided)
- Store config in environment variables (validated with ConfigModule)

## Frontend (React + TypeScript)

- Functional components with hooks
- Use React Router for navigation
- State management via React Context or a lightweight library
- API calls through a dedicated service layer (not inline fetch calls)

## Git & Naming

- Branch names: `feature/<short-description>` or `fix/<short-description>`
- Commit messages: conventional commits style (`feat:`, `fix:`, `chore:`, etc.)
