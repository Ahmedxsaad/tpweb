import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../todo.model';
import { TodoService } from '../todo-service';

@Component({
  imports: [FormsModule],
  selector: 'app-todo-list',
  styleUrl: './todo-list.css',
  templateUrl: './todo-list.html',
})
export class TodoList {
  private readonly todoService = inject(TodoService);

  readonly todos = this.todoService.getTodos();

  readonly name = signal('');
  readonly content = signal('');

  addTodo() {
    this.todoService.addTodo({ name: this.name(), content: this.content() });
    this.name.set('');
    this.content.set('');
  }

  deleteTodo(todo: Todo) {
    this.todoService.deleteTodo(todo);
  }

  logTodos() {
    this.todoService.logTodos();
  }
}
