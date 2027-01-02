alter table public.listings drop constraint listings_check;
alter table public.listings add constraint listings_stock_valid check (stock between 0 and 1000 and (condition <> 'pre-loved' or stock in (0,1)) and (status <> 'published' or stock > 0));
create table public.wishlist_items (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 listing_id uuid not null references public.listings(id) on delete cascade,
 created_at timestamptz not null default now(), primary key(user_id, listing_id)
);
create table public.cart_items (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 listing_id uuid not null references public.listings(id) on delete cascade,
 quantity integer not null default 1 check (quantity between 1 and 1000),
 primary key(user_id,listing_id)
);
create table public.checkout_batches (
 buyer_id uuid not null references auth.users(id) on delete cascade,
 request_id uuid not null, created_at timestamptz not null default now(), primary key(buyer_id,request_id)
);
create table public.orders (
 id uuid primary key default gen_random_uuid(),
 buyer_id uuid not null references auth.users(id) on delete cascade,
 seller_id uuid not null references auth.users(id) on delete cascade,
 request_id uuid not null,
 listing_id uuid references public.listings(id) on delete set null,
 title text not null, quantity integer not null check(quantity between 1 and 1000),
 price_pkr integer not null check(price_pkr > 0),
 status text not null default 'placed' check(status in ('placed','processing','shipped','completed')),
 created_at timestamptz not null default now(),
 check(buyer_id<>seller_id),
 foreign key(buyer_id,request_id) references public.checkout_batches(buyer_id,request_id) on delete cascade
);
alter table public.wishlist_items enable row level security;
alter table public.cart_items enable row level security;
alter table public.checkout_batches enable row level security;
alter table public.orders enable row level security;
revoke all on public.wishlist_items,public.cart_items,public.checkout_batches,public.orders from public,anon,authenticated;
grant select,delete on public.wishlist_items,public.cart_items to authenticated;
grant insert(listing_id) on public.wishlist_items to authenticated;
grant insert(listing_id,quantity),update(quantity) on public.cart_items to authenticated;
grant select on public.orders to authenticated;
create policy wishlist_read on public.wishlist_items for select to authenticated using(user_id=(select auth.uid()));
create policy wishlist_delete on public.wishlist_items for delete to authenticated using(user_id=(select auth.uid()));
create policy wishlist_insert on public.wishlist_items for insert to authenticated with check(user_id=(select auth.uid()) and exists(select 1 from public.listings l where l.id=listing_id and l.status='published'));
create policy cart_read on public.cart_items for select to authenticated using(user_id=(select auth.uid()));
create policy cart_delete on public.cart_items for delete to authenticated using(user_id=(select auth.uid()));
create policy cart_insert on public.cart_items for insert to authenticated with check(user_id=(select auth.uid()) and exists(select 1 from public.listings l where l.id=listing_id and l.status='published' and l.seller_id<>(select auth.uid()) and l.stock>=quantity));
create policy cart_update on public.cart_items for update to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()) and exists(select 1 from public.listings l where l.id=listing_id and l.status='published' and l.seller_id<>(select auth.uid()) and l.stock>=quantity));
create policy order_participants on public.orders for select to authenticated using(buyer_id=(select auth.uid()) or seller_id=(select auth.uid()));
create index orders_buyer_idx on public.orders(buyer_id,created_at desc);
create index orders_seller_idx on public.orders(seller_id,created_at desc);
create index orders_listing_idx on public.orders(listing_id);
create index cart_listing_idx on public.cart_items(listing_id);
create index wishlist_listing_idx on public.wishlist_items(listing_id);
create schema if not exists commerce_private;
revoke all on schema commerce_private from public,anon;
grant usage on schema commerce_private to authenticated;
create function commerce_private.checkout(p_request uuid) returns uuid language plpgsql security definer set search_path='' as $$
declare actor uuid:=auth.uid(); item public.listings%rowtype; line record; n int:=0;
begin
 if actor is null or p_request is null or not exists(select 1 from auth.users where id=actor and email_confirmed_at is not null) then raise exception 'Verified account required'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(actor::text,0));
 insert into public.checkout_batches(buyer_id,request_id) values(actor,p_request) on conflict do nothing;
 if not found then return p_request; end if;
 for line in select listing_id,quantity from public.cart_items where user_id=actor order by listing_id for update loop
   select * into item from public.listings where id=line.listing_id for update;
   if not found or item.status<>'published' or item.seller_id=actor or item.stock<line.quantity then raise exception 'Cart contains unavailable stock'; end if;
   insert into public.orders(buyer_id,seller_id,request_id,listing_id,title,quantity,price_pkr) values(actor,item.seller_id,p_request,item.id,item.title,line.quantity,item.price_pkr);
   update public.listings set stock=stock-line.quantity,status=case when stock=line.quantity then 'archived' else status end where id=item.id;
   delete from public.cart_items where user_id=actor and listing_id=line.listing_id;
   n:=n+1;
 end loop;
 if n=0 then raise exception 'Cart is empty'; end if;
 return p_request;
end; $$;
create function public.checkout_cart(p_request uuid) returns uuid language sql security invoker set search_path='' as $$ select commerce_private.checkout(p_request); $$;
create function commerce_private.advance(p_order uuid,p_status text) returns void language plpgsql security definer set search_path='' as $$
declare actor uuid:=auth.uid(); item public.orders%rowtype;
begin
 select * into item from public.orders where id=p_order for update;
 if not found or actor is null then raise exception 'Order unavailable'; end if;
 if (actor=item.seller_id and ((item.status='placed' and p_status='processing') or (item.status='processing' and p_status='shipped'))) or (actor=item.buyer_id and item.status='shipped' and p_status='completed') then
 update public.orders set status=p_status where id=p_order;
 else raise exception 'Order transition not allowed'; end if;
end; $$;
create function public.advance_order(p_order uuid,p_status text) returns void language sql security invoker set search_path='' as $$ select commerce_private.advance(p_order,p_status); $$;
revoke execute on function commerce_private.checkout(uuid),commerce_private.advance(uuid,text),public.checkout_cart(uuid),public.advance_order(uuid,text) from public,anon,authenticated;
grant execute on function commerce_private.checkout(uuid),commerce_private.advance(uuid,text),public.checkout_cart(uuid),public.advance_order(uuid,text) to authenticated;
