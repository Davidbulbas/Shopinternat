# Verificarea de regresie ShopInternat

Original `4ddb91d76cb802c5852f07a9de26c1ec5fe616bd`. Candidatul folosește o singură foaie de stil comună, legată din trei pagini. Eliminarea elementului `link` din cele trei fișiere reproduce exact octeții originali. Scripturile, markup-ul funcțional, imaginile, datele, API-urile, migrările, SEO și workflow-urile se compară cu Git.

| Flux și sursă | Original și rezultat așteptat | Candidat și verificare |
| --- | --- | --- |
| `index.html` autentificare | Parolă greșită, instrucțiuni Gmail după înregistrare, popup după cerere de recuperare. | Chromium cu Auth fictiv și mesaje originale. Sesiunile reale și livrarea Auth nu au fost exercitate. |
| `loadProducts`, `categories`, `shopProductImageUrl` | Numai articole disponibile, căutarea filtrează, asocierea fotografiei pentru produsul corect. | Chromium înainte/după la șapte lățimi. Cele 95 de JPEG-uri și arhiva au trecut verificarea de fișier. |
| `saveProfile`, `validatePhoneField` | Telefonul scurt este respins și textul de validare este afișat. | Chromium cu profil fictiv. |
| `renderBudgetCombos`, `renderCartSuggestions`, `sync` | Butoane și calcule dependente de catalog, coșul flotant reflectă articolele. | Coșul flotant și articolele testate în Chromium. Recomandările și combinațiile de buget verificate static. |
| `shop_rewards_quote`, `shop_rewards_checkout` | O reducere, opțiune auto/none, reduceri fidelitate, bun venit și invitație. Checkout trimite produse, cantități și metodă fără să furnizeze prețuri. | 24 aserțiuni Node pentru calcule și invitații. Chromium cu răspuns de checkout fictiv. Definițiile RPC live citite din catalog. |
| `checkoutBtn`, `showCheckoutNotice` | Confirmarea plății precede checkout; succes sau eroare apare în popup. Escape îl închide. | Chromium la 20:39, 20:40 și 20:41, cu răspuns de backend simulat. |
| `editShopOrder`, `tracking`, `history`, `reorderShopItems` | Editare înainte de cutoff, blocare la cutoff; anularea cere confirmare, serverul aplică ora; istoricul permite refacerea unei comenzi livrate. | Chromium cu comandă fictivă. Definițiile live pentru anulare și editare consultate. Vezi observația despre eticheta istorică de anulare mai jos. |
| `headerSubscriptionBtn`, `request_shop_subscription`, `request_shop_flex_dates` | Zilnic, săptămânal, Flex cu exact 3 zile. Cererile sunt blocate de la 20:40. | Test Chromium pentru cererea de 30 MDL și Flex înainte, la și după cutoff. Planul de 100 MDL și istoricul au fost verificate static. |
| `schedule`, `loadDays`, regulile RPC | Afișarea zilelor active, validare în ora Chișinăului și calendar administrativ. | Catalog live și interogare read-only doar cu valori de timp. 20:39:59 acceptă trecerea de verificarea orei, 20:40:00 și 20:40:01 o resping. S-a verificat și ora de vară. Chromium: lista de șapte zile din panou. |
| Director, `session` și `adminOrders` | Contul obișnuit primește refuz. Directorul poate vedea catalogul, filtra produsele, aproba o plată MIA și consulta lista de utilizatori. | Chromium cu rol și date fictive. Politicile și trigger-ele live consultate după nume, fără citirea utilizatorilor sau comenzilor. |
| `admin.html` | Catalogul separat rămâne accesibil după validarea administratorului. | Chromium validează afișarea produselor. Adăugarea, editarea și ștergerea sunt verificate în sursa comparată. |
| `rewards-preview.html` | Simulator local cu stările și calculele sale. | Chromium execută scenariul de fidelitate. |
| `api/notify.js`, `api/notify-subscription.js`, `api/notify-decision.js` | Caz de succes, tratarea eșecului Resend, claim/retry, idempotency key, vechime cerere, rol și decizii. | Testele Node înainte/după și patru scenarii adăugate cu HTTP simulat. Zero mesaje reale trimise. |
| Mobil și tabletă | În fiecare lățime se deschid ghidul, catalogul și coșul. | Chromium 320, 360, 390, 430, 768, 1024 și 1280 px. Capturi perechi la 390, 768, 1280 px. |
| Backend integrat | RLS, comenzi reale, trecerea la plată, aprobări, program, emailuri Auth și livrare Resend. | Comparație de cod și metadate. Suita SQL existentă creează ordine și selectează un utilizator, deci nu a rulat în producție. Pentru verificare integrală este necesar un proiect Supabase separat cu schemă actuală și conturi fictive. |

## Execuție

```sh
node --test tests/*.test.mjs
node tests/discount-quote.test.js
node tests/ui-regression.cjs /cale/catre/arbore /cale/catre/capturi before
node tests/ui-regression.cjs . /cale/catre/capturi after
```

Scriptul de browser cere Playwright și Chromium. Se poate indica modulul prin `PLAYWRIGHT_MODULE` și binarul prin `CHROMIUM_BIN`. Rețeaua browserului este interceptată în totalitate, inclusiv CDN, Supabase și API-urile de email. Fixture-urile înregistrează apelurile fără a folosi date reale. Testele mobile emulează dimensiunile și atingerea; dispozitive Android/iOS fizice și Safari nu au fost incluse.

## Observații preexistente

- `supabase-config.js`, suprascrierea `window.tracking`, poate afișa „până la 20:30” pe butonul de anulare, deși `cancel_my_shop_order` verifică 20:40. Aceasta este o etichetă preexistentă a versiunii de referință. Mesajul și regula au fost păstrate conform cerinței de echivalență.
- `supabase-config.js`, `sync`, accesează globalul `cart` și pe ruta separată `/admin.html`. Chromium reproduce `cart is not defined` pe ambele versiuni, iar fluxul de afișare a produselor din admin a funcționat.
- Calea activă `window.history` din extensie filtrează după status, pe când implementarea inițială folosește și `afterCutoff`. Diferența preexistă; am păstrat exact ambele implementări.
