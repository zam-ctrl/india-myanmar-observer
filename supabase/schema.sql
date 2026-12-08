-- India Myanmar Observer: database schema (Supabase / Postgres)
-- Run once in the Supabase SQL editor. Safe to re-run.
--
-- Languages: posts, updates and topic_charts carry lang ('en' now; 'my' Myanmar and
-- 'hi' Hindi later). Each translation is its own row with the same key and another lang.
--
-- Access model
--   * The public (publishable / anon) key can READ published posts and the
--     crossings board, and can only INSERT into feedback (never read it).
--   * The secret (service_role) key, used only by the content task, can write
--     everything. It is never put in the website's code or environment.

-- ---------------------------------------------------------------------------
-- posts: daily summaries and weekly issues
-- sections: [{ "area": "economy", "items": [{ "text": "...", "source": "The Hindu",
--              "url": "https://...", "single_source": false }] }]
-- area keys: political, security, economy, illicit, refugees
--   (older posts may use border-trade, connectivity or policy; the site maps them)
-- sources:  [{ "name": "The Hindu", "url": "https://..." }]
-- highlights: up to three one-line takeaways for "At a glance": ["...", "...", "..."]
-- ---------------------------------------------------------------------------
create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  kind        text not null check (kind in ('daily', 'weekly')),
  date        date not null,
  title       text not null check (char_length(title) between 3 and 200),
  summary     text check (char_length(summary) <= 600),
  highlights  jsonb not null default '[]'::jsonb check (jsonb_typeof(highlights) = 'array'),
  sections    jsonb not null default '[]'::jsonb check (jsonb_typeof(sections) = 'array'),
  sources     jsonb not null default '[]'::jsonb check (jsonb_typeof(sources) = 'array'),
  published   boolean not null default true,
  lang        text not null default 'en' check (lang in ('en', 'my', 'hi')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (kind, date, lang)
);
alter table public.posts add column if not exists highlights jsonb not null default '[]'::jsonb;
alter table public.posts add column if not exists lang text not null default 'en';
-- Older copies of this table were unique on (kind, date) only.
alter table public.posts drop constraint if exists posts_kind_date_key;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'posts_kind_date_lang_key') then
    alter table public.posts add constraint posts_kind_date_lang_key unique (kind, date, lang);
  end if;
end $$;
create index if not exists posts_kind_date on public.posts (kind, lang, date desc);

-- ---------------------------------------------------------------------------
-- crossings: the border-crossings status board (town level only)
-- sort: position along the border, 1 = northernmost
-- ---------------------------------------------------------------------------
create table if not exists public.crossings (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  name          text not null,
  india_side    text not null,
  myanmar_side  text not null,
  kind          text,
  sort          integer not null default 100,
  status        text not null default 'unknown'
                check (status in ('open', 'restricted', 'serious', 'closed', 'unknown')),
  status_note   text check (char_length(status_note) <= 300),
  checked_on    date,
  source_name   text,
  source_url    text,
  updated_at    timestamptz not null default now()
);

alter table public.crossings add column if not exists sort integer not null default 100;

-- crossing_history: every status change, so the site can show "now vs 4 weeks ago"
create table if not exists public.crossing_history (
  id           uuid primary key default gen_random_uuid(),
  crossing_id  uuid not null references public.crossings (id) on delete cascade,
  old_status   text,
  new_status   text not null,
  changed_on   date not null default current_date,
  source_name  text,
  source_url   text,
  note         text,
  created_at   timestamptz not null default now()
);
create index if not exists crossing_history_crossing on public.crossing_history (crossing_id, changed_on desc);

-- ---------------------------------------------------------------------------
-- topic_charts: one key figure and small chart per topic area (home page boxes)
-- points: [{ "label": "2021", "value": 4 }, ...]  (optional "note" per point)
-- kind: 'columns' for a series over time, 'bars' for a few named places
-- ---------------------------------------------------------------------------
create table if not exists public.topic_charts (
  area         text not null
               check (area in ('political', 'security', 'economy', 'illicit', 'refugees')),
  lang         text not null default 'en' check (lang in ('en', 'my', 'hi')),
  kind         text not null default 'columns' check (kind in ('columns', 'bars')),
  title        text not null check (char_length(title) <= 160),
  unit         text check (char_length(unit) <= 40),
  points       jsonb not null default '[]'::jsonb check (jsonb_typeof(points) = 'array'),
  value        text not null check (char_length(value) <= 24),
  value_label  text not null check (char_length(value_label) <= 200),
  note         text check (char_length(note) <= 300),
  source_name  text,
  source_url   text,
  updated_on   date,
  updated_at   timestamptz not null default now(),
  primary key (area, lang)
);

-- ---------------------------------------------------------------------------
-- updates: one-line news updates per topic area; the home page shows the latest three
-- ---------------------------------------------------------------------------
create table if not exists public.updates (
  id             uuid primary key default gen_random_uuid(),
  area           text not null
                 check (area in ('political', 'security', 'economy', 'illicit', 'refugees')),
  date           date not null,
  headline       text not null check (char_length(headline) between 10 and 240),
  source_name    text,
  source_url     text,
  single_source  boolean not null default false,
  analysis       boolean not null default false,
  published      boolean not null default true,
  lang           text not null default 'en' check (lang in ('en', 'my', 'hi')),
  created_at     timestamptz not null default now(),
  unique (area, date, headline, lang)
);
create index if not exists updates_area_date on public.updates (lang, area, date desc);
create index if not exists updates_date on public.updates (lang, date desc, created_at desc);

