import { Routes } from '@angular/router';
import { Contacts } from './pages/contacts/contacts';
import { Board } from './pages/board/board';
import { AddTask } from './pages/add-task/add-task';

export const routes: Routes = [
    { path: 'add-task', component: AddTask, title: 'Join - Add Task' },
    { path: 'board', component: Board, title: 'Join - Board' },
    { path: "contacts", component: Contacts, title: "Join - Contacts" }
];