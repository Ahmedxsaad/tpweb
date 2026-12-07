import { Component, input } from '@angular/core';
import { TodoService } from '../todo-service';
import { TodoList } from '../todo-list/todo-list';

// ONE day of the week, with its own todo list.
@Component({
  imports: [TodoList],
  selector: 'app-day-todo',
  styleUrl: './day-todo.css',
  templateUrl: './day-todo.html',
  // Give this component its OWN copy of TodoService.
  // The TodoList inside it will use this copy instead of the app-wide one,
  // so each day keeps its own separate list.
  providers: [TodoService],
})
export class DayTodo {
  // The name of the day, given by WeekTodo.
  readonly day = input.required<string>();
}
