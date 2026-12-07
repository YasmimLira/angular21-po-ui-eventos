import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-indicador',
  imports: [],
  templateUrl: './card-indicador.html',
  styleUrl: './card-indicador.scss',
})
export class CardIndicador {
  @Input() titulo = '';
  @Input() valor: string | number = 0;
}
