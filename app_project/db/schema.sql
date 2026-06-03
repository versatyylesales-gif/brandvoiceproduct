-- Run this once against your database (Supabase SQL editor, psql, etc.)

create extension if not exists pgcrypto;

-- A client = one instance of a profession template, with brand overrides.
-- The slug is what you put in the link you send: /intake/<slug>
create table if not exists clients (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  profession    text not null,                 -- which template in lib/config.js (e.g. 'attorney', 'pmu')
  practice_area text,                          -- which practice area specialization (e.g. 'pi', 'criminal')
  brand         jsonb not null default '{}',   -- overrides: { firm, tagline, intro, closing }
  theme         jsonb not null default '{}',   -- overrides: { accent, accentBright, accentDeep, bg, ... }
  questions     jsonb,                          -- optional FULL override of phases [{name, questions:[]}]
  created_at    timestamptz not null default now()
);

create table if not exists submissions (
  id                uuid primary key default gen_random_uuid(),
  client_slug       text not null,
  answers           jsonb not null,            -- { "0-0": "answer text", ... }
  transcript_md     text,
  generated_outputs jsonb,                     -- { brandVoice, creativeBrief, actionPlan }
  created_at        timestamptz not null default now()
);

create index if not exists submissions_client_idx on submissions (client_slug);

-- Example: register Cawanna as a real client (Personal Injury attorney)
-- insert into clients (slug, profession, practice_area, brand)
-- values (
--   'cawanna',
--   'attorney',
--   'pi',
--   '{"firm":"The Law Office of Cawanna A. McMichael","tagline":"Compassionate. Transparent. Yours."}'
-- );
