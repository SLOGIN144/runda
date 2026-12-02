import { Component, input } from '@angular/core';

@Component({
  selector: 'app-game-card',
  templateUrl: './game-card.html',
  styleUrl: './game-card.scss'
})
export class GameCard {
  predloga = input('Kdo bi najverjetneje');
  ime = input('Ime igre');
  opis = input('');   // npr. "24 vprašanj · Spicy"
}
