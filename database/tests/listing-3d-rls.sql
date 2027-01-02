begin;
insert into auth.users(id,email,raw_user_meta_data,raw_app_meta_data) values
('d8a00000-0000-4000-8000-000000000001','phase8-seller@example.invalid','{"display_name":"Synthetic seller","account_mode":"seller"}','{}'),
('d8a00000-0000-4000-8000-000000000002','phase8-other@example.invalid','{"display_name":"Synthetic other","account_mode":"seller"}','{}');
insert into public.profiles(id,display_name,account_mode) values ('d8a00000-0000-4000-8000-000000000001','Synthetic seller','seller'),('d8a00000-0000-4000-8000-000000000002','Synthetic other','seller');
-- Synthetic path only; no storage object or personal record is persisted.
insert into public.listings(id,seller_id,title,category,condition,description,condition_notes,price_pkr,stock,photo_paths)
values ('d8b00000-0000-4000-8000-000000000001','d8a00000-0000-4000-8000-000000000001','Synthetic chair','home','new','Synthetic description','No defects',2000,1,array['d8a00000-0000-4000-8000-000000000001/d8b00000-0000-4000-8000-000000000001/d8c00000-0000-4000-8000-000000000001.jpg']);
set local role authenticated;
select set_config('request.jwt.claim.sub','d8a00000-0000-4000-8000-000000000001',true);
insert into public.listing_3d_jobs(listing_id,source_path,consent) values ('d8b00000-0000-4000-8000-000000000001','d8a00000-0000-4000-8000-000000000001/d8b00000-0000-4000-8000-000000000001/d8c00000-0000-4000-8000-000000000001.jpg',true);
do $$ begin
 if (select count(*) from public.listing_3d_jobs where listing_id='d8b00000-0000-4000-8000-000000000001')<>1 then raise exception 'Owner cannot see own queue'; end if;
 begin
 update public.listing_3d_jobs set status='ready' where listing_id='d8b00000-0000-4000-8000-000000000001';
 raise exception 'Seller can forge worker status';
 exception when insufficient_privilege then null; end;
 begin
 insert into public.listing_3d_jobs(listing_id,source_path,consent) values ('d8b00000-0000-4000-8000-000000000001','d8a00000-0000-4000-8000-000000000001/d8b00000-0000-4000-8000-000000000001/d8c00000-0000-4000-8000-000000000002.jpg',true);
 raise exception 'Unreferenced photo accepted';
 exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub','d8a00000-0000-4000-8000-000000000002',true);
do $$ begin if exists(select from public.listing_3d_jobs where listing_id='d8b00000-0000-4000-8000-000000000001') then raise exception 'Cross-owner leaked'; end if; end $$;
reset role;
update public.listing_3d_jobs set status='ready',model_path=seller_id::text||'/'||listing_id::text||'/'||id::text||'.glb',model_bytes=873560,triangles=20008 where listing_id='d8b00000-0000-4000-8000-000000000001';
set local role anon;
do $$ begin if exists(select from public.listing_3d_jobs where listing_id='d8b00000-0000-4000-8000-000000000001') then raise exception 'Private ready model leaked'; end if;end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','d8a00000-0000-4000-8000-000000000001',true);
update public.listing_3d_jobs set approved=true where listing_id='d8b00000-0000-4000-8000-000000000001';
reset role;
set local role anon;
do $$ begin if exists(select from public.listing_3d_jobs where listing_id='d8b00000-0000-4000-8000-000000000001') then raise exception 'Approved draft leaked'; end if;end $$;
reset role;
update public.listings set status='published' where id='d8b00000-0000-4000-8000-000000000001';
set local role anon;
do $$ begin if not exists(select from public.listing_3d_jobs where listing_id='d8b00000-0000-4000-8000-000000000001') then raise exception 'Approved published model invisible'; end if;end $$;
reset role;
update public.listings set status='draft',photo_paths='{}' where id='d8b00000-0000-4000-8000-000000000001';
set local role anon;
do $$ begin if exists(select from public.listing_3d_jobs where listing_id='d8b00000-0000-4000-8000-000000000001') then raise exception 'Stale model leaked'; end if;end $$;
reset role;
select '3D owner, worker grants, consented source, cross-owner isolation, approval and stale model visibility verified' as result;
rollback;
