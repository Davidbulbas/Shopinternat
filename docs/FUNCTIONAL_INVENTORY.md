# Inventar funcțional ShopInternat

Referință `4ddb91d76cb802c5852f07a9de26c1ec5fe616bd`. GitHub `main`, metadatele deploymentului Production și conținutul public al paginii principale corespund. Frontend românesc, ore Europe/Chisinau, plăți MDL.

| Suprafață | Implementare și responsabilitate | Stare |
| --- | --- | --- |
| Intrare, înregistrare, recuperare, sesiune | `index.html` — `session`, `authView`, `loginBtn`, `signupBtn`, `openPasswordRecovery`, `accountPopup`, ascultătorul `PASSWORD_RECOVERY`, `menuLogout`. Supabase Auth rămâne sursa sesiunilor și livrării emailurilor Auth. | Sursă citită |
| Catalog, fotografii, filtre | `index.html` — `loadProducts`, `categories`, `renderProducts`, `shopProductImageUrl`, `visibleShopProduct`. Mapare prioritară după produs și imagini locale, apoi variantele existente de rezervă. 95 JPEG-uri, arhivă istorică cu 87 intrări și README media. | Sursă și inventar Git |
| Date livrare, program | `index.html` — `validatePhoneField`, `highlightPhoneError`, `saveProfile`, `schedule`, `loadDays`, `saveDays`. | Sursă și catalog Supabase |
| Buget, sugestii și asistență | `renderBudgetCombos`, `renderCartSuggestions`, `headerSuggestBtn`; în extensie `suggest`, `viewSuggestions`, `addLinks`. Acces la telefon, SMS și WhatsApp. | Sursă citită |
| Coș, discount, plată și comandă | `renderCart`, `refreshRewardQuote`, `checkoutBtn` trimit cantitățile și decizia reducerii către RPC, apoi apelul de notificare. `sync` din extensie sincronizează coșul flotant și recomandările sale și trimite checkoutul către butonul original. | Sursă și catalog Supabase |
| Urmărire și istoric | `orderCard`, `tracking`, `history`, `afterCutoff` (mutare în istoric la 21:30), `reorderShopItems`, `editShopOrder`; `supabase-config.js` înlocuiește `window.tracking/history` la load, folosește `clientCard`, fotografii, progres și acțiunea de anulare activă. | Sursă și catalog Supabase |
| Abonamente | Popup-ul principal `headerSubscriptionBtn`, `refresh`, planurile zilnic, săptămânal, Flex și calendarul. `mySubscription` din extensie oferă și ruta existentă din meniu. `adminSubscriptions` gestionează cereri și decizii. | Sursă și catalog Supabase |
| Recompense și invitații | Secțiunile fidele și de invitație, `loadLoyaltyProgress`, `loadReferralCode`, `acceptInviteCode`, copiere link și quote. `rewards-preview.html` este simulator autonom, cu conturi exemplu, selector, plăți și cod fictiv. | Sursă și teste Node pentru calcule |
| Director | `navigate/session` verifică `admins`. `adminOrders`, `fixAdmin`, `loadDirectorHistory`, `renderAdminProducts`, taburile, aprobarea plății, programul, sugestiile, abonamentele, utilizatorii și badge-urile. `adminRegisteredUsers` verifică `profiles.is_admin` și folosește RPC autorizat. | Sursă și catalog Supabase |
| Catalog administrativ separat | `admin.html` — `checkAdmin`, `refreshAuth`, autentificare, CRUD, stoc, căutare, confirmare ștergere, resetarea formularului. | Sursă citită |
| Observatori și inițializare | `supabase-config.js` — `bind/scanImages/sync` urmăresc mutațiile listelor și coșului, `addLinks` și `install` injectează meniuri și acțiuni o singură dată, `showCheckoutNotice` urmărește mesajul checkout. `index.html` urmărește starea director pentru badge-uri și reîmprospătează urmărirea/istoricul la 60 s. | Sursă citită |
| Automatizări și fișiere suport | workflow `shopinternat-checks.yml` execută testul Node pe PR și push pe ramurile configurate. `robots.txt`, `sitemap.xml` și fișierul Google rămân în arbore. Repo fără `vercel.json`, manifest npm sau Edge Functions. Configurația Vercel urmărită prin proiect. | Git și Vercel |
| SQL | Nouă fișiere de migrare în Git pentru plăți, recompense, evenimente, permisiuni, FK și email. Istoricul live are 28 intrări, inclusiv reguli survenite după migrarea locală. Schema rewards este referită de RPC-uri live. | Definiții active prin catalog, fără date de client |

