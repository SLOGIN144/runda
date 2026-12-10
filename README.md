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
| **Urejevalnik igre** | **Raziskuj** |
| ![Urejevalnik](docs/posnetki/urejevalnik.png) | ![Raziskuj](docs/posnetki/raziskuj.png) |
| **Admin** | |
| ![Admin](docs/posnetki/admin.png) | |

## Tehnologije in knjižnice

| Tehnologija | Različica | Za kaj |
|---|---|---|
| Angular (standalone komponente, `input()` signali) | 20 | čelni del |
| TypeScript | 5.9 | jezik |
| SCSS | | videz, skupne spremenljivke in mixini |
| Angular Material in CDK | 20 | gumbi, preklopni gumbi, stikala, meni, namigi, obvestila |
| Font Awesome (`@fortawesome/angular-fontawesome` 3, ikone `free-solid-svg-icons` 7) | 7 | ikone |
| Google Fonts: Rye, Bitter | | pisavi dizajna |

Načrtovano za zaledni del (še ni narejen): Node.js, podatkovna baza in WebSocket za igranje v živo.

### Angular Material

Material komponente imajo privzeto vijoličen videz, zato je v `src/styles/_material-tema.scss` tema, ki Materialove barve (`--mat-sys-*`) zamenja z barvami »Za šankom«, v `src/styles/_material-komponente.scss` pa so dodani še debeli robovi, trde sence in tablete.

| Komponenta | Kje |
|---|---|
| `matButton` | vsi gumbi (`ui/button`) |
| `mat-button-toggle-group` | filtri v Moje igre in Raziskuj |
| `mat-slide-toggle` | urejevalnik: javna igra, izenačenje |
| `mat-menu` | gumb ⋮ na kartici v Moje igre (podvoji, deli, izbriši) |
| `matTooltip` | gumba samo z ikono (izbriši vprašanje, več možnosti) |
| `MatSnackBar` | urejevalnik: obvestilo »Osnutek je shranjen« |

### Font Awesome

Ikone so uvožene v TypeScript datoteki komponente in prikazane z `<fa-icon>`, brez `<i class="fa">` in brez CDN:

```ts
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';

@Component({ imports: [FaIconComponent], ... })
export class Lobby {
  protected readonly ikone = { zacni: faPlay };
}
```

```html
<fa-icon [icon]="ikone.zacni"></fa-icon> Začni igro
```

| Ikona | Funkcija | Kje |
|---|---|---|
| `faPlay` | igraj, začni igro | Moje igre, Raziskuj, Čakalnica |
| `faPlus` | nova igra | Moje igre |
| `faPenToSquare` | uredi igro | Moje igre |
| `faEllipsisVertical` | več možnosti | kartica v Moje igre |
| `faCopy`, `faShareNodes`, `faTrashCan` | podvoji, deli, izbriši igro | meni na kartici |
| `faTrashCan` | izbriši vprašanje | urejevalnik (`question-list-item`) |
| `faMagnifyingGlass` | iskanje iger | Raziskuj |
| `faUsers` | igralci za mizo | Čakalnica |
| `faCheck` | igralec je že glasoval | Igra (`player-list`) |

## Struktura map

