# Komponente aplikacije Runda

Vse komponente so samostojne (standalone), podatke dobijo z `input()` signali, vsaka pa ima svoj videz v `.scss` datoteki. Skupne vrednosti (barve, pisave, razmiki, robovi) so v `src/styles/_spremenljivke.scss`, skupni mixini v `src/styles/_mixini.scss`. V komponenti jih uporabiš z:

```scss
@use 'spremenljivke' as *;
@use 'mixini' as *;
```

Skupni razredi (`.stran`, `.mreza`, `.povezava`, `.vrsta-gumbov`, `.filtri`, `.tabela`, `.vrsta-stevilk`, `.kljukica`, `.spodaj`, `.moznost`, `.telefon`, `.skrito`, `.sank`) so v `src/styles.scss`.

Skupaj je **45 komponent**: 3 v `layout/`, 10 v `ui/`, 12 v `components/` in 20 v `pages/`.

## Seznam po mapah

### `layout/` (okvir okoli vseh strani)

| Komponenta | Opis | Vhodi |
|---|---|---|
| `header` | glava z logotipom | – |
| `nav` | povezave Raziskuj, Moje igre, Zgodovina, Profil, Admin, Prijava. Na telefonu je to ena vrstica, ki se pomika vodoravno. | – |
| `footer` | noga z opozorilom »Pij odgovorno« | – |

### `ui/` (osnovni gradniki brez vsebine aplikacije)

| Komponenta | Opis | Vhodi |
|---|---|---|
| `button` | gumb v štirih barvah, s stanji hover, focus in disabled | `vrsta`, `velikost`, `siroko`, `onemogocen` |
| `badge` | majhna okrogla značka | `vrsta` |
| `panel` | temen okvir z naslovom | `naslov` |
| `stat-card` | velika številka z oznako | `stevilka`, `oznaka` |
| `text-input` | polje z oznako | `oznaka`, `tip`, `namig`, `vrednost` |
| `text-area` | večvrstično polje z oznako | `oznaka`, `namig`, `vrstice` |
| `page-heading` | naslov strani (PageTitle) s povezavo nazaj, podnaslovom in prostorom za gumbe | `naslov`, `podnaslov`, `nazaj`, `nazajPovezava` |
| `form-field` | oznaka, poljubno polje (vstavljeno noter), namig in sporočilo o napaki | `oznaka`, `za`, `namig`, `napaka` |
| `avatar` | krogec z začetnico | `ime`, `barva`, `velikost` |
| `confirm-dialog` | okno za potrditev (vgrajen HTML `popover`, odpre ga gumb s `popovertarget`) | `id`, `naslov`, `besedilo`, `potrdi` |

### `components/` (deli, ki poznajo igro)

| Komponenta | Opis | Vhodi |
|---|---|---|
| `game-card` | kremna kartica igre, gumbi so vstavljeni noter | `predloga`, `ime`, `opis` |
| `question-card` | velika kartica z vprašanjem | `predloga`, `besedilo`, `majhna` |
| `question-list-item` | vrstica vprašanja v urejevalniku, pred brisanjem odpre `confirm-dialog` | `stevilka`, `besedilo`, `divjost` |
| `player-list` | igralci kot ploščice (čakalnica) ali oznake »je glasoval« (igra) | `vrsta` |
| `drink-scoreboard` | lestvica požirkov | – |
| `wildness-picker` | izbira divjosti Mild / Spicy / Extreme | – |
| `template-picker` | izbira ene od treh predlog | `izbrana`, `opisi` |
| `room-code-input` | vnos kode sobe na domači strani | – |
| `auth-box` | okvir obrazca za prijavo in registracijo | `naslov`, `opis` |
| `empty-state` | črtkan okvir za prazen seznam (»Še nimaš iger«), gumb je vstavljen noter | `naslov`, `besedilo` |
| `admin-menu` | stranski meni admin plošče | `aktivna` (`vprasanja`, `igre`, `uporabniki`) |
| `bar-shelves` | ilustracija s policami in steklenicami na domači strani | – |

## Hierarhija

