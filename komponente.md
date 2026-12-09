# Komponente aplikacije Runda

Vse komponente so samostojne (standalone), podatke dobijo z `input()` signali, videz pa ima vsaka v svoji `.scss` datoteki. Skupni razredi (`.stran`, `.mreza`, `.povezava`, `.filtri`, `.tabela`, `.kljukica`, `.spodaj`, `.skrito` …) so v `src/styles.scss`.

## Ponavljajoči se elementi

Pri pregledu strani so se ponavljali ti deli HTML. Vsak je zdaj ena komponenta:

| Element, ki se ponavlja | Kje | Komponenta |
|---|---|---|
| Naslov strani s povezavo nazaj in gumbi desno | Moje igre, Urejevalnik, Zgodovina | `page-heading` (nova) |
| Stranski meni admin plošče | Admin, Admin igre, Admin uporabniki | `admin-menu` (nova) |
| Prazno stanje (»tukaj še ni ničesar«) | Moje igre (Osnutki) | `empty-state` (nova) |
| Gumb | skoraj vse strani | `button` |
| Polje obrazca z oznako | Prijava, Registracija, Nova igra, Pridruži se, Urejevalnik | `text-input`, `text-area` |
| Kartica igre | Moje igre, Raziskuj | `game-card` |
| Okvir s temnim ozadjem in naslovom | Urejevalnik, Čakalnica, Igra, Rezultat, Podrobnosti igre | `panel` |
| Številka z oznako | Admin, Zgodovina, Podrobnosti igre | `stat-card` |
| Seznam igralcev (avatar + ime) | Čakalnica, Igra | `player-list` |
| Lestvica požirkov | Igra, Rezultat runde | `drink-scoreboard` |
| Značka (Mild, Spicy, Javna …) | Moje igre, Podrobnosti igre, vrstica vprašanja | `badge` |

## Seznam po mapah

### `layout/` (okvir okoli vseh strani)

| Komponenta | Opis | Vhodi |
|---|---|---|
| `header` | glava z logotipom | – |
| `nav` | povezave Raziskuj, Moje igre, Zgodovina, Admin, Prijava | – |
| `footer` | noga z opozorilom »Pij odgovorno« | – |

### `ui/` (osnovni gradniki brez vsebine aplikacije)

| Komponenta | Opis | Vhodi |
|---|---|---|
| `button` | gumb v štirih barvah | `vrsta`, `velikost`, `siroko` |
| `badge` | majhna okrogla značka | `vrsta` |
| `panel` | temen okvir z naslovom | `naslov` |
| `stat-card` | velika številka z oznako | `stevilka`, `oznaka` |
| `text-input` | polje z oznako | `oznaka`, `tip`, `namig`, `vrednost` |
| `text-area` | večvrstično polje z oznako | `oznaka`, `namig`, `vrstice` |
| `page-heading` | naslov strani, povezava nazaj, podnaslov in prostor za gumbe | `naslov`, `podnaslov`, `nazaj`, `nazajPovezava` |

### `components/` (deli, ki poznajo igro)

| Komponenta | Opis | Vhodi |
|---|---|---|
| `game-card` | kremna kartica igre, gumbi pridejo noter | `predloga`, `ime`, `opis` |
| `question-card` | velika kartica z vprašanjem | `predloga`, `besedilo`, `majhna` |
| `question-list-item` | vrstica vprašanja v urejevalniku | `stevilka`, `besedilo`, `divjost` |
| `player-list` | igralci kot ploščice ali za glasovanje | `vrsta` |
| `drink-scoreboard` | lestvica požirkov | – |
| `wildness-picker` | izbira divjosti Mild / Spicy / Extreme | – |
| `template-picker` | izbira ene od treh predlog | `izbrana`, `opisi` |
| `room-code-input` | vnos kode sobe na domači strani | – |
| `auth-box` | okvir obrazca za prijavo in registracijo | `naslov`, `opis` |
| `empty-state` | črtkan okvir za prazen seznam, gumb pride noter | `naslov`, `besedilo` |
| `admin-menu` | stranski meni admin plošče | `aktivna` (`vprasanja`, `igre`, `uporabniki`) |

## Hierarhija

```
App
├── Header
│   └── Nav
├── <router-outlet>   (ena od strani spodaj)
└── Footer

Home ............ Button, RoomCodeInput
Login ........... AuthBox, TextInput, Button
Register ........ AuthBox, TextInput, Button
MyGames ......... PageHeading, GameCard (Badge, Button), EmptyState
NewGame ......... Panel, TextInput, TextArea, TemplatePicker, WildnessPicker, Button
GameEditor ...... PageHeading, Panel, TextInput, TemplatePicker, WildnessPicker, QuestionListItem (Badge), Button
GameDetails ..... StatCard, Panel, Badge, Button
History ......... PageHeading, StatCard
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
```
