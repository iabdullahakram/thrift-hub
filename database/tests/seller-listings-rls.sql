begin;
insert into auth.users(id,email) values
 ('00000000-0000-4000-8000-000000000071','seller1@example.invalid'),
 ('00000000-0000-4000-8000-000000000072','seller2@example.invalid'),
 ('00000000-0000-4000-8000-000000000073','buyer@example.invalid');
insert into public.profiles(id,display_name,account_mode) values
 ('00000000-0000-4000-8000-000000000071','Test Seller A','seller'),
 ('00000000-0000-4000-8000-000000000072','Test Seller B','seller'),
 ('00000000-0000-4000-8000-000000000073','Test Buyer','buyer');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000071',true);
insert into public.listings(title,category,condition,description,condition_notes,price_pkr,stock)
values ('Seller A draft','tech','pre-loved','Example listing description','Example condition',6000,1);
do $$ declare listing_id uuid; begin
 select id into listing_id from public.listings where title='Seller A draft';
 if listing_id is null then raise exception 'owner insert/read failed'; end if;
 begin
 update public.listings set status='published' where id=listing_id;
 raise exception 'publish without photo succeeded';
 exception when check_violation then null; end;
 begin
 update public.listings set photo_paths=array['00000000-0000-4000-8000-000000000072/'||listing_id::text||'/00000000-0000-4000-8000-000000000099.jpg'] where id=listing_id;
 raise exception 'foreign path succeeded';
 exception when check_violation then null; end;
 update public.listings set photo_paths=array['00000000-0000-4000-8000-000000000071/'||listing_id::text||'/00000000-0000-4000-8000-000000000099.jpg'],status='published' where id=listing_id;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000072',true);
insert into public.listings(title,category,condition,description,condition_notes,price_pkr,stock)
values ('Seller B draft','home','new','Example listing description','Example condition',9000,2);
do $$ declare changed integer; begin
 if (select count(*) from public.listings where title='Seller A draft')<>1 then raise exception 'public read failed'; end if;
 update public.listings set price_pkr=1 where title='Seller A draft'; get diagnostics changed=row_count;
 if changed<>0 then raise exception 'cross-account edit succeeded'; end if;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000073',true);
do $$ begin
 if (select count(*) from public.listings where title='Seller B draft')<>0 then raise exception 'draft leak'; end if;
 begin
 insert into public.listings(title,category,condition,price_pkr,stock) values ('Buyer invalid','tech','new',100,1);
 raise exception 'buyer insert succeeded'; exception when insufficient_privilege then null; end;
end $$;
reset role;
set local role anon;
do $$ begin
 if (select count(*) from public.listings where title='Seller A draft')<>1 or (select count(*) from public.listings where title='Seller B draft')<>0 then raise exception 'anonymous visibility wrong'; end if;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000071',true);
update public.listings set status='archived' where title='Seller A draft';
reset role;
set local role anon;
do $$ begin if (select count(*) from public.listings where title='Seller A draft')<>0 then raise exception 'archived listing leaked'; end if; end $$;
reset role;
do $$ begin if has_column_privilege('authenticated','public.listings','seller_id','update') then raise exception 'owner ID update grant'; end if; end $$;
rollback;
select 'seller ownership, buyer denial, publication constraints, foreign paths, anonymous visibility, archive and ownership grants passed; rolled back' as result;
