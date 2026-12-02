import { Component, input } from '@angular/core';

@Component({
  selector: 'app-player-list',
  imports: [],
  templateUrl: './player-list.html',
  styleUrl: './player-list.scss',
})
export class PlayerList {
  // 'ploscice' = kremne ploščice v čakalnici
  // 'glasovanje' = zaobljene oznake med igro (kdo je že glasoval)
  vrsta = input('ploscice');
}
