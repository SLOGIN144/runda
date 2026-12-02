import { Component } from '@angular/core';
import { TextInput } from '../../ui/text-input/text-input';
import { Button } from '../../ui/button/button';

@Component({
  selector: 'app-room-code-input',
  imports: [TextInput, Button],
  templateUrl: './room-code-input.html',
  styleUrl: './room-code-input.scss',
})
export class RoomCodeInput {

}
