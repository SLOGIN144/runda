import { Component, input } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.html',
  styleUrl: './button.scss',
  host: { '[class.siroko]': 'siroko()' }
})
export class Button {
  vrsta = input('glavni');   // 'glavni' (rumen), 'opeka', 'obroba' ali 'temna' (za kremne kartice)
  velikost = input('');      // '', 'velik' ali 'mal'
  siroko = input(false);     // true = gumb čez vso širino
  onemogocen = input(false); // true = gumb je siv in se ga ne da klikniti
}
