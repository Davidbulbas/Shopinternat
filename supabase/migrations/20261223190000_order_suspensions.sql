-- PostgreSQL 17. Calendar dates are inclusive at the API boundary.
create table public.shop_order_suspensions (
  singleton boolean primary key default true check (singleton),
  enabled boolean not null default false,
  periods datemultirange not null default '{}',
  title text not null default 'Comenzile sunt temporar suspendate',
  message text not null default 'În această perioadă nu primim comenzi. Vă mulțumim pentru înțelegere și vă așteptăm cu drag la revenire!',
  revision bigint not null default 0,
  check (length(btrim(title)) between 1 and 160),
  check (length(btrim(message)) between 1 and 2000),
  check (not enabled or periods <> '{}'::datemultirange)
);
insert into public.shop_order_suspensions default values;
alter table public.shop_order_suspensions enable row level security;
revoke all on public.shop_order_suspensions from public, anon, authenticated;
-- All writes go through the versioned RPC. RLS denies direct writes even
-- if privileges are granted later. Only directors can read drafts directly.
create policy director_reads_suspensions on public.shop_order_suspensions
  for select to authenticated using ((select public.is_shop_admin()));
grant select on public.shop_order_suspensions to authenticated;

create function public.shop_suspension_status(p_manage boolean default false)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  cfg public.shop_order_suspensions%rowtype;
  instant timestamptz := clock_timestamp();
  today date := (instant at time zone 'Europe/Chisinau')::date;
  current_period daterange;
  candidate date;
  collision daterange;
  weekdays int[];
  result jsonb;
begin
  if p_manage and public.is_shop_admin() is not true then
    raise insufficient_privilege using message = 'Acces permis doar directorului.';
  end if;
  select * into strict cfg from public.shop_order_suspensions where singleton;
  select coalesce(array_agg(weekday::int order by weekday), '{}') into weekdays
    from public.shop_schedule where enabled;
  if cfg.enabled then
    select r into current_period from unnest(cfg.periods) r where r @> today;
  end if;
  if current_period is not null and cardinality(weekdays) > 0 then
    candidate := upper(current_period);
    while candidate is not null loop
      select r into collision from unnest(cfg.periods) r where r @> candidate;
      if found then
        candidate := upper(collision);
      elsif extract(isodow from candidate)::int = any(weekdays) then
        exit;
      else
        candidate := candidate + 1;
      end if;
    end loop;
  end if;
  result := jsonb_build_object(
    'today', today, 'revision', cfg.revision, 'active', current_period is not null,
    'midnight_ms', ceil(extract(epoch from
      (((today + 1)::timestamp at time zone 'Europe/Chisinau') - instant)) * 1000)
  );
  if current_period is not null or p_manage then
    result := result || jsonb_build_object('title', cfg.title, 'message', cfg.message,
      'start', lower(current_period), 'end', upper(current_period)-1, 'next', candidate);
  end if;
  if p_manage then
    result := result || jsonb_build_object('enabled', cfg.enabled, 'weekdays', weekdays,
      'periods', (select coalesce(jsonb_agg(jsonb_build_array(lower(r),upper(r)-1)
          order by lower(r)), '[]') from unnest(cfg.periods) r));
  end if;
  return result;
end $$;

create function public.save_shop_suspension(p_revision bigint, p_enabled boolean,
  p_periods jsonb, p_title text, p_message text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  item jsonb;
  first_day date;
  last_day date;
  selection datemultirange := '{}';
  cfg public.shop_order_suspensions%rowtype;
begin
  if public.is_shop_admin() is not true then
    raise insufficient_privilege using message = 'Acces permis doar directorului.';
  end if;
  select * into strict cfg from public.shop_order_suspensions where singleton for update;
  if cfg.revision is distinct from p_revision then
    raise exception 'Configurarea a fost modificată pe alt dispozitiv. Reîncarcă datele.';
  end if;
  if jsonb_typeof(p_periods) is distinct from 'array' or p_enabled is null then
    raise exception 'Selecție invalidă.';
  end if;
  for item in select value from jsonb_array_elements(p_periods) loop
    if jsonb_typeof(item) <> 'array' or jsonb_array_length(item) <> 2 then
      raise exception 'Interval invalid.';
    end if;
    first_day := (item->>0)::date;
    last_day := (item->>1)::date;
    if first_day is null or first_day not between date '0001-01-01' and date '9999-12-31'
        or last_day < first_day or last_day > date '9999-12-31' then
      raise exception 'Verifică datele selectate.';
    end if;
    selection := selection + datemultirange(daterange(first_day,last_day,'[]'));
  end loop;
  if p_enabled and (isempty(selection) or upper(selection) <=
      (clock_timestamp() at time zone 'Europe/Chisinau')::date) then
    raise exception 'Selectează cel puțin o zi de azi înainte.';
  end if;
  if (cfg.enabled, cfg.periods, cfg.title, cfg.message) is distinct from
      (p_enabled, selection, btrim(p_title), btrim(p_message)) then
    update public.shop_order_suspensions
      set enabled=p_enabled, periods=selection, title=btrim(p_title),
          message=btrim(p_message), revision=revision+1 where singleton;
  end if;
  return public.shop_suspension_status(true);
end $$;

create function public.check_shop_order_suspension()
returns void language plpgsql security definer set search_path = '' as $$
declare
  cfg public.shop_order_suspensions%rowtype;
begin
  -- Serialize with saves, then evaluate the actual server clock after the wait.
  select * into strict cfg from public.shop_order_suspensions where singleton for share;
  if cfg.enabled and cfg.periods @> (clock_timestamp() at time zone 'Europe/Chisinau')::date then
    raise exception using errcode='P2040', message='Comenzi suspendate';
  end if;
end $$;

create function public.guard_shop_order_suspension()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  perform public.check_shop_order_suspension();
  return new;
end $$;

create trigger check_suspension_before_order before insert on public.orders
  for each row execute function public.guard_shop_order_suspension();

-- Preserve the deployed checkout body, signature, grants and validations.
-- Stop the migration on schema drift instead of deploying a stale checkout.
do $$
declare
  definition text := pg_get_functiondef('public.place_shop_order(jsonb)'::regprocedure);
  marker constant text := 'perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(v_user::text));';
begin
  if array_length(string_to_array(definition, marker),1) <> 2
     or position('check_shop_order_suspension' in definition) > 0 then
    raise exception 'Verifică versiunea funcției place_shop_order înainte de migrare.';
  end if;
  execute replace(definition, marker, marker || E'\n perform public.check_shop_order_suspension();');
end $$;

revoke all on function public.guard_shop_order_suspension(),
  public.check_shop_order_suspension(), public.shop_suspension_status(boolean),
  public.save_shop_suspension(bigint,boolean,jsonb,text,text) from public, anon, authenticated;
grant execute on function public.shop_suspension_status(boolean) to anon, authenticated;
grant execute on function public.save_shop_suspension(bigint,boolean,jsonb,text,text) to authenticated;
