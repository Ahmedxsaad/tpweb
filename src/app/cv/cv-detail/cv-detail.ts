import { Component, computed, inject, input } from '@angular/core';
import { Cv, DEFAULT_CV_IMAGE } from '../cv.model';
import { EmbaucheService } from '../embauche-service';

@Component({
  imports: [],
  selector: 'app-cv-detail',
  styleUrl: './cv-detail.css',
  templateUrl: './cv-detail.html',
})
export class CvDetail {
  private readonly embaucheService = inject(EmbaucheService);

  readonly cv = input.required<Cv>();

  readonly defaultImage = DEFAULT_CV_IMAGE;

  readonly isEmbauche = computed(() => this.embaucheService.isEmbauche(this.cv()));

  embaucher() {
    this.embaucheService.embaucher(this.cv());
  }
}
