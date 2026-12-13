// Run with Playwright and Chromium available. All HTTP and Supabase calls use fixtures.
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const output = path.resolve(process.argv[3] || '/tmp/shopinternat-ui');
const phase = process.argv[4] || 'after';
const widths = [320, 360, 390, 430, 768, 1024, 1280];

async function isolatedPage(browser, role, width, minute = 39, hasOrders = false) {
  const context = await browser.newContext({
    viewport: { width, height: width < 600 ? 900 : 1000 },
    reducedMotion: 'reduce',
    timezoneId: 'Europe/Chisinau',
    serviceWorkers: 'block',
    isMobile: width < 600,
    hasTouch: width < 600,
  });
  const page = await context.newPage();
  await page.clock.setFixedTime(new Date(Date.UTC(2026, 11, 14, 18, minute)));
  await page.addInitScript(({ role, minute, hasOrders }) => {
    let current = role === 'guest' ? null : {id:'fixture-id',email:'fixture@example.invalid'};
    const admin = role === 'director';
    const profile = {id:'fixture-id',phone:'070000000',room_number:'12',is_admin:admin};
    const items = [
      {id:5,name:'Pelmeni, 450 g',price:14.5,category:'Congelate',unit:'buc',is_available:true},
      {id:6,name:'Biscuiți, 270 g',price:49,category:'Dulciuri',unit:'buc',is_available:true},
      {id:10,name:'Mere',price:24,category:'Fructe',unit:'kg',is_available:true},
      {id:23,name:'Napolitane, 200 g',price:32,category:'Dulciuri',unit:'buc',is_available:true},
      {id:49,name:'Fulgi de porumb, 250 g',price:37,category:'Cereale',unit:'buc',is_available:true},
      {id:51,name:'Lapte, 1 L',price:26,category:'Lactate',unit:'buc',is_available:true},
      {id:52,name:'Stoc epuizat',price:25,category:'Lactate',unit:'buc',is_available:false},
    ];
    const order = {
      id:41,user_id:profile.id,total:29,status:'new',payment_status:'pending',payment_method:'mia',
      created_at:'2026-12-14T16:00:00Z',
      order_items:[{product_id:5,product_name:items[0].name,quantity:2,unit_price:14.5}],
    };
    const completed = {...order,id:39,status:'delivered',payment_status:'approved',created_at:'2026-12-12T16:00:00Z'};
    const orders = hasOrders ? [order,completed] : [];
    const week = Array.from({length:7}, (_,i) => ({weekday:i+1,enabled:i!==5}));
    const result = data => ({data,error:null});
    const failure = message => ({data:null,error:{message}});
    window.fixtureCalls = [];
    function from(table) {
      const rows = {products:items, shop_schedule:week, orders, order_items:[], shop_subscriptions:[], product_suggestions:[], profiles:[profile], admins:admin?[{user_id:profile.id}]:[]};
      let value = rows[table] || [];
      const query = {
        then(resolve, reject) { return Promise.resolve(result(value)).then(resolve,reject); },
        eq(key, expected) { value = value.filter(row=>row[key]===expected); return query; },
        select() { return query; },
        order() { return query; },
        limit() { return query; },
        in(key, choices) { value=value.filter(row=>choices.includes(row[key])); return query; },
        gte(key, threshold) { value=value.filter(row=>row[key]>=threshold); return query; },
        gt() { return query; },
        lt(key, threshold) { value=value.filter(row=>row[key]<threshold); return query; },
        neq(key, excluded) { value=value.filter(row=>row[key]!==excluded); return query; },
        maybeSingle() { return Promise.resolve(result(value[0] || null)); },
        single() { return Promise.resolve(result(value[0] || null)); },
        upsert(data) { Object.assign(profile,data); return query; },
        update(data) { window.fixtureCalls.push({table,action:'update',data}); return query; },
        insert(data) { window.fixtureCalls.push({table,action:'insert',data}); return query; },
        delete() { return query; },
      };
      return query;
    }
    function rpc(name,args) {
      window.fixtureCalls.push({name,args});
      if (name==='shop_rewards_quote') {
        const subtotal = args.p_items.reduce((sum,item)=>sum+items.find(x=>x.id===item.product_id).price*item.quantity,0);
        const discount = subtotal>=50 && args.p_choice!=='none' ? 5 : 0;
        return Promise.resolve(result({subtotal,total:subtotal-discount,discount,choice:discount?'welcome':'none',options:subtotal>=50?[{id:'welcome',kind:'welcome',amount:5,label:'Bun venit — 5 MDL'}]:[]}));
      }
      if (name==='shop_rewards_checkout') return Promise.resolve(minute>=40 ? failure('Comenzile se închid la 20:40 (ora Moldovei)') : result({order_id:42}));
      if (name==='request_shop_flex_dates' || name==='request_shop_subscription') return Promise.resolve(minute>=40 ? failure('Cererile de abonament se închid la 20:40 (ora Moldovei)') : result(43));
      if (name==='edit_my_shop_order') return Promise.resolve(result(true));
      if (name==='cancel_my_shop_order') {
        if (minute>=40) return Promise.resolve(failure('Anularea este permisă doar până la 20:40 (ora Moldovei)'));
        order.status='cancelled';
        return Promise.resolve(result(true));
      }
      if (name==='review_shop_order_payment') {
        order.payment_status=args.p_approve?'approved':'rejected';
        return Promise.resolve(result(true));
      }
      if (name==='shop_admin_registered_users') return Promise.resolve(result([{full_name:'Cont fictiv',email:'fixture@example.invalid',room_number:'12'}]));
      if (name==='shop_rewards_my_code') return Promise.resolve(result('FIXTURE'));
      return Promise.resolve(result([]));
    }
    window.supabase = {createClient:()=>({
      from,rpc,auth:{
        getUser:async()=>result({user:current}),
        getSession:async()=>result({session:current?{access_token:'fixture-token'}:null}),
        signUp:async()=>result({}),
        signInWithPassword:async()=>failure('Invalid login credentials'),
        signOut:async()=>{current=null; return result({});},
        onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}}),
        resetPasswordForEmail:async()=>result({}),
        updateUser:async()=>result({}),
      }
    })};
  }, { role,minute,hasOrders });
  const requests = [];
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.hostname === 'cdn.jsdelivr.net') return route.fulfill({contentType:'application/javascript',body:''});
    if (url.hostname !== 'shopinternat.test') return route.abort();
    if (url.pathname.startsWith('/api/')) {
      requests.push({path:url.pathname,body:route.request().postData()});
      return route.fulfill({json:{ok:true}});
    }
    const rel = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    const filename = path.resolve(root, rel);
    if (!filename.startsWith(root + path.sep)) return route.abort();
    try { return await route.fulfill({path:filename,body:await fs.readFile(filename)}); }
    catch { return route.fulfill({status:404,body:'Unavailable in fixture'}); }
  });
  const dialogs = [];
  const errors = [];
  page.on('dialog', async dialog => {
    dialogs.push({type:dialog.type(),text:dialog.message()});
    await dialog.accept(dialog.type()==='prompt'?'Produs fictiv':undefined);
  });
  page.on('pageerror', error => errors.push(error.message));
  return {context,page,dialogs,errors,requests};
}

