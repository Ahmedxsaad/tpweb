import { Directive, HostBinding, HostListener } from '@angular/core';

// A directive: it adds a behavior to an element that already exists.
// The selector 'input[appRainbow]' means: only <input> elements that have
// the appRainbow attribute. On any other tag, Angular doesn't create it.
@Directive({
  selector: 'input[appRainbow]',
})
export class Rainbow {
  // @HostBinding links a property of this class to a property of the
  // element the directive is on (the "host"). When the value changes here,
  // Angular changes the element's style.
  @HostBinding('style.color') color = '';
  @HostBinding('style.borderColor') borderColor = '';

  // @HostListener listens to an event on the host element.
  // 'keyup' happens each time a key is released.
  @HostListener('keyup')
  changeColor() {
    const newColor = this.randomColor();
    this.color = newColor;
    this.borderColor = newColor;
  }

  // Makes a random color like 'rgb(125, 162, 230)'.
  randomColor(): string {
    const red = this.randomNumber();
    const green = this.randomNumber();
    const blue = this.randomNumber();
    return `rgb(${red}, ${green}, ${blue})`;
  }

  // A random whole number from 0 to 255.
  randomNumber(): number {
    return Math.floor(Math.random() * 256);
  }
}
