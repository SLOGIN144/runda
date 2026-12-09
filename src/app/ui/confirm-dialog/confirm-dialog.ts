import { Component, input } from '@angular/core';

// Okno za potrditev. Odpre ga gumb z atributom popovertarget="<id>"
// (vgrajen HTML popover, zato za odpiranje in zapiranje ne rabimo kode).
@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.html',
  styleUrl: './confirm-dialog.scss',
})
export class ConfirmDialog {
  id = input.required<string>();
  naslov = input('Si prepričan?');
  besedilo = input('');
  potrdi = input('Izbriši');   // besedilo rdečega gumba
}
