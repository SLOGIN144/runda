import { Component } from '@angular/core';
import { Button } from '../../ui/button/button';
import { QuestionCard } from '../../components/question-card/question-card';

@Component({
  selector: 'app-vote',
  imports: [Button, QuestionCard],
  templateUrl: './vote.html',
  styleUrl: './vote.scss',
})
export class Vote {

}
