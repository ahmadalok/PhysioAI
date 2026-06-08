-- supabase/migrations/001_initial.sql

-- Profiles
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text,
  created_at timestamptz default now()
);
alter table profiles enable row level security;
create policy "Users manage own profile"
  on profiles for all using (auth.uid() = id);

-- Exercises (public read)
create table exercises (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  video_url text,
  body_region text not null,
  muscle_groups text[] not null default '{}',
  conditions text[] not null default '{}',
  difficulty text not null default 'beginner',
  goal text[] not null default '{}',
  default_sets int not null default 3,
  default_reps int not null default 10,
  default_rest_seconds int not null default 60,
  contraindications text[] not null default '{}',
  evidence_notes text not null default ''
);
alter table exercises enable row level security;
create policy "Exercises are public" on exercises for select using (true);

-- Programs
create table programs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete set null,
  guest_token uuid,
  title text not null,
  region text not null,
  condition text,
  goal text not null,
  diagnosis_summary text not null default '',
  perspectives jsonb not null default '[]',
  seek_medical_attention boolean not null default false,
  ai_raw_response jsonb,
  created_at timestamptz default now()
);
alter table programs enable row level security;
create policy "Users see own programs"
  on programs for select
  using (auth.uid() = user_id or user_id is null);
create policy "Users insert programs"
  on programs for insert
  with check (auth.uid() = user_id or user_id is null);
create policy "Users update own programs"
  on programs for update
  using (auth.uid() = user_id);

-- Program weeks
create table program_weeks (
  id uuid primary key default gen_random_uuid(),
  program_id uuid references programs on delete cascade not null,
  week_number int not null
);
alter table program_weeks enable row level security;
create policy "Weeks visible with program"
  on program_weeks for select
  using (exists (
    select 1 from programs p
    where p.id = program_id
    and (p.user_id = auth.uid() or p.user_id is null)
  ));

-- Program sessions
create table program_sessions (
  id uuid primary key default gen_random_uuid(),
  week_id uuid references program_weeks on delete cascade not null,
  day_number int not null,
  title text not null
);
alter table program_sessions enable row level security;
create policy "Sessions visible with program"
  on program_sessions for select
  using (exists (
    select 1 from program_weeks pw
    join programs p on p.id = pw.program_id
    where pw.id = week_id
    and (p.user_id = auth.uid() or p.user_id is null)
  ));

-- Program exercises
create table program_exercises (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references program_sessions on delete cascade not null,
  exercise_id uuid references exercises not null,
  order_index int not null,
  sets int not null,
  reps int not null,
  rest_seconds int not null,
  notes text not null default ''
);
alter table program_exercises enable row level security;
create policy "Program exercises visible with program"
  on program_exercises for select
  using (exists (
    select 1 from program_sessions ps
    join program_weeks pw on pw.id = ps.week_id
    join programs p on p.id = pw.program_id
    where ps.id = session_id
    and (p.user_id = auth.uid() or p.user_id is null)
  ));

-- Session logs
create table session_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  program_session_id uuid references program_sessions not null,
  completed_at timestamptz default now(),
  notes text
);
alter table session_logs enable row level security;
create policy "Users manage own logs"
  on session_logs for all using (auth.uid() = user_id);