```
App
├── Header
│   └── Nav
├── <router-outlet>   (ena od strani spodaj)
└── Footer

Home ............ BarShelves, RoomCodeInput (Button), Button
Login ........... AuthBox, TextInput, Button
Register ........ AuthBox, TextInput, Button
MyGames ......... PageHeading, GameCard (Badge, Button), EmptyState (Button)
NewGame ......... Panel, TextInput, TextArea, TemplatePicker, WildnessPicker, Button
GameEditor ...... PageHeading, Panel, TextInput, TemplatePicker, WildnessPicker,
                  QuestionListItem (Badge, ConfirmDialog), Button
GameDetails ..... StatCard, Panel, Badge, Button
History ......... PageHeading, StatCard
Profile ......... PageHeading, Avatar, StatCard, Panel, FormField, Button, ConfirmDialog
Explore ......... GameCard (Button)
Lobby ........... Panel, PlayerList, Button
Play ............ QuestionCard, PlayerList, Panel, DrinkScoreboard, Button
RoundResult ..... Panel, DrinkScoreboard, Button
Vote ............ QuestionCard, Button
JoinRoom ........ TextInput, Button
ReportQuestion .. QuestionCard, TextArea, Button
Admin ........... AdminMenu, StatCard
AdminUsers ...... AdminMenu
AdminGames ...... AdminMenu
NotFound ........ Button
```

## Pregled strukture (Teden 4, issue #21)

**Mape.** Vsaka komponenta je v pravi mapi: `ui/` nima nič o igri, `components/` pozna igro, `layout/` je okvir, `pages/` so zasloni z lastno potjo. Vse datoteke so poimenovane brez `.component` (npr. `game-card.ts`).

**Ena komponenta = ena naloga.** Vse razen ene imajo eno nalogo.

- `player-list` ima dva načina (`vrsta="ploscice"` in `vrsta="glasovanje"`), ki si delita samo imena igralcev. Ko bodo podatki pravi, jo je smiselno razdeliti na `player-tiles` in `vote-status`.

**Prevelike komponente.**

- `home` je imela 300 vrstic, večinoma risbo SVG. Risba je zdaj v svoji komponenti `bar-shelves`.
- `game-editor` (≈ 220 vrstic) in `round-result` (≈ 200 vrstic) sta velika, a zato, ker imata veliko postavitve. Ponavljajoči se deli so že v komponentah.

**Premalo uporabljene** (uporabljene na eni strani): `room-code-input`, `bar-shelves`, `question-list-item`, `empty-state`. To je v redu: prve tri ločijo zaključen del strani, `empty-state` pa bo prišel prav na vsakem seznamu, ko bodo podatki pravi.

**Odstranjeno pri čiščenju (#22):** prazni `admin.html` in `admin.scss` v korenu projekta, podvojeni `.skrito`, `.filtri`, `.tabela` in mreža številk, ki so zdaj skupni razredi, ter ponovljen CSS kremnih polj, ki je zdaj mixin `kremno-polje`.

## Uporabniška izkušnja (issue #24)

- **Eno glavno dejanje:** na vsaki strani je največ en rumen gumb. Drugotna dejanja so opečnata ali obrobljena.
- **Stanja:** gumbi imajo hover (posvetlitev), pritisk, viden fokus s tipkovnico in onemogočeno stanje (`[onemogocen]="true"`). Polja imajo viden fokus in onemogočeno stanje (mixin `kremno-polje`). Ko povezavo ali gumb izbereš s tipko Tab, dobi rumen (gumb `button` pa svetel kremni) obris.
- **Kontrast** (WCAG AA zahteva 4,5 : 1 za navadno besedilo):

| Barvi | Razmerje | Ocena |
|---|---|---|
| sivo na temno zeleni (namigi) | 6,8 | v redu |
| medenina na panelu (oznake) | 4,5 | ravno še v redu |
| opečnato temna na kremni (predloge) | 6,0 | v redu |
| zelena na rumeni (glavni gumb) | 8,8 | v redu |
| kremna na opečnatem gumbu | 3,7 | **prenizko** za 17 px besedilo |
| opečnata številka na kremni vrstici (urejevalnik) | 3,2 | **prenizko** |

Zadnjih dveh nisem spreminjal, ker bi to spremenilo barve dizajna. Predlog: za gumb uporabiti temnejšo opeko `#A05A44` (razmerje 4,8), za številko pa `--opeka-temna`.
