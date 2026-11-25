import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../services/todo.service';
import { Todo as TodoModel } from '../models/todo';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  // own instance of the service for each Todo component
  providers: [TodoService],
  template: `
    <label>Name : <input [(ngModel)]="name" /></label>
    <label>Content : <input [(ngModel)]="content" /></label>
    <button (click)="add()">Add Todo</button>

    <ul>
      @for (todo of todoService.getTodos(); track todo.id) {
        <li>
          <strong>{{ todo.name }}</strong> : {{ todo.content }}
          <button (click)="delete(todo)">x</button>
        </li>
      }
    </ul>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    label {
      display: block;
      margin-bottom: 0.4rem;
    }
    input {
      width: 100%;
    }
  `,
})
export class Todo {
  todoService = inject(TodoService);
  name = '';
  content = '';

  add() {
    this.todoService.addTodo(this.name, this.content);
    this.name = '';
    this.content = '';
  }

  delete(todo: TodoModel) {
    this.todoService.deleteTodo(todo);
  }
}
