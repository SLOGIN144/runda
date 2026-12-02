import { Component, input } from '@angular/core';
import { Badge } from '../../ui/badge/badge';

@Component({
  selector: 'app-question-list-item',
  imports: [Badge],
  templateUrl: './question-list-item.html',
  styleUrl: './question-list-item.scss'
})
export class QuestionListItem {
  besedilo = input('');
  divjost = input('mild');
}
