-- Chạy toàn bộ tệp này trong Supabase → SQL Editor.
-- Trước khi chạy: thay mọi chỗ EMAIL_CUA_BAN bằng email admin của bạn.

create table if not exists public.projects (
  slug text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

alter table public.projects enable row level security;

create policy "public read projects" on public.projects
  for select using (true);

create policy "admin insert projects" on public.projects
  for insert to authenticated
  with check ((auth.jwt() ->> 'email') = 'EMAIL_CUA_BAN');

create policy "admin update projects" on public.projects
  for update to authenticated
  using ((auth.jwt() ->> 'email') = 'EMAIL_CUA_BAN')
  with check ((auth.jwt() ->> 'email') = 'EMAIL_CUA_BAN');

-- Cấp quyền cho Data API (cần khi tắt "Grant API access to new tables automatically")
grant usage on schema public to anon, authenticated;
grant select on public.projects to anon, authenticated;
grant insert, update on public.projects to authenticated;

-- Kho ảnh công khai (ai cũng xem được, chỉ admin tải lên)
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true)
on conflict (id) do nothing;

create policy "public read portfolio images" on storage.objects
  for select using (bucket_id = 'portfolio');

create policy "admin upload portfolio images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'EMAIL_CUA_BAN');

create policy "admin update portfolio images" on storage.objects
  for update to authenticated
  using (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'EMAIL_CUA_BAN');

create policy "admin delete portfolio images" on storage.objects
  for delete to authenticated
  using (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'EMAIL_CUA_BAN');
