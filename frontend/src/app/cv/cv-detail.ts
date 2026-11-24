import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CvService } from '../services/cv.service';
import { EmbaucheService } from '../services/embauche.service';

@Component({
  selector: 'app-cv-detail',
  template: `
    @if (cvService.selectedCv(); as cv) {
      <div class="card">
        <h3>{{ cv.firstname }} {{ cv.name }}</h3>
        <p>Job : {{ cv.job }}</p>
        <p>Age : {{ cv.age }}</p>
        <p>CIN : {{ cv.cin }}</p>
        <button (click)="embauche.embaucher(cv)">embaucher</button>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    .card {
      padding: 1rem;
      background: white;
      border: 1px solid #ddd;
      text-align: center;
    }
  `,
})
export class CvDetail {
  cvService = inject(CvService);
  embauche = inject(EmbaucheService);
}
