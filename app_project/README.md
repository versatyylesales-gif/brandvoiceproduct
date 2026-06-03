# Brand Voice Intake — multi-profession product

A conversational, voice-first intake. One app, many professions. Each client opens
`/intake/<slug>`; the brand, questions, and theme are loaded from data — not hardcoded.

## Architecture (the "interchangeable by profession" part)

- **Profession templates** live in `lib/config.js` (`attorney`, `pmu`, `coach`). Each defines
  brand copy, theme colors/fonts, the interviewer persona, and the question phases.
- **Clients** live in the `clients` DB table — a row picks a `profession` template and overrides
  brand/theme/questions. Its `slug` is the link you send.
- **`getConfig(slug)`** resolves: DB client first → else a profession template by slug → else 404.
  Works even before the DB is set up (falls back to templates), so the demo links work immediately.
- The key (`ANTHROPIC_API_KEY`) stays server-side in `app/api/claude`. The browser never sees it.

So: send a client `/intake/cam-law`; add new professions by adding a template; customize a client
by inserting a `clients` row. No code change to onboard a new client on an existing profession.

## Run locally (mic works on localhost)

```bash
npm install
cp .env.example .env.local   # fill in ANTHROPIC_API_KEY (DATABASE_URL optional for first run)
npm run dev
```

Open http://localhost:3000 — pick a demo, or go straight to `/intake/attorney`.
The mic prompt appears because localhost is a secure origin (the Claude.ai preview was not).

## Database (Supabase / Neon / Vercel Postgres — any Postgres)

1. Create a Postgres database. Copy its connection string into `DATABASE_URL`.
   - Supabase: use the **transaction pooler** string (port 6543).
2. Run `db/schema.sql` once (Supabase SQL editor or `psql`).
3. Register a real client, e.g.:
   ```sql
   insert into clients (slug, profession, brand) values
   ('cam-law', 'attorney',
    '{"firm":"The Law Office of Cawanna A. McMichael","tagline":"Compassionate. Transparent. Yours."}');
   ```
   Now `/intake/cam-law` is live and submissions save to the `submissions` table.

## Deploy to Vercel

```bash
# push to a GitHub repo, then import it at vercel.com — or:
npx vercel
```

In the Vercel project settings → Environment Variables, add:
`ANTHROPIC_API_KEY`, `CLAUDE_MODEL` (optional), `DATABASE_URL`. Redeploy.

## Pulling responses into your pipeline

Submissions land in the `submissions` table as `answers` (jsonb) + `transcript_md`.
Export the markdown and feed it into the `brand-voice-architect` skill to build the Voice Bible —
the same loop the in-app "voice read" previews.
