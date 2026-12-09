import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
})
export class Avatar {
  ime = input('?');           // iz imena vzamemo prvo črko
  barva = input('medenina');  // medenina, opeka, rumena, krem
  velikost = input('');       // '', 'mal' ali 'velik'

  zacetnica = computed(() => this.ime().charAt(0).toUpperCase());
}
