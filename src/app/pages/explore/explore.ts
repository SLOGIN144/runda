import { Component } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass, faPlay } from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';
import { GameCard } from '../../components/game-card/game-card';

@Component({
  selector: 'app-explore',
  imports: [RouterLink, Button, GameCard, MatButtonToggleModule, FaIconComponent],
  templateUrl: './explore.html',
  styleUrl: './explore.scss',
})
export class Explore {
  // Font Awesome ikone: iskanje in igranje igre
  protected readonly ikonaIsci = faMagnifyingGlass;
  protected readonly ikonaIgraj = faPlay;
}
