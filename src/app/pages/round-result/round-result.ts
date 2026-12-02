import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';
import { Panel } from '../../ui/panel/panel';

@Component({
  selector: 'app-round-result',
  imports: [RouterLink, Button, Panel],
  templateUrl: './round-result.html',
  styleUrl: './round-result.scss',
})
export class RoundResult {

}
