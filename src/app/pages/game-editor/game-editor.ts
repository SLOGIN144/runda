import { Component } from '@angular/core';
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
  imports: [PageHeading, RouterLink, TextInput, Button, Panel, TemplatePicker, WildnessPicker, QuestionListItem],
  templateUrl: './game-editor.html',
  styleUrl: './game-editor.scss',
})
export class GameEditor {

}
