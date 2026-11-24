import { NgOptimizedImage } from '@angular/common';
import { HttpErrorResponse, httpResource } from '@angular/common/http';
import { Component, computed, effect, inject, input, numberAttribute, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { API_URL } from '../api';
import { Cv, photoOf } from '../models/cv';
import { AuthService } from '../services/auth.service';
import { CvService } from '../services/cv.service';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-cv-details-page',
  imports: [NgOptimizedImage, RouterLink],
  template: `
    @if (cv(); as cv) {
      <article>
        <img [ngSrc]="photo(cv)" width="96" height="96" alt="" />
        <h2>{{ cv.firstname }} {{ cv.name }}</h2>
        <dl>
          <dt>Métier</dt>
          <dd>{{ cv.job }}</dd>
          <dt>Âge</dt>
          <dd>{{ cv.age }} ans</dd>
          <dt>CIN</dt>
          <dd>{{ cv.cin }}</dd>
        </dl>
        <div class="actions">
          <a routerLink="/cv">Retour à la liste</a>
          <button type="button" [disabled]="deleting()" (click)="delete(cv)">
            {{ deleting() ? 'Suppression…' : 'Supprimer ce CV' }}
          </button>
        </div>
      </article>
    } @else if (details.isLoading()) {
      <p role="status">Chargement du CV…</p>
    } @else {
      <p>Ce CV n'existe pas.</p>
      <a routerLink="/cv">Retour à la liste</a>
    }
  `,
  styles: `
    article {
      max-width: 32rem;
      padding: 1rem;
      background: white;
      border: 1px solid #ddd;
    }
    img {
      border-radius: 50%;
    }
    dl {
      display: grid;
      grid-template-columns: max-content 1fr;
      gap: 0.25rem 1rem;
    }
    dt {
      font-weight: bold;
    }
    dd {
      margin: 0;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1rem;
    }
    a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      color: #0a58ca;
    }
    button {
      min-height: 44px;
      padding: 0 1rem;
      border: 0;
      border-radius: 4px;
      background: #b3261e;
      color: white;
      font: inherit;
      cursor: pointer;
    }
    button:disabled {
      background: #9aa5a0;
      color: #1f2937;
      cursor: progress;
    }
  `,
})
export class CvDetailsPage {
  // Filled from the :id route parameter by withComponentInputBinding.
  readonly id = input.required({ transform: numberAttribute });

  private readonly cvService = inject(CvService);
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  protected readonly details = httpResource<Cv>(() => `${API_URL}/personnes/${this.id()}`);
  protected readonly cv = computed(() => {
    if (this.details.hasValue()) {
      return this.details.value();
    }
    return this.details.error() ? this.cvService.findFake(this.id()) : null;
  });
  protected readonly deleting = signal(false);
  protected readonly photo = photoOf;

  constructor() {
    effect(() => {
      if (this.details.error()) {
        this.toast.error("Impossible de récupérer ce CV depuis l'API.");
      }
    });
  }

  protected delete(cv: Cv) {
    this.deleting.set(true);
    this.cvService.delete(cv.id).subscribe({
      next: () => {
        this.toast.success(`Le CV de ${cv.firstname} ${cv.name} a été supprimé.`);
        void this.router.navigate(['/cv']);
      },
      error: (error: HttpErrorResponse) => {
        this.deleting.set(false);
        if (error.status === 401) {
          this.auth.logout();
          this.toast.error('Session expirée : reconnectez-vous pour supprimer ce CV.');
          void this.router.navigate(['/login'], { queryParams: { returnUrl: this.router.url } });
          return;
        }
        this.toast.error('La suppression a échoué, réessayez plus tard.');
      },
    });
  }
}
