import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './layout/sidebar/sidebar';
import { Contacts } from './pages/contacts/contacts';

@Component({
  imports: [RouterOutlet, Sidebar, Contacts],
  selector: 'app-root',
  styles: [],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('join');
}
