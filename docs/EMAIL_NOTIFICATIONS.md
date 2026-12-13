# Notificări prin e-mail ShopInternat

Verificare statică a celor trei handler-e și a declanșatoarelor din frontend. Vercel confirmă `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` și `RESEND_API_KEY` ca variabile sensibile pentru Production și Preview. Valorile nu apar aici. Handler-ele Resend trimit text simplu, fără HTML. Expeditorul comun este `ShopInternat <onboarding@resend.dev>`. Destinatarul de tip director este adresa Gmail configurată în sursă; pentru decizii destinatarul provine din RPC. Substituțiile între acolade reprezintă valori dinamice, fără date personale.

## Comandă nouă

`index.html`, `checkoutBtn` → `api/notify.js`, `handler` după commitul RPC și actualizarea urmăririi, doar cu sesiune. Destinatar este directorul. Se validează POST, Bearer, ID pozitiv și proprietarul comenzii. Profilul poate lipsi. Claim-ul Supabase `begin_shop_order_email` blochează trimiterile duplicate ori aflate în curs. `finish_shop_order_email` marchează succesul sau eliberează claim-ul dacă furnizorul respinge explicit trimiterea. Cheia Resend este `shopinternat-order-{id}`. Lipsa configurării, sesiunii, comenzii, claim-ului sau confirmării are răspuns explicit; UI avertizează separat despre email, iar comanda deja înregistrată rămâne vizibilă.

Subiect `🛒 Comandă nouă ShopInternat #{id}`.

```text
Cerere nouă de comandă ({Cash / numerar | MIA / transfer} de verificat) #{id}
Camera: {room_number | Nespecificată}
Telefon: {phone | Nespecificat}
Client: {email | șir gol}

Produse:
{product_name} × {quantity} ({unit_price la două zecimale} MDL/buc)

Total de verificat {în numerar | în maibank}: {total la două zecimale} MDL
```

## Cerere abonament

`notifySubscriptionByEmail` din `index.html` și acțiunea de trimitere `mySubscription` din `supabase-config.js` apelează `api/notify-subscription.js` după salvarea cererii. Destinatar este directorul. Handler-ul verifică Bearer și sesiunea, citește ultima cerere pending a utilizatorului, acceptă o vechime de 0–10 minute și preia profilul dacă e disponibil. Cheie `shop-subscription-{id}`. Erorile de configurare, autentificare, acces, prospețime și furnizor se raportează prin status HTTP; popup-ul principal diferențiază salvarea de trimiterea emailului.

Subiect `💳 Cerere nouă de abonament ShopInternat #{id}`.

```text
Cerere nouă de abonament #{id}
Nume: {full_name | Nespecificat}
Camera: {room_number | Nespecificată}
Telefon: {phone | Nespecificat}
Email: {email | șir gol}
Sumă declarată: {amount la două zecimale} MDL
Data: {requested_at, ro-RO, Europe/Chisinau}

Verifică plata MIA în maibank înainte de aprobare.
```

## Decizie director

`adminOrders` sau `adminSubscriptions` → `api/notify-decision.js`, după RPC-ul de revizuire. Input tip comandă/abonament plus ID. Se verifică sesiunea și `profiles.is_admin`, rândul și starea aprobată/respinsă. `shop_admin_order_emails` furnizează adresa titularului. Cheie `shop-decision-{type}-{id}-{state}`. Răspunsurile 400–503 disting cererea invalidă, sesiunea, rolul, lipsa configurării sau destinatarului, starea nerevizuită și eroarea furnizorului.

Subiect `{✅ Aprobat: | ❌ Respins: }{comanda | abonamentul} #{id}`.

```text
{Plata a fost confirmată pentru | Cererea a fost respinsă pentru }{comanda | abonamentul} #{id}.
Sumă: {total sau amount la două zecimale} MDL.
{Directorul va pregăti comanda. | Abonamentul a fost activat. | Contactează directorul pentru detalii.}
```

Emailurile Resend de mai sus nu conțin linkuri. Pentru statusuri HTTP și textele integrale ale erorilor vezi [catalogul de mesaje](MESSAGE_CATALOG.md).

## Supabase Auth

`signupBtn` solicită confirmarea prin `auth.signUp`. `forgotPasswordBtn` solicită link de recuperare prin `auth.resetPasswordForEmail` cu redirectul la originea și calea curentă; `openPasswordRecovery` tratează sesiunea de recuperare. Șabloanele, subiectul și expeditorul efectiv Auth sunt administrate în setările proiectului Supabase și lipsesc din Git. Conectorul disponibil expune baza și metadatele proiectului, fără setările Auth/SMTP. Confirmarea lor rămâne deschisă. Gmail este o căsuță destinatar și apare în instrucțiunile UI, iar handler-ele din repo folosesc Resend.
