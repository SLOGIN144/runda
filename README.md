# Runda

Runda je spletna platforma za družabne igre s pitjem (drinking games). Uporabnik si iz predloge ustvari svojo igro, doda svoja vprašanja in pravila ter jo igra s prijatelji. Gostitelj odpre sobo na računalniku, igralci pa se pridružijo s kodo sobe na svojem telefonu.

Šolska projektna naloga, Angular 20.

## Problem

Obstoječe aplikacije za drinking igre imajo slaba, butasta in ponavljajoča se vprašanja, so polne reklam, najboljši paketi vprašanj pa so plačljivi.

Runda je zastonj, brez reklam, vprašanja pa si ustvariš sam ali izbereš igro, ki jo je objavil drug uporabnik.

## Ciljna skupina

Mladi od 16 do 25 let na zabavah in druženjih.

## Funkcionalnosti

- Ustvarjanje sobe s kodo in pridružitev s kodo (vsak igralec na svojem telefonu)
- Tri predloge iger: **Kdo bi najverjetneje** (skrito glasovanje), **Resnica ali izziv** in **Še nikoli nisem**
- Ustvarjanje lastne igre iz predloge: ime, vprašanja, stopnja divjosti (mild, spicy, extreme) in pravila (koliko požirkov za kaj)
- Javne in zasebne igre ter iskanje javnih iger drugih uporabnikov
- Štetje požirkov in lestvica na koncu igre
- Zgodovina iger za prijavljene uporabnike
- Admin plošča za moderiranje: statistika, javne igre, prijavljena vprašanja in uporabniki

Za pozneje: igralci sami predlagajo vprašanja, nove predloge (Skrita misija, Hitri odziv, Kaos kartice), igranje v živo prek WebSocketa.

## Vloge

| Vloga | Račun | Pravice |
|---|---|---|
| Gost (igralec) | ne | vpiše kodo sobe in vzdevek, glasuje, odgovarja |
| Gostitelj | da (registracija, prijava, odjava) | ustvarja in ureja svoje igre, odpre sobo, vodi igro, vidi zgodovino |
| Admin | da | moderira: skrije ali izbriše neprimerna vprašanja in igre, blokira uporabnike |

## Podatkovni model

| Entiteta | Atributi |
|---|---|
| Uporabnik | id, email, uporabniško ime, geslo, vloga (gostitelj, admin) |
| Predloga | id, ime, opis, privzeta pravila |
| Igra | id, ime, opis, avtor, predloga, divjost, javna, pravila, ustvarjena |
| Vprašanje | id, igra, besedilo, tip (resnica ali izziv), divjost |
| Soba | koda, gostitelj, igra, stanje (čaka, igra, končana), datum |
| Igralec | id, vzdevek, soba, požirki |
| Runda | id, soba, vprašanje, zaporedna številka |
| Glas | runda, kdo je glasoval, za koga |

## Zasloni

| Zaslon | Pot | Kdo |
|---|---|---|
| Domov | `/` | vsi |
| Prijava, Registracija | `/prijava`, `/registracija` | gostitelj |
| Moje igre | `/moje-igre` | gostitelj |
| Nova igra, Urejevalnik | `/igra/nova`, `/igra/:id/uredi` | gostitelj |
| Podrobnosti igre | `/igra/:id` | vsi |
| Raziskuj | `/raziskuj` | vsi |
| Zgodovina iger | `/zgodovina` | gostitelj |
| Profil | `/profil` | gostitelj |
| Čakalnica, Igra, Rezultat runde | `/soba/:koda`, `…/igra`, `…/rezultat` | gostitelj (računalnik) |
| Pridruži se, Glasovanje, Prijavi vprašanje | `…/pridruzi`, `…/glas`, `…/prijavi` | igralec (telefon) |
| Admin: vprašanja, igre, uporabniki | `/admin`, `/admin/igre`, `/admin/uporabniki` | admin |
| Stran 404 | vse ostale poti | vsi |

Vsi zasloni so za zdaj statični (podatki so zapisani v HTML), obrazci še ne delujejo.

Dizajn »Za šankom«: temno zelena, medeninasta in krem barva, pisavi Rye (naslovi) in Bitter (besedilo), ilustracije v slogu starega bara.

### Posnetki zaslonov

| Domov | Moje igre |
|---|---|
| ![Domov](docs/posnetki/domov.png) | ![Moje igre](docs/posnetki/moje-igre.png) |
| **Čakalnica** | **Igra** |
| ![Čakalnica](docs/posnetki/cakalnica.png) | ![Igra](docs/posnetki/igra.png) |
| **Admin** | |
| ![Admin](docs/posnetki/admin.png) | |

## Struktura map

```
runda/
├── src/
│   ├── styles.scss            globalni videz in skupni razredi (.stran, .mreza, .tabela, .filtri …)
│   ├── styles/
│   │   ├── _spremenljivke.scss  barve, pisave, velikosti, razmiki, robovi, sence
│   │   └── _mixini.scss         kremno-polje, oznaka-velike-crke
│   └── app/
│       ├── app.routes.ts      vse poti
│       ├── layout/    (3)     header, nav, footer
│       ├── ui/        (10)    button, badge, panel, stat-card, text-input, text-area,
│       │                      page-heading, form-field, avatar, confirm-dialog
│       ├── components/ (12)   game-card, question-card, question-list-item, player-list,
│       │                      drink-scoreboard, wildness-picker, template-picker,
│       │                      room-code-input, auth-box, empty-state, admin-menu, bar-shelves
│       └── pages/     (20)    en zaslon = ena mapa (glej tabelo Zasloni)
├── docs/posnetki/             posnetki zaslonov za README
├── komponente.md              seznam komponent, vhodi in hierarhija
└── odzivnost.md               pregled prikaza na telefonu, tablici in računalniku
```

Podrobno o komponentah: [komponente.md](komponente.md).

## Napredek glede na načrt iz 1. tedna

| Načrt | Stanje |
|---|---|
| Zasloni iz 1. tedna (domov, prijava, moje igre, urejevalnik, raziskuj, čakalnica, igra, rezultat, glasovanje, admin) | narejeni po dizajnu »Za šankom« |
| Registracija, podrobnosti igre, zgodovina, profil, pridruži se, prijava vprašanja, 404 | dodani v 3. in 4. tednu |
| Komponente | 25 → 45 (layout 3, ui 10, components 12, pages 20) |
| Mapa `services/` (auth, game, room) | še ni; pride, ko bodo podatki prišli z zaledja |
| Delovanje obrazcev, prijava, prava soba s kodo | še ni (statični osnutki) |

**Kaj se je spremenilo:**

- **Vprašanja pišejo uporabniki sami.** Admin jih ne ureja več, ampak samo moderira: vidi statistiko, javne igre in prijavljena vprašanja ter neprimerna skrije ali izbriše.
- **Igralec lahko prijavi neprimerno vprašanje** (`/soba/:koda/prijavi`), kar gre adminu v moderacijo.
- Igre imajo stran s **podrobnostmi**, preden jo igraš, gostitelj pa ima **profil** in **zgodovino** odigranih rund.
- Videz je urejen s **SCSS spremenljivkami in mixini**, ponavljajoči se deli so v skupnih komponentah.

## Naloge

Naloge po tednih so v [GitHub Issues](https://github.com/SLOGIN144/runda/issues) (milestoni »Teden 1«, »Teden 2« …) in na tabli GitHub Projects.

## Zagon

Potrebuješ Node.js in Angular CLI (`npm install -g @angular/cli`).

```bash
npm install
ng serve
```

Aplikacija se odpre na `http://localhost:4200/`.
