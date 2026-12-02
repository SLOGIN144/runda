import { Component, input } from '@angular/core';

// Večvrstično polje z nalepko (kot TextInput, le za daljše besedilo)
@Component({
  selector: 'app-text-area',
  templateUrl: './text-area.html',
  styleUrl: './text-area.scss'
})
export class TextArea {
  oznaka = input('');
  namig = input('');      // placeholder
  vrstice = input(3);     // višina v vrsticah
}
