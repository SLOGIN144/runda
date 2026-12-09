import { Component } from '@angular/core';
import { PageHeading } from '../../ui/page-heading/page-heading';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';
import { Badge } from '../../ui/badge/badge';
import { GameCard } from '../../components/game-card/game-card';
import { EmptyState } from '../../components/empty-state/empty-state';

@Component({
  selector: 'app-my-games',
  imports: [PageHeading, RouterLink, Button, Badge, GameCard, EmptyState],
  templateUrl: './my-games.html',
  styleUrl: './my-games.scss',
})
export class MyGames {

}
