import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-color',
  styleUrl: './color.css',
  templateUrl: './color.html',
})
export class Color {
  readonly defaultColor = 'lightgray';

  readonly color = signal(this.defaultColor);

  changeColor(newColor: string) {
    this.color.set(newColor || this.defaultColor);
  }

  reset(input: HTMLInputElement) {
    this.color.set(this.defaultColor);
    input.value = ''; 
  }
}
