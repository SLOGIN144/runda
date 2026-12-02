import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';
import { Panel } from '../../ui/panel/panel';
import { QuestionCard } from '../../components/question-card/question-card';
import { PlayerList } from '../../components/player-list/player-list';
import { DrinkScoreboard } from '../../components/drink-scoreboard/drink-scoreboard';

@Component({
  selector: 'app-play',
  imports: [RouterLink, Button, Panel,QuestionCard, PlayerList, DrinkScoreboard],
  templateUrl: './play.html',
  styleUrl: './play.scss',
})
export class Play {

}
