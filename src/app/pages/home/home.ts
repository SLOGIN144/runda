import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';
import { BarShelves } from '../../components/bar-shelves/bar-shelves';
import { RoomCodeInput } from '../../components/room-code-input/room-code-input';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Button, RoomCodeInput, BarShelves],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}
