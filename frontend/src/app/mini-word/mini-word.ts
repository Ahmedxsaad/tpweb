import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mini-word',
  imports: [FormsModule, NgStyle],
  template: `
    <h2>Mini Word</h2>
    <!-- ngStyle takes an object: css property -> value. 'font-size.px' adds the unit -->
    <p [ngStyle]="{ color: color, 'font-size.px': size, 'font-family': font }">Test</p>

    <div class="row">
      <input type="color" [(ngModel)]="color" />
      <input type="number" [(ngModel)]="size" />
      <select [(ngModel)]="font">
        @for (f of fonts; track f) {
          <option [value]="f">{{ f }}</option>
        }
      </select>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    .row {
      display: flex;
      gap: 1rem;
    }
  `,
})
export class MiniWord {
  color = '#2e8b3d';
  size = 30;
  fonts = ['arial', 'verdana', 'times new roman', 'courier new', 'comic sans ms'];
  font = this.fonts[0];
}
