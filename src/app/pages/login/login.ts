import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TextInput } from '../../ui/text-input/text-input';
import { Button } from '../../ui/button/button';

@Component({
  selector: 'app-login',
  imports: [RouterLink, TextInput, Button],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

}
