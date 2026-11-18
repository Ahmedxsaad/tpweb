import { Component } from '@angular/core';
import { RainbowDirective } from '../directives/rainbow.directive';

@Component({
  selector: 'app-rainbow',
  imports: [RainbowDirective],
  template: `
    <h2>Rainbow</h2>
    <input appRainbow type="text" placeholder="Type something..." />
  `,
})
export class Rainbow {}
