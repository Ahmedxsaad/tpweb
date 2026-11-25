import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-color',
  template: `
    <h2>Color</h2>
    <!-- #couleur gives us access to the input element itself -->
    <input #couleur type="text" placeholder="red, #00ff00, ..." (input)="color = couleur.value" />
    <button (click)="reset(couleur)">Reset</button>

    <!-- bind the style property directly. An empty value removes it, so the CSS default is back -->
    <div class="color-box" [style.backgroundColor]="color"></div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    .color-box {
      margin-top: 1rem;
      height: 150px;
      background: lightgray; /* default color */
    }
  `,
})
export class Color {
  color = '';

  reset(input: HTMLInputElement) {
    this.color = '';
    input.value = '';
  }
}
