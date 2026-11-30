-- VIBEO — schema inicial (MVP). Aplicar com: supabase db push
-- Todas as tabelas têm RLS ativo. Privacidade e segurança desde o início.

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_.]{3,30}$'),
  display_name text,
  avatar_url text,
  bio text,
  discoverable boolean not null default false,  -- aparecer em "Conexões" só com autorização
  is_minor boolean not null default false,       -- proteção de menores
  created_at timestamptz not null default now()
);

create table public.follows (
  follower_id uuid references public.profiles on delete cascade,
  followee_id uuid references public.profiles on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, followee_id),
  check (follower_id <> followee_id)
);

create table public.blocks (
  blocker_id uuid references public.profiles on delete cascade,
  blocked_id uuid references public.profiles on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id)
);

create table public.rooms (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  topic text,
  emoji text,
  is_public boolean not null default true,
  is_permanent boolean not null default false,
  owner_id uuid references public.profiles on delete set null,
  created_at timestamptz not null default now()
);

create table public.videos (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles on delete cascade,
  caption text,
  stream_uid text,                               -- id no Cloudflare Stream / Mux
  room_id uuid references public.rooms on delete set null,
  is_live boolean not null default false,
  status text not null default 'processing' check (status in ('processing','published','removed')),
  created_at timestamptz not null default now()
);

create table public.video_likes (
  video_id uuid references public.videos on delete cascade,
  user_id uuid references public.profiles on delete cascade,
  primary key (video_id, user_id)
);

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);

create table public.conversation_members (
  conversation_id uuid references public.conversations on delete cascade,
  user_id uuid references public.profiles on delete cascade,
  primary key (conversation_id, user_id)
);

-- Mensagens de chat privado (conversation_id) OU de sala (room_id)
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references public.conversations on delete cascade,
  room_id uuid references public.rooms on delete cascade,
  sender_id uuid not null references public.profiles on delete cascade,
  kind text not null default 'text' check (kind in ('text','audio','video','image')),
  body text,
  media_url text,
  created_at timestamptz not null default now(),
  check ((conversation_id is null) <> (room_id is null))
);
create index on public.messages (conversation_id, created_at);
create index on public.messages (room_id, created_at);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles on delete cascade,
  video_id uuid references public.videos on delete cascade,
  message_id uuid references public.messages on delete cascade,
  reported_user_id uuid references public.profiles on delete cascade,
  reason text not null,
  created_at timestamptz not null default now()
);

-- Função auxiliar (security definer evita recursão de RLS)
create function public.is_member(conv uuid) returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from conversation_members where conversation_id = conv and user_id = auth.uid());
$$;

alter table public.profiles enable row level security;
alter table public.follows enable row level security;
alter table public.blocks enable row level security;
alter table public.rooms enable row level security;
alter table public.videos enable row level security;
alter table public.video_likes enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_members enable row level security;
alter table public.messages enable row level security;
alter table public.reports enable row level security;

create policy "perfis visíveis a logados" on public.profiles for select to authenticated using (true);
create policy "editar próprio perfil" on public.profiles for update to authenticated using (id = auth.uid());
create policy "criar próprio perfil" on public.profiles for insert to authenticated with check (id = auth.uid());

create policy "ver seguidores" on public.follows for select to authenticated using (true);
create policy "seguir" on public.follows for insert to authenticated with check (follower_id = auth.uid());
create policy "deixar de seguir" on public.follows for delete to authenticated using (follower_id = auth.uid());

create policy "ver meus bloqueios" on public.blocks for select to authenticated using (blocker_id = auth.uid());
create policy "bloquear" on public.blocks for insert to authenticated with check (blocker_id = auth.uid());
create policy "desbloquear" on public.blocks for delete to authenticated using (blocker_id = auth.uid());

create policy "salas públicas" on public.rooms for select to authenticated using (is_public or owner_id = auth.uid());
create policy "criar sala" on public.rooms for insert to authenticated with check (owner_id = auth.uid());
create policy "dono edita sala" on public.rooms for update to authenticated using (owner_id = auth.uid());

create policy "vídeos publicados" on public.videos for select to authenticated
  using ((status = 'published' or author_id = auth.uid())
         and not exists (select 1 from blocks b where b.blocker_id = auth.uid() and b.blocked_id = author_id));
create policy "publicar vídeo" on public.videos for insert to authenticated with check (author_id = auth.uid());
create policy "editar meu vídeo" on public.videos for update to authenticated using (author_id = auth.uid());
create policy "apagar meu vídeo" on public.videos for delete to authenticated using (author_id = auth.uid());

create policy "ver curtidas" on public.video_likes for select to authenticated using (true);
create policy "curtir" on public.video_likes for insert to authenticated with check (user_id = auth.uid());
create policy "descurtir" on public.video_likes for delete to authenticated using (user_id = auth.uid());

create policy "ver minhas conversas" on public.conversations for select to authenticated using (public.is_member(id));
create policy "ver membros da conversa" on public.conversation_members for select to authenticated using (public.is_member(conversation_id));

create policy "ler mensagens" on public.messages for select to authenticated
  using ((conversation_id is not null and public.is_member(conversation_id))
         or (room_id is not null and exists (select 1 from rooms r where r.id = room_id and r.is_public)));
create policy "enviar mensagens" on public.messages for insert to authenticated
  with check (sender_id = auth.uid()
    and ((conversation_id is not null and public.is_member(conversation_id))
      or (room_id is not null and exists (select 1 from rooms r where r.id = room_id and r.is_public))));

create policy "denunciar" on public.reports for insert to authenticated with check (reporter_id = auth.uid());

-- Realtime para chats e salas
alter publication supabase_realtime add table public.messages;

-- Salas permanentes iniciais
insert into public.rooms (name, topic, emoji, is_permanent) values
  ('Resenha e humor', 'Memes e papo furado', '😂', true),
  ('Futebol e esportes', 'Jogos, lances e debate', '⚽', true),
  ('Negócios e empreendedorismo', 'Networking e dicas', '💼', true),
  ('Games e desafios', 'Clipes e torneios', '🎮', true),
  ('Música e entretenimento', 'Playlist coletiva', '🎵', true),
  ('Amizades e relacionamentos', 'Conheça gente nova', '💬', true);
