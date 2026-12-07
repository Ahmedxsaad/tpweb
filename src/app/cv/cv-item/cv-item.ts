import { Component, input, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { Cv, DEFAULT_CV_IMAGE } from '../cv.model';

// ONE CV in the list: its photo and its name.
@Component({
  imports: [NgClass],
  selector: 'app-cv-item',
  styleUrl: './cv-item.css',
  templateUrl: './cv-item.html',
})
export class CvItem {
  // Input: the CV to show, given by the parent (CvList).
  readonly cv = input.required<Cv>();

  // Input: true for the 2nd, 4th, 6th... row of the list, given by CvList.
  // It decides which of the two colors this row gets. false if not given.
  readonly odd = input(false);

  // Output: tells the parent "this CV was clicked".
  readonly selected = output<Cv>();

  readonly defaultImage = DEFAULT_CV_IMAGE;
}
