import { Component, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-player-list',
  imports: [FaIconComponent],
  templateUrl: './player-list.html',
  styleUrl: './player-list.scss',
})
export class PlayerList {
  // 'ploscice' = kremne ploščice v čakalnici
  // 'glasovanje' = zaobljene oznake med igro (kdo je že glasoval)
  vrsta = input('ploscice');

  // Font Awesome kljukica pri igralcih, ki so že glasovali
  protected readonly ikonaGlasoval = faCheck;
}
