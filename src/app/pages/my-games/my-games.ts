import { Component } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCopy, faEllipsisVertical, faPenToSquare, faPlay, faPlus, faShareNodes, faTrashCan } from '@fortawesome/free-solid-svg-icons';
import { PageHeading } from '../../ui/page-heading/page-heading';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';
import { Badge } from '../../ui/badge/badge';
import { GameCard } from '../../components/game-card/game-card';
import { EmptyState } from '../../components/empty-state/empty-state';

@Component({
  selector: 'app-my-games',
  imports: [PageHeading, RouterLink, Button, Badge, GameCard, EmptyState, MatButtonToggleModule,
    MatButtonModule, MatMenuModule, MatTooltipModule, FaIconComponent],
  templateUrl: './my-games.html',
  styleUrl: './my-games.scss',
})
export class MyGames {
  // Font Awesome ikone, uvožene zgoraj; v predlogi: <fa-icon [icon]="ikone.igraj">
  protected readonly ikone = {
    nova: faPlus,
    igraj: faPlay,
    uredi: faPenToSquare,
    vec: faEllipsisVertical,
    podvoji: faCopy,
    deli: faShareNodes,
    izbrisi: faTrashCan,
  };
}
