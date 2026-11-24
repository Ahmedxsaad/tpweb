import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CvList } from './cv-list';
import { CvDetail } from './cv-detail';
import { EmbaucheList } from './embauche-list';
import { CvService } from '../services/cv.service';

// The page has two parts: the list of CVs (left) and the detail of the selected one (right).
// The hired list is displayed below.
@Component({
  selector: 'app-cv-page',
  imports: [CvList, CvDetail, EmbaucheList],
  template: `
    <h2>CvTech</h2>
    @if (cvService.usingFakeCvs()) {
      <p class="notice">API indisponible : ces CVs sont des exemples locaux.</p>
    }
    <div class="cv-layout">
      <app-cv-list class="list" />
      <app-cv-detail class="detail" />
    </div>
    <app-embauche-list />
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    .cv-layout {
      display: flex;
      gap: 1rem;
    }
    .list {
      flex: 1;
    }
    .detail {
      flex: 2;
    }
    .notice {
      padding: 0.5rem 0.75rem;
      background: #fff4d6;
      color: #5c4400;
    }
    @media (max-width: 640px) {
      .cv-layout {
        flex-direction: column;
      }
    }
  `,
})
export class CvPage {
  cvService = inject(CvService);
}
