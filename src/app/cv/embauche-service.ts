import { inject, Service, signal } from '@angular/core';
import { Cv } from './cv.model';
import { ToastService } from '../toast/toast-service';

@Service()
export class EmbaucheService {
  private readonly toastService = inject(ToastService);

  private readonly embauchees = signal<Cv[]>([]);

  readonly budget = 3;

  getEmbauchees() {
    return this.embauchees.asReadonly();
  }

  isEmbauche(cv: Cv): boolean {
    return this.embauchees().some((hired) => hired.id === cv.id);
  }

  embaucher(cv: Cv) {
    if (this.isEmbauche(cv)) {
      return;
    }
    this.embauchees.update((embauchees) => [...embauchees, cv]);

    const count = this.embauchees().length;
    if (count > this.budget) {
      this.toastService.show(
        `Budget exceeded! ${count} people hired, but the budget is for ${this.budget}.`,
      );
    }
  }
}
