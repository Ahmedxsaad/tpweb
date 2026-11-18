import { Component, inject } from '@angular/core';
import { CvService } from '../services/cv.service';

@Component({
  selector: 'app-cv-list',
  template: `
    @for (cv of cvService.cvs(); track cv.id; let odd = $odd) {
      <!-- $odd is true for every second element -> alternating colors -->
      <div class="item" [class.odd]="odd" (click)="cvService.select(cv)">
        <img [src]="cv.path" alt="" />
        {{ cv.firstname }} {{ cv.name }}
      </div>
    }
  `,
  styles: `
    .item { display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem; cursor: pointer; background: #e6e9ee; border-bottom: 1px solid #c5ccd6; }
    .item.odd { background: #cfe0fc; }
    img { width: 40px; height: 40px; border-radius: 50%; }
  `,
})
export class CvList {
  cvService = inject(CvService);
}
