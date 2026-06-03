-- Run this once against your database (Supabase SQL editor, psql, etc.)

create extension if not exists pgcrypto;

-- A client = one instance of a profession template, with brand overrides.
-- The slug is what you put in the link you send: /intake/<slug>
create table if not exists clients (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  profession  text not null,                 -- which template in lib/config.js (e.g. 'attorney', 'pmu')
  practice_area text,                        -- which practice area specialization (e.g. 'pi', 'criminal')
  brand       jsonb not null default '{}',   -- overrides: { firm, tagline, intro, closing }
  theme       jsonb not null default '{}',   -- overrides: { accent, accentBright, accentDeep, bg, ... }
  questions   jsonb,                          -- optional FULL override of phases [{name, questions:[]}]
  created_at  timestamptz not null default now()
);

-- Every completed intake lands here.
create table if not exists submissions (
  id           uuid primary key default gen_random_uuid(),
  client_slug  text not null,
  answers      jsonb not null,                -- { "0-0": "answer text", ... }
  transcript_md text,
  created_at   timestamptz not null default now()
);

create index if not exists submissions_client_idx on submissions (client_slug);

-- Example: register a real client (Cam) on top of the 'attorney' template.
-- insert into clients (slug, profession, brand)
-- values ('cam-law', 'attorney',
--   '{"firm":"The Law Office of Cawanna A. McMichael","tagline":"Compassionate. Transparent. Yours."}');
