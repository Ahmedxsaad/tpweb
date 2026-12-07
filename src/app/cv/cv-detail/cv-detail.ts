import { Component, computed, inject, input } from '@angular/core';
import { Cv, DEFAULT_CV_IMAGE } from '../cv.model';
import { EmbaucheService } from '../embauche-service';

// The DETAILS of one CV, with a button to hire this person.
@Component({
  imports: [],
  selector: 'app-cv-detail',
  styleUrl: './cv-detail.css',
  templateUrl: './cv-detail.html',
})
export class CvDetail {
  private readonly embaucheService = inject(EmbaucheService);

  // Input: the CV to show, given by the parent (CvTech).
  readonly cv = input.required<Cv>();

  readonly defaultImage = DEFAULT_CV_IMAGE;

  // true if this CV is already in the hired list.
  readonly isEmbauche = computed(() => this.embaucheService.isEmbauche(this.cv()));

  embaucher() {
    this.embaucheService.embaucher(this.cv());
  }
}
