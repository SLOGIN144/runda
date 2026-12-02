import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';

@Component({
  selector: 'app-room-code-input',
  imports: [RouterLink, Button],
  templateUrl: './room-code-input.html',
  styleUrl: './room-code-input.scss',
})
export class RoomCodeInput {

}
