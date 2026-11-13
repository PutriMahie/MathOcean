create table if not exists students (
  id uuid primary key default gen_random_uuid(),
  student_code text unique not null,
  created_at timestamptz default now()
);
create table if not exists learning_results (
  id uuid primary key default gen_random_uuid(),
  student_code text not null,
  score integer not null,
  total integer not null,
  created_at timestamptz default now()
);
create table if not exists cognitive_load_responses (
  id uuid primary key default gen_random_uuid(),
  student_code text not null,
  ratings jsonb not null,
  created_at timestamptz default now()
);
-- Atur Row Level Security dan kebijakan akses sebelum digunakan sungguhan.
