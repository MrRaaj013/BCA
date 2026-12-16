-- RAAJ | NOVA - SU College BCA Student Portal
-- Supabase PostgreSQL Schema & Storage Policies (Reference Architecture)

create extension if not exists "uuid-ossp";

-- 1. Profiles table linked to auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  enrollment_no text unique not null,
  full_name text not null,
  email text not null,
  role text not null default 'student' check (role in ('student', 'teacher', 'admin')),
  academic_year text not null default '2nd Year' check (academic_year in ('1st Year', '2nd Year', '3rd Year')),
  avatar_url text,
  bio text,
  skills text[] default '{}',
  github_url text,
  linkedin_url text,
  status text not null default 'active' check (status in ('active', 'suspended')),
  created_at timestamptz default now()
);

-- 2. Notices
create table if not exists public.notices (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  content text not null,
  category text not null default 'General',
  target_year text not null default 'All Years',
  is_pinned boolean default false,
  author_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz default now()
);

-- 3. Study Materials (Syllabus & Notes)
create table if not exists public.study_materials (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  subject text not null,
  material_type text not null check (material_type in ('syllabus', 'notes', 'community')),
  academic_year text not null check (academic_year in ('1st Year', '2nd Year', '3rd Year')),
  semester text not null,
  file_name text not null,
  file_type text not null check (file_type in ('PDF', 'DOC', 'DOCX', 'PPT', 'PPTX')),
  file_size_bytes bigint not null,
  storage_path text not null,
  approved boolean default false,
  uploaded_by uuid references public.profiles(id) on delete set null,
  downloads_count integer default 0,
  created_at timestamptz default now()
);

-- 4. Attendance Records
create table if not exists public.attendance_records (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references public.profiles(id) on delete cascade,
  subject text not null,
  academic_year text not null,
  attended_classes integer not null default 0,
  total_classes integer not null default 0,
  updated_at timestamptz default now()
);

-- 5. Student Projects / Portfolio Showcase
create table if not exists public.student_projects (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references public.profiles(id) on delete cascade,
  title text not null,
  description text not null,
  tech_stack text[] default '{}',
  demo_url text,
  repo_url text,
  featured boolean default false,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.notices enable row level security;
alter table public.study_materials enable row level security;
alter table public.attendance_records enable row level security;
alter table public.student_projects enable row level security;

-- Basic RLS Policies
create policy "Public profiles are viewable by authenticated users"
  on public.profiles for select to authenticated using (true);

create policy "Users can update own profile"
  on public.profiles for update to authenticated using (auth.uid() = id);

create policy "Notices readable by authenticated users"
  on public.notices for select to authenticated using (true);

create policy "Approved materials readable by authenticated users"
  on public.study_materials for select to authenticated using (approved = true or auth.uid() = uploaded_by);
