import { Component, inject } from '@angular/core';
import { CvList } from './cv-list';
import { CvDetail } from './cv-detail';
import { EmbaucheList } from './embauche-list';
import { EmbaucheService } from '../services/embauche.service';

// The page has two parts: the list of CVs (left) and the detail of the selected one (right).
// The hired list is displayed below.
@Component({
  selector: 'app-cv-page',
  imports: [CvList, CvDetail, EmbaucheList],
  template: `
    <h2>CvTech</h2>
    <div class="cv-layout">
      <app-cv-list class="list" />
      <app-cv-detail class="detail" />
    </div>
    <app-embauche-list />

    @if (embauche.toast()) {
      <div class="toast">{{ embauche.toast() }}</div>
    }
  `,
  styles: `
    .cv-layout { display: flex; gap: 1rem; }
    .list { flex: 1; }
    .detail { flex: 2; }
    .toast { position: fixed; top: 1rem; right: 1rem; padding: 1rem; background: #c0392b; color: white; border-radius: 4px; }
  `,
})
export class CvPage {
  embauche = inject(EmbaucheService);
}
