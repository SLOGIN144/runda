# Pregled prikaza na različnih zaslonih (issue #20)

Pregledano 9. 12. 2026 v brskalniku pri širinah **375 px** (telefon), **768 px** (tablica) in **1280 px** (računalnik), na vseh 18 straneh.

## Kaj deluje

- Nobena stran se ne razširi čez rob zaslona. Vodoravno se pomikajo samo tabele (Zgodovina, Admin), in to znotraj svojega okvirja.
- Mreže kartic (`.mreza`, `minmax(260px, 1fr)`) se na telefonu zložijo v en stolpec.
- Dva stolpca (Urejevalnik, Čakalnica, Igra, Rezultat, Podrobnosti igre) se na ožjem zaslonu postavita drug pod drugega (`flex-wrap`).
- Glasovanje na telefonu (`/soba/K7QX/glas`) uporablja ozko postavitev `.telefon` (največ 390 px). Gumbi so dovolj veliki za prst (vsaj 46 px).
- Admin meni se pod 700 px prestavi iz stolpca v vrstico nad tabelo.

## Najdene težave in popravki

| Težava | Popravek |
|---|---|
| Na telefonu se je meni razlomil v dve vrstici, »Prijava gostitelja« je bila sama v drugi vrstici. | Pod 700 px so vse povezave v eni vrstici, ki se pomika vodoravno (`nav.scss`). Meni je pod logotipom čez vso širino (`header.scss`). |
| Rezultat runde je z lestvico požirkov daljši, zato je gumb »Naslednje vprašanje« na nizkem zaslonu pod robom. | Ni popravljeno: do gumba se pomakneš. Na računalniku, kjer to stran gleda gostitelj, je gumb viden. |

## Kako preveriš sam

V Chromu odpri DevTools (F12), klikni ikono telefona (Toggle device toolbar) in zgoraj izberi širino 375, 768 ali 1280.

## Končni pregled (Teden 6, issue #34)

Vseh 20 poti sem odprl na širinah 360, 768 in 1280 px in preveril, ali se stran kje vodoravno drsi. Nobena stran ni širša od zaslona. Vodoravno se drsijo samo deli, ki so tako narejeni namenoma: glavni meni na telefonu in tabele v Zgodovini in pri adminu (v svojem okvirju). Popravek: meni admina je na telefonu prej skočil v dve vrstici, zdaj je ena vrstica, ki se drsi, kot glavni meni. V konzoli brskalnika ni napak.
