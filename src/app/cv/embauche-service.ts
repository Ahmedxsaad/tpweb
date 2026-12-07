import { inject, Service, signal } from '@angular/core';
import { Cv } from './cv.model';
import { ToastService } from '../toast/toast-service';

// The service that manages hiring ("embauche" in French).
@Service()
export class EmbaucheService {
  // A service can also use another service.
  private readonly toastService = inject(ToastService);

  // The hired CVs ("embauchés").
  private readonly embauchees = signal<Cv[]>([]);

  // How many people the recruiter can afford to hire.
  readonly budget = 3;

  // Get the list of hired CVs (read-only).
  getEmbauchees() {
    return this.embauchees.asReadonly();
  }

  // Is this CV already hired? ("est embauché ?")
  isEmbauche(cv: Cv): boolean {
    return this.embauchees().some((hired) => hired.id === cv.id);
  }

  // Hire a CV ("embaucher" = to hire).
  embaucher(cv: Cv) {
    // Don't hire the same person twice.
    if (this.isEmbauche(cv)) {
      return;
    }
    this.embauchees.update((embauchees) => [...embauchees, cv]);

    // More hired people than the budget allows? Warn the recruiter.
    const count = this.embauchees().length;
    if (count > this.budget) {
      this.toastService.show(
        `Budget exceeded! ${count} people hired, but the budget is for ${this.budget}.`,
      );
    }
  }
}
