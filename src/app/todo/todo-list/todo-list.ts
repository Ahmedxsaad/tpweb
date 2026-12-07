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
  // Ask Angular for the TodoService.
  private readonly todoService = inject(TodoService);

  // The list of todos, read from the service.
  readonly todos = this.todoService.getTodos();

  // What the user is typing in the two boxes.
  readonly name = signal('');
  readonly content = signal('');

  addTodo() {
    this.todoService.addTodo({ name: this.name(), content: this.content() });
    // Empty the boxes for the next todo.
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
