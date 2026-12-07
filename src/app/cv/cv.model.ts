export interface Cv {
  id: number;
  name: string;
  firstname: string;
  age: number;
  cin: string; // text, to keep a leading 0
  job: string;
  path: string; // '' = no photo
}

export const DEFAULT_CV_IMAGE = 'images/cv.svg';
