import { Component, input } from '@angular/core';

@Component({
  selector: 'app-question-card',
  templateUrl: './question-card.html',
  styleUrl: './question-card.scss'
})
export class QuestionCard {
  predloga = input('Kdo bi najverjetneje');
  besedilo = input('… ?');
  majhna = input(false);   // true = manjša kartica za telefon
}
