import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TextInput } from '../../ui/text-input/text-input';
import { Button } from '../../ui/button/button';

@Component({
  selector: 'app-join-room',
  imports: [RouterLink, TextInput, Button],
  templateUrl: './join-room.html',
  styleUrl: './join-room.scss'
})
export class JoinRoom {

}
