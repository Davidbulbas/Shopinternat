
const SUPABASE_URL = "https://ermnvncxjsuliynlzehz.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_iSGlS4yJv34evS8Qn3p4TQ_0mSKA2ol";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);


window.addEventListener('load',()=>{
if(!document.getElementById('shopSection'))return;
const css=document.createElement('style');css.textContent=`
.client-progress{display:flex;position:relative;justify-content:space-between;margin:17px 0;padding:12px 0}.client-progress:before{content:'';position:absolute;left:10%;right:10%;top:25px;height:5px;background:#e3ebe7}.client-progress-fill{position:absolute;left:10%;top:25px;height:5px;background:#1ba678}.client-progress-step{position:relative;z-index:1;flex:1;text-align:center;font-size:10px;color:#899690;display:flex;align-items:center;flex-direction:column;gap:8px}.client-progress-dot{display:grid;place-items:center;width:28px;height:28px;border:3px solid white;border-radius:50%;background:#e3ebe7;box-shadow:0 0 0 1px #bccbc4;color:white}.client-progress-step.passed .client-progress-dot{background:#1ba678}.client-progress-step.active{font-weight:800;color:#147a59}.client-progress-step.active .client-progress-dot{box-shadow:0 0 0 4px #b9efdb}.client-progress-step.cancelled.active .client-progress-dot{background:#d8455c}
.order-mini-img{width:46px;height:46px;min-width:46px;object-fit:contain;border-radius:9px;background:white;border:1px solid #e2e9e5;vertical-align:middle;margin-right:8px}.order-mini-row{display:flex;align-items:center;gap:5px;margin:7px 0}.order-mini-row .order-mini-img{margin-right:4px}#adminOrders select{display:block!important;appearance:auto!important;padding:11px;border:1px solid #bcd9cc;border-radius:12px;background:#f7fcfa;color:#145c45}
.shop-extra-overlay{position:fixed;inset:0;background:#0009;z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px}.shop-extra-panel{background:white;color:#1b3028;border-radius:18px;padding:22px;width:min(480px,100%);max-height:88vh;overflow:auto;box-shadow:0 16px 55px #0004}.shop-extra-panel h2{margin:0 0 15px}.shop-extra-panel p{line-height:1.55}.shop-extra-panel input,.shop-extra-panel textarea{width:100%;border:1px solid #d1ddd6;border-radius:10px;padding:12px;margin:6px 0 13px;font:inherit}.shop-extra-panel button{padding:11px 14px;background:#176b49;color:white;border:0;border-radius:10px;cursor:pointer}.shop-extra-close{float:right}.shop-extra-menu{display:flex;gap:8px;flex-direction:column;padding:8px}.shop-extra-menu button{background:#eef7f1;color:#176b49;border:0;border-radius:9px;padding:11px;text-align:left;font:inherit;cursor:pointer}.shop-extra-link{display:block;width:100%;padding:11px;border-radius:9px;border:0;background:#e7f4eb;color:#176b49;text-align:left;font:inherit;cursor:pointer;margin:5px 0}
`;document.head.append(css);
const states=['new','preparing','delivering','delivered','cancelled'],names=['Nouă','În pregătire','În livrare','Livrată','Anulată'];
function progress(status){const index=states.indexOf(status),wrap=document.createElement('div');wrap.className='client-progress';const fill=document.createElement('div');fill.className='client-progress-fill';fill.style.width=status==='cancelled'?'0%':Math.max(0,index)*20+'%';wrap.append(fill);states.forEach((state,i)=>{const step=document.createElement('div');step.className='client-progress-step'+(status!=='cancelled'&&i<=index?' passed':'')+(i===index?' active':'')+(state==='cancelled'?' cancelled':'');const dot=document.createElement('span');dot.className='client-progress-dot';dot.textContent=i===index?'✓':'';const name=document.createElement('span');name.textContent=names[i];step.append(dot,name);wrap.append(step)});return wrap}
const images=new Map();async function loadImages(){const {data}=await supabaseClient.from('products').select('id,name,image_url');images.clear();for(const p of data||[]){const src=window.shopProductImageUrl?.(p);if(src)images.set(p.name.trim().toLowerCase(),src)}scanImages()}
function img(src){const el=document.createElement('img');el.className='order-mini-img';el.src=src;el.alt='';el.loading='lazy';el.onerror=()=>el.remove();return el}
function imageFor(name){const key=(name||'').trim().toLowerCase();return images.get(key)||window.shopProductImageUrl?.(products.find(p=>p.name?.trim().toLowerCase()===key))||null}
function addPhotos(card,items){if(!card||!items?.length)return;const candidates=[...card.querySelectorAll('li,p,div,span')].filter(n=>!n.closest('.client-progress')&&!n.querySelector('.order-mini-img')&&(!n.children.length||n.tagName==='LI'));for(const item of items){const name=item.product_name?.trim(),src=imageFor(name);if(!name||!src)continue;const target=candidates.find(n=>!n.dataset.photoAdded&&(n.textContent||'').trim().toLowerCase().startsWith(name.toLowerCase()));if(target){target.dataset.photoAdded='1';target.classList.add('order-mini-row');target.prepend(img(src))}else{const line=document.createElement('div');line.className='order-mini-row';line.append(img(src),document.createTextNode(name+' × '+item.quantity));card.append(line)}}}
function scanImages(){for(const id of ['tracking','historyList','adminOrders']){const root=document.getElementById(id);if(!root)continue;for(const node of root.querySelectorAll('li,p,div,span')){if(node.closest('.client-progress')||node.querySelector('.order-mini-img')||node.dataset.photoAdded||node.children.length&&node.tagName!=='LI')continue;const value=(node.textContent||'').trim().toLowerCase();if(value.length>180)continue;for(const [name,src] of images){if(value===name||value.startsWith(name+' ')||value.startsWith(name+'×')){node.dataset.photoAdded='1';node.classList.add('order-mini-row');node.prepend(img(src));break}}}}}
function clientCard(o,historical){const card=orderCard(o,historical);if(!card)return card;card.prepend(progress(o.status));addPhotos(card,o.order_items||[]);return card}
window.tracking=async function(){const {data:{user}}=await supabaseClient.auth.getUser();if(!user){show('trackingSection',false);return}const {data,error}=await supabaseClient.from('orders').select('id,total,status,created_at,order_items(product_name,quantity,unit_price)').eq('user_id',user.id).in('status',['new','preparing','delivering']).order('created_at',{ascending:false}).limit(30);const root=document.getElementById('tracking');root.replaceChildren();if(error){root.textContent=error.message;show('trackingSection',true);return}show('trackingSection',!!data?.length);for(const o of data||[]){const card=clientCard(o,false);for(const b of card.querySelectorAll('button'))if(b.textContent.includes('Anulează')){const time=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Chisinau',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date()).split(':').map(Number);if(time[0]>20||time[0]===20&&time[1]>=30){b.title='Anularea este permisă până la 20:30';b.textContent='❌ Anulează comanda (până la 20:30)'}b.onclick=async()=>{if(!await ShopUI.confirm('Anulezi comanda #'+o.id+'?'))return;b.disabled=true;const {error}=await supabaseClient.rpc('cancel_my_shop_order',{p_order_id:o.id});if(error)await ShopUI.alert(error.message);await window.tracking()}}root.append(card)}scanImages()};
window.loadOrderHistory=async function(){const {data:{user}}=await supabaseClient.auth.getUser();if(!user)return;const root=document.getElementById('historyList');root.textContent='Se încarcă...';const {data,error}=await supabaseClient.from('orders').select('id,total,status,created_at,order_items(product_name,quantity,unit_price)').eq('user_id',user.id).in('status',['cancelled','delivered']).order('created_at',{ascending:false}).limit(100);root.replaceChildren();if(error){root.textContent=error.message;return}if(!data?.length)root.textContent='Nu există comenzi în istoric.';for(const o of data||[])root.append(clientCard(o,true));scanImages()};
let adminBusy=false;async function fixAdmin(){if(adminBusy)return;adminBusy=true;try{const root=document.getElementById('adminOrders');if(!root)return;const cards=[...root.querySelectorAll('.order')],ids=[];for(const c of cards){c.querySelectorAll('.order-timeline,.cancelled-note').forEach(n=>n.remove());const s=c.querySelector('select');if(!s)continue;s.style.display='block';if(s.value!=='cancelled'){s.disabled=false;continue}const m=c.textContent.match(/#\s*(\d+)/);if(m)ids.push(m[1]);s.disabled=true}if(ids.length){const {data}=await supabaseClient.from('orders').select('id,cancelled_by').in('id',ids);const actors=new Map((data||[]).map(o=>[String(o.id),o.cancelled_by]));for(const c of cards){const s=c.querySelector('select');if(!s||s.value!=='cancelled')continue;const m=c.textContent.match(/#\s*(\d+)/);if(m&&actors.get(m[1])==='director'){s.disabled=false;const h=document.createElement('strong');h.className='cancelled-note';h.textContent='↻ Poți reactiva alegând «Nouă»';h.style.color='#168365';c.append(h)}}}scanImages()}finally{adminBusy=false}}
const originalAdmin=window.adminOrders;if(typeof originalAdmin==='function')window.adminOrders=async function(){await originalAdmin();await fixAdmin()};
let pending=false;const observer=new MutationObserver(()=>{if(pending)return;pending=true;queueMicrotask(()=>{pending=false;scanImages()})});for(const id of ['products','tracking','historyList','adminOrders','shopSection']){const el=document.getElementById(id);if(el)observer.observe(el,{childList:true,subtree:true})}loadImages();
document.getElementById('refreshTracking').onclick=window.tracking;document.getElementById('refreshHistory').onclick=window.loadOrderHistory;document.getElementById('refreshOrders').onclick=window.adminOrders;window.tracking();
function openPanel(title,build){const overlay=ShopUI.element('dialog');const panel=document.createElement('div');panel.className='shop-extra-panel';const x=document.createElement('button');x.className='shop-extra-close';x.textContent='✕';x.setAttribute('aria-label','Închide');x.onclick=()=>ShopUI.closeDialog(overlay);const heading=document.createElement('h2');heading.textContent=title;panel.append(x,heading);build(panel,overlay);ShopUI.openDialog(overlay,panel,{backdrop:true})}
function howItWorks(){openPanel('Cum funcționează aplicația',(p)=>{const items=[['💳 Abonamente — 30 sau 100 MDL','Alege abonamentul zilnic de 30 MDL, valabil până la 23:59 în ziua activării, sau abonamentul săptămânal de 100 MDL, valabil 7 zile. Achită prin MIA și așteaptă aprobarea directorului. Produsele se achită separat.'],['🛒 O comandă pe zi','Poți plasa maximum o comandă pe zi. Dacă îți anulezi singur comanda înainte de termen, poți încerca să plasezi alta. Dacă directorul o anulează, nu mai poți comanda în aceeași zi decât dacă directorul reactivează comanda.'],['📅 Zilele de comandă','Comenzile se fac luni, marți, joi și vineri, în zilele în care magazinul este disponibil.'],['🕗 Ora-limită și livrarea','Plasează sau anulează comanda până la ora 20:00 (ora Moldovei), cât timp comanda este nouă sau în pregătire. Livrarea este estimată în jurul orei 21:00–21:30.'],['📦 Cum primești produsele','Alegi produsele, trimiți comanda, iar directorul cumpără și organizează livrarea. Urmărești starea comenzii în aplicație: Nouă → În pregătire → În livrare → Livrată.']];for(const [title,body] of items){const h=document.createElement('h3');h.textContent=title;const d=document.createElement('p');d.textContent=body;p.append(h,d)}})}
function suggest(){openPanel('Propune un produs',(p,overlay)=>{const info=document.createElement('p');info.textContent='Ce produs ai vrea să adăugăm în magazin? Trimite propunerea, iar directorul o va vedea.';const form=document.createElement('form');const name=document.createElement('input');name.placeholder='Numele produsului';name.required=true;name.maxLength=120;name.minLength=2;const details=document.createElement('textarea');details.placeholder='Detalii opționale: marcă, aromă, gramaj…';details.maxLength=500;details.rows=3;const submit=document.createElement('button');submit.type='submit';submit.textContent='Trimite propunerea';const message=document.createElement('p');form.append(name,details,submit,message);form.onsubmit=async e=>{e.preventDefault();submit.disabled=true;const {data:{user}}=await supabaseClient.auth.getUser();if(!user){message.textContent='Conectează-te pentru a trimite o propunere.';submit.disabled=false;return}const {error}=await supabaseClient.from('product_suggestions').insert({user_id:user.id,product_name:name.value.trim(),details:details.value.trim()});message.textContent=error?'Eroare: '+error.message:'Mulțumim! Propunerea a fost trimisă directorului.';if(!error){name.value='';details.value=''}submit.disabled=false};p.append(info,form)})}
async function viewSuggestions(){openPanel('Propunerile de produse',async(p)=>{const loading=document.createElement('p');loading.textContent='Se încarcă…';loading.className='shop-loading';loading.setAttribute('role','status');p.append(loading);const {data,error}=await supabaseClient.from('product_suggestions').select('product_name,details,created_at').order('created_at',{ascending:false}).limit(100);loading.remove();if(error){p.append(document.createTextNode(error.message));return}if(!data?.length){p.append(document.createTextNode('Nu există propuneri încă.'));return}for(const item of data){const box=document.createElement('div');box.style.cssText='border-bottom:1px solid #ddd;padding:10px 0';const h=document.createElement('strong');h.textContent=item.product_name;const d=document.createElement('p');d.textContent=item.details||'Fără detalii';const date=document.createElement('small');date.textContent=new Date(item.created_at).toLocaleString('ro-RO');box.append(h,d,date);p.append(box)}})}
function addLinks(target){if(!target||document.querySelector('[data-shop-extra]'))return;const group=document.createElement('div');group.dataset.shopExtra='1';group.className='shop-extra-menu';for(const [label,fn] of [['📖 Cum funcționează aplicația',howItWorks],['💡 Propune un produs',suggest]]){const btn=document.createElement('button');btn.type='button';btn.textContent=label;btn.onclick=fn;group.append(btn)}target.append(group)}
addLinks(document.getElementById('drawer'));
const adminRoot=document.getElementById('adminOrders');if(adminRoot){const btn=document.createElement('button');btn.type='button';btn.textContent='💡 Propuneri de produse';btn.style.margin='12px 0';btn.onclick=viewSuggestions;adminRoot.parentElement?.insertBefore(btn,adminRoot)}
});


window.addEventListener('load',()=>{
 if(!document.getElementById('shopSection'))return;
 const css=document.createElement('style');css.textContent='.subscription-overlay{position:fixed;inset:0;z-index:1100;background:#0009;display:flex;align-items:center;justify-content:center;padding:16px}.subscription-dialog{background:white;color:#173b2a;border-radius:18px;width:min(520px,100%);max-height:88vh;overflow:auto;padding:22px;box-shadow:0 12px 35px #0003}.subscription-dialog button{border:0;border-radius:10px;padding:11px 14px;background:#176b49;color:white;cursor:pointer;margin:4px}.subscription-dialog button:disabled{opacity:.5}.subscription-dialog .subscription-close{float:right;background:#eee;color:#222}.subscription-entry{padding:12px 0;border-bottom:1px solid #ddd}.subscription-action{display:block;width:100%;padding:12px;margin:7px 0;border:0;border-radius:10px;background:#e8f5ec;color:#176b49;text-align:left;font:inherit;cursor:pointer}.subscription-dialog small{color:#63776c}';document.head.append(css);
 function dialog(title){const overlay=ShopUI.element('dialog','subscription-admin-window');const panel=document.createElement('div');panel.className='subscription-dialog';const x=document.createElement('button');x.className='subscription-close';x.textContent='✕';x.setAttribute('aria-label','Închide');x.onclick=()=>ShopUI.closeDialog(overlay);const h=document.createElement('h2');h.textContent=title;panel.append(x,h);ShopUI.openDialog(overlay,panel,{backdrop:true});return panel}
 function line(p,content){const el=document.createElement('p');el.textContent=content;p.append(el);return el}
 function btn(p,title,fn){const b=document.createElement('button');b.textContent=title;b.onclick=fn;p.append(b);return b}
 const date=t=>t?new Date(t).toLocaleString('ro-RO',{timeZone:'Europe/Chisinau'}):'';
 async function mySubscription(){
  const {dialog:windowDialog, information, plans}=SubscriptionUI.open({menu:true,clipboardPhone:"+37360965556"});
  const {data:{user}}=await supabaseClient.auth.getUser();
  if(!user){
   information.removeAttribute("aria-busy");
   information.textContent="Conectează-te pentru a vedea abonamentul.";
   return;
  }
  const {data,error}=await supabaseClient.from("shop_subscriptions")
   .select("id,status,amount,requested_at,starts_at,expires_at,flex_dates")
   .eq("user_id",user.id).order("requested_at",{ascending:false}).limit(20);
  if(error){
   information.removeAttribute("aria-busy");
   information.replaceChildren();
   ShopUI.message(information,error.message,"error");
   return;
  }
  const list=data||[];
  const active=list.find(s=>s.status==="approved"&&new Date(s.expires_at)>new Date());
  const pending=list.find(s=>s.status==="pending");
  SubscriptionUI.status(information,list,active,pending,false);

  if(!active&&!pending){
   const selection=ShopUI.element("section","subscription-card");
   const choice=ShopUI.element("select","field");
   choice.id="subscriptionPlan";
   choice.innerHTML='<option value="30">Zilnic — 30 MDL (până la 23:59 în ziua activării)</option><option value="100">Săptămânal — 100 MDL (7 zile)</option>';
   const label=ShopUI.element("label","","Alege abonamentul");
   label.htmlFor=choice.id;
   selection.append(label,choice);
   const submit=ShopUI.element("button","shop-primary","Am achitat — trimite cererea");
   submit.onclick=async()=>{
    if(!await ShopUI.confirm("Confirmi că ai transferat "+choice.value+" MDL prin MIA?"))return;
    const {error}=await ShopUI.busy(submit,()=>supabaseClient.rpc("request_shop_subscription",{p_amount:Number(choice.value)}));
    if(error){ShopUI.alert(error.message);return}
    try{
     const {data:{session}}=await supabaseClient.auth.getSession();
     if(session?.access_token)await fetch("/api/notify-subscription",{method:"POST",headers:{"content-type":"application/json",authorization:"Bearer "+session.access_token},body:"{}"});
    }catch(error){console.warn("Notificarea abonamentului nu a putut fi trimisă",error)}
    await ShopUI.alert("Cererea a fost trimisă directorului.");
    if(windowDialog.open) {
     ShopUI.closeDialog(windowDialog);
     mySubscription();
    }
   };
   selection.append(submit);
   plans.append(selection);
  }

  if(list.length){
   const history=ShopUI.element("section","subscription-card");
   history.append(ShopUI.element("h3","","Istoricul abonamentelor"));
   for(const entry of list){
    const state=entry.status==="approved"?"Aprobat":entry.status==="pending"?"În așteptare":"Respins";
    history.append(ShopUI.element("div","subscription-entry",
     state+" · "+entry.amount+" MDL · "+date(entry.requested_at)+(entry.expires_at?" · expiră "+date(entry.expires_at):"")));
   }
   plans.append(history);
  }
 }
 window.openSubscriptionFromMenu=mySubscription;
 async function adminSubscriptions(){const p=dialog('💳 Cereri de abonament');const {data:{user}}=await supabaseClient.auth.getUser();if(!user)return;const {data:profile}=await supabaseClient.from('profiles').select('is_admin').eq('id',user.id).single();if(!profile?.is_admin){line(p,'Acces doar pentru director.');return}const {data,error}=await supabaseClient.from('shop_subscriptions').select('id,user_id,status,amount,requested_at,expires_at,flex_dates,flex_days,flex_week_start').order('requested_at',{ascending:false}).limit(100);if(error){line(p,error.message);return}const ids=[...new Set((data||[]).map(s=>s.user_id))];const {data:profiles}=ids.length?await supabaseClient.from('profiles').select('id,full_name,room_number').in('id',ids):{data:[]};const people=new Map((profiles||[]).map(x=>[x.id,x]));const pending=(data||[]).filter(x=>x.status==='pending');if(!pending.length)line(p,'Nu sunt cereri noi.');for(const s of pending){const person=people.get(s.user_id);const row=document.createElement('div');row.className='subscription-entry';const h=document.createElement('strong');h.textContent=(person?.full_name||'Utilizator')+(person?.room_number?' · camera '+person.room_number:'');row.append(h);line(row,s.amount+' MDL · MIA · cerere '+date(s.requested_at));if(s.flex_dates?.length){line(row,'📅 Flex 3 zile: '+s.flex_dates.map(d=>d.split('-').reverse().join('.')).join(', '));}else if(s.flex_days?.length&&s.flex_week_start){line(row,'📅 Flex 3 zile (abonament anterior): '+s.flex_days.map(d=>['Lu','Ma','Mi','Jo','Vi','Sâ','Du'][d-1]).join(', ')+' · săptămâna '+s.flex_week_start);}line(row,'Verifică transferul în maibank înainte de aprobare.');const planLabel=(s.flex_dates?.length||s.flex_days?.length||Number(s.amount)===50)?'Flex 3 zile':Number(s.amount)===30?'azi':'7 zile';const approve=btn(row,'✓ Confirmă plata și activează '+planLabel,()=>review(true));const reject=btn(row,'Respinge',()=>review(false));async function review(ok){if(!await ShopUI.confirm(ok?'Ai verificat în maibank că ai primit '+s.amount+' MDL de la această persoană?':'Respingi cererea?'))return;approve.disabled=reject.disabled=true;const {error}=await supabaseClient.rpc('review_shop_subscription',{p_id:s.id,p_approve:ok});if(error){ShopUI.alert(error.message);approve.disabled=reject.disabled=false;return}try{const {data:{session}}=await supabaseClient.auth.getSession();if(session?.access_token)await fetch('/api/notify-decision',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+session.access_token},body:JSON.stringify({type:'subscription',id:s.id})})}catch(e){console.warn('Email abonament indisponibil',e)}ShopUI.closeDialog(p.closest('dialog'));adminSubscriptions()}p.append(row)}const history=(data||[]).filter(x=>x.status!=='pending').slice(0,25);if(history.length){const h=document.createElement('h3');h.textContent='Cereri procesate';p.append(h);for(const s of history){const row=document.createElement('div');row.className='subscription-entry';row.textContent=(people.get(s.user_id)?.full_name||'Utilizator')+' · '+(s.status==='approved'?'Aprobat':'Respins')+(s.expires_at?' · până la '+date(s.expires_at):'');p.append(row)}}}
 async function adminRegisteredUsers(){const p=dialog('👥 Utilizatori înregistrați');const {data:{user}}=await supabaseClient.auth.getUser();if(!user){line(p,'Autentificare necesară.');return}const {data:profile}=await supabaseClient.from('profiles').select('is_admin').eq('id',user.id).single();if(!profile?.is_admin){line(p,'Acces permis doar directorului.');return}
 line(p,'Lista conturilor înregistrate în ShopInternat. Parolele Google nu sunt accesibile.');
 const search=document.createElement('input');search.type='search';search.placeholder='Caută nume, Gmail sau cameră';search.setAttribute('aria-label','Caută utilizatori');search.style.cssText='width:100%;padding:12px;margin:12px 0;border:1px solid #bbb;border-radius:10px;box-sizing:border-box';p.append(search);
 const count=document.createElement('p');p.append(count);const results=document.createElement('div');p.append(results);
 const {data,error}=await supabaseClient.rpc('shop_admin_registered_users');if(error){line(results,'Nu am putut încărca utilizatorii: '+error.message);return}
 const people=data||[];function render(){results.replaceChildren();const q=search.value.trim().toLocaleLowerCase('ro');const filtered=people.filter(x=>[x.full_name,x.email,x.room_number].some(v=>String(v||'').toLocaleLowerCase('ro').includes(q)));count.textContent=filtered.length+' utilizatori din '+people.length;for(const u of filtered){const card=document.createElement('div');card.className='subscription-entry';const name=document.createElement('strong');name.textContent=u.full_name||'Utilizator fără nume';card.append(name);line(card,'📧 '+(u.email||'Email indisponibil'));line(card,'🚪 Camera '+(u.room_number||'nespecificată'));const status=u.subscription_status==='approved'?'Activ':u.subscription_status==='pending'?'În așteptare':u.subscription_status==='expired'?'Expirat':u.subscription_status==='rejected'?'Respins':'Fără abonament';line(card,'💳 '+u.subscription_plan+' · '+status);if(u.subscription_expires_at)line(card,'⏳ Expiră: '+date(u.subscription_expires_at));else line(card,'⏳ Expirare: '+(u.subscription_status==='pending'?'după aprobare':'nu există abonament activ'));if(u.flex_dates?.length)line(card,'📅 Zile Flex: '+u.flex_dates.map(d=>d.split('-').reverse().join('.')).join(', '));line(card,'Înregistrat: '+(u.created_at?date(u.created_at):'dată indisponibilă'));results.append(card)}if(!filtered.length)line(results,'Nu am găsit utilizatori pentru această căutare.')}search.addEventListener('input',render);render()}
 function install(){const existing=document.querySelector('[data-shop-extra]');if(existing&&!existing.querySelector('[data-subscription-menu]')){const b=document.createElement('button');b.type='button';b.dataset.subscriptionMenu='1';b.textContent='💳 Abonamentul meu';b.onclick=mySubscription;existing.append(b)}const root=document.getElementById('adminOrders');if(root&&root.parentElement&&!document.getElementById('subscription-admin-btn')){const b=document.createElement('button');b.id='subscription-admin-btn';b.textContent='💳 Abonamente · aprobări';b.style.margin='12px';b.onclick=adminSubscriptions;root.parentElement.insertBefore(b,root)}if(root&&root.parentElement&&!document.getElementById('registered-users-admin-btn')){const b=document.createElement('button');b.id='registered-users-admin-btn';b.textContent='👥 Utilizatori înregistrați';b.style.margin='12px';b.onclick=adminRegisteredUsers;root.parentElement.insertBefore(b,root)}}
 install();const observer=new MutationObserver(install);observer.observe(document.body,{childList:true,subtree:true});
});

/* Mesajele de la finalizarea comenzii sunt afișate și într-un dialog accesibil.
   Păstrăm mesajul original și logica existentă de checkout. */
window.addEventListener('load', () => {
  const source = document.getElementById('checkoutMessage');
  if (!source) return;
  let lastMessage = '';
  const subscriptionError = text => /abonament/i.test(text) && /(nu este activ|inactiv|achit|aproba|expirat|subscription)/i.test(text);
  function showCheckoutNotice(text) {
    closeCartPopup(false);
    const focusField = source.dataset.focusField;
    const returnFocus = focusField ? document.getElementById(focusField) : document.activeElement;
    delete source.dataset.focusField;
    ShopUI.replaceDialog('checkout-notice-dialog');
    const overlay = ShopUI.element('dialog');
    overlay.id = 'checkout-notice-dialog';
    overlay.setAttribute('role','alertdialog');
    const panel = document.createElement('section');
    panel.className = 'shop-extra-panel';
    const title = document.createElement('h2');
    title.className = 'shop-notice-title';
    title.textContent = subscriptionError(text) ? 'Abonament necesar' : /nu a fost trimisă|invalidă|invalid|eroare|indisponibil|respins/i.test(text) ? 'Comanda nu a fost trimisă' : /închis|20:40|ora 20/i.test(text) ? 'Programul comenzilor' : /Cererea #|a fost înregistrată/i.test(text) ? 'Cerere înregistrată' : 'Informație despre comandă';
    const type = /^Cererea #/.test(text) && !/dar notificarea/i.test(text) ? 'success' :
      /dar notificarea|abonament|închis|20:40/i.test(text) ? 'warning' :
      /nu a fost|corectează|salvează|invalid|eroare/i.test(text) ? 'error' : 'info';
    panel.dataset.tone = type;
    title.prepend(ShopUI.icon(type));
    const description = document.createElement('p');
    description.id = 'checkout-notice-description';
    overlay.setAttribute('aria-describedby', description.id);
    description.textContent = subscriptionError(text) ? 'Nu poți trimite comanda deoarece nu ai un abonament activ. Pentru a putea comanda, intră în secțiunea „Abonamentul meu” și activează un abonament.' : text;
    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;margin-top:20px';
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Am înțeles';
    const dismiss = () => {
      ShopUI.closeDialog(overlay);
      close.removeEventListener('click', dismiss);
      returnFocus?.focus({preventScroll:true});
    };
    close.addEventListener('click', dismiss);
    actions.append(close);
    if (subscriptionError(text)) {
      const subscription = document.createElement('button');
      subscription.type = 'button';
      subscription.textContent = 'Vezi abonamentul';
      subscription.onclick = () => {
        dismiss();
        window.openSubscriptionFromMenu?.();
      };
      actions.prepend(subscription);
    }
    panel.append(title,description,actions);
    ShopUI.openDialog(overlay,panel,{backdrop:true,dismiss});
    close.focus();
  }
  // A new checkout attempt must show the notice again, even when the error text is identical.
  document.getElementById('checkoutBtn')?.addEventListener('click', () => { lastMessage = ''; }, true);
  new MutationObserver(() => {
    const text = (source.textContent || '').trim();
    if (!text) { lastMessage = ''; return; }
    if (text === lastMessage) return;
    lastMessage = text;
    showCheckoutNotice(text);
  }).observe(source, {childList:true,characterData:true,subtree:true});
});
