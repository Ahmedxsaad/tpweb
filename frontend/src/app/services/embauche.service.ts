import { Injectable, signal } from '@angular/core';
import { Cv } from '../models/cv';

const MAX_EMBAUCHES = 3;

// Manages the hired people. Also exposes a toast message shown when the budget is exceeded.
@Injectable({ providedIn: 'root' })
export class EmbaucheService {
  readonly embauches = signal<Cv[]>([]);
  readonly toast = signal('');

  embaucher(cv: Cv) {
    if (this.embauches().some((e) => e.id === cv.id)) {
      return; // already hired
    }
    this.embauches.update((list) => [...list, cv]);

    if (this.embauches().length > MAX_EMBAUCHES) {
      this.toast.set('Attention : le budget a été dépassé !');
      setTimeout(() => this.toast.set(''), 3000);
    }
  }
}
