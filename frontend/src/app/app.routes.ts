import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './auth/auth.guard';
import { Color } from './color/color';
import { Ttc } from './ttc/ttc';
import { MiniWord } from './mini-word/mini-word';
import { Rainbow } from './rainbow/rainbow';
import { Todo } from './todo/todo';
import { WeekTodo } from './week-todo/week-todo';
import { CvPage } from './cv/cv-page';

export const routes: Routes = [
  { path: '', redirectTo: 'cv', pathMatch: 'full' },
  { path: 'cv', component: CvPage },
  {
    // Deleting a CV needs a token, so the details page is for logged-in users only.
    path: 'cv/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./cv/cv-details-page').then((m) => m.CvDetailsPage),
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./login/login').then((m) => m.Login),
  },
  { path: 'color', component: Color },
  { path: 'ttc', component: Ttc },
  { path: 'mini-word', component: MiniWord },
  { path: 'rainbow', component: Rainbow },
  { path: 'todo', component: Todo },
  { path: 'week-todo', component: WeekTodo },
  { path: '**', redirectTo: 'cv' },
];
