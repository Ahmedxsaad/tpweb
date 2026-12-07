import { Service, signal } from '@angular/core';
import { Cv } from './cv.model';

// The service that manages the CVs.
// For now, it simply holds the list of CVs we have.
@Service()
export class CvService {
  private readonly cvs = signal<Cv[]>([
    {
      id: 1,
      name: 'Saad',
      firstname: 'Ahmed',
      age: 21,
      cin: '12345678',
      job: 'Web developer',
      path: 'images/avatar-1.svg',
    },
    {
      id: 2,
      name: 'Koubaa',
      firstname: 'Seif',
      age: 23,
      cin: '23456789',
      job: 'Network engineer',
      path: 'images/avatar-2.svg',
    },
    {
      id: 3,
      name: 'Gharbi',
      firstname: 'Mohamed',
      age: 22,
      cin: '03456789',
      job: 'Student looking for a job',
      path: '',
    },
    // Two more (made-up) CVs, so we can hire more than 3 people.
    {
      id: 4,
      name: 'Mansour',
      firstname: 'Ines',
      age: 25,
      cin: '45678901',
      job: 'Web designer',
      path: 'images/avatar-3.svg',
    },
    {
      id: 5,
      name: 'Ayari',
      firstname: 'Karim',
      age: 28,
      cin: '56789012',
      job: 'Data analyst',
      path: '',
    },
  ]);

  // Get the list of CVs (read-only).
  getCvs() {
    return this.cvs.asReadonly();
  }
}
