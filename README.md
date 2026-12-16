# Kviz Matura — Vercel (Neon Postgres)

Next.js 16 + Prisma/Postgres aplikacija sa dva moda igranja (učenje i test),
registracijom, statistikom, 24h probnim pristupom i zaštitom od skrejpanja pitanja.

Ovaj repo je **Vercel verzija** — odvojen od Render deploya. Baza je Neon
Postgres, pa oba hosta mogu koristiti istu bazu bez gubljenja podataka.

## Vercel deploy

1. **Neon baza** — na [neon.com](https://neon.com) napravi besplatan projekat i
   kopiraj connection string (`postgresql://...?sslmode=require`).
   Ako već imaš bazu od Render deploya: Render → servis → Environment →
   `DATABASE_URL` (ista vrijednost radi i ovdje).
2. **Vercel** — New Project → Import Git Repository → izaberi
   `adiadnanadi/eksternamatura-vercel`.
3. **Environment Variables** (Production + Preview):

   | Varijabla | Vrijednost |
   | --- | --- |
   | `DATABASE_URL` | Neon connection string (ako je pooled, dodaj i `DIRECT_URL`) |
   | `AUTH_SECRET` | dugi nasumični string (`openssl rand -base64 48`) |
   | `APP_URL` | `https://eksternamatura.vercel.app` |
   | `ADMIN_EMAILS` | emailovi koji imaju pristup `/admin` (npr. tvoj nalog) |
   | `BREVO_API_KEY` | opciono — slanje verifikacionih emailova |

4. **Deploy.** Build automatski radi:

   ```text
   prisma generate → prisma db push → seed (samo ako je baza prazna) → next build
   ```

   Ako je baza već punjena (npr. preko Render deploya), seed se preskače i
   korisnici/historija ostaju netaknuti.

5. Provjeri `https://<domena>/api/quiz/meta` — treba vratiti JSON sa brojem
   pitanja (status 200).

## Pristup i naplata

- Cijena pristupa je **5 KM** i važi **do kraja školske godine** (30.06.).
- Novi korisnik automatski dobija **24 sata** probnog pristupa od registracije.
- U gornjem uglu korisnik vidi preostalo vrijeme (npr. `Pristup: 23h`).
- Kada pristup istekne, prikazuje se ekran **„Aktiviraj pristup“** sa cijenom,
  metodama plaćanja (**AirCash**, **XBON**, **uplata na račun**) i dugmetom
  **„Zatraži podatke za uplatu“**; zahtjev se pojavi u admin panelu.
- Tačni podaci za uplatu se dodaju u `src/lib/pricing.ts` (`PAYMENT_NOTE`) kada
  budu poznati; do tada korisnik dobija generičku poruku.
- Admin panel je na `/admin`. Pristup imaju samo emailovi iz `ADMIN_EMAILS`.
  U panelu je tabela korisnika (ime, email, rok), ručni datum/vrijeme, brzi
  dugmići **+1 / +7 / +30 dana**, **„Do kraja godine“** i opcija **Ukloni**.
- Admin nalog je izuzet od ograničenja pristupa (neograničen), ali i admin
  sesija poštuje pravilo jednog uređaja.
- **Jedan nalog — jedan uređaj:** JWT sadrži `sid`, a `User.activeSessionId`
  čuva samo posljednju sesiju. Novi login automatski odjavljuje prethodni
  uređaj (stari cookie više nije validan).
- Ovo je ručno odobravanje, bez online plaćanja. Stripe/PayPal se može dodati
  kasnije ako zatreba.

## Slanje emailova korisnicima (admin)

U admin panelu (`/admin`), sekcija **„Pošalji email korisnicima“**, admin može
poslati email svim registrovanim korisnicima (ili samo onima sa potvrđenim
emailom / aktivnim pristupom), kao i na **jedan proizvoljan email** preko opcije
**„Drugi email (unesi)“**.

- Emailovi idu preko **Brevo API-ja** (isti ključ kao verifikacija):
  1. Napravi nalog na [brevo.com](https://www.brevo.com) (free plan: 300 emailova/dan).
  2. **Senders & Domains → Senders** — dodaj i potvrdi email pošiljaoca
     (npr. svoj Gmail) ili domen. Trenutni pošiljalac je
     `adnansahanic40@gmail.com` (potvrđen sender).
  3. **Settings → SMTP & API → API Keys** — napravi API key (`xkeysib-...`).
  4. U Vercel → Environment Variables dodaj `BREVO_API_KEY`, opciono
     `BREVO_SENDER_EMAIL` i `BREVO_SENDER_NAME`, pa redeploy.
- Prvo klikni **„Pošalji test meni“** da provjeriš da slanje radi.
- Dugme **„Generiši email“** automatski popuni naslov i poruku gotovim,
  vizuelno lijepim emailom (više varijanti — klikni ponovo za drugu), a
  **„Pregled“** prikaže tačno kako će email izgledati u inboxu.
- **Stil emaila**: `Moderni` (novi tamno-zeleni dizajn za učenike) ili
  `Klasik` (stariji svijetli dizajn) — ako se novi ne svidi, vratiš se na stari
  jednim klikom.
- Formatiranje u poruci: `**podebljano**`, `- stavka liste`, `## podnaslov`;
  prazan red pravi novi pasus, linkovi postaju klikabilni. Na dno se automatski
  dodaje link za odjavu (korisnik može da se odjavi, a odjavljeni se preskaču
  pri slanju).
- Ako `BREVO_API_KEY` nije podešen, dugmad za slanje su zaključana uz uputu.

## Lokalno pokretanje

```bash
npm install
cp .env.example .env        # upiši DATABASE_URL + AUTH_SECRET
npm run db:push             # kreira tabele u Postgres bazi
npm run seed                # ubacuje 1581 pitanje (preskače ako baza nije prazna)
npm run dev                 # http://localhost:3000
```

## Skripte

| Komanda | Opis |
| --- | --- |
| `npm run dev` | razvojni server |
| `npm run build` / `npm start` | produkcijski build / start |
| `npm run db:push` | uskladi šemu baze sa `prisma/schema.prisma` |
| `npm run seed` | ubaci pitanja (idempotentno) |
| `npm run lint` | ESLint provjera |
