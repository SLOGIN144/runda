import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminMenu } from '../../components/admin-menu/admin-menu';

@Component({
  selector: 'app-admin-games',
  imports: [RouterLink, AdminMenu],
  templateUrl: './admin-games.html',
  // isti videz kot glavna admin stran (meni + tabela)
  styleUrls: ['../admin/admin.scss', './admin-games.scss'],
})
export class AdminGames {

}
