import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

// Skupno okno za prijavo in registracijo:
// ozadje, okvir, zavihka, naslov in opis. Polja vstaviš z <ng-content>.
@Component({
  selector: 'app-auth-box',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './auth-box.html',
  styleUrl: './auth-box.scss'
})
export class AuthBox {
  naslov = input('');
  opis = input('');
}
