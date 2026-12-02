import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './layout/sidebar/sidebar';
import { Contacts } from './pages/contacts/contacts';
import { Header } from './layout/header/header';

@Component({
  imports: [RouterOutlet, Sidebar, Contacts, Header],
  selector: 'app-root',
  styles: [],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('join');
}
