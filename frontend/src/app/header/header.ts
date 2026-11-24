import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav aria-label="Navigation principale">
      <strong>CvTech</strong>
      @for (link of links; track link.path) {
        <a [routerLink]="link.path" routerLinkActive="active" ariaCurrentWhenActive="page">
          {{ link.label }}
        </a>
      }
      @if (auth.isAuthenticated()) {
        <button type="button" class="session" (click)="logout()">Déconnexion</button>
      } @else {
        <a routerLink="/login" routerLinkActive="active" ariaCurrentWhenActive="page" class="session">
          Connexion
        </a>
      }
    </nav>
  `,
  styles: `
    nav {
      display: flex;
      flex-wrap: wrap;
      column-gap: 1rem;
      align-items: center;
      padding: 0.25rem 1rem;
      background: #f1f3f8;
    }
    a,
    button {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      color: #333;
      text-decoration: none;
      font: inherit;
    }
    a.active {
      color: #0a58ca;
      font-weight: bold;
    }
    .session {
      margin-left: auto;
    }
    button {
      padding: 0 0.75rem;
      border: 1px solid #333;
      border-radius: 4px;
      background: none;
      cursor: pointer;
    }
  `,
})
export class Header {
  protected readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  protected readonly links = [
    { path: '/cv', label: 'Cv' },
    { path: '/color', label: 'Color' },
    { path: '/ttc', label: 'TTC' },
    { path: '/mini-word', label: 'Mini word' },
    { path: '/rainbow', label: 'Rainbow' },
    { path: '/todo', label: 'Todo' },
    { path: '/week-todo', label: 'Week todo' },
  ];

  protected logout() {
    this.auth.logout();
    this.toast.success('Vous êtes déconnecté.');
    void this.router.navigate(['/cv']);
  }
}
