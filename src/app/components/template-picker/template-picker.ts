import { Component, input } from '@angular/core';

// Izbira predloge (mehanike igre). Katera je izbrana, poveš z izbrana="kdo" | "resnica" | "nikoli".
@Component({
  selector: 'app-template-picker',
  templateUrl: './template-picker.html',
  styleUrl: './template-picker.scss'
})
export class TemplatePicker {
  izbrana = input('kdo');
  opisi = input(true);    // false = samo imena (npr. v ozkem stolpcu urejevalnika)
}
