-- Darling Café: tabelas da nuvem (salvar, ranking, amigos e presentes)
-- Rode uma vez no Supabase: SQL Editor > New query > cole tudo > Run.

create table if not exists public.perfis (
  id uuid primary key references auth.users on delete cascade,
  nome text not null default 'Darling Café' check (char_length(nome) <= 30),
  codigo text unique not null default upper(substr(md5(random()::text), 1, 6)),
  nivel int not null default 1,
  estrelas int not null default 0,
  servidos bigint not null default 0,
  vitrine jsonb,
  atualizado timestamptz not null default now()
);

create table if not exists public.saves (
  id uuid primary key references auth.users on delete cascade,
  dados jsonb not null,
  versao text,
  atualizado timestamptz not null default now()
);

create table if not exists public.amigos (
  dono uuid not null references auth.users on delete cascade,
  amigo uuid not null references public.perfis(id) on delete cascade,
  criado timestamptz not null default now(),
  primary key (dono, amigo),
  check (dono <> amigo)
);

create table if not exists public.presentes (
  id bigint generated always as identity primary key,
  de uuid not null default auth.uid() references public.perfis(id) on delete cascade,
  para uuid not null references public.perfis(id) on delete cascade,
  dia date not null default current_date,
  moedas int not null default 100,
  pego boolean not null default false,
  criado timestamptz not null default now(),
  unique (de, para, dia)
);

create index if not exists perfis_ranking on public.perfis (nivel desc, servidos desc);
create index if not exists presentes_para on public.presentes (para) where not pego;

alter table public.perfis enable row level security;
alter table public.saves enable row level security;
alter table public.amigos enable row level security;
alter table public.presentes enable row level security;

-- Perfis: todo jogador logado vê (ranking e visitas); cada um só mexe no seu.
drop policy if exists "perfis ver" on public.perfis;
create policy "perfis ver" on public.perfis for select to authenticated using (true);
drop policy if exists "perfis criar" on public.perfis;
create policy "perfis criar" on public.perfis for insert to authenticated with check (id = auth.uid());
drop policy if exists "perfis editar" on public.perfis;
create policy "perfis editar" on public.perfis for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Saves: só o dono lê e grava.
drop policy if exists "saves dono" on public.saves;
create policy "saves dono" on public.saves for all to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Amigos: cada um vê e mexe só na própria lista.
drop policy if exists "amigos dono" on public.amigos;
create policy "amigos dono" on public.amigos for all to authenticated using (dono = auth.uid()) with check (dono = auth.uid());

-- Presentes: manda em seu nome, sempre 100 moedas; quem recebe só pode marcar como pego.
drop policy if exists "presentes ver" on public.presentes;
create policy "presentes ver" on public.presentes for select to authenticated using (de = auth.uid() or para = auth.uid());
drop policy if exists "presentes mandar" on public.presentes;
create policy "presentes mandar" on public.presentes for insert to authenticated with check (de = auth.uid() and para <> auth.uid() and moedas = 100 and pego = false and dia = current_date);
drop policy if exists "presentes pegar" on public.presentes;
create policy "presentes pegar" on public.presentes for update to authenticated using (para = auth.uid()) with check (para = auth.uid());

revoke update on public.presentes from authenticated;
grant update (pego) on public.presentes to authenticated;
