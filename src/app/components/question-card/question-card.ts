import { Component, input } from '@angular/core';

@Component({
  selector: 'app-question-card',
  templateUrl: './question-card.html',
  styleUrl: './question-card.scss'
})
export class QuestionCard {
  besedilo = input('Kdo bi najverjetneje …?');
  stevilka = input('1');
}