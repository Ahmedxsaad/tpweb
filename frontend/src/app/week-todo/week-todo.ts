import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Todo } from '../todo/todo';

@Component({
  selector: 'app-week-todo',
  imports: [Todo],
  template: `
    <h2>Week Todo</h2>
    <div class="week">
      @for (day of days; track day) {
        <div class="day">
          <h3>{{ day }}</h3>
          <app-todo />
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    .week {
      display: flex;
      gap: 1rem;
    }
    .day {
      flex: 1;
    }
  `,
})
export class WeekTodo {
  days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
}