-- ---------------------------------------------------------------------------
-- feedback: "suggest or correct" form. Private: insert-only for the public key.
-- ---------------------------------------------------------------------------
create table if not exists public.feedback (
  id          uuid primary key default gen_random_uuid(),
  message     text not null check (char_length(message) between 10 and 4000),
  page        text check (char_length(page) <= 300),
  contact     text check (char_length(contact) <= 200),
  handled     boolean not null default false,
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Triggers: keep updated_at current and log every crossing status change
-- ---------------------------------------------------------------------------
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists posts_touch on public.posts;
create trigger posts_touch before update on public.posts
  for each row execute function public.touch_updated_at();

drop trigger if exists crossings_touch on public.crossings;
create trigger crossings_touch before update on public.crossings
  for each row execute function public.touch_updated_at();

drop trigger if exists topic_charts_touch on public.topic_charts;
create trigger topic_charts_touch before update on public.topic_charts
  for each row execute function public.touch_updated_at();

create or replace function public.log_crossing_change() returns trigger
language plpgsql as $$
begin
  if new.status is distinct from old.status then
    insert into public.crossing_history
      (crossing_id, old_status, new_status, changed_on, source_name, source_url, note)
    values
      (new.id, old.status, new.status, coalesce(new.checked_on, current_date),
       new.source_name, new.source_url, new.status_note);
  end if;
  return new;
end $$;

drop trigger if exists crossings_history on public.crossings;
create trigger crossings_history after update on public.crossings
  for each row execute function public.log_crossing_change();

-- ---------------------------------------------------------------------------
-- reports: longer research listed on /reports, newest first
--   findings: [{ "area": "political", "text": "...", "source": "PIB", "url": "https://..." }]
--   figures:  [{ "value": "238", "label": "engagement records" }]
--   chart:    { "title": "...", "unit": "records", "points": [{ "label": "2021", "value": 14 }] }
--   links:    [{ "name": "Full report (PDF)", "url": "https://..." }]
-- ---------------------------------------------------------------------------
create table if not exists public.reports (
  slug          text not null check (slug ~ '^[a-z0-9-]{3,80}$'),
  lang          text not null default 'en' check (lang in ('en', 'my', 'hi')),
  title         text not null check (char_length(title) <= 200),
  subtitle      text check (char_length(subtitle) <= 300),
  publisher     text check (char_length(publisher) <= 160),
  published_on  date not null,
  period        text check (char_length(period) <= 80),
  summary       text not null check (char_length(summary) <= 1200),
  findings      jsonb not null default '[]'::jsonb check (jsonb_typeof(findings) = 'array'),
  figures       jsonb not null default '[]'::jsonb check (jsonb_typeof(figures) = 'array'),
  chart         jsonb,
  method        text check (char_length(method) <= 600),
  links         jsonb not null default '[]'::jsonb check (jsonb_typeof(links) = 'array'),
  published     boolean not null default true,
  updated_at    timestamptz not null default now(),
  primary key (slug, lang)
);

-- ---------------------------------------------------------------------------
-- Row-level security and grants
-- ---------------------------------------------------------------------------
alter table public.posts            enable row level security;
alter table public.crossings        enable row level security;
alter table public.crossing_history enable row level security;
alter table public.feedback         enable row level security;
alter table public.topic_charts     enable row level security;
alter table public.updates          enable row level security;
alter table public.reports          enable row level security;

revoke all on public.posts, public.crossings, public.crossing_history, public.feedback,
  public.topic_charts, public.updates, public.reports
  from anon, authenticated;
grant select on public.posts, public.crossings, public.crossing_history,
  public.topic_charts, public.updates, public.reports to anon, authenticated;
grant insert on public.feedback to anon, authenticated;

drop policy if exists "read published posts" on public.posts;
create policy "read published posts" on public.posts
  for select to anon, authenticated using (published);

drop policy if exists "read crossings" on public.crossings;
create policy "read crossings" on public.crossings
  for select to anon, authenticated using (true);

drop policy if exists "read crossing history" on public.crossing_history;
create policy "read crossing history" on public.crossing_history
  for select to anon, authenticated using (true);

drop policy if exists "read topic charts" on public.topic_charts;
create policy "read topic charts" on public.topic_charts
  for select to anon, authenticated using (true);

drop policy if exists "read published updates" on public.updates;
create policy "read published updates" on public.updates
  for select to anon, authenticated using (published);

drop policy if exists "read published reports" on public.reports;
create policy "read published reports" on public.reports
  for select to anon, authenticated using (published);

drop policy if exists "send feedback" on public.feedback;
create policy "send feedback" on public.feedback
  for insert to anon, authenticated
  with check (handled = false);

-- ---------------------------------------------------------------------------
-- Starting crossings, north to south. Status starts as 'unknown' ("To be checked") until a
-- sourced report sets it. Check this list against the MPI border dataset.
-- ---------------------------------------------------------------------------
insert into public.crossings (slug, name, india_side, myanmar_side, kind, sort) values
  ('pangsau-pass',            'Pangsau Pass',              'Arunachal Pradesh', 'Sagaing', 'border pass',       1),
  ('longwa',                  'Longwa',                    'Nagaland',          'Sagaing', 'border village',    2),
  ('moreh-tamu',              'Moreh – Tamu',              'Manipur',           'Sagaing', 'main trade route',  3),
  ('zokhawthar-rihkhawdar',   'Zokhawthar – Rihkhawdar',   'Mizoram',           'Chin',    'land port',         4),
  ('zorinpui-paletwa',        'Zorinpui – Paletwa',        'Mizoram',           'Chin',    'Kaladan road link', 5)
on conflict (slug) do update set sort = excluded.sort;
