import { Component } from '@angular/core';
import { DayTodo } from '../day-todo/day-todo';

@Component({
  imports: [DayTodo],
  selector: 'app-week-todo',
  styleUrl: './week-todo.css',
  templateUrl: './week-todo.html',
})
export class WeekTodo {
  readonly days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
}