async function visible(page, selector) {
  const element = page.locator(selector);
  await element.waitFor({state:'visible'});
  return element;
}

async function capture(page, view, width) {
  if ([390,768,1280].includes(width)) {
    await page.screenshot({path:path.join(output,`${phase}-${view}-${width}.png`),animations:'disabled'});
  }
}

async function overflow(page) {
  return page.evaluate(() => document.documentElement.scrollWidth-visualViewport.width);
}

async function run(browser) {
  const layout = [];
  for (const width of widths) {
    const {page,context,errors} = await isolatedPage(browser,'guest',width);
    await page.goto('https://shopinternat.test/');
    await visible(page,'#authPanel');
    const auth = await overflow(page);
    await capture(page,'auth',width);
    await page.locator('#headerHowBtn').click();
    const guide = await visible(page,'#howItWorksOverlay');
    assert.match(await guide.innerText(),/20:40.*21:00–21:30/s);
    await guide.getByRole('button',{name:'Am înțeles'}).click();
    assert.deepEqual(errors,[]);
    await context.close();

    const client = await isolatedPage(browser,'client',width);
    await client.page.goto('https://shopinternat.test/');
    await visible(client.page,'#products article:first-child');
    assert.equal(await client.page.locator('#products article').count(), 6);
    assert.equal(await client.page.locator('#products article').first().locator('img').getAttribute('src'),'/images/pelmeni_o_pret_mic.jpg');
    const catalog = await overflow(client.page);
    await client.page.locator('.category-catalog').evaluate(element => {
      window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY - 105);
    });
    await capture(client.page,'catalog',width);
    await client.page.locator('#search').fill('Biscuiți');
    assert.equal(await client.page.locator('#products article').count(),1);
    await client.page.locator('#products article button').click();
    await client.page.locator('.cart-fab').click();
    await visible(client.page,'.cart-modal:not(.hidden)');
    assert.match(await client.page.locator('#cartPopupItems').innerText(),/Biscuiți/);
    await capture(client.page,'cart',width);
    const cart = await overflow(client.page);
    layout.push({width,auth,catalog,cart});
    assert.deepEqual(client.errors,[]);
    await client.context.close();
  }

  const guest = await isolatedPage(browser,'guest',390);
  await guest.page.goto('https://shopinternat.test/');
  await guest.page.locator('#email').fill('fixture@example.invalid');
  await guest.page.locator('#password').fill('fixture-password');
  await guest.page.locator('#loginBtn').click();
  assert.match(await (await visible(guest.page,'#loginPasswordError')).innerText(),/Parolă greșită/);
  await guest.page.locator('#forgotPasswordBtn').click();
  assert.match(await (await visible(guest.page,'#accountHelpOverlay')).innerText(),/Verifică Gmail-ul/);
  await guest.page.getByRole('button',{name:'Am înțeles'}).click();
  await guest.page.locator('#authSignupTab').click();
  await guest.page.locator('#email').fill('fixture@example.invalid');
  await guest.page.locator('#password').fill('fixture-password');
  await guest.page.locator('#signupBtn').click();
  assert.match(await (await visible(guest.page,'#emailConfirmationOverlay')).innerText(),/SPAM DIN GMAIL/);
  await guest.context.close();

  for (const minute of [39,40,41]) {
    const client = await isolatedPage(browser,'client',390,minute);
    const {page} = client;
    await page.goto('https://shopinternat.test/');
    await page.locator('#menuButton').click();
    await page.locator('#menuDirector').click();
    assert.equal(client.dialogs.at(-1).text,'Acces interzis: acest cont nu este director.');
    assert.equal(await page.locator('#adminPanel').isVisible(),false);
    await page.locator('#phone').fill('123');
    await page.locator('#saveProfile').click();
    assert.match(await page.locator('#profileMessage').innerText(),/exact 9 cifre/);
    await page.locator('#phone').fill('070000000');
    await page.locator('#products article').first().getByRole('button').click();
    if (minute===39) await page.locator('input[name=shopPaymentMethod][value=cash]').check();
    await page.locator('#checkoutBtn').click();
    const notice = await visible(page,'#checkout-notice-dialog');
    assert.match(await notice.innerText(),minute===39 ? /Cererea #42 a fost trimisă/ : /Comenzile se închid la 20:40/);
    await page.keyboard.press('Escape');
    assert.equal(await notice.count(),0);
    const order = await page.evaluate(()=>window.fixtureCalls.find(x=>x.name==='shop_rewards_checkout'));
    assert.equal(order.args.p_method,minute===39?'cash':'mia');
    assert.deepEqual(client.requests.filter(x=>x.path==='/api/notify').map(x=>JSON.parse(x.body)),minute===39?[{order_id:42}]:[]);
    await page.locator('#headerSubscriptionBtn').click();
    const dailyAlert = page.waitForEvent('dialog',{predicate:dialog=>dialog.type()==='alert'});
    await page.getByRole('button',{name:'Alege 1 zi'}).click();
    assert.match((await dailyAlert).message(),minute===39 ? /Cerere trimisă/ : /20:40/);
    assert.equal(client.requests.some(x=>x.path==='/api/notify-subscription'),minute===39);
    await page.getByRole('button',{name:'Alege 3 zile'}).click();
    const flex = page.getByRole('button',{name:'Trimite cererea Flex — 50 MDL'});
    assert.equal(await flex.isDisabled(),true);
    const dates = page.locator('#subscriptionQuickInfo button').filter({hasText:/^\d+$/});
    const enabled = dates.and(page.locator(':enabled'));
    for (let index=0;index<3;index++) await enabled.nth(index).click();
    assert.equal(await flex.isEnabled(),true);
    const flexAlert = page.waitForEvent('dialog',{predicate:dialog=>dialog.type()==='alert'});
    await flex.click();
    const request = await page.evaluate(()=>window.fixtureCalls.find(x=>x.name==='request_shop_flex_dates'));
    assert.equal(new Set(request.args.p_dates).size,3);
    assert.match((await flexAlert).message(),minute===39 ? /Cerere Flex trimisă/ : /20:40/);
    assert.deepEqual(client.errors,[]);
    await client.context.close();
  }

  for (const minute of [39,40,41]) {
    const {page,context,errors} = await isolatedPage(browser,'client',390,minute,true);
    await page.goto('https://shopinternat.test/');
    const edit = page.getByRole('button',{name:/Editează comanda/});
    if (minute===39) {
      await edit.click();
      const save = page.getByRole('button',{name:'Salvează modificările'});
      await save.waitFor();
      const input = page.getByText('Pelmeni, 450 g — 14.50 MDL',{exact:true}).locator('..').locator('input');
      await input.fill('3');
      const done = page.waitForEvent('dialog',{predicate:d=>d.type()==='alert'});
      await save.click();
      assert.match((await done).message(),/Comanda a fost actualizată/);
      const request = await page.evaluate(()=>window.fixtureCalls.find(x=>x.name==='edit_my_shop_order'));
      assert.equal(request.args.p_items[0].quantity,3);
    } else {
      const closed = page.waitForEvent('dialog',{predicate:d=>d.type()==='alert'});
      await edit.click();
      assert.equal((await closed).message(),'Editarea se închide la 20:40.');
    }
    const cancel = page.getByRole('button',{name:/Anulează comanda/});
    assert.match(await cancel.innerText(),/20:30/);
    if (minute===39) {
      await cancel.click();
      await cancel.waitFor({state:'hidden'});
      await page.locator('#menuButton').click();
      await page.locator('#menuHistory').click();
      await page.getByText(/Comanda #39/).waitFor();
      await page.getByRole('button',{name:/Comandă din nou/}).click();
      await page.locator('#cartItems').getByText(/Pelmeni/).waitFor();
    } else {
      const closed = page.waitForEvent('dialog',{predicate:d=>d.type()==='alert'});
      await cancel.click();
      assert.match((await closed).message(),/până la 20:40/);
    }
    assert.deepEqual(errors,[]);
    await context.close();
  }

  for (const width of [390,768,1280]) {
    const {page,context,errors,requests} = await isolatedPage(browser,'director',width,39,true);
    await page.goto('https://shopinternat.test/');
    await page.locator('#menuButton').click();
    await page.locator('#menuDirector').click();
    await visible(page,'#adminPanel');
    await page.locator('#productsTab').click();
    await visible(page,'.admin-product:first-child');
    await capture(page,'director',width);
    await page.locator('#adminProductSearch').fill('Biscuiți');
    assert.equal(await page.locator('.admin-product').count(),1);
    await page.locator('#daysTab').click();
    assert.equal(await page.locator('#daysList input').count(),7);
    await page.locator('#ordersTab').click();
    const decision = page.waitForResponse(response=>response.url().endsWith('/api/notify-decision'));
    await page.getByRole('button',{name:/Confirmă plata și acceptă/}).click();
    await decision;
    assert.deepEqual(requests.filter(x=>x.path==='/api/notify-decision').map(x=>JSON.parse(x.body)),[{type:'order',id:41}]);
    await page.getByRole('button',{name:/Utilizatori înregistrați/}).click();
    await page.getByRole('searchbox',{name:'Caută utilizatori'}).fill('fictiv');
    await page.getByText('Cont fictiv',{exact:true}).waitFor();
    assert.deepEqual(errors,[]);
    await page.goto('https://shopinternat.test/admin.html');
    await visible(page,'#adminBox');
    assert.equal(await page.locator('#products .product').count(),7);
    // The shared cart extension references a shop-only global on this standalone route.
    assert.deepEqual(errors.splice(0),['cart is not defined']);
    await page.goto('https://shopinternat.test/rewards-preview.html');
    await page.locator('#testLoyal').click();
    assert.match(await page.locator('#progress').innerText(),/5/);
    assert.deepEqual(errors,[]);
    await context.close();
  }
  console.log(JSON.stringify({phase,layout,passed:true},null,2));
  if(phase==='after') assert.ok(layout.every(x=>[x.auth,x.catalog,x.cart].every(n=>n<=1)),JSON.stringify(layout));
}

(async () => {
  await fs.mkdir(output,{recursive:true});
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_BIN || undefined});
  try { await run(browser); }
  finally { await browser.close(); }
})().catch(error=>{ console.error(error); process.exitCode=1; });
