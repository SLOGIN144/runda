import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';
import { RoomCodeInput } from '../../components/room-code-input/room-code-input';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Button, RoomCodeInput],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}
