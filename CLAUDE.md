# CMMC Compliance Platform

## Project overview
A CMMC Level 2 compliance automation platform for small defense manufacturers (25-500 employees), sold through MSPs/RPOs. Core features: SPRS scoring, SSP auto-generation, evidence vault, POA&M tracking, C3PAO assessor portal, and MSP multi-tenant dashboard.

## Tech stack
- **Framework:** Next.js 14 with App Router (TypeScript, strict mode)
- **Database:** Supabase (PostgreSQL with Row-Level Security)
- **Auth:** Clerk (handles MFA, orgs, roles out of the box)
- **UI:** Tailwind CSS + shadcn/ui components
- **AI:** Anthropic Claude API (for SSP generation, compliance Q&A)
- **File storage:** AWS S3 (evidence vault)
- **Email:** Resend (transactional + drip sequences)
- **Payments:** Stripe (subscriptions)
- **Deployment:** Vercel (frontend) + Supabase (backend/DB)

## Architecture rules
- Server components by default. Only use "use client" when state/interactivity is required.
- All database access through Supabase client in server components or API routes. Never expose DB credentials to client.
- API routes in `src/app/api/` using Next.js Route Handlers.
- TypeScript strict mode. No `any` types. Define interfaces for all data shapes.
- All environment variables in `.env.local`, accessed via `process.env` server-side only.
- Row-Level Security (RLS) on every Supabase table — multi-tenant data isolation is security-critical.

## File structure
src/
app/
(public)/           # Public pages (landing, SPRS calculator, blog)
(auth)/             # Auth pages (sign-in, sign-up)
dashboard/          # Authenticated app
assessment/       # SPRS assessment flow
ssp/              # SSP generator
evidence/         # Evidence vault
poam/             # POA&M tracker
settings/         # Org settings
api/                # API routes
components/
ui/                 # shadcn/ui components
assessment/         # Assessment-specific components
ssp/                # SSP-specific components
evidence/           # Evidence-specific components
layout/             # Layout components (nav, sidebar, header)
lib/
supabase/           # Supabase client + queries
clerk/              # Clerk helpers
ai/                 # Claude API integration
nist/               # NIST 800-171 control data + scoring logic
s3/                 # S3 upload/download helpers
types/                # TypeScript type definitions
data/                 # Static data (control definitions, templates)

## Conventions
- Commit messages: imperative mood, < 72 chars (e.g., "add SPRS scoring logic")
- Component files: PascalCase (e.g., `AssessmentQuestion.tsx`)
- Utility files: camelCase (e.g., `calculateSprs.ts`)
- Test files: `*.test.ts` or `*.test.tsx` colocated with source
- All user-facing text: plain English, not NIST jargon
- Error handling: always use try/catch with meaningful error messages
- Never hardcode secrets or API keys in source files

## Commands
- `npm run dev` — Start dev server on port 3000
- `npm run build` — Production build (must pass before deploy)
- `npm run lint` — ESLint check
- `npm run test` — Run tests
- `npx supabase db push` — Push schema changes to Supabase

## Testing requirements
- Every API route must have at least one test
- Every utility function must have at least one test
- Tests must cover: happy path, error cases, and edge cases
- Use Vitest for unit tests

## Security requirements (this is a compliance product — it must be secure)
- All evidence files encrypted at rest in S3 (SSE-S3)
- All API routes check authentication via Clerk
- All database queries scoped to the user's organization via RLS
- No sensitive data logged to console in production
- SHA-256 hash computed for every uploaded evidence file
- All generated documents (SSP, POA&M reports) scoped to requesting org
