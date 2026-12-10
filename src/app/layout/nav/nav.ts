import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';

// Strani, ki jih vidi neprijavljen obiskovalec (domov, prijava, registracija)
// in igralec na telefonu (pridruži se, glasovanje, prijava vprašanja).
// Na njih meni pokaže samo »Prijava«, ker do ostalih strani brez računa ne moreš.
// Ko bo prava prijava (zaledni del), bo to odločala storitev za prijavo, ne naslov strani.
const STRANI_ZA_GOSTE = [/^\/$/, /^\/prijava$/, /^\/registracija$/, /^\/soba\/[^/]+\/(pridruzi|glas|prijavi)$/];

@Component({
  selector: 'app-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
  host: { '[class.gost]': 'gost()' }
})
export class Nav {
  private router = inject(Router);

  // trenutni naslov strani (brez ?poizvedbe in #sidra), posodobi se ob vsaki menjavi strani
  private naslov = toSignal(
    this.router.events.pipe(
      filter((d) => d instanceof NavigationEnd),
      map(() => this.router.url.split(/[?#]/)[0]),
    ),
    { initialValue: this.router.url.split(/[?#]/)[0] },
  );

  // true = obiskovalec ni prijavljen
  gost = computed(() => STRANI_ZA_GOSTE.some((vzorec) => vzorec.test(this.naslov())));
}
