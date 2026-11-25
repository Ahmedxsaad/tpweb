import { HttpClient, httpResource } from '@angular/common/http';
import { computed, effect, inject, Service, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_URL } from '../api';
import { FAKE_CVS } from '../cv/fake-cvs';
import { Cv } from '../models/cv';
import { ToastService } from './toast.service';

// Holds the list of CVs and the CV currently selected.
// The list component and the detail component are siblings, so they share
// this state through the service instead of passing it through a parent.
@Service()
export class CvService {
  private readonly http = inject(HttpClient);
  private readonly toast = inject(ToastService);
  private readonly list = httpResource<Cv[]>(() => `${API_URL}/personnes`);

  readonly loading = this.list.isLoading;
  readonly usingFakeCvs = computed(() => this.list.error() !== undefined);
  readonly cvs = computed(() => {
    if (this.list.hasValue()) {
      return this.list.value();
    }
    return this.usingFakeCvs() ? FAKE_CVS : [];
  });

  readonly selectedCv = signal<Cv | null>(null);

  constructor() {
    effect(() => {
      if (this.list.error()) {
        this.toast.error("L'API ne répond pas : affichage des CVs de démonstration.");
      }
    });
  }

  select(cv: Cv) {
    this.selectedCv.set(cv);
  }

  findFake(id: number): Cv | null {
    return FAKE_CVS.find((cv) => cv.id === id) ?? null;
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/personnes/${id}`).pipe(
      tap(() => {
        if (this.selectedCv()?.id === id) {
          this.selectedCv.set(null);
        }
        this.list.reload();
      }),
    );
  }
}
