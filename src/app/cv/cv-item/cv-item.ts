import { Component, input, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { Cv, DEFAULT_CV_IMAGE } from '../cv.model';

@Component({
  imports: [NgClass],
  selector: 'app-cv-item',
  styleUrl: './cv-item.css',
  templateUrl: './cv-item.html',
})
export class CvItem {
  readonly cv = input.required<Cv>();

  readonly odd = input(false); // true on rows 2, 4, 6...

  readonly selected = output<Cv>();

  readonly defaultImage = DEFAULT_CV_IMAGE;
}
