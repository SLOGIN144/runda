import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-heading',
  imports: [RouterLink],
  templateUrl: './page-heading.html',
  styleUrl: './page-heading.scss',
})
export class PageHeading {
  naslov = input('Naslov strani');
  podnaslov = input('');       // manjše besedilo pod naslovom (neobvezno)
  nazaj = input('');           // besedilo povezave nazaj, npr. "Moje igre" (neobvezno)
  nazajPovezava = input('/');  // kam vodi povezava nazaj
}
