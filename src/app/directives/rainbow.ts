import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: 'input[appRainbow][type=text]', // only on <input>
})
export class Rainbow {
  @HostBinding('style.color') color = '';
  @HostBinding('style.borderColor') borderColor = '';

  @HostListener('keyup')
  changeColor() {
    const newColor = this.randomColor();
    this.color = newColor;
    this.borderColor = newColor;
  }

  randomColor(): string {
    const red = this.randomNumber();
    const green = this.randomNumber();
    const blue = this.randomNumber();
    return `rgb(${red}, ${green}, ${blue})`;
  }

  randomNumber(): number {
    return Math.floor(Math.random() * 256);
  }
}
