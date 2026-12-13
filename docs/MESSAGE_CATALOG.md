# Catalogul mesajelor ShopInternat

Referința este versiunea originală verificată. Verificare statică pentru toate sursele și definițiile RPC accesibile. Mesajele furnizate de Supabase Auth, PostgREST și browser la rulare pot varia. În acele cazuri, expresia care afișează `error.message` definește contractul frontend.

| Suprafață | Declanșare, destinatar, acțiuni și închidere |
| --- | --- |
| Autentificare și validare | `authView` comută tabul și resetează stările asociate. `loginBtn` afișează eroarea de parolă sau răspunsul Auth. `accountPopup` deschide ghidul de recuperare după validarea emailului sau după răspunsul Auth și se închide cu „Am înțeles”. |
| Înregistrare | `signupBtn` afișează eroarea Auth ori instrucțiunile Gmail după succes. `showEmailConfirmationInstructions` include verificarea Spam, focalizează butonul de închidere și permite redeschiderea. |
| Ghid și sugestii | `howItWorksBtn` prezintă pașii fluxului pentru vizitator; butonul și clicul pe fundal închid. `headerSuggestBtn` și `suggest` păstrează promptul, anularea nativă, validarea și rezultatul INSERT. |
| Date și checkout | Mesajele inline sunt actualizate la editarea/salvarea telefonului și camerei, respectiv la comandă. Confirmarea nativă precedă RPC. Observatorul `showCheckoutNotice` păstrează mesajul inline, clasifică titlul, oferă acces la abonament când e relevant și închide cu buton, fundal sau Escape. O nouă încercare poate reafişa același text. |
| Plată și coș flotant | Coșul are propriile instrucțiuni, total, erori de calcul și stări MIA/cash, sincronizate cu coșul principal. Închiderea nu șterge coșul. Mesajele native de plată au opțiunile și comportamentul standard al browserului. |
| Abonamente | `subscriptionQuickInfo` arată încărcare, stări, termene și planuri în funcție de datele utilizatorului. Selectarea unui plan cere confirmarea plății și raportează separat salvarea și emailul. Dialogurile generate prin `dialog` au butonul ✕ și închiderea prin fundal. Validările finale apar din RPC. |
| Comenzi | `orderCard`, `tracking`, `history` și `editShopOrder` afișează starea, rezultatele de încărcare, modificare și anulare, cu confirmările existente. Dreptul de acțiune vine și din RPC. |
| Director | Listele recente/istorice, editarea produsului, calendarul magazinului, deciziile de comenzi/abonamente și căutarea utilizatorilor folosesc mesajele originale inline, prompturi și alerte. Răspunsurile afișate depind de rol și de rezultat. `admin.html` scrie statusul în regiunea `role=status`. |
| Reduceri și invitații | `refreshRewardQuote` tratează indisponibilitatea, selecția și sumele. Secțiunile client raportează progres, cod, copiere și rezultatul RPC de invitație. Simulatorul are propriile stări locale. |

## Texte și expresii din sursă

Textele HTML, șirurile candidate din JavaScript și apelurile de dialog păstrează contextul și trimit la expresia originală. Pentru concatenări, ramuri și factori dinamici, linkul indică expresia completă. Adresele din configurații și exemple sunt mascate.

### `index.html`

[index.html:1](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L1)

- HTML → "Shop Internat | ShopInternat – Magazin online pentru internat"

[index.html:159](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L159)

- HTML → "Shop"
- HTML → "Internat"
- HTML → "Magazinul colegilor din căminul Nr 1"
- HTML → "📖 Cum funcționează aplicația"
- HTML → "💡 Propune un produs"
- HTML → "💳 Abonamentul meu"
- HTML → "☰"
- HTML → "?"
- HTML → "Cum funcționează"
- HTML → "✕ Închide"
- HTML → "☰ Meniu"
- HTML → "▦ Magazin"
- HTML → "◇ Director"
- HTML → "◷ Istoric comenzi"
- HTML → "🎁 Client fidel"
- HTML → "👥 Invită un prieten"
- HTML → "◌ Asistență clienți"
- HTML → "↪ Deconectează-te"
- HTML → "Ai întâmpinat o problemă?"
- HTML → "Suntem aici să te ajutăm!"
- HTML → "📞"
- HTML → "060 96 555 6"
- HTML → "✉️ Trimite SMS"
- HTML → "💬 Scrie pe WhatsApp"
- Atribut HTML → "ShopInternat"
- Atribut HTML → "ShopInternat, cărucior de cumpărături și săgeată"
- Atribut HTML → "Deschide meniul"
- Atribut HTML → "Cum funcționează site-ul"

[index.html:160](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L160)

- HTML → "✓"
- HTML → "TOATE PREȚURILE ORIGINALE DIN LINELLA"

[index.html:161](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L161)

- HTML → "Program comenzi:"
- HTML → "Se încarcă..."
- HTML → "Comenzi până la"
- HTML → "20:40"
- HTML → ". Distribuire"
- HTML → "21:00–21:30"
- HTML → "."
- HTML → "Maximum o comandă activă pe zi."

[index.html:162](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L162)

- HTML → "🔑 Intră în cont"
- HTML → "✨ Creează cont"
- HTML → "❌ Parolă greșită. Încearcă din nou."
- HTML → "Introdu parola contului ShopInternat. Minimum 6 caractere."
- HTML → "Intră"
- HTML → "Creează cont"
- HTML → "Ai uitat parola?"
- HTML → "🆕"
- HTML → "Folosești Gmail-ul pentru prima dată pe acest site?"
- HTML → "Apasă pe „Creează cont”."
- HTML → "✅"
- HTML → "Ai deja cont pe acest site?"
- HTML → "Apasă pe „Intră”."
- HTML → "💬"
- HTML → "Ai probleme cu conectarea sau crearea contului?"
- HTML → "Contactează administratorul și te ajutăm!"
- HTML → "💬 WhatsApp"
- HTML → "✉️ Trimite SMS"
- Atribut HTML → "Email / Gmail"
- Atribut HTML → "Parolă"

[index.html:163](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L163)

- HTML → "Date pentru livrare"
- HTML → "Introdu exact 9 cifre."
- HTML → "Salvează datele"
- HTML → "◎ Urmărește comanda"
- HTML → "Actualizează stadiul"
- HTML → "🤔 Nu te poți decide?"
- HTML → "⌄"
- HTML → "Alege bugetul și descoperă combinații de produse care merg bine împreună."
- HTML → "Buget:"
- HTML → "100 MDL"
- HTML → "10 MDL"
- HTML → "500 MDL"
- HTML → "Produse"
- HTML → "🛍️ Alege categoria"
- HTML → "Glisează pentru mai multe →"
- HTML → "▧ Coșul meu"
- HTML → "Total: 0 MDL"
- HTML → "Reducere disponibilă"
- HTML → "Automat — cea mai bună reducere"
- HTML → "Fără reducere"
- HTML → "Reducerile sunt calculate automat înainte de comandă."
- HTML → "Metodă de plată"
- HTML → "💳 Transfer MIA"
- HTML → "💵 Cash înainte de comandă"
- HTML → "Cash: sună sau trimite SMS la"
- HTML → "+373 60 965 556"
- HTML → ". Ne întâlnim, achiți înainte și apoi confirmăm comanda. Pregătește suma exactă; nu promitem rest."
- HTML → "📞 Sună"
- HTML → "·"
- HTML → "✉️ Trimite SMS"
- HTML → "Transferă suma prin MIA la +373 60 965 556 înainte de trimiterea comenzii."
- HTML → "Am achitat prin MIA — trimite cererea"
- HTML → "Transferă suma totală prin MIA înainte de trimiterea cererii. Directorul verifică plata și confirmă comanda."
- Atribut HTML → "Număr de telefon"
- Atribut HTML → "Numărul camerei"
- Atribut HTML → "🔎 Caută un produs..."
- Atribut HTML → "Categorii de produse"

[index.html:164](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L164)

- HTML → "◷ Istoric comenzi"
- HTML → "Comenzile livrate și cele anulate după ora 21:30."
- HTML → "Actualizează istoricul"
- HTML → "Înapoi la magazin"

[index.html:165](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L165)

- HTML → "🎁 Client fidel"
- HTML → "La fiecare 5 comenzi livrate și cu plata confirmată vei putea primi o reducere de 10 MDL."
- HTML → "Se încarcă progresul..."
- HTML → "Bonusurile sunt acordate automat după livrare și confirmarea plății și pot fi folosite la următoarea comandă."
- HTML → "Înapoi la magazin"
- HTML → "👥 Invită un prieten"
- HTML → "Tu și prietenul invitat veți primi fiecare câte 5 MDL după prima lui comandă eligibilă, achitată și livrată."
- HTML → "Codul tău:"
- HTML → "Se încarcă..."
- HTML → "Ai un cod de invitație? Introdu-l înainte de prima comandă:"
- HTML → "Aplică codul"
- HTML → "📋 Copiază linkul ShopInternat"
- HTML → "SHOPINTERNAT · ADMINISTRARE"
- HTML → "Panou director"
- HTML → "Comenzile, istoricul și produsele — toate într-un singur loc."
- HTML → "▦"
- HTML → "▤ Comenzi"
- HTML → "◷ Istoricul comenzilor"
- HTML → "✎ Editare produse"
- HTML → "▦ Editare zile"
- HTML → "Comenzi primite"
- HTML → "Ultimele 24 de ore"
- HTML → "Actualizează comenzile"
- HTML → "Istoricul comenzilor"
- HTML → "Comenzile plasate cu cel puțin 24 de ore în urmă sunt păstrate aici, indiferent de statut."
- HTML → "Actualizează istoricul"
- HTML → "✏️ Editare produse"
- HTML → "Caută un produs, modifică datele și apasă „Salvează” doar la produsul respectiv."
- HTML → "Zile de distribuire"
- HTML → "Salvează zilele"
- Atribut HTML → "Codul prietenului"
- Atribut HTML → "🔎 Caută produsul după nume sau categorie..."
- Atribut HTML → "Caută produsul"

[index.html:168](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L168)

- inițializare → "Marți"
- inițializare → "Sâmbătă"
- inițializare → "Duminică"

[index.html:169](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L169)

- cash → " MDL"

[index.html:174](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L174)

