import { Component, input } from '@angular/core';

@Component({
  selector: 'app-form-field',
  templateUrl: './form-field.html',
  styleUrl: './form-field.scss',
})
export class FormField {
  oznaka = input('');
  za = input('');       // id polja znotraj, da klik na oznako izbere polje
  namig = input('');    // pomoč pod poljem (neobvezno)
  napaka = input('');   // sporočilo o napaki (neobvezno)
}
