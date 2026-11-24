import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { EmbaucheService } from '../services/embauche.service';

@Component({
  selector: 'app-embauche-list',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @if (embauche.embauches().length > 0) {
      <h3>Personnes embauchées</h3>
      <ul>
        @for (cv of embauche.embauches(); track cv.id) {
          <li>{{ cv.firstname }} {{ cv.name }} - {{ cv.job }}</li>
        }
      </ul>
    }
  `,
})
export class EmbaucheList {
  embauche = inject(EmbaucheService);
}
