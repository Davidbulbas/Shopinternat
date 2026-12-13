import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const id = 21;
const prepare = async name => {
  const source = await readFile(new URL(`../api/${name}.js`, import.meta.url));
  return (await import('data:text/javascript;base64,' + source.toString('base64'))).default;
};
const subscription = await prepare('notify-subscription');
const decision = await prepare('notify-decision');

async function run(handler, options = {}) {
  const vars = {
    SUPABASE_URL:'https://fixture.example.invalid',
    SUPABASE_PUBLISHABLE_KEY:'fixture-publishable',
    RESEND_API_KEY:'fixture-resend',
  };
  const saved = Object.fromEntries(Object.keys(vars).map(name => [name, process.env[name]]));
  const oldFetch = globalThis.fetch;
  const sent = [];
  const json = (body, status = 200) => new Response(JSON.stringify(body), {status});
  Object.assign(process.env, vars);
  globalThis.fetch = async (target, req) => {
    const {hostname,pathname} = new URL(target);
    if (hostname === 'api.resend.com' && pathname === '/emails') {
      sent.push({body:JSON.parse(req.body), key:req.headers['Idempotency-Key']});
      return json({}, options.providerStatus ?? 200);
    }
    assert.equal(hostname,'fixture.example.invalid');
    switch (pathname) {
      case '/auth/v1/user': return json({id:'fixture-user',email:'fixture@example.invalid'});
      case '/rest/v1/profiles': return json([{is_admin:options.admin ?? true,full_name:'Cont fictiv',room_number:'12',phone:'070000000'}]);
      case '/rest/v1/shop_subscriptions': return json([{id,amount:50,status:options.state??'approved',requested_at:new Date(Date.now()-(options.age??0)).toISOString(),user_id:'fixture-user'}]);
      case '/rest/v1/orders': return json([{id,total:84.5,payment_status:options.state??'approved',user_id:'fixture-user'}]);
      case '/rest/v1/rpc/shop_admin_order_emails': return json([{user_id:'fixture-user',email:'fixture@example.invalid'}]);
      default: throw new Error(`Unexpected fixture request ${pathname}`);
    }
  };
  const req = {method:'POST',headers:{authorization:'Bearer fixture'},body:options.body};
  const result = {sent};
  const res = {
    status(code) { result.status=code; return this; },
    json(payload) { result.payload=payload; return this; },
  };
  try {
    await handler(req,res);
    return result;
  } finally {
    globalThis.fetch = oldFetch;
    for (const [name,value] of Object.entries(saved)) {
      if (value===undefined) delete process.env[name];
      else process.env[name]=value;
    }
  }
}

test('recent subscription produces one plain text message and a stable delivery key', async () => {
  const result = await run(subscription);
  assert.equal(result.status,200);
  assert.equal(result.sent.length,1);
  const [{body,key}] = result.sent;
  assert.equal(key,'shop-subscription-21');
  assert.equal(body.from,'ShopInternat <onboarding@resend.dev>');
  assert.equal(body.to.length,1);
  assert.equal(body.subject,'💳 Cerere nouă de abonament ShopInternat #21');
  assert.match(body.text,/Nume: Cont fictiv\nCamera: 12\nTelefon: 070000000\nEmail: fixture@example.invalid\nSumă declarată: 50.00 MDL/);
  assert.match(body.text,/Verifică plata MIA în maibank înainte de aprobare\.$/);
  assert.equal(body.html,undefined);
});

test('stale subscriptions are not sent and provider failure is reported', async () => {
  const stale = await run(subscription,{age:11*60*1000});
  assert.equal(stale.status,400);
  assert.deepEqual(stale.sent,[]);
  assert.equal((await run(subscription,{providerStatus:503})).status,502);
});

test('decision preserves order approval and subscription rejection messages', async () => {
  const order = await run(decision,{body:{type:'order',id}});
  assert.equal(order.status,200);
  assert.deepEqual(order.sent,[{key:'shop-decision-order-21-approved',body:{
    from:'ShopInternat <onboarding@resend.dev>',to:['fixture@example.invalid'],
    subject:'✅ Aprobat: comanda #21',
    text:'Plata a fost confirmată pentru comanda #21.\nSumă: 84.50 MDL.\nDirectorul va pregăti comanda.',
  }}]);
  const declined = await run(decision,{body:{type:'subscription',id},state:'rejected'});
  assert.equal(declined.status,200);
  assert.equal(declined.sent[0].key,'shop-decision-subscription-21-rejected');
  assert.equal(declined.sent[0].body.subject,'❌ Respins: abonamentul #21');
  assert.equal(declined.sent[0].body.text,'Cererea a fost respinsă pentru abonamentul #21.\nSumă: 50.00 MDL.\nContactează directorul pentru detalii.');
});

test('decision requires director status and a reviewed request', async () => {
  for (const [options,status] of [[{admin:false},403],[{state:'pending'},409]]) {
    const result = await run(decision,{body:{type:'order',id},...options});
    assert.equal(result.status,status);
    assert.deepEqual(result.sent,[]);
  }
});
