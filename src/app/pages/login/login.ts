import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthBox } from '../../components/auth-box/auth-box';
import { TextInput } from '../../ui/text-input/text-input';
import { Button } from '../../ui/button/button';

@Component({
  selector: 'app-login',
  imports: [RouterLink, AuthBox, TextInput, Button],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

}
