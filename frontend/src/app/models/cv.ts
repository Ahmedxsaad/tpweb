export interface Cv {
  id: number;
  name: string;
  firstname: string;
  age: number;
  cin: number;
  job: string;
  path: string; // image of the person
}

const DEFAULT_PHOTO = 'cv.svg';

// The API stores a full URL, a bare file name we do not host, or an empty string.
export function photoOf(cv: Cv): string {
  return /^https?:\/\//.test(cv.path) ? cv.path : DEFAULT_PHOTO;
}
