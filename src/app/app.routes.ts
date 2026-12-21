import { Routes } from '@angular/router';
import { Contacts } from './pages/contacts/contacts';
import { Board } from './pages/board/board';
import { AddTask } from './pages/add-task/add-task';
import { Summary } from './pages/summary/summary';
import { Login } from './pages/login/login';
import { MainLayout } from './layout/main-layout/main-layout';
import { PrivacyPolicy } from './pages/privacy-policy/privacy-policy';
import { LegalNotice } from './pages/legal-notice/legal-notice';
import { Help } from './pages/legal-notice/help/help';

export const routes: Routes = [
    { path: 'login', component: Login, title: 'Join - Login' },
    {
        path: '',
        component: MainLayout,
        children: [
            { path: '', redirectTo: 'summary', pathMatch: 'full' },
            { path: 'summary', component: Summary, title: 'Join - Summary' },
            { path: 'add-task', component: AddTask, title: 'Join - Add Task' },
            { path: 'board', component: Board, title: 'Join - Board' },
            { path: 'contacts', component: Contacts, title: 'Join - Contacts' },
            { path: "privacy-policy", component: PrivacyPolicy, title: "Join - Privacy Policy" },
            { path: "legal-notice", component: LegalNotice, title: "Join - Legal notice" },
            { path: "help", component: Help, title: "Join - Help" }
        ],
    },
];