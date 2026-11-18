import { Injectable, signal } from '@angular/core';
import { Todo } from '../models/todo';

// No providedIn: the component that needs it declares it in its own `providers`,
// so every Todo component (e.g. each day of the week) gets its own list.
@Injectable()
export class TodoService {
  private readonly todos = signal<Todo[]>([]);
  private nextId = 1;

  logTodos() {
    console.log(this.todos());
  }

  addTodo(name: string, content: string) {
    this.todos.update((list) => [...list, { id: this.nextId++, name, content }]);
    this.logTodos();
  }

  getTodos() {
    return this.todos();
  }

  deleteTodo(todo: Todo) {
    this.todos.update((list) => list.filter((t) => t.id !== todo.id));
  }
}
