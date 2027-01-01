create table public.ranking (
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text not null check (char_length(nombre) between 1 and 20),
  nivel int not null default 1 check (nivel between 1 and 500),
  racha int not null default 0 check (racha between 0 and 3650),
  dias int not null default 0 check (dias between 0 and 3650)
);
alter table public.ranking enable row level security;
grant select, insert, update on public.ranking to authenticated;
create policy "ver" on public.ranking for select to authenticated using (true);
create policy "crear el mio" on public.ranking for insert to authenticated with check (auth.uid() = id);
create policy "editar el mio" on public.ranking for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
