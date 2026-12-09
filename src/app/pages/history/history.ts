import { Component } from '@angular/core';
import { PageHeading } from '../../ui/page-heading/page-heading';
import { RouterLink } from '@angular/router';
import { StatCard } from '../../ui/stat-card/stat-card';

@Component({
  selector: 'app-history',
  imports: [PageHeading, RouterLink, StatCard],
  templateUrl: './history.html',
  styleUrl: './history.scss',
})
export class History {

}
