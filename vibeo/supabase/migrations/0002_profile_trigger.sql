-- Cria o perfil automaticamente quando um usuário se cadastra.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare base text; uname text;
begin
  base := regexp_replace(lower(split_part(new.email, '@', 1)), '[^a-z0-9_.]', '', 'g');
  if length(base) < 3 then base := 'user' || base; end if;
  uname := left(base, 24) || '_' || substr(replace(new.id::text, '-', ''), 1, 4);
  insert into public.profiles (id, username, display_name) values (new.id, uname, split_part(new.email, '@', 1));
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
