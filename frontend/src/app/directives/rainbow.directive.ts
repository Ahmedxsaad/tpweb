import { Directive, HostBinding, HostListener } from '@angular/core';

// The selector `input[appRainbow]` means the directive is only created on <input> elements.
// On any other tag it is simply ignored.
@Directive({
  selector: 'input[appRainbow]',
})
export class RainbowDirective {
  @HostBinding('style.color') color = 'black';
  @HostBinding('style.borderColor') borderColor = 'black';

  @HostListener('keyup')
  onKeyUp() {
    this.color = this.randomColor();
    this.borderColor = this.color;
  }

  private randomColor(): string {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
  }
}
