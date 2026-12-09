import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-games',
  imports: [RouterLink],
  templateUrl: './admin-games.html',
  // isti videz kot glavna admin stran (meni + tabela)
  styleUrls: ['../admin/admin.scss', './admin-games.scss'],
})
export class AdminGames {

}
