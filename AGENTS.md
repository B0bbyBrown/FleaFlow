<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# FleaFlow Agent Guidelines

## Stack
- Next.js 16 App Router, TypeScript strict, CSS Modules (NO Tailwind)
- Prisma 7 + PlanetScale (PostgreSQL), Prisma Accelerate for runtime queries
- NextAuth v5, Stripe, UploadThing

## Key Conventions
- Custom UI components live in `src/ui/` — each with its own folder, CSS Module, and barrel export
- Feature code goes in `src/features/{feature}/` with components/, actions.ts, types.ts
- Server Actions go in `src/actions/` or feature-level `actions.ts`
- All styling uses CSS Variables from `src/ui/tokens.css` — never use inline colours
- Components: PascalCase filenames. CSS modules: PascalCase.module.css
- Routes: kebab-case

## Database
- PlanetScale PostgreSQL with native foreign keys (real CASCADE, not emulated)
- `DATABASE_URL` (direct PG connection) is used by `prisma db push` / migrations
- `ACCELERATE_URL` (Prisma Accelerate) is used by PrismaClient at runtime
- `images` field on Product uses native PostgreSQL `String[]` arrays

## Auth
- Role-based: CUSTOMER, VENDOR, ADMIN
- Middleware at `src/middleware.ts` protects `/vendor/*` and `/admin/*`
- Session uses JWT strategy with role injected

## Product Context
- Read `context/*.txt` files for full specs (mission, roadmap, schema, design, etc.)
- Garden Route region only (Mossel Bay to Plettenberg Bay)
- Vendor setup fee: R350, commission: 10%
