import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';
import { Badge } from '../../ui/badge/badge';
import { Panel } from '../../ui/panel/panel';
import { StatCard } from '../../ui/stat-card/stat-card';

@Component({
  selector: 'app-game-details',
  imports: [RouterLink, Button, Badge, Panel, StatCard],
  templateUrl: './game-details.html',
  styleUrl: './game-details.scss',
})
export class GameDetails {

}