Pentru plăți și program, vezi [regulile comerciale](BUSINESS_RULES.md). Pentru notificări, vezi [contractul de email](EMAIL_NOTIFICATIONS.md).

## Index de funcții, evenimente și acces la date

Verificare statică la commitul de referință. Liniile trimit la sursa originală.

### `index.html`
- <code>$</code>, <code>show</code>, <code>msg</code> — [index.html:167](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L167)
- <code>cash</code>, <code>fruit</code>, <code>localDate</code> — [index.html:169](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L169)
- <code>afterCutoff</code> — [index.html:170](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L170)
- <code>menu</code> — [index.html:171](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L171)
- <code>$("headerHowBtn").onclick</code> — [index.html:173](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L173)
- <code>$("headerSuggestBtn").onclick</code>, <code>async()=&gt;{const {error}=await supabaseClient.from("product_suggestions").insert({product_name:value,user_id:user.id});alert(error?"Propunerea nu a putut fi trimisă. Încea(async()=&gt;{const {error}=await supabaseClient.from("product_suggestions").insert({product_name:value,user_id:user.id});alert(error?"Propunerea nu a putut fi trimisă. Încea) → supabaseClient.from("product_suggestions")</code> — [index.html:174](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L174)
- <code>notifySubscriptionByEmail</code> — [index.html:175](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L175)
- <code>$("headerSubscriptionBtn").onclick</code> — [index.html:187](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L187)
- <code>close.onclick</code>, <code>copy.onclick</code>, <code>layer.onclick</code> — [index.html:192](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L192)
- <code>format</code> — [index.html:193](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L193)
- <code>refresh</code>, <code>refresh → supabaseClient.from("shop_subscriptions")</code>, <code>makePlanCard</code> — [index.html:194](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L194)
- <code>btn.onclick</code>, <code>btn.onclick → supabaseClient.rpc("request_shop_subscription")</code> — [index.html:197](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L197)
- <code>flexButton.onclick</code> — [index.html:201](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L201)
- <code>render</code>, <code>btn.onclick</code> — [index.html:208](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L208)
- <code>prev.onclick</code>, <code>next.onclick</code> — [index.html:209](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L209)
- <code>sendFlex.onclick</code>, <code>sendFlex.onclick → supabaseClient.rpc("request_shop_flex_dates")</code> — [index.html:210](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L210)
- <code>$("howItWorksBtn").onclick</code> — [index.html:216](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L216)
- <code>close.onclick</code>, <code>overlay.onclick</code> — [index.html:223](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L223)
- <code>update</code>, <code>addEventListener("scroll")</code> — [index.html:225](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L225)
- <code>$("menuButton").onclick</code>, <code>$("overlay").onclick</code>, <code>$("menuHelp").onclick</code> — [index.html:226](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L226)
- <code>navigate</code>, <code>$("menuShop").onclick</code>, <code>$("menuDirector").onclick</code>, <code>$("menuHistory").onclick</code>, <code>$("menuLoyalty").onclick</code>, <code>$("menuReferral").onclick</code>, <code>$("loyaltyBack").onclick</code>, <code>$("referralBack").onclick</code>, <code>$("shareShopLink").onclick</code>, <code>loadLoyaltyProgress</code>, <code>loadLoyaltyProgress → supabaseClient.from("orders")</code>, <code>$("backToShop").onclick</code>, <code>$("menuLogout").onclick</code> — [index.html:227](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L227)
- <code>schedule</code>, <code>schedule → supabaseClient.from("shop_schedule")</code> — [index.html:228](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L228)
- <code>visibleShopProduct</code> — [index.html:229](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L229)
- <code>categories</code>, <code>b.onclick</code> — [index.html:230](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L230)
- <code>shopProductImageUrl</code> — [index.html:231](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L231)
- <code>renderProducts</code>, <code>im.onerror</code>, <code>update</code>, <code>b.onclick</code> — [index.html:233](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L233)
- <code>document.getElementById("budgetToggle")?.addEventListener("click")</code> — [index.html:236](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L236)
- <code>renderBudgetCombos</code> — [index.html:237](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L237)
- <code>comboQty</code>, <code>comboPrice</code> — [index.html:241](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L241)
- <code>addVariety</code> — [index.html:271](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L271)
- <code>count</code> — [index.html:276](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L276)
- <code>score</code> — [index.html:295](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L295)
- <code>im.onerror</code> — [index.html:352](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L352)
- <code>btn.onclick</code> — [index.html:356](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L356)
- <code>renderCartSuggestions</code> — [index.html:360](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L360)
- <code>has</code> — [index.html:363](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L363)
- <code>btn.onclick</code> — [index.html:378](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L378)
- <code>reorderShopItems</code> — [index.html:382](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L382)
- <code>rewardItems</code> — [index.html:393](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L393)
- <code>refreshRewardQuote</code> — [index.html:394](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L394)
- <code>refreshRewardQuote → supabaseClient.rpc("shop_rewards_quote")</code> — [index.html:398](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L398)
- <code>$("rewardChoice").onchange</code> — [index.html:408](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L408)
- <code>$("acceptInviteCode").onclick</code>, <code>$("acceptInviteCode").onclick → supabaseClient.rpc("shop_rewards_accept_referral")</code> — [index.html:409](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L409)
- <code>loadReferralCode</code>, <code>loadReferralCode → supabaseClient.rpc("shop_rewards_my_code")</code> — [index.html:410](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L410)
- <code>renderCart</code>, <code>thumb.onerror</code>, <code>b.onclick</code> — [index.html:411](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L411)
- <code>loadProducts</code>, <code>loadProducts → supabaseClient.from("products")</code> — [index.html:412](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L412)
- <code>session</code>, <code>session → supabaseClient.from("profiles")</code>, <code>session → supabaseClient.from("admins")</code> — [index.html:413](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L413)
- <code>authView</code> — [index.html:414](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L414)
- <code>$("authLoginTab").onclick</code>, <code>$("authSignupTab").onclick</code> — [index.html:415](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L415)
- <code>clearLoginPasswordError</code>, <code>$("loginBtn").onclick</code> — [index.html:416](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L416)
- <code>accountPopup</code>, <code>btn.onclick</code> — [index.html:417](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L417)
- <code>$("forgotPasswordBtn").onclick</code> — [index.html:418](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L418)
- <code>openPasswordRecovery</code>, <code>submit.onclick</code> — [index.html:419](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L419)
- <code>supabaseClient.auth.onAuthStateChange(callback)</code>, <code>showEmailConfirmationInstructions</code> — [index.html:420](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L420)
- <code>ok.onclick</code> — [index.html:436](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L436)
- <code>$("signupBtn").onclick</code> — [index.html:439](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L439)
- <code>validatePhoneField</code> — [index.html:447](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L447)
- <code>$("saveProfile").onclick</code>, <code>$("saveProfile").onclick → supabaseClient.from("profiles")</code> — [index.html:449](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L449)
- <code>highlightPhoneError</code> — [index.html:450](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L450)
- <code>input.addEventListener("change")</code>, <code>$("checkoutBtn").onclick</code>, <code>$("checkoutBtn").onclick → supabaseClient.rpc("shop_rewards_checkout")</code> — [index.html:451](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L451)
- <code>editShopOrder</code> — [index.html:452](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L452)
- <code>editShopOrder → supabaseClient.from("products")</code> — [index.html:454](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L454)
- <code>calculate</code> — [index.html:462](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L462)
- <code>close.onclick</code>, <code>save.onclick</code>, <code>save.onclick → supabaseClient.rpc("edit_my_shop_order")</code>, <code>overlay.onclick</code> — [index.html:463](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L463)
- <code>orderCard</code>, <code>repeat.onclick</code>, <code>edit.onclick</code>, <code>b.onclick</code>, <code>b.onclick → supabaseClient.rpc("cancel_my_shop_order")</code> — [index.html:465](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L465)
- <code>tracking</code>, <code>tracking → supabaseClient.from("orders")</code> — [index.html:466](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L466)
- <code>history</code>, <code>history → supabaseClient.from("orders")</code> — [index.html:467](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L467)
- <code>loadDirectorHistory</code> — [index.html:469](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L469)
- <code>loadDirectorHistory → supabaseClient.from("orders")</code> — [index.html:475](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L475)
- <code>loadDirectorHistory → supabaseClient.from("order_items")</code> — [index.html:482](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L482)
- <code>loadDirectorHistory → supabaseClient.from("profiles")</code> — [index.html:483](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L483)
- <code>loadDirectorHistory → supabaseClient.rpc("shop_admin_order_emails")</code> — [index.html:484](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L484)
- <code>img.onerror</code> — [index.html:502](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L502)
- <code>tab</code>, <code>$("ordersTab").onclick</code>, <code>$("adminHistoryTab").onclick</code>, <code>$("productsTab").onclick</code>, <code>$("daysTab").onclick</code>, <code>$("refreshOrders").onclick</code> — [index.html:513](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L513)
- <code>shopQuantityBadge</code> — [index.html:516](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L516)
- <code>adminOrders</code>, <code>adminOrders → supabaseClient.from("orders")</code>, <code>adminOrders → supabaseClient.from("profiles")</code>, <code>adminOrders → supabaseClient.rpc("shop_admin_order_emails")</code>, <code>img.onerror</code>, <code>b.onclick</code>, <code>b.onclick → supabaseClient.rpc(method.value==="cash"?"review_shop_cash_payment":"review_shop_order_payment")</code>, <code>sel.onchange</code>, <code>sel.onchange → supabaseClient.from("orders")</code> — [index.html:517](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L517)
- <code>renderAdminProducts</code> — [index.html:518](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L518)
- <code>im.onerror</code> — [index.html:531](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L531)
- <code>field</code> — [index.html:535](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L535)
- <code>save.onclick</code> — [index.html:543](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L543)
- <code>save.onclick → supabaseClient.from("products")</code> — [index.html:547](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L547)
- <code>loadDays</code> — [index.html:557](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L557)
- <code>$("saveDays").onclick</code>, <code>$("saveDays").onclick → supabaseClient.from("shop_schedule")</code> — [index.html:558](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L558)
- <code>setInterval(callback)</code> — [index.html:559](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L559)
- <code>renderSubscriptionCount</code> — [index.html:566](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L566)
- <code>refreshSubscriptionCount</code> — [index.html:576](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L576)
- <code>refreshSubscriptionCount → supabaseClient.from("shop_subscriptions")</code> — [index.html:579](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L579)
- <code>MutationObserver(callback)</code> — [index.html:585](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L585)
- <code>document.addEventListener("click")</code> — [index.html:588](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L588)
- <code>renderProductSuggestionCount</code> — [index.html:596](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L596)
- <code>refreshProductSuggestionCount</code> — [index.html:605](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L605)
- <code>refreshProductSuggestionCount → supabaseClient.from("product_suggestions")</code> — [index.html:608](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L608)
- <code>MutationObserver(callback)</code> — [index.html:614](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L614)
- <code>document.addEventListener("click")</code> — [index.html:617](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L617)

### `supabase-config.js`
- <code>window.addEventListener('load')</code> — [supabase-config.js:12](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L12)
- <code>progress</code> — [supabase-config.js:20](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L20)
- <code>loadImages</code>, <code>loadImages → supabaseClient.from('products')</code> — [supabase-config.js:21](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L21)
- <code>img</code>, <code>el.onerror</code> — [supabase-config.js:22](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L22)
- <code>imageFor</code> — [supabase-config.js:23](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L23)
- <code>addPhotos</code> — [supabase-config.js:24](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L24)
- <code>scanImages</code> — [supabase-config.js:25](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L25)
- <code>clientCard</code> — [supabase-config.js:26](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L26)
- <code>window.tracking</code>, <code>window.tracking → supabaseClient.from('orders')</code>, <code>b.onclick</code>, <code>b.onclick → supabaseClient.rpc('cancel_my_shop_order')</code> — [supabase-config.js:27](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L27)
- <code>window.history</code>, <code>window.history → supabaseClient.from('orders')</code> — [supabase-config.js:28](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L28)
- <code>fixAdmin</code>, <code>fixAdmin → supabaseClient.from('orders')</code> — [supabase-config.js:29](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L29)
- <code>window.adminOrders</code> — [supabase-config.js:30](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L30)
- <code>close</code>, <code>fab.onclick</code>, <code>updatePopupPayment</code>, <code>document.getElementById('popupCheckout').onclick</code> — [supabase-config.js:31](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L31)
- <code>sync</code>, <code>minus.onclick</code>, <code>plus.onclick</code>, <code>sync → supabaseClient.rpc('shop_rewards_quote')</code>, <code>add.onclick</code> — [supabase-config.js:32](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L32)
- <code>bind</code>, <code>b.addEventListener('click')</code> — [supabase-config.js:33](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L33)
- <code>MutationObserver(callback)</code> — [supabase-config.js:34](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L34)
- <code>openPanel</code>, <code>x.onclick</code>, <code>overlay.addEventListener('click')</code> — [supabase-config.js:36](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L36)
- <code>howItWorks</code> — [supabase-config.js:37](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L37)
- <code>suggest</code>, <code>form.onsubmit</code>, <code>form.onsubmit → supabaseClient.from('product_suggestions')</code> — [supabase-config.js:38](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L38)
- <code>viewSuggestions</code>, <code>openPanel('Propunerile de produse') → supabaseClient.from('product_suggestions')</code> — [supabase-config.js:39](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L39)
- <code>addLinks</code> — [supabase-config.js:40](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L40)
- <code>findMenu</code>, <code>hamburger.addEventListener('click')</code> — [supabase-config.js:41](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L41)
- <code>MutationObserver(callback)</code> — [supabase-config.js:42](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L42)
- <code>window.addEventListener('load')</code> — [supabase-config.js:47](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L47)
- <code>dialog</code>, <code>x.onclick</code>, <code>overlay.onclick</code> — [supabase-config.js:50](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L50)
- <code>line</code> — [supabase-config.js:51](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L51)
- <code>btn</code> — [supabase-config.js:52](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L52)
- <code>date</code> — [supabase-config.js:53](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L53)
- <code>mySubscription</code>, <code>mySubscription → supabaseClient.from('shop_subscriptions')</code> — [supabase-config.js:54](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L54)
- <code>btn(p) → supabaseClient.rpc('request_shop_subscription')</code> — [supabase-config.js:56](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L56)
- <code>adminSubscriptions</code>, <code>adminSubscriptions → supabaseClient.from('profiles')</code>, <code>adminSubscriptions → supabaseClient.from('shop_subscriptions')</code>, <code>review</code>, <code>review → supabaseClient.rpc('review_shop_subscription')</code> — [supabase-config.js:59](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L59)
- <code>adminRegisteredUsers</code>, <code>adminRegisteredUsers → supabaseClient.from('profiles')</code> — [supabase-config.js:60](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L60)
- <code>adminRegisteredUsers → supabaseClient.rpc('shop_admin_registered_users')</code> — [supabase-config.js:64](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L64)
- <code>render</code> — [supabase-config.js:65](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L65)
- <code>install</code> — [supabase-config.js:66](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L66)
- <code>window.addEventListener('load')</code> — [supabase-config.js:72](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L72)
- <code>subscriptionError</code> — [supabase-config.js:76](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L76)
- <code>showCheckoutNotice</code> — [supabase-config.js:77](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L77)
- <code>dismiss</code> — [supabase-config.js:99](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L99)
- <code>subscription.onclick</code> — [supabase-config.js:106](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L106)
- <code>overlay.addEventListener('click')</code> — [supabase-config.js:115](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L115)
- <code>overlay.addEventListener('keydown')</code> — [supabase-config.js:116](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L116)
- <code>document.getElementById('checkoutBtn')?.addEventListener('click')</code> — [supabase-config.js:121](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L121)
- <code>MutationObserver(callback)</code> — [supabase-config.js:122](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L122)

### `admin.html`
- <code>$</code> — [admin.html:84](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L84)
- <code>status</code> — [admin.html:89](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L89)
- <code>checkAdmin</code> — [admin.html:93](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L93)
- <code>checkAdmin → supabaseClient .from("admins")</code> — [admin.html:99](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L99)
- <code>refreshAuth</code> — [admin.html:108](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L108)
- <code>$("loginForm").addEventListener("submit")</code> — [admin.html:116](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L116)
- <code>$("logout").onclick</code> — [admin.html:142](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L142)
- <code>loadProducts</code> — [admin.html:151](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L151)
- <code>loadProducts → supabaseClient .from("products")</code> — [admin.html:154](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L154)
- <code>renderProducts</code> — [admin.html:168](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L168)
- <code>edit.onclick</code> — [admin.html:208](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L208)
- <code>toggle.onclick</code> — [admin.html:213](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L213)
- <code>remove.onclick</code> — [admin.html:218](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L218)
- <code>startEdit</code> — [admin.html:226](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L226)
- <code>resetForm</code> — [admin.html:239](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L239)
- <code>$("productForm").addEventListener("submit")</code> — [admin.html:248](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L248)
- <code>$("productForm").addEventListener("submit") → supabaseClient.from("products")</code> — [admin.html:271](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L271)
- <code>$("productForm").addEventListener("submit") → supabaseClient.from("products")</code> — [admin.html:272](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L272)
- <code>toggleProduct</code> — [admin.html:289](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L289)
- <code>toggleProduct → supabaseClient .from("products")</code> — [admin.html:290](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L290)
- <code>deleteProduct</code> — [admin.html:305](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L305)
- <code>deleteProduct → supabaseClient .from("products")</code> — [admin.html:308](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L308)

### `rewards-preview.html`
- <code>$</code>, <code>money</code> — [rewards-preview.html:9](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/rewards-preview.html#L9)
- <code>render</code> — [rewards-preview.html:10](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/rewards-preview.html#L10)
- <code>$('testLoyal').onclick</code>, <code>$('testNew').onclick</code>, <code>$('refTest').onclick</code>, <code>$('reward').addEventListener('change')</code>, <code>$('remove').onclick</code>, <code>$('simulate').onclick</code> — [rewards-preview.html:11](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/rewards-preview.html#L11)

### `api/notify.js`
- <code>handler</code> — [api/notify.js:1](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L1)
- <code>finish</code> — [api/notify.js:24](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L24)

### `api/notify-subscription.js`
- <code>handler</code> — [api/notify-subscription.js:1](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-subscription.js#L1)

### `api/notify-decision.js`
- <code>handler</code> — [api/notify-decision.js:1](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L1)

## Funcțiile citite din catalogul Supabase

- `public.begin_shop_order_email(p_order_id bigint)`
- `public.cancel_my_shop_order(p_order_id bigint)`
- `public.claim_shop_order_email(p_order_id bigint)`
- `public.edit_my_shop_order(p_order_id bigint, p_items jsonb)`
- `public.finish_shop_order_email(p_order_id bigint, p_token text, p_success boolean)`
- `public.guard_shop_flex_approval()`
- `public.guard_shop_flex_order()`
- `public.guard_shop_order_payment()`
- `public.guard_shop_payment_method()`
- `public.is_shop_admin()`
- `public.my_shop_subscription_status()`
- `public.place_shop_order(p_items jsonb)`
- `public.place_shop_order_with_method(p_items jsonb, p_method text)`
- `public.prevent_reopening_cancelled_shop_order()`
- `public.request_shop_flex_dates(p_dates date[])`
- `public.request_shop_flex_subscription(p_days smallint[])`
- `public.request_shop_subscription()`
- `public.request_shop_subscription(p_amount numeric)`
- `public.review_shop_cash_payment(p_order_id bigint, p_approve boolean)`
- `public.review_shop_order_payment(p_order_id bigint, p_approve boolean)`
- `public.review_shop_subscription(p_id bigint, p_approve boolean)`
- `public.shop_admin_order_emails()`
- `public.shop_admin_registered_users()`
- `public.shop_rewards_accept_referral(p_code text)`
- `public.shop_rewards_checkout(p_items jsonb, p_method text, p_choice text)`
- `public.shop_rewards_my_code()`
- `public.shop_rewards_quote(p_items jsonb, p_choice text)`
- `shop_rewards_preview.order_events()`
- `shop_rewards_preview.quote_discount(p_user uuid, p_subtotal numeric, p_choice text)`
