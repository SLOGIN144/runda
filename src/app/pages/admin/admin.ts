import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatCard } from '../../ui/stat-card/stat-card';

@Component({
  selector: 'app-admin',
  imports: [RouterLink, StatCard],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {

}
