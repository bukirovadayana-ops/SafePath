# SafePath

A medical tourism platform that connects patients with international clinics and local post-operative aftercare providers.

## What it does

1. User searches by **procedure**, **destination country**, and **home city**
2. An AI-powered Supabase Edge Function returns matching clinics abroad and local aftercare providers
3. A conversational lead capture flow collects contact details and stores them in Supabase

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Backend | Supabase (Auth, Database, Edge Functions) |
| Validation | Zod |
| i18n | react-i18next |
| Build | Vite |

## Getting started

### 1. Clone and install

```bash
git clone <repo-url>
cd SafePath
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

Fill in the values in `.env.local` (see below).

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Environment variables

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon/public key |

See `.env.example` for the full template.

## Project structure

```
src/
├── components/
│   ├── lead/           # Conversational lead capture flow
│   ├── results/        # ClinicCard and AftercareCard
│   ├── Navbar.tsx
│   └── SearchForm.tsx
├── data/
│   ├── cities.ts       # Autocomplete city list
│   └── procedures.ts   # Procedures + destinations
├── hooks/
│   ├── useAuth.ts      # Supabase auth state
│   └── useLeadCapture.ts
├── lib/
│   └── validators.ts   # Zod schemas, URL validator, lead ID generator
├── pages/
│   └── Index.tsx       # Main page
└── types/
    └── index.ts        # Shared TypeScript interfaces
```

## Supabase setup

The app requires a `leads` table in your Supabase project:

```sql
create table leads (
  id          uuid primary key default gen_random_uuid(),
  lead_id     text not null,
  user_id     uuid references auth.users(id),
  name        text not null,
  email       text not null,
  location    text not null,
  procedure   text not null,
  consent_given boolean not null default false,
  user_agent  text,
  created_at  timestamptz default now()
);
```

And a `search-medical` Edge Function that accepts `{ prompt, type, procedure, country, homeCity }` and returns an OpenAI-compatible response with a `choices[0].message.content` JSON string.

## Contributing

1. Branch from `main`
2. Make your changes
3. Run `npm run typecheck` and `npm run lint` before opening a PR
