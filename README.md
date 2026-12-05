# Oppimistehtävä 3 – Henkilöstöhakemisto

Sovellusohjelmointi 2

## Sovelluksen kuvaus

Henkilöstöhakemisto on full-stack-sovellus, jossa
käyttäjä voi tarkastella yrityksen henkilöstöä.
Henkilöiden tarkempien yhteystietojen katselu
edellyttää kirjautumista.

Henkilöstötiedot sijaitsevat SQLite-tietokannassa
ja henkilöstökuvat palvelinsovelluksen
staattisina tiedostoina.

## Käytetyt teknologiat

### Palvelinsovellus

- Node.js
- Express
- TypeScript
- Prisma ORM 7
- SQLite
- JSON Web Token (JWT)
- CORS

### Asiakassovellus

- React
- TypeScript
- Vite
- Material UI
- Fetch API
- localStorage

## Sovelluksen toiminnallisuudet

- Henkilöstölista kuvineen ja titteleineen
- Henkilöiden tarkempien tietojen katselu
- Käyttäjän kirjautuminen ja uloskirjautuminen
- JWT-pohjainen autorisointi
- Salasanan tallentaminen tiivisteenä
- Työsuhteen keston laskeminen kokonaisina vuosina
- Keskitetty virheenkäsittely
- Palvelinyhteyden virhetilanteiden käsittely

## Asennus ja käynnistäminen

Sovellus on toteutettu Node.js 24 -versiolla.

### 1. Palvelinsovellus

Siirry server-kansioon:

```bash
cd server
npm ci
```

Luo .env.example-tiedoston perusteella uusi .env-tiedosto.

Luo JWT:n salainen avain seuraavalla komennolla:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Kopioi muodostettu avain .env-tiedoston
JWT_SALAISUUS-muuttujan arvoksi.

Alusta tietokanta ja generoi Prisma Client:

```bash
npx prisma migrate deploy --config prisma7.config.ts
npx prisma generate --config prisma7.config.ts
```

Lisää henkilöstötiedot tietokantaan:

```bash
npx prisma db seed --config prisma7.config.ts
```

Luo testikäyttäjä:

```bash
npx tsx prisma/luoKayttaja.ts
```

Käynnistä palvelinsovellus:

```bash
npm run dev
```

Palvelinsovellus toimii osoitteessa:

http://localhost:3103

### 2. Asiakassovellus

Avaa toinen terminaali projektin pääkansiossa.

```bash
cd client
npm ci
npm run dev
```

Asiakassovellus toimii osoitteessa:

http://localhost:3000

Molempien sovellusten tulee olla käynnissä
samanaikaisesti.

## Testikäyttäjä

- Käyttäjätunnus: Juuseri
- Salasana: passu123

Tunnukset on tarkoitettu ainoastaan
oppimistehtävän paikalliseen testaamiseen.

## REST API

| Metodi | Reitti | Käyttöoikeus |
|--------|--------|-------------|
| GET | /api/henkilot | Avoin |
| GET | /api/henkilot/:id | JWT vaaditaan |
| POST | /api/auth/login | Avoin |

## Virheenkäsittely

Sovellus käsittelee muun muassa seuraavat tilanteet:

- 400: Virheellinen pyyntö
- 401: Virheellinen kirjautuminen tai token
- 404: Henkilötietoja tai reittiä ei löytynyt
- 500: Palvelinvirhe
- Palvelinyhteyden katkeaminen

## Oppimateriaalit

Sovelluksen toteutuksessa on hyödynnetty
Sovellusohjelmointi 2 -opintojakson demoja 1–8,
erityisesti demoja 4–8.

https://github.com/xamk-tk-sovellusohjelmointi/so2-demot