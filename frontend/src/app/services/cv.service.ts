import { Injectable, signal } from '@angular/core';
import { Cv } from '../models/cv';

// Holds the list of CVs and the CV currently selected.
// The list component and the detail component are siblings, so they share
// this state through the service instead of passing it through a parent.
@Injectable({ providedIn: 'root' })
export class CvService {
  readonly cvs = signal<Cv[]>([
    { id: 1, name: 'Sellaouti', firstname: 'Aymen', age: 35, cin: '01234567', job: 'Web developer', path: 'cv.svg' },
    { id: 2, name: 'Sellaouti', firstname: 'Skander', age: 30, cin: '07654321', job: 'Designer', path: 'cv.svg' },
    { id: 3, name: 'Chaabane', firstname: 'Mahdi', age: 28, cin: '01112223', job: 'Data analyst', path: 'cv.svg' },
    { id: 4, name: 'Fkih', firstname: 'Mehdi', age: 26, cin: '04445556', job: 'DevOps engineer', path: 'cv.svg' },
    { id: 5, name: 'As', firstname: 'As', age: 24, cin: '07778889', job: 'Tester', path: 'cv.svg' },
  ]);

  readonly selectedCv = signal<Cv | null>(null);

  select(cv: Cv) {
    this.selectedCv.set(cv);
  }
}