- $("headerSuggestBtn").onclick → prompt("Ce produs ai vrea să găsești în ShopInternat?")
- $("headerSuggestBtn").onclick → "Ce produs ai vrea să găsești în ShopInternat?"
- $("headerSuggestBtn").onclick → alert("Scrie numele produsului.")
- $("headerSuggestBtn").onclick → "Scrie numele produsului."
- $("headerSuggestBtn").onclick → alert("Conectează-te înainte să propui un produs.")
- $("headerSuggestBtn").onclick → "Conectează-te înainte să propui un produs."
- async()=&gt;{const {error}=await supabaseClient.from("product_suggestions").insert({product_name:value,user_id:user.id});alert(error?"Propunerea nu a putut fi trimisă. Încea(async()=&gt;{const {error}=await supabaseClient.from("product_suggestions").insert({product_name:value,user_id:user.id});alert(error?"Propunerea nu a putut fi trimisă. Încea) → alert(error?"Propunerea nu a putut fi trimisă. Încearcă din nou.":"Mulțumim! Propunerea a fost trimisă.")
- async()=&gt;{const {error}=await supabaseClient.from("product_suggestions").insert({product_name:value,user_id:user.id});alert(error?"Propunerea nu a putut fi trimisă. Încea(async()=&gt;{const {error}=await supabaseClient.from("product_suggestions").insert({product_name:value,user_id:user.id});alert(error?"Propunerea nu a putut fi trimisă. Încea) → "Propunerea nu a putut fi trimisă. Încearcă din nou."
- async()=&gt;{const {error}=await supabaseClient.from("product_suggestions").insert({product_name:value,user_id:user.id});alert(error?"Propunerea nu a putut fi trimisă. Încea(async()=&gt;{const {error}=await supabaseClient.from("product_suggestions").insert({product_name:value,user_id:user.id});alert(error?"Propunerea nu a putut fi trimisă. Încea) → "Mulțumim! Propunerea a fost trimisă."

[index.html:178](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L178)

- notifySubscriptionByEmail → "Sesiune indisponibilă"

[index.html:183](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L183)

- notifySubscriptionByEmail → "Notificarea abonamentului nu a fost trimisă"

[index.html:188](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L188)

- $("headerSubscriptionBtn").onclick → alert("Conectează-te pentru a vedea abonamentul tău.")
- $("headerSubscriptionBtn").onclick → "Conectează-te pentru a vedea abonamentul tău."

[index.html:192](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L192)

- $("headerSubscriptionBtn").onclick → "💳 Abonamentul meu"
- $("headerSubscriptionBtn").onclick → "Se încarcă abonamentul..."
- $("headerSubscriptionBtn").onclick → "💳 Cum plătești abonamentul?"
- $("headerSubscriptionBtn").onclick → "📋 Copiază"
- setTimeout(callback) → "📋 Copiază"
- $("headerSubscriptionBtn").onclick → "1. Copiază numărul.  2. Intră în aplicația băncii → MIA și trimite suma abonamentului.  3. Revino aici, alege abonamentul și trimite cererea."
- $("headerSubscriptionBtn").onclick → "💵 Preferi numerar (cash)?"
- $("headerSubscriptionBtn").onclick → "Sună sau scrie directorului la 060 965 556 ca să stabilești plata cash."
- $("headerSubscriptionBtn").onclick → "📞 Sună"
- $("headerSubscriptionBtn").onclick → "noopener noreferrer"
- $("headerSubscriptionBtn").onclick → "💬 Scrie"

[index.html:194](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L194)

- refresh → "Se verifică abonamentul..."
- refresh → "Nu am putut încărca abonamentul: "
- refresh → "✅ Abonament activ: "
- refresh → " MDL"
- refresh → "Expiră: "
- refresh → "⏳ Cerere în așteptare — directorul verifică plata."
- refresh → "Tip abonament: "
- refresh → "Cerere trimisă: "
- refresh → "❌ Ultima cerere a fost respinsă."
- refresh → "Trimisă: "
- refresh → "Poți solicita un abonament nou, dacă este permis."
- refresh → "Nu ai un abonament activ."
- refresh → "Ultima cerere: "
- refresh → " MDL — "
- refresh → "aprobată"
- refresh → "respinsă"
- refresh → "în așteptare"
- refresh → "📅 Zile Flex: "

[index.html:195](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L195)

- refresh → "Doar pentru azi"
- refresh → "30 MDL"

[index.html:196](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L196)

- refresh → "Săptămâna completă"
- refresh → "14,29 MDL / zi"
- refresh → "7 zile • Total de plată: 100 MDL"
- refresh → "Cel mai avantajos"

[index.html:197](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L197)

- btn.onclick → alert("Cererile de abonament se primesc până la 20:40 (ora Moldovei). Revino mâine.")
- btn.onclick → "Cererile de abonament se primesc până la 20:40 (ora Moldovei). Revino mâine."
- btn.onclick → confirm("Ai achitat "+amount+" MDL prin MIA? Directorul va verifica plata.")
- btn.onclick → " MDL prin MIA? Directorul va verifica plata."
- btn.onclick → alert("Cererea nu a fost trimisă: "+requestError.message)
- btn.onclick → "Cererea nu a fost trimisă: "
- btn.onclick → alert(notified?"✅ Cerere trimisă! Directorul va verifica plata și va aproba abonamentul.":"✅ Cererea a fost salvată, dar notificarea pe email nu a putut fi trimisă. Directorul )
- btn.onclick → "✅ Cerere trimisă! Directorul va verifica plata și va aproba abonamentul."
- btn.onclick → "✅ Cererea a fost salvată, dar notificarea pe email nu a putut fi trimisă. Directorul o poate vedea în panou."

[index.html:198](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L198)

- refresh → "16,67 MDL / zi"
- refresh → "Alegi 3 zile • Total de plată: 50 MDL"

[index.html:202](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L202)

- refresh → "Alege cele 3 zile — total 50 MDL"

[index.html:203](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L203)

- refresh → "Alege orice 3 date viitoare, chiar și din săptămâni diferite. Sâmbăta nu este disponibilă. Directorul aprobă cererea."

[index.html:207](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L207)

- refresh → "Trimite cererea Flex — 50 MDL"

[index.html:208](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L208)

- render → "Sâ"

[index.html:210](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L210)

- sendFlex.onclick → confirm("Ai achitat 50 MDL prin MIA pentru datele alese? Directorul va verifica plata.")
- sendFlex.onclick → "Ai achitat 50 MDL prin MIA pentru datele alese? Directorul va verifica plata."
- sendFlex.onclick → alert("Cererea nu a fost trimisă: "+requestError.message)
- sendFlex.onclick → "Cererea nu a fost trimisă: "
- sendFlex.onclick → alert(notified?"✅ Cerere Flex trimisă! Așteaptă aprobarea directorului.":"✅ Cererea Flex a fost salvată, dar notificarea pe email nu a putut fi trimisă. Directorul o poate vede)
- sendFlex.onclick → "✅ Cerere Flex trimisă! Așteaptă aprobarea directorului."
- sendFlex.onclick → "✅ Cererea Flex a fost salvată, dar notificarea pe email nu a putut fi trimisă. Directorul o poate vedea în panou."

[index.html:218](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L218)

- $("howItWorksBtn").onclick → "Cum funcționează aplicația"

[index.html:220](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L220)

- $("howItWorksBtn").onclick → "📖 Cum funcționează aplicația?"
- $("howItWorksBtn").onclick → "Totul în 4 pași simpli 👇"

[index.html:221](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L221)

- $("howItWorksBtn").onclick → "📱 Salvează datele"
- $("howItWorksBtn").onclick → "Scrie telefonul (9 cifre) și camera. Apasă «Salvează datele»."
- $("howItWorksBtn").onclick → "💳 Activează abonamentul"
- $("howItWorksBtn").onclick → "Apasă «Abonamentul meu». Plătește prin MIA și trimite cererea de abonament până la 20:40. Așteaptă aprobarea."
- $("howItWorksBtn").onclick → "🛒 Alege produsele"
- $("howItWorksBtn").onclick → "Adaugă ce vrei în coș până la 20:40. Plătește prin MIA și apasă «Trimite cererea»."
- $("howItWorksBtn").onclick → "📦 Primește comanda"
- $("howItWorksBtn").onclick → "Urmărește comanda pe site. Livrare: 21:00–21:30."

[index.html:223](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L223)

- $("howItWorksBtn").onclick → "Am înțeles"

[index.html:227](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L227)

- $("shareShopLink").onclick → alert("Linkul magazinului a fost copiat.")
- $("shareShopLink").onclick → "Linkul magazinului a fost copiat."
- $("shareShopLink").onclick → prompt("Copiază linkul:", "https://shopinternat.vercel.app/")
- $("shareShopLink").onclick → "Copiază linkul:"
- loadLoyaltyProgress → "Conectează-te pentru a vedea progresul."
- loadLoyaltyProgress → "Nu am putut încărca comenzile: "
- loadLoyaltyProgress → "Comenzi eligibile în istoric: "
- loadLoyaltyProgress → " · Progres orientativ: "
- loadLoyaltyProgress → "/5. Bonusurile se acordă automat după fiecare grup de 5 comenzi eligibile."

[index.html:228](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L228)

- schedule → msg("scheduleText", error?"Program indisponibil":(data||[]).filter(x=&gt;x.enabled).map(x=&gt;days[x.weekday-1]).join(", ")||"Momentan închis")
- schedule → "Program indisponibil"
- schedule → "Momentan închis"

[index.html:233](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L233)

- im.onerror → "◇ Fotografie în curs de adăugare"
- renderProducts → "◇ Fotografie în curs de adăugare"
- update → "Preț: "
- renderProducts → "Adaugă în coș"
- b.onclick → alert("Alege între 50 și 10000 grame")
- b.onclick → "Alege între 50 și 10000 grame"
- renderProducts → "Nu există produse disponibile."

[index.html:239](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L239)

- renderBudgetCombos → " MDL"

[index.html:244](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L244)

- renderBudgetCombos → "🥛 Biscuiți și lapte"

[index.html:245](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L245)

- renderBudgetCombos → "🍓 Iaurt și ceva dulce"

[index.html:246](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L246)

- renderBudgetCombos → "🍌 Fructe cu iaurt"

[index.html:247](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L247)

- renderBudgetCombos → "🥣 Cereale cu lapte"

[index.html:248](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L248)

- renderBudgetCombos → "🥨 Snacks și apă"

[index.html:249](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L249)

- renderBudgetCombos → "🍕 Chipsuri și suc"

[index.html:250](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L250)

- renderBudgetCombos → "🥐 Croissant și iaurt"

[index.html:251](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L251)

- renderBudgetCombos → "🍪 Biscuiți și ceai"

[index.html:252](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L252)

- renderBudgetCombos → "🥪 Sandwich simplu"

[index.html:253](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L253)

- renderBudgetCombos → "🍜 Tăiței și apă"

[index.html:254](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L254)

- renderBudgetCombos → "🧀 Foitaj și chefir"

[index.html:255](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L255)

- renderBudgetCombos → "🍫 Gustare dulce cu apă"

[index.html:256](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L256)

- renderBudgetCombos → "🌻 Semințe și răcoritoare"

[index.html:257](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L257)

- renderBudgetCombos → "🥖 Pâine și icre"

[index.html:258](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L258)

- renderBudgetCombos → "🌭 Parizer cu pâine"

[index.html:259](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L259)

- renderBudgetCombos → "🥤 Crackers și suc"

[index.html:325](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L325)

- renderBudgetCombos → "Pentru acest buget nu există încă o combinație potrivită. Mărește puțin bugetul."

[index.html:346](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L346)

- renderBudgetCombos → " combinații variate pentru bugetul tău · la sume mari, coșuri mai bogate"

[index.html:355](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L355)

- renderBudgetCombos → "Adaugă combinația în coș"

[index.html:356](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L356)

- btn.onclick → "✓ Adăugată în coș"

[index.html:365](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L365)

- renderCartSuggestions → "🥛 Cerealele merg bine cu lapte"

[index.html:366](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L366)

- renderCartSuggestions → "🥤 Un suc lângă snacksuri?"

[index.html:367](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L367)

- renderCartSuggestions → "🍪 Biscuiți lângă ceai"

[index.html:368](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L368)

- renderCartSuggestions → "🥛 Lapte lângă biscuiți"

[index.html:369](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L369)

- renderCartSuggestions → "🥤 O băutură lângă gustare"

[index.html:378](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L378)

- renderCartSuggestions → "+ Adaugă"

[index.html:389](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L389)

- reorderShopItems → alert(count+" produse adăugate în coș la prețurile actuale."+(missing?" "+missing+" produse nu mai sunt disponibile.":""))
- reorderShopItems → " produse adăugate în coș la prețurile actuale."
- reorderShopItems → " produse nu mai sunt disponibile."

[index.html:390](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L390)

- reorderShopItems → alert("Produsele din această comandă nu mai sunt disponibile.")
- reorderShopItems → "Produsele din această comandă nu mai sunt disponibile."

[index.html:400](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L400)

- refreshRewardQuote → msg("rewardBreakdown", "Reducerea nu poate fi calculată: "+error.message)
- refreshRewardQuote → "Reducerea nu poate fi calculată: "

[index.html:403](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L403)

- refreshRewardQuote → "Automat — cea mai bună reducere"
- refreshRewardQuote → "Fără reducere"

[index.html:405](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L405)

- refreshRewardQuote → msg("rewardBreakdown", "Subtotal: "+cash(data.subtotal)+" · Reducere: −"+cash(data.discount)+" · De plată: "+cash(data.total))
- refreshRewardQuote → " · De plată: "

[index.html:406](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L406)

- refreshRewardQuote → msg("total", "Total de plată: "+cash(data.total))
- refreshRewardQuote → "Total de plată: "

[index.html:409](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L409)

- $("acceptInviteCode").onclick → msg("referralMessage", error?"Cod neacceptat: "+error.message:"Cod înregistrat! Bonusurile apar după prima comandă livrată și achitată.")
- $("acceptInviteCode").onclick → "Cod neacceptat: "
- $("acceptInviteCode").onclick → "Cod înregistrat! Bonusurile apar după prima comandă livrată și achitată."

[index.html:410](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L410)

- loadReferralCode → msg("myReferralCode", error?"Cod indisponibil":data)
- loadReferralCode → "Cod indisponibil"

[index.html:411](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L411)

- renderCart → "Coșul este gol."
- renderCart → msg("total", "Total: "+cash(total))

[index.html:412](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L412)

- loadProducts → msg("products", error.message)

[index.html:413](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L413)

- session → alert("Acces interzis: acest cont nu este director.")
- session → "Acces interzis: acest cont nu este director."

[index.html:414](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L414)

- authView → "✨ Creează cont"
- authView → "🔑 Intră în cont"
- authView → "Creează o parolă pentru ShopInternat, nu parola Gmail. Minimum 6 caractere. Ține-o minte!"
- authView → "Introdu parola contului ShopInternat. Minimum 6 caractere."

[index.html:416](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L416)

- $("loginBtn").onclick → msg("authMessage", "")

[index.html:417](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L417)

- accountPopup → "Am înțeles"

[index.html:418](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L418)

- $("forgotPasswordBtn").onclick → accountPopup("📧 Scrie Gmail-ul", "Mai întâi scrie adresa de Gmail folosită la contul ShopInternat.")
- $("forgotPasswordBtn").onclick → "📧 Scrie Gmail-ul"
- $("forgotPasswordBtn").onclick → "Mai întâi scrie adresa de Gmail folosită la contul ShopInternat."
- $("forgotPasswordBtn").onclick → accountPopup("Nu am putut trimite emailul", error.message)
- $("forgotPasswordBtn").onclick → "Nu am putut trimite emailul"
- $("forgotPasswordBtn").onclick → accountPopup("✉️ Verifică Gmail-ul", "Ți-am trimis un link pentru schimbarea parolei contului ShopInternat. Verifică și folderul Spam.")
- $("forgotPasswordBtn").onclick → "✉️ Verifică Gmail-ul"
- $("forgotPasswordBtn").onclick → "Ți-am trimis un link pentru schimbarea parolei contului ShopInternat. Verifică și folderul Spam."

[index.html:419](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L419)

- openPasswordRecovery → "🔐 Alege o parolă nouă"
- openPasswordRecovery → "Parola nouă este doar pentru ShopInternat."
- openPasswordRecovery → "Parola nouă (minimum 6 caractere)"
- openPasswordRecovery → "Salvează parola nouă"
- submit.onclick → "Scrie cel puțin 6 caractere."
- submit.onclick → accountPopup("✅ Parola a fost schimbată", "Poți intra acum în ShopInternat cu parola nouă.")
- submit.onclick → "✅ Parola a fost schimbată"
- submit.onclick → "Poți intra acum în ShopInternat cu parola nouă."

[index.html:423](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L423)

- showEmailConfirmationInstructions → "Confirmă adresa de email"

[index.html:425](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L425)

- showEmailConfirmationInstructions → "✉ Verifică-ți emailul"

[index.html:428](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L428)

- showEmailConfirmationInstructions → "Ce trebuie să faci:"

[index.html:430](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L430)

- showEmailConfirmationInstructions → "Deschide Gmail (sau aplicația ta de email)."
- showEmailConfirmationInstructions → "Caută emailul de confirmare de la ShopInternat / Supabase."
- showEmailConfirmationInstructions → "Apasă pe linkul din email, apoi revino pe ShopInternat și conectează-te."

[index.html:432](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L432)

- showEmailConfirmationInstructions → "⚠️ IMPORTANT! NU AI PRIMIT EMAILUL?"

[index.html:433](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L433)

- showEmailConfirmationInstructions → "VERIFICĂ FOLDERUL SPAM DIN GMAIL!"

[index.html:434](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L434)

- showEmailConfirmationInstructions → "Emailul de confirmare poate ajunge în Spam, nu în Mesaje primite."

[index.html:436](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L436)

- showEmailConfirmationInstructions → "Am înțeles"

[index.html:441](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L441)

- $("signupBtn").onclick → msg("authMessage", error.message)

[index.html:442](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L442)

- $("signupBtn").onclick → msg("authMessage", "Verifică adresa de email pentru a confirma contul.")
- $("signupBtn").onclick → "Verifică adresa de email pentru a confirma contul."

[index.html:444](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L444)

- $("signupBtn").onclick → "📩 Vezi din nou instrucțiunile pentru Gmail"

[index.html:447](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L447)

- validatePhoneField → "Introdu exact 9 cifre."
- validatePhoneField → "✓ Număr corect: 9 cifre."
- validatePhoneField → "Folosește doar cifre, fără spații sau +373."
- validatePhoneField → "Prea puține cifre! Mai adaugă "
- validatePhoneField → "Prea multe cifre! Șterge "

[index.html:449](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L449)

- $("saveProfile").onclick → msg("profileMessage", "Numărul de telefon trebuie să aibă exact 9 cifre.")
- $("saveProfile").onclick → "Numărul de telefon trebuie să aibă exact 9 cifre."
- $("saveProfile").onclick → msg("profileMessage", "Completează numărul camerei.")
- $("saveProfile").onclick → "Completează numărul camerei."
- $("saveProfile").onclick → msg("profileMessage", error?error.message:"Date salvate!")
- $("saveProfile").onclick → "Date salvate!"

[index.html:450](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L450)

- highlightPhoneError → "Introdu exact 9 cifre pentru a putea comanda."

[index.html:451](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L451)

- input.addEventListener("change") → "Am achitat cash — trimite cererea"
- input.addEventListener("change") → "Am achitat prin MIA — trimite cererea"
- input.addEventListener("change") → "Sună sau trimite SMS la +373 60 965 556. Ne întâlnim, achiți înainte, apoi confirmăm comanda. Nu promitem rest."
- input.addEventListener("change") → "Transferă suma prin MIA la +373 60 965 556 înainte de trimiterea comenzii."
- $("checkoutBtn").onclick → msg("checkoutMessage", "Pentru cash, sună sau trimite SMS la +373 60 965 556. Comanda online cash nu este încă activă.")
- $("checkoutBtn").onclick → "Pentru cash, sună sau trimite SMS la +373 60 965 556. Comanda online cash nu este încă activă."
- $("checkoutBtn").onclick → msg("checkoutMessage", "Corectează numărul de telefon (exact 9 cifre) și salvează datele.")
- $("checkoutBtn").onclick → "Corectează numărul de telefon (exact 9 cifre) și salvează datele."
- $("checkoutBtn").onclick → msg("checkoutMessage", "Salvează mai întâi numărul de telefon actualizat.")
- $("checkoutBtn").onclick → "Salvează mai întâi numărul de telefon actualizat."
- $("checkoutBtn").onclick → msg("checkoutMessage", "Salvează telefonul și camera.")
- $("checkoutBtn").onclick → "Salvează telefonul și camera."
- $("checkoutBtn").onclick → msg("checkoutMessage", "Coșul este gol.")
- $("checkoutBtn").onclick → "Coșul este gol."
- $("checkoutBtn").onclick → confirm(document.querySelector('input[name="shopPaymentMethod"]:checked')?.value==="cash"?"Ai achitat deja numerar personal directorului? Directorul va verifica înainte să accept)
- $("checkoutBtn").onclick → "Ai achitat deja numerar personal directorului? Directorul va verifica înainte să accepte comanda."
- $("checkoutBtn").onclick → "Ai transferat suma totală prin MIA? Directorul va verifica plata înainte să accepte comanda."
- $("checkoutBtn").onclick → msg("checkoutMessage", "Comanda nu a fost trimisă: "+error.message)
- $("checkoutBtn").onclick → "Comanda nu a fost trimisă: "
- $("checkoutBtn").onclick → msg("checkoutMessage", "Cererea #"+placedId+" a fost trimisă. Așteaptă confirmarea plății de către director.")
- $("checkoutBtn").onclick → " a fost trimisă. Așteaptă confirmarea plății de către director."
- $("checkoutBtn").onclick → "Email director nereușit"
- $("checkoutBtn").onclick → msg("checkoutMessage", "Cererea #"+placedId+" a fost înregistrată, dar notificarea Gmail nu a putut fi trimisă. Directorul poate verifica în Panou director → Comenzi.")
- $("checkoutBtn").onclick → " a fost înregistrată, dar notificarea Gmail nu a putut fi trimisă. Directorul poate verifica în Panou director → Comenzi."
- $("checkoutBtn").onclick → "Notificarea email nu a putut fi trimisă"
- $("checkoutBtn").onclick → msg("checkoutMessage", "Cererea #"+placedId+" a fost înregistrată, dar notificarea Gmail a eșuat. Verifică Panou director → Comenzi.")
- $("checkoutBtn").onclick → " a fost înregistrată, dar notificarea Gmail a eșuat. Verifică Panou director → Comenzi."

[index.html:453](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L453)

- editShopOrder → alert("Editarea se închide la 20:40.")
- editShopOrder → "Editarea se închide la 20:40."

[index.html:454](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L454)

- editShopOrder → alert(error.message)

[index.html:457](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L457)

- editShopOrder → "✏️ Editează comanda #"

[index.html:458](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L458)

- editShopOrder → "Schimbă cantitățile sau adaugă produse. Cantitate 0 = elimină produsul. Salvează până la 20:40."

[index.html:462](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L462)

- calculate → "Total nou: "

[index.html:463](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L463)

- editShopOrder → "Salvează modificările"
- save.onclick → alert("Alege cel puțin un produs.")
- save.onclick → "Alege cel puțin un produs."
- save.onclick → confirm("Salvezi modificările comenzii #"+o.id+"? Dacă totalul s-a schimbat, verifică diferența de plată cu directorul.")
- save.onclick → "Salvezi modificările comenzii #"
- save.onclick → "? Dacă totalul s-a schimbat, verifică diferența de plată cu directorul."
- save.onclick → alert(error.message)
- save.onclick → alert("✅ Comanda a fost actualizată! Dacă suma diferă, contactează directorul pentru diferența de plată.")
- save.onclick → "✅ Comanda a fost actualizată! Dacă suma diferă, contactează directorul pentru diferența de plată."

[index.html:465](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L465)

- orderCard → "⏳ În așteptarea confirmării plății"
- orderCard → "❌ Plata respinsă"
- orderCard → "✅ Plata confirmată · "
- orderCard → "Nouă — primită"
- orderCard → "În pregătire"
- orderCard → "Livrată"
- orderCard → "❌ Anulată"
- orderCard → "Plasată: "
- orderCard → "🔄 Comandă din nou"
- orderCard → "✏️ Editează comanda"
- orderCard → "Comanda a fost anulată. Va trece în istoric după 21:30."
- orderCard → "❌ Anulează comanda (până la 20:40)"
- b.onclick → confirm("Sigur vrei să anulezi comanda #"+o.id+"? Poți plasa alta până la ora 20:40.")
- b.onclick → "Sigur vrei să anulezi comanda #"
- b.onclick → "? Poți plasa alta până la ora 20:40."
- b.onclick → alert(error.message)

[index.html:466](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L466)

- tracking → "Se încarcă..."

[index.html:467](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L467)

- history → "Se încarcă..."
- history → "Nu există comenzi în istoric."

[index.html:471](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L471)

- loadDirectorHistory → "Se încarcă istoricul comenzilor..."

[index.html:472](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L472)

- loadDirectorHistory → "Accesul la istoric necesită cont de director."

[index.html:478](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L478)

- loadDirectorHistory → "Nu există comenzi în istoric sau contul nu are permisiunea să le citească."

[index.html:479](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L479)

- loadDirectorHistory → "Comenzi în istoric: "

[index.html:493](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L493)

- loadDirectorHistory → "📅 "
- loadDirectorHistory → "🚪 Camera: "
- loadDirectorHistory → "Nespecificată"
- loadDirectorHistory → "📞 Telefon: "
- loadDirectorHistory → "✉️ Email: "

[index.html:502](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L502)

- img.onerror → "Imagine indisponibilă"

[index.html:503](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L503)

- loadDirectorHistory → "Imagine indisponibilă"

[index.html:510](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L510)

- loadDirectorHistory → "Produsele nu au putut fi încărcate: "

[index.html:511](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L511)

- loadDirectorHistory → "Eroare la încărcarea istoricului: "
- loadDirectorHistory → "Director history"

[index.html:517](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L517)

- adminOrders → "Se încarcă..."
- adminOrders → "Nu pot încărca cererile: "
- adminOrders → "Nu există comenzi mai vechi de 24 de ore."
- adminOrders → "Nu există comenzi din ultimele 24 de ore."
- adminOrders → "Director order diagnostics"
- adminOrders → "Comenzi în istoric: "
- adminOrders → "📅 "
- adminOrders → "🚪 Camera: "
- adminOrders → "Nespecificată"
- adminOrders → "📞 Telefon: "
- adminOrders → "✉️ Email: "
- img.onerror → "Imagine indisponibilă"
- adminOrders → "Imagine indisponibilă"
- adminOrders → "⏳ Plata cash nu este încă confirmată"
- adminOrders → "⏳ Plata MIA nu este încă confirmată"
- adminOrders → "Metoda de plată verificată: "
- adminOrders → "MIA / transfer — activ"
- adminOrders → "Confirmă doar metoda înregistrată la plasarea comenzii și numai după ce ai primit banii."
- adminOrders → "✓ Confirmă plata și acceptă"
- adminOrders → "✕ Respinge plata"
- b.onclick → alert("Confirmarea cash nu este încă activă.")
- b.onclick → "Confirmarea cash nu este încă activă."
- b.onclick → confirm(ok?(method.value==="cash"?"Ai primit personal "+cash(order.total)+" în numerar?":"Ai verificat în maibank transferul exact de "+cash(order.total)+"?"):"Respingi plata pen)
- b.onclick → "Ai primit personal "
- b.onclick → " în numerar?"
- b.onclick → "Ai verificat în maibank transferul exact de "
- b.onclick → "Respingi plata pentru comanda #"
- b.onclick → alert(error.message)
- b.onclick → "Emailul către elev nu a putut fi trimis"
- adminOrders → "Nouă"
- adminOrders → "În pregătire"
- adminOrders → "Livrată"
- adminOrders → "Anulată"
- sel.onchange → alert(error.message)
- adminOrders → "Eroare afișare comenzi director"
- adminOrders → "Eroare la afișarea comenzilor: "

[index.html:524](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L524)

- renderAdminProducts → "Nu am găsit produse. Încearcă alt cuvânt."

[index.html:531](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L531)

- im.onerror → "📦"
- renderAdminProducts → "📦"

[index.html:536](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L536)

- renderAdminProducts → "Nume produs"

[index.html:537](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L537)

- renderAdminProducts → "Preț MDL"

[index.html:541](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L541)

- renderAdminProducts → "💾 Salvează"

[index.html:545](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L545)

- save.onclick → "Completează numele și un preț valid."
- save.onclick → "admin-product-feedback error"

[index.html:546](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L546)

- save.onclick → "Se salvează..."

[index.html:548](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L548)

- save.onclick → "admin-product-feedback error"
- save.onclick → "💾 Salvează"

[index.html:549](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L549)

- save.onclick → "admin-product-feedback success"
- save.onclick → "💾 Salvează"

[index.html:552](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L552)

- renderAdminProducts → "Preț (MDL)"

[index.html:558](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L558)

- $("saveDays").onclick → msg("daysMessage", error.message)
- $("saveDays").onclick → msg("daysMessage", "Program salvat!")
- $("saveDays").onclick → "Program salvat!"

[index.html:571](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L571)

- renderSubscriptionCount → "Cereri de abonament în așteptare"

[index.html:583](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L583)

- refreshSubscriptionCount → "Nu s-a putut actualiza numărul cererilor de abonament"

[index.html:600](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L600)

- renderProductSuggestionCount → "Număr propuneri de produse"

[index.html:612](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/index.html#L612)

- refreshProductSuggestionCount → "Numărul propunerilor nu a putut fi actualizat"

### `supabase-config.js`

[supabase-config.js:19](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L19)

- window.addEventListener('load') → "Nouă"
- window.addEventListener('load') → "În pregătire"
- window.addEventListener('load') → "Livrată"
- window.addEventListener('load') → "Anulată"

[supabase-config.js:27](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L27)

- window.tracking → "Anulează"
- window.tracking → "Anularea este permisă până la 20:30"
- window.tracking → "❌ Anulează comanda (până la 20:30)"
- b.onclick → confirm('Anulezi comanda #'+o.id+'?')
- b.onclick → "Anulezi comanda #"
- b.onclick → alert(error.message)

[supabase-config.js:28](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L28)

- window.history → "Se încarcă..."
- window.history → "Nu există comenzi în istoric."

[supabase-config.js:29](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L29)

- fixAdmin → "↻ Poți reactiva alegând «Nouă»"

[supabase-config.js:31](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L31)

- window.addEventListener('load') → "🛒&lt;span class=\"cart-count\"&gt;0&lt;/span&gt;"
- window.addEventListener('load') → "cart-modal-back hidden"
- window.addEventListener('load') → "cart-modal hidden"
- window.addEventListener('load') → "&lt;div style=\"display:flex;justify-content:space-between\"&gt;&lt;h2&gt;🛍️ Coșul meu&lt;/h2&gt;&lt;button type=\"button\" id=\"closeCartPopup\"&gt;✕&lt;/button&gt;&lt;/div&gt;&lt;div id=\"cartPopupItems\"&gt;&lt;/div&gt;&lt;h3 id=\"cartPopupTotal\"&gt;&lt;/h3&gt;&lt;fieldset class=\"popup-payment-choice\"&gt;&lt;legend&gt;Metodă de plată&lt;/legend&gt;&lt;label&gt;&lt;input type=\"radio\" name=\"popupPaymentMethod\" value=\"mia\" checked&gt; 💳 Card / transfer MIA&lt;/label&gt;&lt;label&gt;&lt;input type=\"radio\" name=\"popupPaymentMethod\" value=\"cash\"&gt; 💵 Cash înainte de comandă&lt;/label&gt;&lt;div id=\"popupCashInfo\" hidden&gt;&lt;small&gt;Cash: sună sau trimite SMS la &lt;a href=\"tel:+37360965556\"&gt;+373 60 965 556&lt;/a&gt;. Ne întâlnim, achiți înainte și apoi confirmăm comanda. Pregătește suma exactă; nu promitem rest.&lt;/small&gt;&lt;/div&gt;&lt;div id=\"popupCashContact\" hidden&gt;&lt;a href=\"tel:+37360965556\"&gt;📞 Sună&lt;/a&gt; · &lt;a href=\"sms:+37360965556?body=Buna%21%20Vreau%20sa%20platesc%20cash%20pentru%20comanda%20ShopInternat.%20Unde%20ne%20intalnim%3F\"&gt;✉️ Trimite SMS&lt;/a&gt;&lt;/div&gt;&lt;p id=\"popupPaymentNotice\"&gt;Transferă suma prin MIA la &lt;a href=\"tel:+37360965556\"&gt;+373 60 965 556&lt;/a&gt; înainte de a trimite comanda.&lt;/p&gt;&lt;/fieldset&gt;&lt;button id=\"popupCheckout\" type=\"button\"&gt;Trimite comanda&lt;/button&gt;"
- updatePopupPayment → "1. Sună sau trimite SMS. 2. Ne întâlnim și achiți cash. 3. După plată trimite comanda online. Directorul va confirma încasarea."
- updatePopupPayment → "Transferă suma prin MIA la +373 60 965 556 înainte de a trimite comanda."

[supabase-config.js:32](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L32)

- sync → " MDL"
- sync → "Coșul este gol."
- sync → " MDL · Se calculează reducerea..."
- supabaseClient.rpc('shop_rewards_quote',{p_items:items,p_choice:typeof rewardChoice==='undefined'?'auto':rewardChoice}).then(callback) → " MDL · Reducerea indisponibilă"
- supabaseClient.rpc('shop_rewards_quote',{p_items:items,p_choice:typeof rewardChoice==='undefined'?'auto':rewardChoice}).then(callback) → " MDL · Reducere: −"
- supabaseClient.rpc('shop_rewards_quote',{p_items:items,p_choice:typeof rewardChoice==='undefined'?'auto':rewardChoice}).then(callback) → " MDL · De plată: "
- supabaseClient.rpc('shop_rewards_quote',{p_items:items,p_choice:typeof rewardChoice==='undefined'?'auto':rewardChoice}).then(callback) → " MDL"
- sync → "🥛 Adaugă lapte pentru cereale"
- sync → "🥤 Adaugă un suc lângă snacksuri"
- sync → "🍪 Adaugă biscuiți la ceai"
- sync → "🥛 Adaugă lapte la biscuiți"
- sync → "+ Adaugă"
- sync → "💡 Se potrivesc cu produsele tale"

[supabase-config.js:33](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L33)

- bind → "#products .product button:not([data-cart-bound])"

[supabase-config.js:37](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L37)

- howItWorks → "Cum funcționează aplicația"
- openPanel('Cum funcționează aplicația') → "💳 Abonamente — 30 sau 100 MDL"
- openPanel('Cum funcționează aplicația') → "Alege abonamentul zilnic de 30 MDL, valabil până la 23:59 în ziua activării, sau abonamentul săptămânal de 100 MDL, valabil 7 zile. Achită prin MIA și așteaptă aprobarea directorului. Produsele se achită separat."
- openPanel('Cum funcționează aplicația') → "🛒 O comandă pe zi"
- openPanel('Cum funcționează aplicația') → "Poți plasa maximum o comandă pe zi. Dacă îți anulezi singur comanda înainte de termen, poți încerca să plasezi alta. Dacă directorul o anulează, nu mai poți comanda în aceeași zi decât dacă directorul reactivează comanda."
- openPanel('Cum funcționează aplicația') → "📅 Zilele de comandă"
- openPanel('Cum funcționează aplicația') → "Comenzile se fac luni, marți, joi și vineri, în zilele în care magazinul este disponibil."
- openPanel('Cum funcționează aplicația') → "🕗 Ora-limită și livrarea"
- openPanel('Cum funcționează aplicația') → "Plasează sau anulează comanda până la ora 20:00 (ora Moldovei), cât timp comanda este nouă sau în pregătire. Livrarea este estimată în jurul orei 21:00–21:30."
- openPanel('Cum funcționează aplicația') → "📦 Cum primești produsele"
- openPanel('Cum funcționează aplicația') → "Alegi produsele, trimiți comanda, iar directorul cumpără și organizează livrarea. Urmărești starea comenzii în aplicație: Nouă → În pregătire → În livrare → Livrată."

[supabase-config.js:38](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L38)

- openPanel('Propune un produs') → "Ce produs ai vrea să adăugăm în magazin? Trimite propunerea, iar directorul o va vedea."
- openPanel('Propune un produs') → "Numele produsului"
- openPanel('Propune un produs') → "Detalii opționale: marcă, aromă, gramaj…"
- openPanel('Propune un produs') → "Trimite propunerea"
- form.onsubmit → "Conectează-te pentru a trimite o propunere."
- form.onsubmit → "Mulțumim! Propunerea a fost trimisă directorului."

[supabase-config.js:39](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L39)

- openPanel('Propunerile de produse') → "Se încarcă…"
- openPanel('Propunerile de produse') → "Nu există propuneri încă."
- openPanel('Propunerile de produse') → "Fără detalii"

[supabase-config.js:40](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L40)

- addLinks → "📖 Cum funcționează aplicația"
- addLinks → "💡 Propune un produs"

[supabase-config.js:43](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L43)

- window.addEventListener('load') → "💡 Propuneri de produse"

[supabase-config.js:54](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L54)

- mySubscription → "💳 Abonamentul meu"
- mySubscription → line(p, 'Conectează-te pentru a vedea abonamentul.')
- mySubscription → "Conectează-te pentru a vedea abonamentul."
- mySubscription → line(p, error.message)
- mySubscription → line(p, '✅ Abonament activ până la '+date(active.expires_at))
- mySubscription → "✅ Abonament activ până la "
- mySubscription → line(p, '⏳ Confirmarea plății este în așteptarea directorului.')
- mySubscription → "⏳ Confirmarea plății este în așteptarea directorului."
- mySubscription → line(p, 'Abonamentul tău nu este activ.')
- mySubscription → "Abonamentul tău nu este activ."

[supabase-config.js:55](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L55)

- mySubscription → "&lt;strong&gt;Alege abonamentul: 30 MDL/zi sau 100 MDL/7 zile&lt;/strong&gt;"
- mySubscription → line(box, 'Achită prin MIA către numărul '+PHONE+'. Produsele se achită separat.')
- mySubscription → "Achită prin MIA către numărul "
- mySubscription → ". Produsele se achită separat."
- mySubscription → "📋 Copiază numărul MIA"
- btn(box) → alert('Numărul a fost copiat.')
- btn(box) → "Numărul a fost copiat."
- btn(box) → alert('Număr MIA: '+PHONE)
- btn(box) → "Număr MIA: "

[supabase-config.js:56](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L56)

- mySubscription → "&lt;option value=\"30\"&gt;Zilnic — 30 MDL (până la 23:59 în ziua activării)&lt;/option&gt;&lt;option value=\"100\"&gt;Săptămânal — 100 MDL (7 zile)&lt;/option&gt;"
- mySubscription → line(p, 'După ce ai făcut transferul, apasă butonul de mai jos. Directorul va verifica încasarea în maibank înainte să aprobe.')
- mySubscription → "După ce ai făcut transferul, apasă butonul de mai jos. Directorul va verifica încasarea în maibank înainte să aprobe."
- mySubscription → "Am achitat — trimite cererea"
- btn(p) → confirm('Confirmi că ai transferat '+choice.value+' MDL prin MIA?')
- btn(p) → "Confirmi că ai transferat "
- btn(p) → " MDL prin MIA?"
- btn(p) → alert(error.message)
- btn(p) → "Notificarea abonamentului nu a putut fi trimisă"
- btn(p) → alert('Cererea a fost trimisă directorului.')
- btn(p) → "Cererea a fost trimisă directorului."

[supabase-config.js:57](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L57)

- mySubscription → "Istoricul abonamentelor"
- mySubscription → "În așteptare"
- mySubscription → " MDL · "
- mySubscription → " · expiră "

[supabase-config.js:59](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L59)

- adminSubscriptions → "💳 Cereri de abonament"
- adminSubscriptions → line(p, 'Acces doar pentru director.')
- adminSubscriptions → "Acces doar pentru director."
- adminSubscriptions → line(p, error.message)
- adminSubscriptions → line(p, 'Nu sunt cereri noi.')
- adminSubscriptions → "Nu sunt cereri noi."
- adminSubscriptions → line(row, s.amount+' MDL · MIA · cerere '+date(s.requested_at))
- adminSubscriptions → " MDL · MIA · cerere "
- adminSubscriptions → line(row, '📅 Flex 3 zile: '+s.flex_dates.map(d=&gt;d.split('-').reverse().join('.')).join(', '))
- adminSubscriptions → "📅 Flex 3 zile: "
- adminSubscriptions → line(row, '📅 Flex 3 zile (abonament anterior): '+s.flex_days.map(d=&gt;['Lu','Ma','Mi','Jo','Vi','Sâ','Du'][d-1]).join(', ')+' · săptămâna '+s.flex_week_start)
- adminSubscriptions → "📅 Flex 3 zile (abonament anterior): "
- s.flex_days.map(callback) → "Sâ"
- adminSubscriptions → " · săptămâna "
- adminSubscriptions → line(row, 'Verifică transferul în maibank înainte de aprobare.')
- adminSubscriptions → "Verifică transferul în maibank înainte de aprobare."
- adminSubscriptions → "✓ Confirmă plata și activează "
- review → confirm(ok?'Ai verificat în maibank că ai primit '+s.amount+' MDL de la această persoană?':'Respingi cererea?')
- review → "Ai verificat în maibank că ai primit "
- review → " MDL de la această persoană?"
- review → "Respingi cererea?"
- review → alert(error.message)
- review → "Email abonament indisponibil"
- adminSubscriptions → "Cereri procesate"
- adminSubscriptions → " · până la "

[supabase-config.js:60](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L60)

- adminRegisteredUsers → "👥 Utilizatori înregistrați"
- adminRegisteredUsers → line(p, 'Autentificare necesară.')
- adminRegisteredUsers → "Autentificare necesară."
- adminRegisteredUsers → line(p, 'Acces permis doar directorului.')
- adminRegisteredUsers → "Acces permis doar directorului."

[supabase-config.js:61](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L61)

- adminRegisteredUsers → line(p, 'Lista conturilor înregistrate în ShopInternat. Parolele Google nu sunt accesibile.')
- adminRegisteredUsers → "Lista conturilor înregistrate în ShopInternat. Parolele Google nu sunt accesibile."

[supabase-config.js:62](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L62)

- adminRegisteredUsers → "Caută nume, Gmail sau cameră"
- adminRegisteredUsers → "Caută utilizatori"

[supabase-config.js:64](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L64)

- adminRegisteredUsers → line(results, 'Nu am putut încărca utilizatorii: '+error.message)
- adminRegisteredUsers → "Nu am putut încărca utilizatorii: "

[supabase-config.js:65](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L65)

- render → " utilizatori din "
- render → "Utilizator fără nume"
- render → line(card, '📧 '+(u.email||'Email indisponibil'))
- render → "📧 "
- render → "Email indisponibil"
- render → line(card, '🚪 Camera '+(u.room_number||'nespecificată'))
- render → "🚪 Camera "
- render → "nespecificată"
- render → "În așteptare"
- render → "Fără abonament"
- render → line(card, '💳 '+u.subscription_plan+' · '+status)
- render → "💳 "
- render → line(card, '⏳ Expiră: '+date(u.subscription_expires_at))
- render → "⏳ Expiră: "
- render → line(card, '⏳ Expirare: '+(u.subscription_status==='pending'?'după aprobare':'nu există abonament activ'))
- render → "⏳ Expirare: "
- render → "după aprobare"
- render → "nu există abonament activ"
- render → line(card, '📅 Zile Flex: '+u.flex_dates.map(d=&gt;d.split('-').reverse().join('.')).join(', '))
- render → "📅 Zile Flex: "
- render → line(card, 'Înregistrat: '+(u.created_at?date(u.created_at):'dată indisponibilă'))
- render → "dată indisponibilă"
- render → line(results, 'Nu am găsit utilizatori pentru această căutare.')
- render → "Nu am găsit utilizatori pentru această căutare."

[supabase-config.js:66](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L66)

- install → "💳 Abonamentul meu"
- install → "💳 Abonamente · aprobări"
- install → "👥 Utilizatori înregistrați"

[supabase-config.js:91](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L91)

- showCheckoutNotice → "Abonament necesar"
- showCheckoutNotice → "Comanda nu a fost trimisă"
- showCheckoutNotice → "Programul comenzilor"
- showCheckoutNotice → "Cerere înregistrată"
- showCheckoutNotice → "Informație despre comandă"

[supabase-config.js:93](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L93)

- showCheckoutNotice → "Nu poți trimite comanda deoarece nu ai un abonament activ. Pentru a putea comanda, intră în secțiunea „Abonamentul meu” și activează un abonament."

[supabase-config.js:98](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L98)

- showCheckoutNotice → "Am înțeles"

[supabase-config.js:105](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/supabase-config.js#L105)

- showCheckoutNotice → "Vezi abonamentul"

### `admin.html`

[admin.html:7](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L7)

- HTML → "ShopInternat Admin"

[admin.html:32](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L32)

- HTML → "🛒 ShopInternat Admin"

[admin.html:37](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L37)

- HTML → "Autentificare"

[admin.html:39](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L39)

- Atribut HTML → "Email"

[admin.html:40](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L40)

- Atribut HTML → "Parolă"

[admin.html:41](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L41)

- HTML → "Conectare"

[admin.html:47](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L47)

- HTML → "Panou administrator"

[admin.html:48](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L48)

- HTML → "Gestionează produsele magazinului."

[admin.html:49](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L49)

- HTML → "Deconectare"

[admin.html:53](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L53)

- HTML → "Adaugă produs"

[admin.html:55](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L55)

- Atribut HTML → "Numele produsului"

[admin.html:56](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L56)

- Atribut HTML → "Categorie"

[admin.html:57](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L57)

- Atribut HTML → "Preț MDL"

[admin.html:58](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L58)

- Atribut HTML → "Unitate (buc, kg, g, L)"

[admin.html:59](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L59)

- Atribut HTML → "Link imagine https://..."

[admin.html:61](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L61)

- HTML → "Disponibil"

[admin.html:64](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L64)

- HTML → "Salvează produsul"

[admin.html:65](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L65)

- HTML → "Anulează editarea"

[admin.html:70](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L70)

- HTML → "Produse"

[admin.html:71](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L71)

- Atribut HTML → "Caută produs..."

[admin.html:72](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L72)

- HTML → "Reîncarcă lista"

[admin.html:118](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L118)

- $("loginForm").addEventListener("submit") → status("")

[admin.html:127](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L127)

- $("loginForm").addEventListener("submit") → status("Autentificare eșuată: "+error.message)
- $("loginForm").addEventListener("submit") → "Autentificare eșuată: "

[admin.html:133](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L133)

- $("loginForm").addEventListener("submit") → status("Nu ai acces de administrator.")

[admin.html:139](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L139)

- $("loginForm").addEventListener("submit") → status("Autentificare reușită!")
- $("loginForm").addEventListener("submit") → "Autentificare reușită!"

[admin.html:148](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L148)

- $("logout").onclick → status("Te-ai deconectat.")

[admin.html:160](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L160)

- loadProducts → status("Eroare la încărcare: "+error.message)
- loadProducts → "Eroare la încărcare: "

[admin.html:178](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L178)

- renderProducts → "Nu există produse în listă."

[admin.html:192](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L192)

- renderProducts → "Fără categorie"

[admin.html:207](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L207)

- renderProducts → "Editează"

[admin.html:212](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L212)

- renderProducts → "Activează"

[admin.html:234](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L234)

- startEdit → "Editează produsul"

[admin.html:242](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L242)

- resetForm → "Adaugă produs"

[admin.html:263](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L263)

- $("productForm").addEventListener("submit") → status("Verifică numele și prețul.")
- $("productForm").addEventListener("submit") → "Verifică numele și prețul."

[admin.html:279](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L279)

- $("productForm").addEventListener("submit") → status("Produs salvat cu succes!")
- $("productForm").addEventListener("submit") → "Produs salvat cu succes!"

[admin.html:283](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L283)

- $("productForm").addEventListener("submit") → status("Eroare la salvare: "+err.message)

[admin.html:297](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L297)

- toggleProduct → status("Nu s-a putut modifica produsul: "+(error?.message||"Acces refuzat"))
- toggleProduct → "Nu s-a putut modifica produsul: "
- toggleProduct → "Acces refuzat"

[admin.html:301](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L301)

- toggleProduct → status("Disponibilitate actualizată.")
- toggleProduct → "Disponibilitate actualizată."

[admin.html:306](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L306)

- deleteProduct → confirm("Ștergi definitiv produsul "+p.name+"?")
- deleteProduct → "Ștergi definitiv produsul "

[admin.html:315](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L315)

- deleteProduct → status("Nu s-a putut șterge produsul: "+(error?.message||"Acces refuzat"))
- deleteProduct → "Nu s-a putut șterge produsul: "
- deleteProduct → "Acces refuzat"

[admin.html:319](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/admin.html#L319)

- deleteProduct → status("Produs șters.")
- deleteProduct → "Produs șters."

### `rewards-preview.html`

[rewards-preview.html:1](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/rewards-preview.html#L1)

- HTML → "ShopInternat — laborator reduceri"

[rewards-preview.html:2](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/rewards-preview.html#L2)

- HTML → "🛍️ ShopInternat — test reduceri"
- HTML → "Laborator gratuit, separat de comenzile reale"

[rewards-preview.html:3](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/rewards-preview.html#L3)

- HTML → "⚠️ Simulare, nu comandă reală."
- HTML → "Nu trimite bani. Datele și reducerile de aici sunt fictive și nu se salvează în Supabase."

[rewards-preview.html:4](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/rewards-preview.html#L4)

- HTML → "Conturi pentru test"
- HTML → "Alege scenariul. Sunt date simulate, fără modificări ale conturilor sau comenzilor reale."
- HTML → "[adresă configurată / adresă din exemplul sursă] — 5 comenzi"
- HTML → "[adresă configurată / adresă din exemplul sursă] — 0 comenzi"
- HTML → "Alege un cont de test."
- HTML → "1. Simulează coșul"
- HTML → "Subtotal produse (MDL)"
- HTML → "Comenzi anterioare"
- HTML → "🎁 Client fidel — 10 MDL"
- HTML → "👥 Prieten — 5 MDL"
- HTML → "Alege reducerea"
- HTML → "Produse"
- HTML → "—"
- HTML → "Reducere"
- HTML → "Total de plată"
- HTML → "Scoate reducerea"

[rewards-preview.html:5](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/rewards-preview.html#L5)

- HTML → "2. Metodă de plată"
- HTML → "💳 Transfer MIA"
- HTML → "💵 Cash înainte de comandă"
- HTML → "📞 Sună +373 60 965 556"
- HTML → "·"
- HTML → "✉️ Trimite SMS"
- HTML → "Simulează trimiterea comenzii"

[rewards-preview.html:6](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/rewards-preview.html#L6)

- HTML → "3. Simulează invitația unui prieten"
- HTML → "Codurile de mai jos sunt fictive. Nu creează recompense reale."
- HTML → "Codul persoanei care invită"
- HTML → "Codul persoanei invitate"
- HTML → "Prima comandă a prietenului"
- HTML → "Comanda este livrată"
- HTML → "Plata este confirmată"
- HTML → "Verifică invitația"

[rewards-preview.html:7](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/rewards-preview.html#L7)

- HTML → "4. Fidelitate și invitații"
- HTML → "🎁 La fiecare 5 comenzi livrate și achitate:"
- HTML → "10 MDL"
- HTML → "."
- HTML → "👥 După prima comandă eligibilă, achitată și livrată a unui prieten invitat:"
- HTML → "5 MDL pentru fiecare"
- HTML → "✨ Prima comandă de minimum 50 MDL:"
- HTML → "5 MDL"
- HTML → "Această pagină simulează scenariile, separat de comenzile reale. Sistemul real de reduceri se verifică în versiunea de test a magazinului."

[rewards-preview.html:9](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/rewards-preview.html#L9)

- money → " MDL"

[rewards-preview.html:10](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/rewards-preview.html#L10)

- render → "Client fidel — 10 MDL"
- render → "Invită un prieten — 5 MDL"
- render → "Prima comandă — 5 MDL"
- render → "Automat — cea mai mare reducere"
- render → "Fără reducere"
- render → "Comenzi livrate și achitate (simulate): "
- render → " • Progres spre următoarea recompensă: "
- render → "1. Sună sau trimite SMS. 2. Ne întâlnim și achiți înainte. 3. După plată confirmăm comanda. Nu promitem rest."
- render → "Transferă suma exactă prin MIA înainte de trimiterea comenzii."

[rewards-preview.html:11](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/rewards-preview.html#L11)

- $('testLoyal').onclick → "SIMULARE: [adresă configurată / adresă din exemplul sursă] · 5 comenzi eligibile · bonus fidelitate 10 MDL"
- $('testNew').onclick → "SIMULARE: [adresă configurată / adresă din exemplul sursă] · 0 comenzi · bun venit 5 MDL la subtotal ≥ 50 MDL"
- $('refTest').onclick → "✅ Simulare: 5 MDL pentru fiecare persoană. Nu s-au creat recompense reale."
- $('refTest').onclick → "❌ Invitație neeligibilă: coduri diferite de 8–16 caractere (litere/cifre), prima comandă, livrare și plată confirmată sunt obligatorii."
- $('simulate').onclick → "✅ Simulare reușită: "
- $('simulate').onclick → "cash înainte de comandă"
- $('simulate').onclick → "MIA"
- $('simulate').onclick → ". Nu a fost plasată nicio comandă reală."

### `api/notify.js`

[api/notify.js:2](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L2)

- handler → "Method not allowed"

[api/notify.js:5](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L5)

- handler → "Authentication required"

[api/notify.js:7](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L7)

- handler → "Invalid order"

[api/notify.js:9](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L9)

- handler → "Email configuration missing"

[api/notify.js:12](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L12)

- handler → "Invalid session"

[api/notify.js:15](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L15)

- handler → "Order lookup failed"

[api/notify.js:17](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L17)

- handler → "Order not found"

[api/notify.js:21](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L21)

- handler → "Could not register notification"

[api/notify.js:26](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L26)

- finish → "Notification completion failed"

[api/notify.js:29](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L29)

- (order.order_items||[]).map(callback) → " MDL/buc)"

[api/notify.js:30](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L30)

- handler → "MIA / transfer"

[api/notify.js:31](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L31)

- handler → "Cerere nouă de comandă ("
- handler → "Nespecificată"
- handler → "în numerar"
- handler → "în maibank"
- handler → " MDL"

[api/notify.js:32](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L32)

- handler → "🛒 Comandă nouă ShopInternat #"

[api/notify.js:34](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L34)

- handler → "Resend rejected"

[api/notify.js:36](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L36)

- handler → "Email service rejected message"

[api/notify.js:39](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L39)

- handler → "Notification confirmation failed"

[api/notify.js:41](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify.js#L41)

- handler → "Notification error"
- handler → "Notification failed"

### `api/notify-subscription.js`

[api/notify-subscription.js:2](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-subscription.js#L2)

- handler → "Method not allowed"

[api/notify-subscription.js:5](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-subscription.js#L5)

- handler → "Authentication required"

[api/notify-subscription.js:7](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-subscription.js#L7)

- handler → "Email configuration missing"

[api/notify-subscription.js:10](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-subscription.js#L10)

- handler → "Invalid session"

[api/notify-subscription.js:13](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-subscription.js#L13)

- handler → "Subscription lookup failed"

[api/notify-subscription.js:15](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-subscription.js#L15)

- handler → "No pending request"

[api/notify-subscription.js:17](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-subscription.js#L17)

- handler → "Request is not recent"

[api/notify-subscription.js:20](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-subscription.js#L20)

- handler → "Cerere nouă de abonament #"
- handler → "Nespecificată"
- handler → "\nSumă declarată: "
- handler → " MDL\nData: "
- handler → "\n\nVerifică plata MIA în maibank înainte de aprobare."

[api/notify-subscription.js:21](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-subscription.js#L21)

- handler → "💳 Cerere nouă de abonament ShopInternat #"

[api/notify-subscription.js:22](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-subscription.js#L22)

- handler → "Subscription email failed"
- handler → "Email service rejected message"

[api/notify-subscription.js:24](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-subscription.js#L24)

- handler → "Subscription notification error"
- handler → "Notification failed"

### `api/notify-decision.js`

[api/notify-decision.js:2](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L2)

- handler → "Method not allowed"

[api/notify-decision.js:6](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L6)

- handler → "Invalid request"

[api/notify-decision.js:8](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L8)

- handler → "Email not configured"

[api/notify-decision.js:10](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L10)

- handler → "Invalid session"

[api/notify-decision.js:13](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L13)

- handler → "Director only"

[api/notify-decision.js:16](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L16)

- handler → "Request lookup failed"

[api/notify-decision.js:17](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L17)

- handler → "Not found"

[api/notify-decision.js:19](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L19)

- handler → "Not reviewed"

[api/notify-decision.js:21](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L21)

- handler → "Email lookup failed"

[api/notify-decision.js:23](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L23)

- handler → "Customer email unavailable"

[api/notify-decision.js:26](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L26)

- handler → "Plata a fost confirmată pentru "
- handler → "Cererea a fost respinsă pentru "
- handler → ".\nSumă: "
- handler → " MDL.\n"
- handler → "Directorul va pregăti comanda."
- handler → "Abonamentul a fost activat."
- handler → "Contactează directorul pentru detalii."

[api/notify-decision.js:27](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L27)

- handler → "✅ Aprobat: "
- handler → "❌ Respins: "

[api/notify-decision.js:28](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L28)

- handler → "Decision email rejected"
- handler → "Email provider rejected message"

[api/notify-decision.js:30](https://github.com/Davidbulbas/Shopinternat/blob/4ddb91d76cb802c5852f07a9de26c1ec5fe616bd/api/notify-decision.js#L30)

- handler → "Decision email error"
- handler → "Notification failed"

## Mesaje explicite din definițiile Supabase live

#### `public.begin_shop_order_email(p_order_id bigint)`

- `if v_uid is null then raise exception 'Autentificare obligatorie'; end if;`
- `if not exists(select 1 from public.orders where id=p_order_id and user_id=v_uid) then raise exception 'Comanda nu aparține utilizatorului'; end if;`

#### `public.cancel_my_shop_order(p_order_id bigint)`

- `if v_user is null then raise exception 'Autentificare obligatorie'; end if;`
- `if v_local::time >= time '20:40' then raise exception 'Anularea este permisă doar până la 20:40 (ora Moldovei)'; end if;`
- `if not found then raise exception 'Comanda nu a fost găsită'; end if;`
- `if v_status not in ('new','preparing') then raise exception 'Comanda nu mai poate fi anulată. Contactează directorul.'; end if;`

#### `public.claim_shop_order_email(p_order_id bigint)`

- `if v_uid is null then raise exception 'Autentificare obligatorie'; end if;`
- `if not exists(select 1 from public.orders where id=p_order_id and user_id=v_uid) then raise exception 'Comanda nu aparține utilizatorului'; end if;`

#### `public.edit_my_shop_order(p_order_id bigint, p_items jsonb)`

- `if v_user is null then raise exception 'Autentificare obligatorie';end if;`
- `if v_local::time>=time '20:40' then raise exception 'Editarea este permisă doar până la 20:40 (ora Moldovei)';end if;`
- `if not found then raise exception 'Comanda nu a fost găsită';end if;`
- `if v_status not in ('new','preparing') then raise exception 'Această comandă nu mai poate fi editată';end if;`
- `if (select (created_at at time zone 'Europe/Chisinau')::date from public.orders where id=p_order_id)<>v_local::date then raise exception 'Poți edita doar comanda de astăzi';end if;`
- `if jsonb_typeof(p_items)<>'array' or jsonb_array_length(p_items)=0 or jsonb_array_length(p_items)>50 then raise exception 'Lista de produse este invalidă';end if;`
- `if exists(select 1 from jsonb_array_elements(p_items) x group by x->>'product_id' having count(*)>1) then raise exception 'Produs duplicat';end if;`
- `if not found then raise exception 'Produs indisponibil';end if;`
- `if v_qty<=0 or v_qty>100 or (v_product.unit='kg' and (v_qty*1000<>trunc(v_qty*1000) or v_qty<0.05 or v_qty>10)) or (v_product.unit is distinct from 'kg' and (v_qty<>trunc(v_qty) or v_qty>50)) then raise exception 'Cantitate invalidă';end if;`

#### `public.finish_shop_order_email(p_order_id bigint, p_token text, p_success boolean)`

- `if v_uid is null then raise exception 'Autentificare obligatorie'; end if;`
- `if not exists(select 1 from public.orders where id=p_order_id and user_id=v_uid) then raise exception 'Comanda nu aparține utilizatorului'; end if;`

#### `public.guard_shop_flex_approval()`

- `if cardinality(new.flex_dates)<>3 or exists(select 1 from unnest(new.flex_dates) d where d<(now() at time zone 'Europe/Chisinau')::date or extract(isodow from d)=6) then raise exception 'Datele Flex sunt invalide sau au trecut';end if;`
- `if new.flex_week_start is null or new.flex_days is null then raise exception 'Zile Flex lipsă';end if;`
- `if (now() at time zone 'Europe/Chisinau')::date>new.flex_week_start+6 then raise exception 'Săptămâna Flex a expirat';end if;`

#### `public.guard_shop_flex_order()`

- `raise exception 'Abonamentul Flex permite comenzi doar în cele 3 zile selectate';end if;return new;`

#### `public.guard_shop_order_payment()`

- `raise exception 'Folosește confirmarea plății pentru schimbarea statutului';end if;`
- `raise exception 'Confirmă plata înainte de pregătirea comenzii';end if;`

#### `public.guard_shop_payment_method()`

- `then raise exception 'Metoda de plată poate fi stabilită doar la plasarea comenzii'; end if;`

#### `public.place_shop_order(p_items jsonb)`

- `if v_user is null then raise exception 'Autentificare obligatorie'; end if;`
- `if not exists(select 1 from public.shop_subscriptions s where s.user_id=v_user and s.status='approved' and s.starts_at<=now() and s.expires_at>now()) then raise exception 'Abonamentul tău nu este activ. Achită 100 MDL prin MIA și solicită aprobarea directorului din Abonamentul meu.'; end if;`
- `if not exists(select 1 from public.shop_schedule where weekday=extract(isodow from v_local)::smallint and enabled=true) then raise exception 'Astăzi nu se primesc comenzi. Verifică programul magazinului.'; end if;`
- `if v_local::time >= time '20:40' and not (v_local >= timestamp '2026-11-16 20:43:35' and v_local < timestamp '2026-11-16 20:48:35') then raise exception 'Comenzile se închid la 20:40 (ora Moldovei)'; end if;`
- `if exists(select 1 from public.orders where user_id=v_user and (status <> 'cancelled' or cancelled_by is distinct from 'client') and (created_at at time zone 'Europe/Chisinau')::date=v_local::date) then raise exception 'Ai plasat deja o comandă astăzi'; end if;`
- `if not exists(select 1 from public.profiles where id=v_user and length(trim(coalesce(phone,'')))>=6 and length(trim(coalesce(room_number,'')))>0) then raise exception 'Completează telefonul și camera'; end if;`
- `if jsonb_typeof(p_items)<>'array' or jsonb_array_length(p_items)=0 or jsonb_array_length(p_items)>50 then raise exception 'Coș invalid'; end if;`
- `if not found then raise exception 'Produs indisponibil'; end if;`
- `if v_qty<=0 or v_qty>100 or (v_product.unit='kg' and (v_qty*1000<>trunc(v_qty*1000) or v_qty<0.05 or v_qty>10)) or (v_product.unit is distinct from 'kg' and (v_qty<>trunc(v_qty) or v_qty>50)) then raise exception 'Cantitate invalidă'; end if;`

#### `public.place_shop_order_with_method(p_items jsonb, p_method text)`

- `if v_uid is null then raise exception 'Autentificare obligatorie'; end if;`
- `raise exception 'Metodă de plată invalidă';`
- `if not found then raise exception 'Comanda nu a putut fi actualizată'; end if;`

#### `public.prevent_reopening_cancelled_shop_order()`

- `then raise exception 'Doar directorul poate reactiva o comandă anulată de director'; end if;`

#### `public.request_shop_flex_dates(p_dates date[])`

- `if v_uid is null then raise exception 'Autentificare necesară';end if;`
- `if (now() at time zone 'Europe/Chisinau')::time >= time '20:40' then raise exception 'Cererile de abonament se închid la 20:40 (ora Moldovei)';end if;`
- `if p_dates is null or cardinality(p_dates)<>3 or (select count(distinct d) from unnest(p_dates) d)<>3 or exists(select 1 from unnest(p_dates) d where d is null or d<v_today or extract(isodow from d)=6) then raise exception 'Alege exact 3 date viitoare diferite, fără sâmbătă';end if;`
- `if exists(select 1 from public.shop_subscriptions s where s.user_id=v_uid and (s.status='pending' or (s.status='approved' and s.expires_at>now()))) then raise exception 'Ai deja un abonament activ sau în așteptare';end if;`
- `if (select count(*) from public.shop_subscriptions s where s.user_id=v_uid and s.status='rejected')>=3 then raise exception 'Ai atins limita de cereri respinse';end if;`

#### `public.request_shop_flex_subscription(p_days smallint[])`

- `if v_uid is null then raise exception 'Autentificare necesară'; end if;`
- `raise exception 'Alege exact 3 zile diferite, fără sâmbătă'; end if;`
- `if (now() at time zone 'Europe/Chisinau')::time >= time '20:40' then raise exception 'Cererile de abonament se închid la 20:40 (ora Moldovei)';end if;`
- `if exists(select 1 from unnest(p_days) d where v_monday+(d-1)<v_today) then raise exception 'Alege doar zile care nu au trecut';end if;`
- `if exists(select 1 from public.shop_subscriptions s where s.user_id=v_uid and (s.status='pending' or (s.status='approved' and s.expires_at>now()))) then raise exception 'Ai deja un abonament activ sau în așteptare';end if;`
- `if (select count(*) from public.shop_subscriptions s where s.user_id=v_uid and s.status='rejected')>=3 then raise exception 'Ai atins limita de cereri respinse';end if;`

#### `public.request_shop_subscription(p_amount numeric)`

- `if v_uid is null then raise exception 'Autentificare necesară';end if;`
- `if p_amount not in (30,100) or p_amount is null then raise exception 'Tip de abonament invalid';end if;`
- `if (now() at time zone 'Europe/Chisinau')::time >= time '20:40' then raise exception 'Cererile de abonament se închid la 20:40 (ora Moldovei)';end if;`
- `raise exception 'Ai deja un abonament activ sau în așteptare';`
- `raise exception 'Ai atins limita de 3 cereri de abonament respinse. Contactează directorul.';`

#### `public.review_shop_cash_payment(p_order_id bigint, p_approve boolean)`

- `) then raise exception 'Doar directorul poate confirma plata'; end if;`
- `if p_approve is null then raise exception 'Decizie invalidă'; end if;`
- `then raise exception 'Comanda cash nu mai așteaptă confirmarea'; end if;`

#### `public.review_shop_order_payment(p_order_id bigint, p_approve boolean)`

- `if not exists(select 1 from public.profiles where id=v_uid and is_admin=true) then raise exception 'Doar directorul poate confirma plata';end if;`
- `if not found or v_order.payment_status<>'pending' or v_order.status='cancelled' then raise exception 'Cererea nu mai așteaptă confirmarea';end if;`

#### `public.review_shop_subscription(p_id bigint, p_approve boolean)`

- `if not exists(select 1 from public.profiles p where p.id=v_uid and p.is_admin=true) then raise exception 'Doar directorul poate confirma abonamente';end if;`
- `if not found or v_row.status<>'pending' then raise exception 'Cererea nu mai este în așteptare';end if;`

#### `public.shop_admin_registered_users()`

- `if auth.uid() is null or not public.is_shop_admin() then raise exception 'Acces permis doar directorului'; end if;`

#### `public.shop_rewards_accept_referral(p_code text)`

- `if u is null then raise exception 'Autentificare obligatorie'; end if;`
- `if v_code !~ '^[A-Z0-9]{8,16}$' then raise exception 'Cod invalid'; end if;`
- `if exists(select 1 from public.orders where user_id=u) then raise exception 'Codul se introduce înainte de prima comandă'; end if;`
- `if inviter is null or inviter=u then raise exception 'Cod invalid sau propriu'; end if;`
- `if exists(select 1 from shop_rewards_preview.referrals where invited_user_id=u) then raise exception 'Ai folosit deja un cod'; end if;`

#### `public.shop_rewards_checkout(p_items jsonb, p_method text, p_choice text)`

- `if u is null then raise exception 'Autentificare obligatorie'; end if;`
- `if p_method is null or p_method not in ('mia','cash') then raise exception 'Metodă invalidă'; end if;`
- `if (select total from public.orders where id=oid)<>sub then raise exception 'Prețurile s-au schimbat'; end if;`
- `if rid is null then raise exception 'Reducerea a fost folosită între timp'; end if;`

#### `public.shop_rewards_my_code()`

- `if u is null then raise exception 'Autentificare obligatorie'; end if;`

#### `public.shop_rewards_quote(p_items jsonb, p_choice text)`

- `if u is null then raise exception 'Autentificare obligatorie'; end if;`
- `if jsonb_typeof(p_items)<>'array' or jsonb_array_length(p_items) not between 1 and 50 then raise exception 'Coș invalid'; end if;`
- `if exists(select 1 from jsonb_array_elements(p_items) x group by x->>'product_id' having count(*)>1) then raise exception 'Produs duplicat'; end if;`
- `if not found then raise exception 'Produs indisponibil'; end if;`
- `if qty<=0 or qty>100 or (p.unit='kg' and (qty*1000<>trunc(qty*1000) or qty<0.05 or qty>10)) or (p.unit is distinct from 'kg' and (qty<>trunc(qty) or qty>50)) then raise exception 'Cantitate invalidă'; end if;`
- `if not found then raise exception 'Reducerea nu mai este disponibilă'; end if;`

#### `shop_rewards_preview.quote_discount(p_user uuid, p_subtotal numeric, p_choice text)`

- `raise exception 'Invalid quote input';`
- `if not found then raise exception 'Reward unavailable'; end if;`
- `raise exception 'Invalid reward choice';`
