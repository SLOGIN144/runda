import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';
import { GameCard } from '../../components/game-card/game-card';

@Component({
  selector: 'app-explore',
  imports: [RouterLink, Button, GameCard],
  templateUrl: './explore.html',
  styleUrl: './explore.scss',
})
export class Explore {

}
