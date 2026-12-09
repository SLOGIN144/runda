import { Component } from '@angular/core';
import { AdminMenu } from '../../components/admin-menu/admin-menu';
import { StatCard } from '../../ui/stat-card/stat-card';

@Component({
  selector: 'app-admin',
  imports: [AdminMenu, StatCard],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {

}
