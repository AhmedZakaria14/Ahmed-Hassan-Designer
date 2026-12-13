begin;
create table public.ah_content (
 id int primary key check(id=1),
 body jsonb not null check(jsonb_typeof(body)='object' and octet_length(body::text)<2000000),
 revision int not null default 0, updated_at timestamptz not null default now()
);
create table public.ah_history(revision integer primary key, body jsonb not null, updated_at timestamptz not null);
alter table public.ah_content enable row level security;
alter table public.ah_history enable row level security;
revoke all on public.ah_content, public.ah_history from public, anon, authenticated;
grant select on public.ah_content to anon, authenticated;
grant update(body) on public.ah_content to authenticated;
grant select on public.ah_history to authenticated;
insert into public.ah_content(id,body) values(1,'{}');
create policy ah_read on public.ah_content for select to anon,authenticated using(true);
create policy ah_edit on public.ah_content for update to authenticated using ((select auth.uid())='9fd3cd22-93cb-4233-9142-e6810ab6ab1b') with check ((select auth.uid())='9fd3cd22-93cb-4233-9142-e6810ab6ab1b');
create policy ah_versions on public.ah_history for select to authenticated using ((select auth.uid())='9fd3cd22-93cb-4233-9142-e6810ab6ab1b');
create function public.ah_backup() returns trigger language plpgsql security definer set search_path='' as $$
begin
insert into public.ah_history values(old.revision,old.body,old.updated_at);
new.revision:=old.revision+1;
new.updated_at:=now();
return new;
end; $$;
revoke execute on function public.ah_backup() from public, anon, authenticated;
create trigger ah_save before update on public.ah_content for each row execute function public.ah_backup();
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values ('ah-media','ah-media',true,52428800,array['image/jpeg','image/png','image/webp','image/avif','video/mp4','video/webm']);
create policy ah_upload on storage.objects for insert to authenticated with check(bucket_id='ah-media' and (select auth.uid())='9fd3cd22-93cb-4233-9142-e6810ab6ab1b');
commit;
select id,revision,has_table_privilege('anon','public.ah_content','UPDATE') as anonymous_write from public.ah_content;
