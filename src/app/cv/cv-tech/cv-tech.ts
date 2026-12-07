import { Component, inject, signal } from '@angular/core';
import { Cv } from '../cv.model';
import { CvService } from '../cv-service';
import { CvList } from '../cv-list/cv-list';
import { CvDetail } from '../cv-detail/cv-detail';
import { EmbaucheList } from '../embauche-list/embauche-list';

// The PARENT: it gets the CVs from CvService, remembers which one is
// selected, and gives them to its children.
@Component({
  imports: [CvList, CvDetail, EmbaucheList],
  selector: 'app-cv-tech',
  styleUrl: './cv-tech.css',
  templateUrl: './cv-tech.html',
})
export class CvTech {
  // The registered CVs, now kept by CvService.
  readonly cvs = inject(CvService).getCvs();

  // The CV the user clicked on. null = "no CV selected yet".
  readonly selectedCv = signal<Cv | null>(null);
}
