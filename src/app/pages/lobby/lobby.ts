import { Component } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faPlay, faUsers } from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';
import { Panel } from '../../ui/panel/panel';
import { PlayerList } from '../../components/player-list/player-list';

@Component({
  selector: 'app-lobby',
  imports: [RouterLink, Button, Panel, PlayerList, FaIconComponent],
  templateUrl: './lobby.html',
  styleUrl: './lobby.scss',
})
export class Lobby {
  // Font Awesome ikone: igralci za mizo in začetek igre
  protected readonly ikone = { igralci: faUsers, zacni: faPlay };
}
