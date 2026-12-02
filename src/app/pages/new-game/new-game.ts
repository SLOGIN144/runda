import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Panel } from '../../ui/panel/panel';
import { TextInput } from '../../ui/text-input/text-input';
import { TextArea } from '../../ui/text-area/text-area';
import { Button } from '../../ui/button/button';
import { TemplatePicker } from '../../components/template-picker/template-picker';
import { WildnessPicker } from '../../components/wildness-picker/wildness-picker';

@Component({
  selector: 'app-new-game',
  imports: [RouterLink, Panel, TextInput, TextArea, Button, TemplatePicker, WildnessPicker],
  templateUrl: './new-game.html',
  styleUrl: './new-game.scss'
})
export class NewGame {

}
