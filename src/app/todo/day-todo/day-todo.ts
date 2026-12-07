import { Component, input } from '@angular/core';
import { TodoService } from '../todo-service';
import { TodoList } from '../todo-list/todo-list';

@Component({
  imports: [TodoList],
  selector: 'app-day-todo',
  styleUrl: './day-todo.css',
  templateUrl: './day-todo.html',
  providers: [TodoService], // each day gets its own copy
})
export class DayTodo {
  readonly day = input.required<string>();
}
