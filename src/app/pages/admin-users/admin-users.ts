import { Component } from '@angular/core';
import { AdminMenu } from '../../components/admin-menu/admin-menu';

@Component({
  selector: 'app-admin-users',
  imports: [AdminMenu],
  templateUrl: './admin-users.html',
  // isti videz kot glavna admin stran (meni + tabela)
  styleUrl: '../admin/admin.scss',
})
export class AdminUsers {

}
