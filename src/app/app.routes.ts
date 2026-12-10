import { Routes } from '@angular/router';
import { Contacts } from './pages/contacts/contacts';
import { Board } from './pages/board/board';

export const routes: Routes = [
    { path: 'board', component: Board, title: 'Join - Board' },
    { path: "contacts", component: Contacts, title: "Join - Contacts" }
];
