import { Component, input } from '@angular/core';
import { Badge } from '../../ui/badge/badge';
import { ConfirmDialog } from '../../ui/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-question-list-item',
  imports: [Badge, ConfirmDialog],
  templateUrl: './question-list-item.html',
  styleUrl: './question-list-item.scss'
})
export class QuestionListItem {
  stevilka = input('1');
  besedilo = input('');
  divjost = input('mild');   // mild, spicy, extreme
}
