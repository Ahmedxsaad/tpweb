import { Service, signal } from '@angular/core';
import { Todo } from './todo.model';

@Service()
export class TodoService {
  private readonly todos = signal<Todo[]>([]);

  getTodos() {
    return this.todos.asReadonly();
  }

  addTodo(todo: Todo) {
    this.todos.update((todos) => [...todos, todo]);
  }

  deleteTodo(todo: Todo) {
    this.todos.update((todos) => todos.filter((t) => t !== todo));
  }

  logTodos() {
    console.log('Todos:', this.todos());
  }
}
