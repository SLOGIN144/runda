import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';
import { Panel } from '../../ui/panel/panel';
import { PlayerList } from '../../components/player-list/player-list';

@Component({
  selector: 'app-lobby',
  imports: [RouterLink, Button, Panel, PlayerList],
  templateUrl: './lobby.html',
  styleUrl: './lobby.scss',
})
export class Lobby {

}
