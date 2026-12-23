-- Only for an isolated fixture DB with synthetic profile ...001 (director)
-- and ...002 (client), product 5, and PostgreSQL roles anon/authenticated.
begin;
set local statement_timeout = '10s';
do $$
declare
  d date := (clock_timestamp() at time zone 'Europe/Chisinau')::date;
  s jsonb;
  old_count int;
  items jsonb := '[{"product_id":5,"quantity":2}]';
  v bigint;
begin
  select count(*) into old_count from public.orders;
  perform set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000001"}',true);
  select revision into v from public.shop_order_suspensions;
  update public.shop_schedule set enabled = weekday=extract(isodow from d+4);
  s := public.save_shop_suspension(v,true,jsonb_build_array(jsonb_build_array(d,d),
       jsonb_build_array(d+2,d+4)),'Vacanță','Prima versiune');
  assert (s->>'active')::boolean and (s->>'end')::date=d;
  assert (s->>'next')::date=d+11, 'must skip weekly closures and other suspensions';
  v := (s->>'revision')::bigint;
  begin
    perform public.save_shop_suspension(v-1,false,'[]','Conflict','Conflict');
    raise exception 'Lost update';
  exception when raise_exception then
    if sqlerrm not like 'Configurarea a fost modificată%' then raise; end if;
  end;
  perform set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000002"}',true);
  set local role authenticated;
  assert (select count(*) from public.shop_order_suspensions)=0;
  assert not (public.shop_suspension_status() ? 'periods');
  begin
    perform public.save_shop_suspension(v,false,'[]','Client','Client');
    raise exception 'Unauthorized write';
  exception when insufficient_privilege then null; end;
  begin
    update public.shop_order_suspensions set enabled=false;
    raise exception 'Direct update permitted';
  exception when insufficient_privilege then null; end;
  begin
    perform public.shop_suspension_status(true);
    raise exception 'Unauthorized editor';
  exception when insufficient_privilege then null; end;
  begin
    perform public.place_shop_order(items);
    raise exception 'Order accepted';
  exception when sqlstate 'P2040' then null; end;
  begin
    perform public.place_shop_order_with_method(items,'cash');
    raise exception 'Cash order accepted';
  exception when sqlstate 'P2040' then null; end;
  begin
    perform public.shop_rewards_checkout(items,'mia','auto');
    raise exception 'MIA order accepted';
  exception when sqlstate 'P2040' then null; end;
  begin
    perform public.shop_rewards_checkout(items,'cash','none');
    raise exception 'Cash checkout accepted';
  exception when sqlstate 'P2040' then null; end;
  reset role;
  begin
    insert into public.orders(user_id,total) values(auth.uid(),10);
    raise exception 'Direct insert accepted';
  exception when sqlstate 'P2040' then null; end;
  assert (select count(*) from public.orders)=old_count;
  set local role anon;
  assert (public.shop_suspension_status()->>'active')::boolean;
  begin
    perform public.save_shop_suspension(v,false,'[]','Guest','Guest');
    raise exception 'Anonymous write';
  exception when insufficient_privilege then null; end;
  reset role;
  perform set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000001"}',true);
  s := public.save_shop_suspension(v,true,jsonb_build_array(jsonb_build_array(d-2,d)),'Nou','Actualizat');
  assert s->>'message'='Actualizat' and (s->>'active')::boolean;
  v := (s->>'revision')::bigint;
  s := public.save_shop_suspension(v,true,jsonb_build_array(jsonb_build_array(d+1,d+5)),'Nou','Viitor');
  assert not (s->>'active')::boolean and not (public.shop_suspension_status() ? 'message');
  v := (s->>'revision')::bigint;
  s := public.save_shop_suspension(v,true,jsonb_build_array(jsonb_build_array(d,null)),'Nou','Nelimitat');
  assert (s->>'active')::boolean and s->>'next' is null and s->>'end' is null;
  s := public.save_shop_suspension((s->>'revision')::bigint,false,s->'periods','Nou','Nelimitat');
  assert not (s->>'active')::boolean;
  update public.shop_order_suspensions set enabled=true,periods=datemultirange(daterange(d-5,d-1,'[]'));
  assert not (public.shop_suspension_status()->>'active')::boolean;
  perform public.check_shop_order_suspension();
  begin
    perform public.place_shop_order(items);
    raise exception 'Weekly schedule bypassed';
  exception when raise_exception then
    if sqlerrm not like 'Astăzi nu se primesc comenzi%' then raise; end if;
  end;
  update public.shop_schedule set enabled=true;
  if (now() at time zone 'Europe/Chisinau')::time >= time '20:40' then
    begin
      perform public.shop_rewards_checkout(items,'cash','none');
      raise exception 'Cutoff bypassed';
    exception when raise_exception then
      if sqlerrm not like 'Comenzile se închid la 20:40%' then raise; end if;
    end;
  else
    assert (public.shop_rewards_checkout(items,'cash','none')->>'total')::numeric=96;
  end if;
end $$;
-- Simulate time only inside the disposable fixture transaction.
-- The prior test may have created a cash order for the director.
do $$
 declare
   ts timestamptz;
   active boolean;
   original text;
   fn regprocedure;
 begin
   perform set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000002"}',true);
   update public.shop_order_suspensions set enabled=true,periods='{[2026-12-24,2027-01-11)}';
   insert into public.orders(user_id,total,status,created_at) values(auth.uid(),60,'delivered','2026-12-15');
   foreach ts in array array['2026-12-23 23:59:59+02'::timestamptz,'2026-12-24 00:00:00+02','2027-01-10 23:59:59+02','2027-01-11 00:00:00+02'] loop
     perform set_config('lab.clock',ts::text,true);
     foreach fn in array array['public.shop_suspension_status(boolean)'::regprocedure,'public.check_shop_order_suspension()'::regprocedure] loop
       original:=pg_get_functiondef(fn);
       execute replace(original,'clock_timestamp()', 'current_setting(''lab.clock'')::timestamptz');
     end loop;
     active:=ts>='2026-12-24 00:00:00+02' AND ts<'2027-01-11 00:00:00+02';
     assert (public.shop_suspension_status()->>'active')::boolean=active;
     if active then
       assert public.shop_suspension_status()->>'next'='2027-01-11';
       begin
         perform public.check_shop_order_suspension();
         raise exception 'should be suspended';
       exception when sqlstate 'P2040' then null; end;
       update public.orders set payment_status='approved' where status='delivered';
     else
       perform public.check_shop_order_suspension();
     end if;
   end loop;
   assert exists(select from public.orders where status='delivered' and total=60 and payment_status='approved');
   update public.shop_schedule set enabled=true;
   update public.shop_order_suspensions set enabled=false;
   execute replace(pg_get_functiondef('public.place_shop_order(jsonb)'::regprocedure),'now() at time zone','current_setting(''lab.clock'')::timestamptz at time zone');
   foreach ts in array array['2026-12-23 20:39:59+02'::timestamptz,'2026-12-23 20:40:00+02','2026-12-23 20:40:01+02'] loop
     perform set_config('lab.clock',ts::text,true);
     begin
       perform public.shop_rewards_checkout('[{"product_id":5,"quantity":2}]','mia','none');
       assert ts<'2026-12-23 20:40:00+02';
     exception when raise_exception then
       if sqlerrm not like 'Comenzile se închid la 20:40%' or ts<'2026-12-23 20:40:00+02' then raise; end if;
     end;
   end loop;
 end $$;
rollback;
