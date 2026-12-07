import { Component, inject, signal } from '@angular/core';
import { Cv } from '../cv.model';
import { CvService } from '../cv-service';
import { CvList } from '../cv-list/cv-list';
import { CvDetail } from '../cv-detail/cv-detail';
import { EmbaucheList } from '../embauche-list/embauche-list';

@Component({
  imports: [CvList, CvDetail, EmbaucheList],
  selector: 'app-cv-tech',
  styleUrl: './cv-tech.css',
  templateUrl: './cv-tech.html',
})
export class CvTech {
  readonly cvs = inject(CvService).getCvs();

  readonly selectedCv = signal<Cv | null>(null);
}
