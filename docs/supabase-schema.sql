-- Supabase tables needed for auth, billing, notifications, and meal logs.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  full_name text,
  timezone text,
  created_at timestamptz default now(),
  updated_at timestamptz
);
create unique index if not exists profiles_user_id_key on public.profiles(user_id);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null,
  status text not null,
  price numeric,
  currency text,
  trial_ends_at timestamptz,
  period_end timestamptz,
  renewal_date timestamptz,
  entitlement boolean default false,
  status_reason text,
  metadata jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz
);
create unique index if not exists subscriptions_user_id_key on public.subscriptions(user_id);

create table if not exists public.meal_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  notes text,
  meal_type text,
  score int,
  image_url text,
  image_path text,
  logged_at timestamptz default now(),
  created_at timestamptz default now(),
  updated_at timestamptz
);
create index if not exists meal_logs_user_id_idx on public.meal_logs(user_id);

-- Storage for meal images (private; path prefix is user id)
insert into storage.buckets (id, name, public)
values ('meal-images', 'meal-images', false)
on conflict (id) do nothing;

do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'meal images - read own'
  ) then
    create policy "meal images - read own" on storage.objects
    for select using (
      bucket_id = 'meal-images'
      and auth.role() = 'authenticated'
      and split_part(name, '/', 1) = auth.uid()::text
    );
  end if;

  if not exists (
    select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'meal images - upload own'
  ) then
    create policy "meal images - upload own" on storage.objects
    for insert with check (
      bucket_id = 'meal-images'
      and auth.role() = 'authenticated'
      and split_part(name, '/', 1) = auth.uid()::text
    );
  end if;

  if not exists (
    select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'meal images - update own'
  ) then
    create policy "meal images - update own" on storage.objects
    for update using (
      bucket_id = 'meal-images'
      and auth.role() = 'authenticated'
      and split_part(name, '/', 1) = auth.uid()::text
    );
  end if;

  if not exists (
    select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'meal images - delete own'
  ) then
    create policy "meal images - delete own" on storage.objects
    for delete using (
      bucket_id = 'meal-images'
      and auth.role() = 'authenticated'
      and split_part(name, '/', 1) = auth.uid()::text
    );
  end if;
end$$;

create table if not exists public.notification_settings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  morning_time text,
  evening_time text,
  timezone text,
  enabled boolean default true,
  next_morning_at timestamptz,
  next_evening_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz
);
create unique index if not exists notification_settings_user_id_key on public.notification_settings(user_id);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.meal_logs enable row level security;
alter table public.notification_settings enable row level security;

-- Policies: user can manage their own rows only.
do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'profiles' and policyname = 'users read their profiles'
  ) then
    create policy "users read their profiles" on public.profiles for select using (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'profiles' and policyname = 'users upsert their profiles'
  ) then
    create policy "users upsert their profiles" on public.profiles for insert with check (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'profiles' and policyname = 'users update their profiles'
  ) then
    create policy "users update their profiles" on public.profiles for update using (auth.uid() = user_id);
  end if;
end$$;

do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'subscriptions' and policyname = 'users read their subscriptions'
  ) then
    create policy "users read their subscriptions" on public.subscriptions for select using (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'subscriptions' and policyname = 'users upsert their subscriptions'
  ) then
    create policy "users upsert their subscriptions" on public.subscriptions for insert with check (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'subscriptions' and policyname = 'users update their subscriptions'
  ) then
    create policy "users update their subscriptions" on public.subscriptions for update using (auth.uid() = user_id);
  end if;
end$$;

do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'meal_logs' and policyname = 'users read their meal logs'
  ) then
    create policy "users read their meal logs" on public.meal_logs for select using (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'meal_logs' and policyname = 'users insert their meal logs'
  ) then
    create policy "users insert their meal logs" on public.meal_logs for insert with check (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'meal_logs' and policyname = 'users update their meal logs'
  ) then
    create policy "users update their meal logs" on public.meal_logs for update using (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'meal_logs' and policyname = 'users delete their meal logs'
  ) then
    create policy "users delete their meal logs" on public.meal_logs for delete using (auth.uid() = user_id);
  end if;
end$$;

do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'notification_settings' and policyname = 'users read notification settings'
  ) then
    create policy "users read notification settings" on public.notification_settings for select using (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'notification_settings' and policyname = 'users upsert notification settings'
  ) then
    create policy "users upsert notification settings" on public.notification_settings for insert with check (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'notification_settings' and policyname = 'users update notification settings'
  ) then
    create policy "users update notification settings" on public.notification_settings for update using (auth.uid() = user_id);
  end if;
end$$;

-- Check-ins table for AM/PM daily check-ins
create table if not exists public.check_ins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  check_in_type text not null check (check_in_type in ('morning', 'evening')),
  check_in_date date not null,
  
  -- Morning check-in fields
  mood_level int check (mood_level >= 1 and mood_level <= 5),
  energy_level int check (energy_level >= 1 and energy_level <= 5),
  sleep_quality int check (sleep_quality >= 1 and sleep_quality <= 5),
  daily_goals text[],
  
  -- Evening check-in fields
  day_reflection text,
  stress_level int check (stress_level >= 1 and stress_level <= 5),
  meal_satisfaction int check (meal_satisfaction >= 1 and meal_satisfaction <= 5),
  tomorrow_focus text,
  
  -- Metadata
  healing_score_impact numeric default 0,
  completed_at timestamptz default now(),
  created_at timestamptz default now(),
  updated_at timestamptz
);

create unique index if not exists check_ins_user_type_date_key on public.check_ins(user_id, check_in_type, check_in_date);
create index if not exists check_ins_user_id_idx on public.check_ins(user_id);
create index if not exists check_ins_date_idx on public.check_ins(check_in_date);

-- Enable RLS for check_ins
alter table public.check_ins enable row level security;

-- Policies for check_ins
do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'check_ins' and policyname = 'users read their check ins'
  ) then
    create policy "users read their check ins" on public.check_ins for select using (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'check_ins' and policyname = 'users insert their check ins'
  ) then
    create policy "users insert their check ins" on public.check_ins for insert with check (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'check_ins' and policyname = 'users update their check ins'
  ) then
    create policy "users update their check ins" on public.check_ins for update using (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'check_ins' and policyname = 'users delete their check ins'
  ) then
    create policy "users delete their check ins" on public.check_ins for delete using (auth.uid() = user_id);
  end if;
end$$;

-- Healing scores table for tracking progress over time
create table if not exists public.healing_scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  score numeric not null check (score >= 0 and score <= 10),
  score_date date not null,
  factors jsonb, -- Store breakdown of what contributed to score
  created_at timestamptz default now(),
  updated_at timestamptz
);

create unique index if not exists healing_scores_user_date_key on public.healing_scores(user_id, score_date);
create index if not exists healing_scores_user_id_idx on public.healing_scores(user_id);

-- Enable RLS for healing_scores
alter table public.healing_scores enable row level security;

-- Policies for healing_scores
do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'healing_scores' and policyname = 'users read their healing scores'
  ) then
    create policy "users read their healing scores" on public.healing_scores for select using (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'healing_scores' and policyname = 'users insert their healing scores'
  ) then
    create policy "users insert their healing scores" on public.healing_scores for insert with check (auth.uid() = user_id);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'healing_scores' and policyname = 'users update their healing scores'
  ) then
    create policy "users update their healing scores" on public.healing_scores for update using (auth.uid() = user_id);
  end if;
end$$;
