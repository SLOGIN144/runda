import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthBox } from '../../components/auth-box/auth-box';
import { TextInput } from '../../ui/text-input/text-input';
import { Button } from '../../ui/button/button';

@Component({
  selector: 'app-register',
  imports: [RouterLink, AuthBox, TextInput, Button],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {

}
