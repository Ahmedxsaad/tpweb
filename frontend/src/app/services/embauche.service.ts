import { inject, Injectable, signal } from '@angular/core';
import { Cv } from '../models/cv';
import { ToastService } from './toast.service';

const MAX_EMBAUCHES = 3;

// Manages the hired people and warns when the budget is exceeded.
@Injectable({ providedIn: 'root' })
export class EmbaucheService {
  private readonly toast = inject(ToastService);
  readonly embauches = signal<Cv[]>([]);

  embaucher(cv: Cv) {
    if (this.embauches().some((e) => e.id === cv.id)) {
      return; // already hired
    }
    this.embauches.update((list) => [...list, cv]);

    if (this.embauches().length > MAX_EMBAUCHES) {
      this.toast.error('Attention : le budget a été dépassé !');
    }
  }
}
