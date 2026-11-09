-- ==============================================================================
-- RELENT PORTFOLIO — WEBSITE DEVELOPMENT SERVICES COUPON SYSTEM
-- Migration: 20261109_service_coupon_system.sql
-- Description: Table, RLS policies, and atomic RPC functions for RUDRA107 coupon.
-- ==============================================================================

-- 1. Table for service coupon redemptions
create table if not exists public.service_coupon_redemptions (
  id uuid primary key default gen_random_uuid(),
  coupon_code text not null,
  plan_id text not null,
  plan_name text not null,
  original_price numeric not null,
  discount_amount numeric not null,
  final_price numeric not null default 0,
  redemption_reference text not null unique,
  status text not null default 'reserved', -- 'reserved', 'confirmed', 'cancelled'
  customer_contact text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Index for counting active redemptions quickly
create index if not exists idx_coupon_code_status on public.service_coupon_redemptions(coupon_code, status);

-- Enable RLS
alter table public.service_coupon_redemptions enable row level security;

-- Public read policy: anonymous and authenticated can read redemption status
create policy "Allow public to view redemption by reference"
  on public.service_coupon_redemptions
  for select
  to anon, authenticated
  using (true);

-- Admin users full control
create policy "Admin full access on service_coupon_redemptions"
  on public.service_coupon_redemptions
  for all
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where admin_users.id = auth.uid() and admin_users.role = 'admin'
    )
  );

-- 2. Function to check coupon stats without reserving
create or replace function public.get_coupon_stats(
  p_coupon_code text
)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_normalized_coupon text;
  v_claimed_count int;
begin
  v_normalized_coupon := upper(trim(p_coupon_code));

  if v_normalized_coupon <> 'RUDRA107' then
    return json_build_object(
      'valid', false,
      'error', 'INVALID_COUPON',
      'message', 'Invalid promotional code.'
    );
  end if;

  select count(*) into v_claimed_count
  from public.service_coupon_redemptions
  where upper(trim(coupon_code)) = 'RUDRA107'
    and status in ('reserved', 'confirmed');

  return json_build_object(
    'valid', true,
    'coupon_code', 'RUDRA107',
    'discount_percent', 100,
    'slots_total', 10,
    'slots_claimed', v_claimed_count,
    'is_exhausted', (v_claimed_count >= 10),
    'slots_remaining', greatest(0, 10 - v_claimed_count)
  );
end;
$$;

-- 3. Atomic reservation function with transaction locking
create or replace function public.reserve_coupon_redemption(
  p_coupon_code text,
  p_plan_id text,
  p_customer_contact text default null
)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_normalized_coupon text;
  v_claimed_count int;
  v_plan_name text;
  v_original_price numeric;
  v_ref text;
  v_redemption_id uuid;
begin
  -- Normalize coupon
  v_normalized_coupon := upper(trim(p_coupon_code));
  
  -- Validate coupon code
  if v_normalized_coupon <> 'RUDRA107' then
    return json_build_object(
      'success', false,
      'error', 'INVALID_COUPON',
      'message', 'The coupon code provided is invalid.'
    );
  end if;

  -- Validate plan ID and set canonical pricing
  if p_plan_id = 'code-package' then
    v_plan_name := 'Code Package';
    v_original_price := 999;
  elsif p_plan_id = 'hosted-website' then
    v_plan_name := 'Hosted Website';
    v_original_price := 2999;
  elsif p_plan_id = 'hosting-maintenance' then
    v_plan_name := 'Hosting + Maintenance';
    v_original_price := 3499;
  else
    return json_build_object(
      'success', false,
      'error', 'INVALID_PLAN',
      'message', 'Unsupported plan selected for this offer.'
    );
  end if;

  -- Atomic transaction lock on coupon hash to eliminate race conditions
  perform pg_advisory_xact_lock(hashtext('COUPON_' || v_normalized_coupon));

  -- Count existing active redemptions
  select count(*) into v_claimed_count
  from public.service_coupon_redemptions
  where upper(trim(coupon_code)) = 'RUDRA107'
    and status in ('reserved', 'confirmed');

  if v_claimed_count >= 10 then
    return json_build_object(
      'success', false,
      'error', 'OFFER_EXHAUSTED',
      'message', 'This promotional offer has reached its 10-customer limit.',
      'slots_total', 10,
      'slots_claimed', v_claimed_count
    );
  end if;

  -- Generate unique reference: REF-R107-XXXXXXXX
  v_ref := 'REF-R107-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 8));

  -- Insert redemption record
  insert into public.service_coupon_redemptions (
    coupon_code,
    plan_id,
    plan_name,
    original_price,
    discount_amount,
    final_price,
    redemption_reference,
    status,
    customer_contact
  ) values (
    v_normalized_coupon,
    p_plan_id,
    v_plan_name,
    v_original_price,
    v_original_price,
    0,
    v_ref,
    'reserved',
    p_customer_contact
  ) returning id into v_redemption_id;

  return json_build_object(
    'success', true,
    'redemption_id', v_redemption_id,
    'reference', v_ref,
    'coupon_code', v_normalized_coupon,
    'plan_id', p_plan_id,
    'plan_name', v_plan_name,
    'original_price', v_original_price,
    'discount_amount', v_original_price,
    'final_price', 0,
    'slots_total', 10,
    'slot_number', v_claimed_count + 1,
    'message', 'Coupon reserved successfully.'
  );
end;
$$;
