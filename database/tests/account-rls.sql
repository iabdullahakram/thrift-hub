begin;
insert into auth.users(id, email) values
 ('00000000-0000-4000-8000-000000000061','thrift-rls-buyer@example.invalid'),
 ('00000000-0000-4000-8000-000000000062','thrift-rls-seller@example.invalid');
insert into public.profiles(id,display_name,account_mode) values
 ('00000000-0000-4000-8000-000000000061','Smoke Buyer','buyer'),
 ('00000000-0000-4000-8000-000000000062','Smoke Seller','seller');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000061',true);
do $$
declare changed integer;
begin
  if (select count(*) from public.profiles) <> 1 then raise exception 'RLS select isolation failed'; end if;
  update public.profiles set display_name='Updated Buyer' where id='00000000-0000-4000-8000-000000000061';
  get diagnostics changed=row_count;
  if changed <> 1 then raise exception 'Own update failed'; end if;
  update public.profiles set display_name='Invalid' where id='00000000-0000-4000-8000-000000000062';
  get diagnostics changed=row_count;
  if changed <> 0 then raise exception 'Cross-account update succeeded'; end if;
  begin
    insert into public.profiles(id,display_name,account_mode) values ('00000000-0000-4000-8000-000000000062','Invalid','buyer');
    raise exception 'Cross-account insert succeeded';
  exception when insufficient_privilege then null; end;
  begin
    update public.profiles set account_mode='admin' where id='00000000-0000-4000-8000-000000000061';
    raise exception 'Admin preference succeeded';
  exception when check_violation then null; end;
end $$;
reset role;
do $$ begin
  if has_table_privilege('anon','public.profiles','select') then raise exception 'Anonymous select grant exists'; end if;
  if has_column_privilege('authenticated','public.profiles','id','update') then raise exception 'Owner ID update grant exists'; end if;
end $$;
rollback;
select 'owner read/update, cross-account read/update/insert denial, admin constraint, anonymous and id-change denial passed; rolled back' as result;
