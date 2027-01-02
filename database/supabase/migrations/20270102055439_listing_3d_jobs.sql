-- One consented, bounded reconstruction job per original photo.
create table public.listing_3d_jobs (
 id uuid primary key default gen_random_uuid(),
 listing_id uuid not null references public.listings(id) on delete cascade,
 seller_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 source_path text not null,
 consent boolean not null check(consent),
 provider text not null default 'sf3d' check(provider in ('sf3d','instantmesh')),
 status text not null default 'queued' check(status in ('queued','running','ready','failed')),
 approved boolean not null default false,
 model_path text,
 model_bytes integer check(model_bytes between 20 and 5242880),
 triangles integer check(triangles between 1 and 100000),
 error_code text check(error_code in ('provider_unavailable','invalid_model','source_unavailable','worker_timeout','storage_error')),
 created_at timestamptz not null default now(),
 started_at timestamptz,
 completed_at timestamptz,
 unique(listing_id,source_path),
 check(source_path ~ ('^'||seller_id::text||'/'||listing_id::text||'/[0-9a-f-]{36}\.(jpg|png|webp)$')),
 check(model_path is null or model_path=seller_id::text||'/'||listing_id::text||'/'||id::text||'.glb'),
 check(status <> 'ready' or (model_path is not null and model_bytes is not null and triangles is not null)),
 check(not approved or status='ready')
);
alter table public.listing_3d_jobs enable row level security;
revoke all on public.listing_3d_jobs from public,anon,authenticated;
grant select on public.listing_3d_jobs to anon,authenticated;
grant insert(listing_id,source_path,consent) on public.listing_3d_jobs to authenticated;
grant update(approved) on public.listing_3d_jobs to authenticated;
grant all on public.listing_3d_jobs to service_role;
create unique index listing_3d_one_active on public.listing_3d_jobs(seller_id) where status in ('queued','running');
create index listing_3d_queue on public.listing_3d_jobs(created_at) where status='queued';
create index listing_3d_listing on public.listing_3d_jobs(listing_id,created_at desc);
create policy "Owner reads 3D jobs" on public.listing_3d_jobs for select to authenticated using (seller_id=(select auth.uid()));
create policy "Public sees approved current model" on public.listing_3d_jobs for select to anon,authenticated using (
 status='ready' and approved and exists(select 1 from public.listings l where l.id=listing_id and l.seller_id=listing_3d_jobs.seller_id and l.status='published' and source_path=any(l.photo_paths))
);
create policy "Seller requests consented reconstruction" on public.listing_3d_jobs for insert to authenticated with check (
 seller_id=(select auth.uid()) and consent and status='queued' and not approved and exists(select 1 from public.profiles p where p.id=(select auth.uid()) and p.account_mode='seller')
 and exists(select 1 from public.listings l where l.id=listing_id and l.seller_id=(select auth.uid()) and l.status<>'archived' and source_path=any(l.photo_paths))
);
create policy "Seller reviews own ready models" on public.listing_3d_jobs for update to authenticated using (
 seller_id=(select auth.uid()) and status='ready' and exists(select 1 from public.profiles p where p.id=(select auth.uid()) and p.account_mode='seller')
) with check (
 seller_id=(select auth.uid()) and status='ready' and (not approved or exists(select 1 from public.listings l where l.id=listing_id and l.seller_id=(select auth.uid()) and l.status<>'archived' and source_path=any(l.photo_paths)))
);
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values ('listing-models','listing-models',false,5242880,array['model/gltf-binary']);
create policy "Owner preview of generated model" on storage.objects for select to authenticated using (
 bucket_id='listing-models' and exists(select 1 from public.listing_3d_jobs j where j.model_path=storage.objects.name and j.seller_id=(select auth.uid()) and j.status='ready')
);
create policy "Approved published model download" on storage.objects for select to anon,authenticated using (
 bucket_id='listing-models' and exists(select 1 from public.listing_3d_jobs j join public.listings l on l.id=j.listing_id where j.model_path=storage.objects.name and j.status='ready' and j.approved and l.status='published' and j.source_path=any(l.photo_paths))
);
