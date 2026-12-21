import { Routes } from '@angular/router';
import { Contacts } from './pages/contacts/contacts';
import { Board } from './pages/board/board';
import { AddTask } from './pages/add-task/add-task';
import { PrivacyPolicy } from './pages/privacy-policy/privacy-policy';
import { LegalNotice } from './pages/legal-notice/legal-notice';
import { Help } from './pages/legal-notice/help/help';

export const routes: Routes = [
    { path: 'add-task', component: AddTask, title: 'Join - Add Task' },
    { path: 'board', component: Board, title: 'Join - Board' },
    { path: "contacts", component: Contacts, title: "Join - Contacts" },
    {path: "privacy-policy", component: PrivacyPolicy, title: "Join - Privacy Policy"},
    {path: "legal-notice", component: LegalNotice, title: "Join - Legal notice"},
    {path: "help", component: Help, title: "Join - Help"}
];