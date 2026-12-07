import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EventosComponent } from './pages/eventos/eventos';

@Component({
  selector: 'app-root',
  imports: [EventosComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('gerenciamento-eventos');
}
