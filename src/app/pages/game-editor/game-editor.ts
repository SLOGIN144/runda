import { Component, inject } from '@angular/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PageHeading } from '../../ui/page-heading/page-heading';
import { RouterLink } from '@angular/router';
import { TextInput } from '../../ui/text-input/text-input';
import { Button } from '../../ui/button/button';
import { Panel } from '../../ui/panel/panel';
import { WildnessPicker } from '../../components/wildness-picker/wildness-picker';
import { TemplatePicker } from '../../components/template-picker/template-picker';
import { QuestionListItem } from '../../components/question-list-item/question-list-item';

@Component({
  selector: 'app-game-editor',
  imports: [PageHeading, RouterLink, TextInput, Button, Panel, TemplatePicker, WildnessPicker, QuestionListItem, MatSlideToggleModule],
  templateUrl: './game-editor.html',
  styleUrl: './game-editor.scss',
})
export class GameEditor {
  // MatSnackBar = kratko obvestilo na dnu zaslona (Angular Material)
  private obvestilo = inject(MatSnackBar);

  shraniOsnutek() {
    // Pravega shranjevanja še ni (zaledni del pride pozneje), zato samo pokažemo obvestilo.
    this.obvestilo.open('Osnutek je shranjen', 'V redu', {
      duration: 3000,
      panelClass: 'obvestilo-sank',
    });
  }
}
