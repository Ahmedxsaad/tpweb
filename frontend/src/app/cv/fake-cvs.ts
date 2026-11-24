import { Cv } from '../models/cv';

// Shown when the API cannot be reached.
export const FAKE_CVS: readonly Cv[] = [
  { id: 1, name: 'Sellaouti', firstname: 'Aymen', age: 35, cin: 1234567, job: 'Web developer', path: 'cv.svg' },
  { id: 2, name: 'Sellaouti', firstname: 'Skander', age: 30, cin: 7654321, job: 'Designer', path: 'cv.svg' },
  { id: 3, name: 'Chaabane', firstname: 'Mahdi', age: 28, cin: 1112223, job: 'Data analyst', path: 'cv.svg' },
  { id: 4, name: 'Fkih', firstname: 'Mehdi', age: 26, cin: 4445556, job: 'DevOps engineer', path: 'cv.svg' },
  { id: 5, name: 'As', firstname: 'As', age: 24, cin: 7778889, job: 'Tester', path: 'cv.svg' },
];
