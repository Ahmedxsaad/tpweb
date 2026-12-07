import { Service, signal } from '@angular/core';
import { Todo } from './todo.model';

// A service: it holds the todos and everything you can do with them.
// @Service() makes it available to the whole app (one shared copy).
@Service()
export class TodoService {
  // The list of todos. "private": only this service can change it.
  private readonly todos = signal<Todo[]>([]);

  // Get the list of todos (read-only: to change it, use the methods below).
  getTodos() {
    return this.todos.asReadonly();
  }

  // Add a todo at the end of the list.
  addTodo(todo: Todo) {
    this.todos.update((todos) => [...todos, todo]);
  }

  // Delete a todo from the list.
  deleteTodo(todo: Todo) {
    this.todos.update((todos) => todos.filter((t) => t !== todo));
  }

  // Show the list of todos in the browser's console (F12).
  logTodos() {
    console.log('Todos:', this.todos());
  }
}
