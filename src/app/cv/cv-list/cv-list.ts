import { Component, input, output } from '@angular/core';
import { Cv } from '../cv.model';
import { CvItem } from '../cv-item/cv-item';

// The LIST of CVs: one CvItem for each CV.
@Component({
  imports: [CvItem],
  selector: 'app-cv-list',
  styleUrl: './cv-list.css',
  templateUrl: './cv-list.html',
})
export class CvList {
  // Input: all the CVs, given by the parent (CvTech).
  readonly cvs = input.required<Cv[]>();

  // Output: passes "this CV was clicked" up to the parent.
  readonly selected = output<Cv>();
}
