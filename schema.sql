
-- 1. Create the projects table
create table if not exists public.cartoon_projects (
    id uuid primary key default gen_random_uuid(),
    title text not null default 'Untitled cartoon',
    project_data jsonb not null default '{"scenes":[]}'::jsonb,
    created_at timestamptz not null default now()
);

-- 2. Enable Row Level Security
alter table public.cartoon_projects
enable row level security;

-- 3. Allow project submissions
grant insert on public.cartoon_projects
to anon, authenticated;

-- 4. Create the insert policy safely
drop policy if exists "Prototype project inserts"
on public.cartoon_projects;

create policy "Prototype project inserts"
on public.cartoon_projects
for insert
to anon, authenticated
with check (
    length(title) between 1 and 120
    and jsonb_typeof(project_data) = 'object'
    and jsonb_typeof(project_data->'scenes') = 'array'
    and pg_column_size(project_data) < 500000
);
