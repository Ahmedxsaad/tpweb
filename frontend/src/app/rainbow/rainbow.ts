import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RainbowDirective } from '../directives/rainbow.directive';

@Component({
  selector: 'app-rainbow',
  imports: [RainbowDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <h2>Rainbow</h2>
    <input appRainbow type="text" placeholder="Type something..." />
  `,
})
export class Rainbow {}
