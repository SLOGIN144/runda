import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../ui/button/button';
import { QuestionCard } from '../../components/question-card/question-card';

@Component({
  selector: 'app-vote',
  imports: [RouterLink, Button, QuestionCard],
  templateUrl: './vote.html',
  styleUrl: './vote.scss',
})
export class Vote {

}
