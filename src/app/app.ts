import { Component } from '@angular/core';
import { Color } from './color/color';
import { Ttc } from './ttc/ttc';
import { CvTech } from './cv/cv-tech/cv-tech';
import { MiniWord } from './mini-word/mini-word';
import { Rainbow } from './directives/rainbow';
import { TodoList } from './todo/todo-list/todo-list';
import { WeekTodo } from './todo/week-todo/week-todo';
import { Toast } from './toast/toast';

@Component({
  selector: 'app-root',
  imports: [Color, Ttc, CvTech, MiniWord, Rainbow, TodoList, WeekTodo, Toast],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
