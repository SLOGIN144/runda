import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatCard } from '../../ui/stat-card/stat-card';

@Component({
  selector: 'app-history',
  imports: [RouterLink, StatCard],
  templateUrl: './history.html',
  styleUrl: './history.scss',
})
export class History {

}
