# FleaFlow

The Garden Route's digital flea market — a modern marketplace platform serving vendors and buyers from Mossel Bay to Plettenberg Bay.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict)
- **Styling:** CSS Modules + CSS Variables (custom UI library)
- **Database:** PostgreSQL via PlanetScale + Prisma Accelerate
- **ORM:** Prisma 7
- **Auth:** NextAuth.js v5 (credentials + Google OAuth)
- **Payments:** Stripe
- **Image Uploads:** UploadThing
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm
- A PlanetScale PostgreSQL database

### Setup

```bash
# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local
# Fill in DATABASE_URL, ACCELERATE_URL, NEXTAUTH_SECRET, etc.

# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Run dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/              # Next.js App Router pages & layouts
├── ui/               # Custom UI Component Library (CSS Modules)
├── components/       # App-specific composed components
├── features/         # Feature-based organization
├── lib/              # Utilities (prisma, auth, stripe)
├── hooks/            # Custom React hooks
├── types/            # TypeScript type definitions
├── actions/          # Server Actions
└── constants/        # App constants (fees, categories, etc.)
```

## Documentation

Full product specs and design decisions live in the `context/` directory.
