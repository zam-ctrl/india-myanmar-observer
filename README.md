# India Myanmar Observer

A neutral, source-linked monitor of India–Myanmar border news, covering the Western Range
of Myanmar: [indiamyanmarobserver.org](https://indiamyanmarobserver.org).

AI-powered pilot, about 20–30% human review.

## Stack

- **Next.js** (App Router), hosted on **Vercel**
- **Supabase** (Postgres) for everything the site shows: posts, topic charts, updates,
  the crossings board, and feedback
- **Vercel Web Analytics** (no cookies)

This repository is public. Never commit keys, passwords or private notes.

## Pages

| Path | What it shows |
| --- | --- |
| `/` | Five topic boxes (key figure, small chart, latest three updates), latest daily summary, border crossings board, latest weekly issue |
| `/daily`, `/daily/YYYY-MM-DD` | All daily summaries, and one day in full with sources |
| `/weekly`, `/weekly/YYYY-MM-DD` | Weekly issues |
| `/about` | Purpose, editorial rules, AI-pilot label |
| `/feedback` | "Suggest or correct" form (stored privately) |

## Set up

1. Create a Supabase project for this site only (for example through Vercel → Storage →
   Supabase, which also sets the environment variables).
2. In Supabase, open **SQL Editor** and run, in order:
   [`supabase/schema.sql`](supabase/schema.sql),
   [`supabase/seed-2026-12-07.sql`](supabase/seed-2026-12-07.sql) and
   [`supabase/seed-topics.sql`](supabase/seed-topics.sql). All three are safe to re-run.
3. Copy `.env.example` to `.env.local` and fill in `SUPABASE_URL` and
   `SUPABASE_PUBLISHABLE_KEY` (Supabase → Project Settings → API Keys). The site also
   accepts the names Vercel's Supabase integration sets (`SUPABASE_ANON_KEY` and the
   `NEXT_PUBLIC_` versions).
4. Add the same variables in Vercel → Project → Settings → Environment Variables.

```bash
npm install
npm run dev
```

## Deploying

The Vercel project is linked to this repository. Every push to `main` deploys to
production; pushes to other branches get preview deployments. Content (posts, updates,
charts, crossings) lives in Supabase and needs no deploy: the site picks it up within
a few minutes.

## Writing content

The website only reads. Content is written by a daily research run (every day at 3:30am
New York time, which is 2pm in India and 3pm in Myanmar) with the Supabase **secret** key.
That key never goes into this repository, and the website never uses it.

The run saves a JSON draft, checks it and publishes it with the script in `scripts/`:

```bash
node scripts/publish.mjs check draft.json                 # validate only
node scripts/publish.mjs publish draft.json --env .env    # validate, then write
node scripts/publish.mjs recent 14 --env .env             # what was published lately
node scripts/publish.mjs feedback --env .env              # unhandled feedback
```

A draft can hold `daily`, `weekly`, `updates`, `crossings` and `charts`; the script
refuses the whole draft if any item lacks a source link or uses an unknown area.

A daily post is one row in `posts`:

```json
{
  "kind": "daily",
  "date": "2026-12-08",
  "title": "Headline of the day",
  "summary": "One-line summary of the day.",
  "highlights": ["First takeaway", "Second takeaway", "Third takeaway"],
  "sections": [
    {
      "area": "economy",
      "items": [
        { "text": "One or two sentences.", "source": "Outlet name", "url": "https://...", "single_source": false }
      ]
    }
  ],
  "sources": [{ "name": "Outlet name", "url": "https://..." }]
}
```

Area keys and names:

| Key | Name |
| --- | --- |
| `political` | Diplomatic Engagement |
| `security` | Military and Security |
| `economy` | Economic and Trade |
| `illicit` | Drugs and Illicit Activities |
| `refugees` | Refugees and IDPs |

Posts from before December 2026 used `border-trade`, `connectivity` and `policy`; the site
shows them under Economic and Trade, Economic and Trade, and Diplomatic Engagement.

`highlights` (up to three lines) fills the "At a glance" box.

### Topic boxes

The five boxes at the top of the home page read two tables:

- `updates`: one row per news update (`area`, `date`, `headline`, `source_name`,
  `source_url`, `single_source`, `analysis`). Each box shows the latest three, with a
  "See more" link to `/updates/<area>`, which lists every update in that area. Keep
  headlines to one short line: about 65 characters, 90 at most (`publish.mjs` checks).
- `topic_charts`: one row per area with the headline figure (`value`, `value_label`) and
  the chart (`kind` = `columns` for a series over time or `bars` for named places, `title`,
  `unit`, `points` = `[{"label": "2021", "value": 4}]`, `source_name`, `source_url`).

The crossings board runs north to south by `sort` (1 = northernmost).
A crossing status change is an update to `crossings` (`status`, `checked_on`,
`source_name`, `source_url`, `status_note`). Each change is logged automatically in
`crossing_history`. Statuses: `open`, `restricted`, `serious`, `closed`, `unknown`
(shown as "To be checked").

## Languages

English now; Myanmar and Hindi later. `posts`, `updates` and `topic_charts` already carry
`lang` (`en`, `my`, `hi`), so a translation is another row with the same key. The site reads
`lang = en` today.

## Editorial rules

Neutral tone · link every item to its source · never invent numbers · label who makes
each claim and mark single-source items · name armed groups as the source does ·
town level only, never exact locations · no personal names · never colour alone ·
newest first · dated corrections.
