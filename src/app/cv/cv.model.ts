// A "model": the description of what a CV contains.
export interface Cv {
  id: number; // a unique number for each CV
  name: string; // last name
  firstname: string;
  age: number;
  cin: string; // national ID card number (text, so a leading 0 is kept)
  job: string;
  path: string; // path to the photo; '' means "no photo"
}

// The picture shown when a CV has no photo.
export const DEFAULT_CV_IMAGE = 'images/cv.svg';
