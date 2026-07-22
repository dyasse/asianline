create extension if not exists pgcrypto;
create type public.app_role as enum ('customer','admin','super_admin');
create type public.order_status as enum ('pending','confirmed','processing','shipped','delivered','cancelled','refunded');
create schema if not exists private;

create table public.profiles (id uuid primary key references auth.users(id) on delete cascade, full_name text, phone text, avatar_url text, role public.app_role not null default 'customer', locale text not null default 'fr', disabled_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.addresses (id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade, label text, recipient_name text not null, phone text not null, line1 text not null, line2 text, city text not null, region text, postal_code text, country text not null default 'MA', is_default boolean not null default false, created_at timestamptz not null default now());
create table public.categories (id uuid primary key default gen_random_uuid(), parent_id uuid references public.categories(id) on delete restrict, slug text not null unique, name jsonb not null, description jsonb not null default '{}', image_url text, seo_title jsonb not null default '{}', seo_description jsonb not null default '{}', sort_order integer not null default 0, active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.brands (id uuid primary key default gen_random_uuid(), slug text not null unique, name text not null unique, description text, logo_url text, website text, country text, active boolean not null default true, featured boolean not null default false, seo_title text, seo_description text, created_at timestamptz not null default now());
create table public.products (id uuid primary key default gen_random_uuid(), category_id uuid references public.categories(id) on delete restrict, brand_id uuid references public.brands(id) on delete restrict, slug text not null unique, sku text not null unique, name jsonb not null, short_description jsonb not null default '{}', description jsonb not null default '{}', benefits jsonb not null default '{}', ingredients jsonb not null default '{}', how_to_use jsonb not null default '{}', safety_information jsonb not null default '{}', price numeric(12,2) not null check(price>=0), compare_at_price numeric(12,2) check(compare_at_price is null or compare_at_price>=price), cost_price numeric(12,2) check(cost_price is null or cost_price>=0), tax_rate numeric(5,2) not null default 0 check(tax_rate between 0 and 100), active boolean not null default true, featured boolean not null default false, best_seller boolean not null default false, new_arrival boolean not null default false, seo_title jsonb not null default '{}', seo_description jsonb not null default '{}', search_keywords text[] not null default '{}', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.product_images (id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade, storage_path text not null, alt_text jsonb not null default '{}', sort_order integer not null default 0, created_at timestamptz not null default now());
create table public.product_variants (id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade, sku text not null unique, title jsonb not null, attributes jsonb not null default '{}', price numeric(12,2) not null check(price>=0), compare_at_price numeric(12,2), image_id uuid references public.product_images(id) on delete set null, weight_grams integer check(weight_grams is null or weight_grams>=0), active boolean not null default true, created_at timestamptz not null default now());
create table public.inventory (variant_id uuid primary key references public.product_variants(id) on delete cascade, quantity integer not null default 0 check(quantity>=0), reserved integer not null default 0 check(reserved>=0 and reserved<=quantity), low_stock_threshold integer not null default 5 check(low_stock_threshold>=0), updated_at timestamptz not null default now());
create table public.inventory_movements (id uuid primary key default gen_random_uuid(), variant_id uuid not null references public.product_variants(id) on delete restrict, quantity_delta integer not null check(quantity_delta<>0), reason text not null, reference_type text, reference_id uuid, actor_id uuid references public.profiles(id) on delete set null, created_at timestamptz not null default now());
create table public.carts (id uuid primary key default gen_random_uuid(), user_id uuid references public.profiles(id) on delete cascade, guest_token uuid unique, currency text not null default 'MAD', created_at timestamptz not null default now(), updated_at timestamptz not null default now(), check(user_id is not null or guest_token is not null));
create table public.cart_items (id uuid primary key default gen_random_uuid(), cart_id uuid not null references public.carts(id) on delete cascade, variant_id uuid not null references public.product_variants(id) on delete cascade, quantity integer not null check(quantity>0), created_at timestamptz not null default now(), unique(cart_id,variant_id));
create table public.wishlists (id uuid primary key default gen_random_uuid(), user_id uuid not null unique references public.profiles(id) on delete cascade, created_at timestamptz not null default now());
create table public.wishlist_items (id uuid primary key default gen_random_uuid(), wishlist_id uuid not null references public.wishlists(id) on delete cascade, product_id uuid not null references public.products(id) on delete cascade, created_at timestamptz not null default now(), unique(wishlist_id,product_id));
create table public.orders (id uuid primary key default gen_random_uuid(), order_number text not null unique, user_id uuid references public.profiles(id) on delete set null, email text not null, phone text not null, shipping_address jsonb not null, billing_address jsonb, status public.order_status not null default 'pending', currency text not null default 'MAD', subtotal numeric(12,2) not null check(subtotal>=0), discount_total numeric(12,2) not null default 0 check(discount_total>=0), shipping_total numeric(12,2) not null default 0 check(shipping_total>=0), tax_total numeric(12,2) not null default 0 check(tax_total>=0), grand_total numeric(12,2) not null check(grand_total>=0), idempotency_key uuid not null unique, notes text, tracking_number text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.order_items (id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete restrict, product_id uuid references public.products(id) on delete set null, variant_id uuid references public.product_variants(id) on delete set null, product_name text not null, sku text not null, quantity integer not null check(quantity>0), unit_price numeric(12,2) not null check(unit_price>=0), total numeric(12,2) not null check(total>=0));
create table public.order_status_history (id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete cascade, from_status public.order_status, to_status public.order_status not null, note text, actor_id uuid references public.profiles(id) on delete set null, created_at timestamptz not null default now());
create table public.payments (id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete restrict, provider text not null, provider_payment_id text unique, amount numeric(12,2) not null check(amount>=0), currency text not null default 'MAD', status text not null check(status in ('pending','authorized','paid','failed','refunded','partially_refunded')), metadata jsonb not null default '{}', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.reviews (id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade, user_id uuid not null references public.profiles(id) on delete cascade, order_item_id uuid references public.order_items(id) on delete set null, rating integer not null check(rating between 1 and 5), title text not null, body text not null, status text not null default 'pending' check(status in ('pending','approved','hidden')), verified_purchase boolean not null default false, helpful_count integer not null default 0 check(helpful_count>=0), admin_response text, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(product_id,user_id));
create table public.review_images (id uuid primary key default gen_random_uuid(), review_id uuid not null references public.reviews(id) on delete cascade, storage_path text not null, created_at timestamptz not null default now());
create table public.review_helpful_votes (review_id uuid not null references public.reviews(id) on delete cascade, user_id uuid not null references public.profiles(id) on delete cascade, created_at timestamptz not null default now(), primary key(review_id,user_id));
create table public.review_reports (id uuid primary key default gen_random_uuid(), review_id uuid not null references public.reviews(id) on delete cascade, reporter_id uuid not null references public.profiles(id) on delete cascade, reason text not null, status text not null default 'open' check(status in ('open','resolved','dismissed')), created_at timestamptz not null default now(), unique(review_id,reporter_id));
create table public.coupons (id uuid primary key default gen_random_uuid(), code text not null unique, description text, discount_type text not null check(discount_type in ('percentage','fixed','free_shipping')), discount_value numeric(12,2) not null default 0 check(discount_value>=0), minimum_order numeric(12,2) not null default 0, maximum_discount numeric(12,2), starts_at timestamptz, ends_at timestamptz, usage_limit integer check(usage_limit is null or usage_limit>0), per_user_limit integer not null default 1 check(per_user_limit>0), active boolean not null default true, applicable_products uuid[] not null default '{}', applicable_categories uuid[] not null default '{}', created_at timestamptz not null default now());
create table public.coupon_redemptions (id uuid primary key default gen_random_uuid(), coupon_id uuid not null references public.coupons(id) on delete restrict, user_id uuid references public.profiles(id) on delete set null, order_id uuid not null references public.orders(id) on delete restrict, amount numeric(12,2) not null check(amount>=0), created_at timestamptz not null default now(), unique(coupon_id,order_id));
create table public.banners (id uuid primary key default gen_random_uuid(), title jsonb not null, subtitle jsonb not null default '{}', image_url text, link_url text, placement text not null, starts_at timestamptz, ends_at timestamptz, active boolean not null default true, sort_order integer not null default 0, created_at timestamptz not null default now());
create table public.newsletter_subscribers (id uuid primary key default gen_random_uuid(), email text not null unique, locale text not null default 'fr', subscribed_at timestamptz not null default now(), unsubscribed_at timestamptz);
create table public.recently_viewed_products (user_id uuid not null references public.profiles(id) on delete cascade, product_id uuid not null references public.products(id) on delete cascade, viewed_at timestamptz not null default now(), primary key(user_id,product_id));
create table public.notifications (id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade, type text not null, title text not null, body text not null, read_at timestamptz, created_at timestamptz not null default now());
create table public.site_settings (key text primary key, value jsonb not null, public boolean not null default false, updated_by uuid references public.profiles(id) on delete set null, updated_at timestamptz not null default now());
create table public.contact_messages (id uuid primary key default gen_random_uuid(), name text not null, email text not null, subject text not null, message text not null, status text not null default 'new', created_at timestamptz not null default now());
create table public.audit_logs (id uuid primary key default gen_random_uuid(), actor_id uuid references public.profiles(id) on delete set null, action text not null, entity_type text not null, entity_id uuid, metadata jsonb not null default '{}', created_at timestamptz not null default now());

create index products_category_idx on public.products(category_id) where active;
create index products_brand_idx on public.products(brand_id) where active;
create index products_flags_idx on public.products(featured,best_seller,new_arrival) where active;
create index orders_user_created_idx on public.orders(user_id,created_at desc);
create index orders_status_created_idx on public.orders(status,created_at desc);
create index reviews_product_status_idx on public.reviews(product_id,status,created_at desc);
create index inventory_low_stock_idx on public.inventory(quantity,low_stock_threshold);

do $$ declare t text; begin foreach t in array array['profiles','addresses','categories','brands','products','product_images','product_variants','inventory','inventory_movements','carts','cart_items','wishlists','wishlist_items','orders','order_items','order_status_history','payments','reviews','review_images','review_helpful_votes','review_reports','coupons','coupon_redemptions','banners','newsletter_subscribers','recently_viewed_products','notifications','site_settings','contact_messages','audit_logs'] loop execute format('alter table public.%I enable row level security',t); end loop; end $$;

create policy "public categories" on public.categories for select to anon,authenticated using(active);
create policy "public brands" on public.brands for select to anon,authenticated using(active);
create policy "public products" on public.products for select to anon,authenticated using(active);
create policy "public product images" on public.product_images for select to anon,authenticated using(exists(select 1 from public.products p where p.id=product_id and p.active));
create policy "public active variants" on public.product_variants for select to anon,authenticated using(active and exists(select 1 from public.products p where p.id=product_id and p.active));
create policy "public approved reviews" on public.reviews for select to anon,authenticated using(status='approved');
create policy "public banners" on public.banners for select to anon,authenticated using(active and (starts_at is null or starts_at<=now()) and (ends_at is null or ends_at>=now()));
create policy "public settings" on public.site_settings for select to anon,authenticated using(public);
create policy "profile owner read" on public.profiles for select to authenticated using((select auth.uid())=id);
create policy "profile owner update" on public.profiles for update to authenticated using((select auth.uid())=id) with check((select auth.uid())=id);
create policy "address owner all" on public.addresses for all to authenticated using((select auth.uid())=user_id) with check((select auth.uid())=user_id);
create policy "cart owner all" on public.carts for all to authenticated using((select auth.uid())=user_id) with check((select auth.uid())=user_id);
create policy "cart item owner all" on public.cart_items for all to authenticated using(exists(select 1 from public.carts c where c.id=cart_id and c.user_id=(select auth.uid()))) with check(exists(select 1 from public.carts c where c.id=cart_id and c.user_id=(select auth.uid())));
create policy "wishlist owner all" on public.wishlists for all to authenticated using((select auth.uid())=user_id) with check((select auth.uid())=user_id);
create policy "wishlist item owner all" on public.wishlist_items for all to authenticated using(exists(select 1 from public.wishlists w where w.id=wishlist_id and w.user_id=(select auth.uid()))) with check(exists(select 1 from public.wishlists w where w.id=wishlist_id and w.user_id=(select auth.uid())));
create policy "order owner read" on public.orders for select to authenticated using((select auth.uid())=user_id);
create policy "order items owner read" on public.order_items for select to authenticated using(exists(select 1 from public.orders o where o.id=order_id and o.user_id=(select auth.uid())));
create policy "review owner insert" on public.reviews for insert to authenticated with check((select auth.uid())=user_id);
create policy "review owner update" on public.reviews for update to authenticated using((select auth.uid())=user_id) with check((select auth.uid())=user_id and status='pending');
create policy "review owner delete" on public.reviews for delete to authenticated using((select auth.uid())=user_id);
create policy "notification owner" on public.notifications for select to authenticated using((select auth.uid())=user_id);
create policy "recent owner all" on public.recently_viewed_products for all to authenticated using((select auth.uid())=user_id) with check((select auth.uid())=user_id);
create policy "newsletter insert" on public.newsletter_subscribers for insert to anon,authenticated with check(email is not null);
create policy "contact insert" on public.contact_messages for insert to anon,authenticated with check(char_length(message) between 10 and 4000);

create policy "admin products" on public.products for all to authenticated using((select auth.jwt()->'app_metadata'->>'role') in ('admin','super_admin')) with check((select auth.jwt()->'app_metadata'->>'role') in ('admin','super_admin'));
create policy "admin inventory" on public.inventory for all to authenticated using((select auth.jwt()->'app_metadata'->>'role') in ('admin','super_admin')) with check((select auth.jwt()->'app_metadata'->>'role') in ('admin','super_admin'));
create policy "admin orders" on public.orders for all to authenticated using((select auth.jwt()->'app_metadata'->>'role') in ('admin','super_admin')) with check((select auth.jwt()->'app_metadata'->>'role') in ('admin','super_admin'));
create policy "admin reviews" on public.reviews for all to authenticated using((select auth.jwt()->'app_metadata'->>'role') in ('admin','super_admin')) with check((select auth.jwt()->'app_metadata'->>'role') in ('admin','super_admin'));

grant usage on schema public to anon,authenticated;
grant select on public.categories,public.brands,public.products,public.product_images,public.product_variants,public.reviews,public.banners,public.site_settings to anon,authenticated;
grant select on public.profiles to authenticated;
grant update(full_name,phone,avatar_url,locale,updated_at) on public.profiles to authenticated;
grant select,insert,update,delete on public.addresses,public.carts,public.cart_items,public.wishlists,public.wishlist_items,public.recently_viewed_products to authenticated;
grant select on public.orders,public.order_items,public.notifications to authenticated;
grant insert,update,delete on public.reviews to authenticated;
grant insert on public.newsletter_subscribers,public.contact_messages to anon,authenticated;

create function private.handle_new_user() returns trigger language plpgsql security definer set search_path='' as $$
begin
  insert into public.profiles(id,full_name,avatar_url) values(new.id,new.raw_user_meta_data->>'full_name',new.raw_user_meta_data->>'avatar_url');
  insert into public.wishlists(user_id) values(new.id);
  return new;
end; $$;
revoke all on function private.handle_new_user() from public,anon,authenticated;
create trigger on_auth_user_created after insert on auth.users for each row execute function private.handle_new_user();

create function public.place_cod_order(
  p_email text,
  p_phone text,
  p_shipping_address jsonb,
  p_items jsonb,
  p_idempotency_key uuid,
  p_coupon_code text default null,
  p_notes text default null
) returns uuid language plpgsql security definer set search_path='' as $$
declare
  v_order_id uuid;
  v_item jsonb;
  v_product record;
  v_subtotal numeric(12,2):=0;
  v_discount numeric(12,2):=0;
  v_shipping numeric(12,2):=0;
  v_quantity integer;
  v_coupon record;
begin
  if p_email is null or p_email !~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$' then raise exception 'invalid email'; end if;
  if jsonb_array_length(p_items)=0 then raise exception 'empty order'; end if;
  select id into v_order_id from public.orders where idempotency_key=p_idempotency_key;
  if v_order_id is not null then return v_order_id; end if;
  for v_item in select * from jsonb_array_elements(p_items) loop
    v_quantity:=(v_item->>'quantity')::integer;
    if v_quantity<1 or v_quantity>20 then raise exception 'invalid quantity'; end if;
    select p.id,p.name->>'en' as name,p.price,v.id as variant_id,v.sku,i.quantity,i.reserved
      into v_product from public.products p join public.product_variants v on v.product_id=p.id and v.active
      join public.inventory i on i.variant_id=v.id where p.slug=v_item->>'slug' and p.active order by v.created_at limit 1 for update of i;
    if v_product.id is null or v_product.quantity-v_product.reserved<v_quantity then raise exception 'product unavailable'; end if;
    v_subtotal:=v_subtotal+(v_product.price*v_quantity);
  end loop;
  if p_coupon_code is not null then
    select * into v_coupon from public.coupons where upper(code)=upper(p_coupon_code) and active and (starts_at is null or starts_at<=now()) and (ends_at is null or ends_at>=now()) and minimum_order<=v_subtotal;
    if found then
      if v_coupon.discount_type='percentage' then v_discount:=round(v_subtotal*v_coupon.discount_value/100,2);
      elsif v_coupon.discount_type='fixed' then v_discount:=least(v_subtotal,v_coupon.discount_value);
      elsif v_coupon.discount_type='free_shipping' then v_shipping:=0; end if;
      if v_coupon.maximum_discount is not null then v_discount:=least(v_discount,v_coupon.maximum_discount); end if;
    end if;
  end if;
  if v_subtotal<600 then v_shipping:=35; end if;
  insert into public.orders(order_number,user_id,email,phone,shipping_address,status,subtotal,discount_total,shipping_total,tax_total,grand_total,idempotency_key,notes)
  values('AS-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,10)),auth.uid(),p_email,p_phone,p_shipping_address,'confirmed',v_subtotal,v_discount,v_shipping,0,v_subtotal-v_discount+v_shipping,p_idempotency_key,p_notes)
  returning id into v_order_id;
  for v_item in select * from jsonb_array_elements(p_items) loop
    v_quantity:=(v_item->>'quantity')::integer;
    select p.id,p.name->>'en' as name,p.price,v.id as variant_id,v.sku into v_product
      from public.products p join public.product_variants v on v.product_id=p.id and v.active
      where p.slug=v_item->>'slug' and p.active order by v.created_at limit 1;
    insert into public.order_items(order_id,product_id,variant_id,product_name,sku,quantity,unit_price,total)
      values(v_order_id,v_product.id,v_product.variant_id,v_product.name,v_product.sku,v_quantity,v_product.price,v_product.price*v_quantity);
    update public.inventory set quantity=quantity-v_quantity,updated_at=now() where variant_id=v_product.variant_id and quantity-reserved>=v_quantity;
    if not found then raise exception 'stock changed'; end if;
    insert into public.inventory_movements(variant_id,quantity_delta,reason,reference_type,reference_id)
      values(v_product.variant_id,-v_quantity,'Customer order','order',v_order_id);
  end loop;
  insert into public.order_status_history(order_id,to_status,note) values(v_order_id,'confirmed','Cash on delivery order created');
  return v_order_id;
end; $$;
revoke all on function public.place_cod_order(text,text,jsonb,jsonb,uuid,text,text) from public,anon,authenticated;
grant execute on function public.place_cod_order(text,text,jsonb,jsonb,uuid,text,text) to service_role;
