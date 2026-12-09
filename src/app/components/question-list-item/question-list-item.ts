import { Component, input } from '@angular/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faTrashCan } from '@fortawesome/free-solid-svg-icons';
import { Badge } from '../../ui/badge/badge';
import { ConfirmDialog } from '../../ui/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-question-list-item',
  imports: [Badge, ConfirmDialog, MatTooltipModule, FaIconComponent],
  templateUrl: './question-list-item.html',
  styleUrl: './question-list-item.scss'
})
export class QuestionListItem {
  stevilka = input('1');
  besedilo = input('');
  divjost = input('mild');   // mild, spicy, extreme

  // Font Awesome ikona koša (prej ročno narisan SVG)
  protected readonly ikonaKos = faTrashCan;
}
