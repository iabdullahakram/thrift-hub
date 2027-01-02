-- Seller mode is a self-selected profile preference; owner isolation is enforced separately.
create table public.listings (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  title text not null check (char_length(btrim(title)) between 3 and 100),
  category text not null check (category in ('apparel','footwear','tech','home','bags','sports','books')),
  condition text not null check (condition in ('new','pre-loved')),
  description text not null default '' check (char_length(description) <= 2000),
  condition_notes text not null default '' check (char_length(condition_notes) <= 1000),
  price_pkr integer not null check (price_pkr between 1 and 100000000),
  stock integer not null default 1 check (stock between 1 and 1000 and (condition <> 'pre-loved' or stock = 1)),
  status text not null default 'draft' check (status in ('draft','published','archived')),
  photo_paths text[] not null default '{}' check (cardinality(photo_paths) between 0 and 3 and array_position(photo_paths,null) is null),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status <> 'published' or (cardinality(photo_paths)>0 and char_length(btrim(description))>=10 and char_length(btrim(condition_notes))>=3))
);
alter table public.listings enable row level security;
revoke all on public.listings from anon, authenticated, public;
grant select on public.listings to anon, authenticated;
grant insert (title,category,condition,description,condition_notes,price_pkr,stock) on public.listings to authenticated;
grant update (title,category,condition,description,condition_notes,price_pkr,stock,status,photo_paths) on public.listings to authenticated;

-- A pure validation function, not privileged; rejects another user's object paths.
create function public.listing_paths_valid(paths text[], owner uuid, listing uuid)
returns boolean language sql immutable strict security invoker set search_path = '' as $$
  select not exists (select 1 from unnest(paths) as p where p !~ ('^' || owner::text || '/' || listing::text || '/[0-9a-f-]{36}\.(jpg|png|webp)$'))
    and cardinality(paths) = (select count(distinct p) from unnest(paths) as p);
$$;
alter table public.listings add constraint listings_photo_paths_valid check (public.listing_paths_valid(photo_paths,seller_id,id));
revoke execute on function public.listing_paths_valid(text[],uuid,uuid) from public, anon;
grant execute on function public.listing_paths_valid(text[],uuid,uuid) to authenticated;

create function public.touch_listing_updated_at() returns trigger language plpgsql security invoker set search_path = '' as $$
begin new.updated_at := now(); return new; end;
$$;
revoke execute on function public.touch_listing_updated_at() from public, anon, authenticated;
create trigger listings_touch before update on public.listings for each row execute function public.touch_listing_updated_at();

create policy "Published listings visible" on public.listings for select to anon, authenticated using (status = 'published');
create policy "Owners read listings" on public.listings for select to authenticated using ((select auth.uid()) = seller_id);
create policy "Sellers create owned drafts" on public.listings for insert to authenticated with check (
  (select auth.uid()) = seller_id and status = 'draft' and cardinality(photo_paths)=0
  and exists (select 1 from public.profiles p where p.id=(select auth.uid()) and p.account_mode='seller'));
create policy "Sellers update owned listings" on public.listings for update to authenticated using (
  (select auth.uid()) = seller_id and exists (select 1 from public.profiles p where p.id=(select auth.uid()) and p.account_mode='seller'))
with check ((select auth.uid()) = seller_id and exists (select 1 from public.profiles p where p.id=(select auth.uid()) and p.account_mode='seller'));
create index listings_seller_created_idx on public.listings(seller_id,created_at desc);
create index listings_published_idx on public.listings(created_at desc) where status='published';

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values ('listing-media','listing-media',false,3145728,array['image/jpeg','image/png','image/webp']);
create policy "Seller uploads to owned listing folder" on storage.objects for insert to authenticated with check (
  bucket_id='listing-media' and (storage.foldername(name))[1]=(select auth.uid())::text
  and name ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}/[0-9a-f-]{36}\.(jpg|png|webp)$'
  and exists (select 1 from public.listings l where l.seller_id=(select auth.uid()) and l.id::text=(storage.foldername(name))[2] and l.status<>'archived')
  and exists (select 1 from public.profiles p where p.id=(select auth.uid()) and p.account_mode='seller'));
create policy "Seller reads own listing media" on storage.objects for select to authenticated using (
  bucket_id='listing-media' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy "Published selected media readable" on storage.objects for select to anon, authenticated using (
  bucket_id='listing-media' and exists (select 1 from public.listings l where l.status='published' and storage.objects.name=any(l.photo_paths)));
create policy "Seller deletes unreferenced own media" on storage.objects for delete to authenticated using (
  bucket_id='listing-media' and (storage.foldername(name))[1]=(select auth.uid())::text
  and not exists (select 1 from public.listings l where l.seller_id=(select auth.uid()) and storage.objects.name=any(l.photo_paths)));
