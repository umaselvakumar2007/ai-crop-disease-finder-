-- Paiyir Mozhi (பயிர் மொழி) Supabase PostgreSQL Schema
-- Run this script in your Supabase SQL Editor.

create extension if not exists "pgcrypto";

-- 1. Users profile table (linked to Supabase Auth)
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  preferred_language text not null default 'ta' check (preferred_language in ('ta', 'en')),
  district text,
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;

create policy "Users can view own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.users for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.users for update
  using (auth.uid() = id);

-- 2. Prediction History (private per user)
create table if not exists public.prediction_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  image_url text,
  class_id text not null,
  crop_name text,
  predicted_disease text not null,
  confidence numeric(5,4) not null check (confidence >= 0 and confidence <= 1),
  status text not null check (status in ('healthy', 'disease', 'uncertain')),
  analysis_mode text not null default 'keras-fastapi',
  saved_guidance boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_prediction_history_user_date
  on public.prediction_history (user_id, created_at desc);

alter table public.prediction_history enable row level security;

create policy "Users can view only their own predictions"
  on public.prediction_history for select
  using (auth.uid() = user_id);

create policy "Users can insert only their own predictions"
  on public.prediction_history for insert
  with check (auth.uid() = user_id);

create policy "Users can update only their own predictions"
  on public.prediction_history for update
  using (auth.uid() = user_id);

create policy "Users can delete only their own predictions"
  on public.prediction_history for delete
  using (auth.uid() = user_id);

-- 3. Disease Information (public read-only knowledge base)
create table if not exists public.disease_information (
  class_id text primary key,
  crop text not null check (crop in ('Pepper', 'Potato', 'Tomato')),
  name_ta text not null,
  name_en text not null,
  is_healthy boolean not null default false,
  overview_ta text not null,
  overview_en text not null,
  symptoms_ta text[] not null default '{}',
  symptoms_en text[] not null default '{}',
  prevention_ta text[] not null default '{}',
  prevention_en text[] not null default '{}',
  hygiene_ta text[] not null default '{}',
  hygiene_en text[] not null default '{}',
  expert_guidance_ta text not null,
  expert_guidance_en text not null,
  updated_at timestamptz not null default now()
);

alter table public.disease_information enable row level security;

create policy "Public read access to disease information"
  on public.disease_information for select
  using (true);

-- 4. Expert Information (verified public resources only, read-only)
create table if not exists public.expert_information (
  id text primary key,
  name_ta text not null,
  name_en text not null,
  organization_ta text not null,
  organization_en text not null,
  resource_type text not null check (resource_type in ('helpline', 'portal', 'extension', 'research')),
  regions text[] not null default '{}',
  phone text,
  website text,
  languages_ta text not null,
  languages_en text not null,
  is_verified boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.expert_information enable row level security;

create policy "Public read access to verified expert resources"
  on public.expert_information for select
  using (is_verified = true);

-- Seed verified official public agriculture resources
insert into public.expert_information (
  id, name_ta, name_en, organization_ta, organization_en,
  resource_type, regions, phone, website, languages_ta, languages_en, is_verified
) values
  (
    'kisan-call-centre',
    'கிசான் அழைப்பு மையம் (Kisan Call Centre)',
    'Kisan Call Centre (Toll-Free Helpline)',
    'இந்திய அரசு — வேளாண்மை மற்றும் விவசாயிகள் நலத்துறை அமைச்சகம்',
    'Ministry of Agriculture & Farmers Welfare, Government of India',
    'helpline',
    array['All India', 'Tamil Nadu'],
    '1800-180-1551',
    null,
    'தமிழ், ஆங்கிலம் மற்றும் இந்திய மொழிகள்',
    'Tamil, English & Regional Languages',
    true
  ),
  (
    'tnau-agritech',
    'தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகம் (TNAU Agritech Portal)',
    'TNAU Agritech Portal',
    'தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகம், கோயம்புத்தூர்',
    'Tamil Nadu Agricultural University (TNAU), Coimbatore',
    'research',
    array['Tamil Nadu'],
    null,
    'https://agritech.tnau.ac.in',
    'தமிழ் மற்றும் ஆங்கிலம்',
    'Tamil & English',
    true
  ),
  (
    'tn-agrisnet',
    'தமிழ்நாடு வேளாண்மைத் துறை (AGRISNET)',
    'Tamil Nadu Agriculture Department (AGRISNET)',
    'வேளாண்மை — உழவர் நலத்துறை, தமிழ்நாடு அரசு',
    'Department of Agriculture & Farmers Welfare, Government of Tamil Nadu',
    'extension',
    array['Tamil Nadu'],
    null,
    'https://www.tnagrisnet.tn.gov.in',
    'தமிழ் மற்றும் ஆங்கிலம்',
    'Tamil & English',
    true
  ),
  (
    'icar-kvk',
    'வேளாண் அறிவியல் மையம் (Krishi Vigyan Kendra - KVK)',
    'Krishi Vigyan Kendra (KVK) Directory',
    'இந்திய வேளாண் ஆராய்ச்சி கவுன்சில் (ICAR)',
    'Indian Council of Agricultural Research (ICAR)',
    'research',
    array['All India', 'Tamil Nadu'],
    null,
    'https://kvk.icar.gov.in',
    'தமிழ், ஆங்கிலம் மற்றும் மாநில மொழிகள்',
    'Tamil, English & State Languages',
    true
  )
on conflict (id) do nothing;
