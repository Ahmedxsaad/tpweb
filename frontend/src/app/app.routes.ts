import { Routes } from '@angular/router';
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
  { path: 'color', component: Color },
  { path: 'ttc', component: Ttc },
  { path: 'mini-word', component: MiniWord },
  { path: 'rainbow', component: Rainbow },
  { path: 'todo', component: Todo },
  { path: 'week-todo', component: WeekTodo },
];