```
runda/
├── src/
│   ├── styles.scss            globalni videz in skupni razredi (.stran, .mreza, .tabela, .filtri …)
│   ├── styles/
│   │   ├── _spremenljivke.scss  barve, pisave, velikosti, razmiki, robovi, sence
│   │   ├── _mixini.scss         kremno-polje, oznaka-velike-crke
│   │   ├── _material-tema.scss       tema Angular Material v barvah »Za šankom«
│   │   └── _material-komponente.scss videz Material komponent (robovi, sence, tablete)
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

## Komponente

Aplikacija ima **45 lastnih komponent** (3 v `layout/`, 10 v `ui/`, 12 v `components/` in 20 strani v `pages/`). Vse so samostojne (standalone) in dobijo podatke z `input()` signali, zato je ista komponenta lahko na več mestih z različno vsebino.

Največkrat uporabljene:

| Komponenta | Uporabljena na | Primer |
|---|---|---|
| `app-button` | 17 straneh | `<app-button vrsta="opeka" velikost="mal">Igraj</app-button>` |
| `app-panel` | 8 straneh | temen okvir z naslovom (urejevalnik, čakalnica, profil …) |
| `app-text-input` | 5 straneh | polje z oznako (prijava, registracija, urejevalnik …) |
| `app-page-heading`, `app-stat-card` | 4 straneh | naslov strani, velika številka z oznako |
| `app-badge`, `app-question-card`, `app-admin-menu` | 3 straneh | značka, kartica z vprašanjem, meni admina |
| `app-game-card`, `app-player-list`, `app-wildness-picker` … | 2 straneh | kartica igre (Moje igre, Raziskuj) |

Komponente vstavljajo vsebino tudi z `<ng-content>` (npr. gumbi v `app-game-card`, polje v `app-form-field`).

### Seznam komponent

Strani (`pages/`) so v tabeli Zasloni zgoraj, ena stran je ena komponenta. Ostale komponente:

#### `layout/` (okvir okoli vseh strani)

| Komponenta | Opis | Vhodi |
|---|---|---|
| `header` | glava z logotipom | – |
| `nav` | povezave Raziskuj, Moje igre, Zgodovina, Profil, Admin, Prijava. Na telefonu je to ena vrstica, ki se pomika vodoravno. Na straneh za neprijavljene (domov, prijava, registracija, strani igralca na telefonu) pokaže samo gumb »Prijava«. | – |
| `footer` | noga z opozorilom »Pij odgovorno« | – |

#### `ui/` (osnovni gradniki brez vsebine aplikacije)

| Komponenta | Opis | Vhodi |
|---|---|---|
| `button` | gumb v štirih barvah, s stanji hover, focus in disabled; znotraj je Material `matButton` | `vrsta`, `velikost`, `siroko`, `onemogocen` |
| `badge` | majhna okrogla značka | `vrsta` |
| `panel` | temen okvir z naslovom | `naslov` |
| `stat-card` | velika številka z oznako | `stevilka`, `oznaka` |
| `text-input` | polje z oznako | `oznaka`, `tip`, `namig`, `vrednost` |
| `text-area` | večvrstično polje z oznako | `oznaka`, `namig`, `vrstice` |
| `page-heading` | naslov strani (PageTitle) s povezavo nazaj, podnaslovom in prostorom za gumbe | `naslov`, `podnaslov`, `nazaj`, `nazajPovezava` |
| `form-field` | oznaka, poljubno polje (vstavljeno noter), namig in sporočilo o napaki | `oznaka`, `za`, `namig`, `napaka` |
| `avatar` | krogec z začetnico | `ime`, `barva`, `velikost` |
| `confirm-dialog` | okno za potrditev (vgrajen HTML `popover`, odpre ga gumb s `popovertarget`) | `id`, `naslov`, `besedilo`, `potrdi` |

#### `components/` (deli, ki poznajo igro)

| Komponenta | Opis | Vhodi |
|---|---|---|
| `game-card` | kremna kartica igre, gumbi so vstavljeni noter; zgoraj desno še značka in gumb z atributom `meni` | `predloga`, `ime`, `opis` |
| `question-card` | velika kartica z vprašanjem | `predloga`, `besedilo`, `majhna` |
| `question-list-item` | vrstica vprašanja v urejevalniku, pred brisanjem odpre `confirm-dialog`; koš je ikona Font Awesome z Material namigom | `stevilka`, `besedilo`, `divjost` |
| `player-list` | igralci kot ploščice (čakalnica) ali oznake »je glasoval« (igra) | `vrsta` |
| `drink-scoreboard` | lestvica požirkov | – |
| `wildness-picker` | izbira divjosti Mild / Spicy / Extreme | – |
| `template-picker` | izbira ene od treh predlog | `izbrana`, `opisi` |
| `room-code-input` | vnos kode sobe na domači strani | – |
| `auth-box` | okvir obrazca za prijavo in registracijo | `naslov`, `opis` |
| `empty-state` | črtkan okvir za prazen seznam (»Še nimaš iger«), gumb je vstavljen noter | `naslov`, `besedilo` |
| `admin-menu` | stranski meni admin plošče | `aktivna` (`vprasanja`, `igre`, `uporabniki`) |
| `bar-shelves` | ilustracija s policami in steklenicami na domači strani | – |

Hierarhija in podrobnosti: [komponente.md](komponente.md).

## Napredek glede na načrt iz 1. tedna

| Načrt | Stanje |
|---|---|
| Zasloni iz 1. tedna (domov, prijava, moje igre, urejevalnik, raziskuj, čakalnica, igra, rezultat, glasovanje, admin) | narejeni po dizajnu »Za šankom« |
| Registracija, podrobnosti igre, zgodovina, profil, pridruži se, prijava vprašanja, 404 | dodani v 3. in 4. tednu |
| Komponente | 25 → 45 (layout 3, ui 10, components 12, pages 20) |
| Mapa `services/` (auth, game, room) | še ni; pride, ko bodo podatki prišli z zaledja |
| Angular Material (vsaj 4 vrste komponent) | 6 vrst, prilagojenih dizajnu (5. teden) |
| Font Awesome (vsaj 5 ikon) | 10 ikon prek `<fa-icon>` (5. teden) |
| Delovanje obrazcev, prijava, prava soba s kodo | še ni (statični osnutki) |

**Kaj se je spremenilo:**

- **Vprašanja pišejo uporabniki sami.** Admin jih ne ureja več, ampak samo moderira: vidi statistiko, javne igre in prijavljena vprašanja ter neprimerna skrije ali izbriše.
- **Igralec lahko prijavi neprimerno vprašanje** (`/soba/:koda/prijavi`), kar gre adminu v moderacijo.
- Igre imajo stran s **podrobnostmi**, preden jo igraš, gostitelj pa ima **profil** in **zgodovino** odigranih rund.
- Videz je urejen s **SCSS spremenljivkami in mixini**, ponavljajoči se deli so v skupnih komponentah.

## Dnevnik napredka

| Teden | Načrtovano | Dejansko izdelano | Težave | Kaj sledi |
|---|---|---|---|---|
| 1 | ideja, vloge, podatkovni model, osnutki zaslonov, seznam komponent, Angular projekt | načrt v README, dizajn »Za šankom«, tabla GitHub Projects, prazen Angular 20 projekt | iskanje ideje, ki ni ena izmed milijona enakih | komponente |
| 2 | komponente z Angular CLI, glava, navigacija, noga, statične strani | layout, glavni zasloni, prve skupne komponente | brez `@if` in `@for` je veliko ponavljanja v HTML | razširitev zaslonov |
| 3 | obrazci, seznami, kartice, enoten videz, odzivnost | vsi glavni zasloni, obrazci, SCSS spremenljivke, meni za telefon | dolg meni na ozkem zaslonu | čiščenje komponent |
| 4 | manj podvajanja, nove skupne komponente, vsi prikazi | mixini, `form-field`, `avatar`, `confirm-dialog`, profil, 404, dokumentacija | dve barvni kombinaciji imata prenizek kontrast | knjižnice UI |
| 5 | Angular Material (vsaj 4 vrste), Font Awesome (vsaj 5 ikon) | 6 vrst Material komponent s temo »Za šankom«, 10 ikon Font Awesome | Material ima privzeto vijoličen videz in svoje velikosti, zato je bilo treba narediti lastno temo in pravila; paket `angular-fontawesome` 4 je že za Angular 21, zato je uporabljena različica 3; večji paket aplikacije (meja v `angular.json` dvignjena na 1 MB) | preverjanje, popravki, predstavitev, oddaja |
| 6 | preverjanje zagona in prikaza, popravki, README, tabla, predstavitev, oddaja | `ng build` brez napak in opozoril, popravljeni testi (27 od 27 uspešnih), vsi zasloni preverjeni na širinah 360, 768 in 1280 px brez vodoravnega drsenja strani, meni admina na telefonu v eni vrstici, neprijavljen obiskovalec v glavi vidi samo »Prijava«, README in predstavitev | testi se niso prevedli, ker niso imeli poti do `src/styles` in usmerjevalnika (`provideRouter`) | zaledni del (glej Nadaljnji razvoj) |

## Nadaljnji razvoj

Čelni del je zdaj statičen osnutek: podatki so zapisani v HTML, obrazci in gumbi (razen obvestila in menija) še ne naredijo ničesar. Še ni implementirano:

- **Zaledni del:** Node.js strežnik z REST API-jem in podatkovna baza za modele iz tabele Podatkovni model.
- **Prijava, registracija in odjava** z gesli (zgoščenimi) in sejo ali žetonom, ter **avtorizacija** po vlogah (gostitelj, admin); poti `/admin` in `/moje-igre` zaščitene z Angular guardi.
- **Storitve v Angularju** (`services/`: auth, game, room), ki podatke dobijo z zaledja; seznami se izrišejo z `@for`, prazna stanja pa z `@if` in komponento `empty-state`.
- **Obrazci:** Angular reactive forms s preverjanjem (napake že prikazuje `app-form-field`).
- **Prava soba v živo:** igralci se pridružijo s kodo, glasovi in požirki se sproti posodabljajo prek WebSocketa.
- **Moderacija:** prijave vprašanj gredo adminu, ki jih skrije ali izbriše.
- Pozneje: igralci predlagajo vprašanja, nove predloge iger (Skrita misija, Hitri odziv, Kaos kartice), nalaganje strani po potrebi (lazy loading), da bo začetni paket manjši.

## Naloge

Naloge po tednih so v [GitHub Issues](https://github.com/SLOGIN144/runda/issues) (milestoni »Teden 1«, »Teden 2« …) in na tabli GitHub Projects.

## Namestitev in zagon

Potrebuješ Node.js in Angular CLI (`npm install -g @angular/cli`).

```bash
npm install
ng serve
```

Aplikacija se odpre na `http://localhost:4200/`.

Prevajanje in testi:

```bash
ng build
ng test --watch=false
```
