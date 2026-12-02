import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';
import { Badge } from '../../ui/badge/badge';
import { GameCard } from '../../components/game-card/game-card';

@Component({
  selector: 'app-my-games',
  imports: [RouterLink, Button, Badge, GameCard],
  templateUrl: './my-games.html',
  styleUrl: './my-games.scss',
})
export class MyGames {

}
