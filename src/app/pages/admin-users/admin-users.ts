import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-users',
  imports: [RouterLink],
  templateUrl: './admin-users.html',
  // isti videz kot glavna admin stran (meni + tabela)
  styleUrl: '../admin/admin.scss',
})
export class AdminUsers {

}
