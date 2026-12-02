import { Component, input } from '@angular/core';
import { Badge } from '../../ui/badge/badge';
import { Button } from '../../ui/button/button';

@Component({
  selector: 'app-game-card',
  imports: [Badge, Button],
  templateUrl: './game-card.html',
  styleUrl: './game-card.scss'
})
export class GameCard {
  ime = input('Ime igre');
  predloga = input('Kdo bi najverjetneje');
  divjost = input('mild');
  steviloVprasanj = input('0');
}