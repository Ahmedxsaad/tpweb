import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, signal } from '@angular/core';
import {
  email,
  FieldTree,
  form,
  FormField,
  minLength,
  required,
  submit,
} from '@angular/forms/signals';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService, Credentials } from '../services/auth.service';
import { ToastService } from '../services/toast.service';
import { BLACKLISTED_EMAILS, notBlacklisted } from './blacklist.validator';

@Component({
  selector: 'app-login',
  imports: [FormField],
  template: `
    <h2>Connexion</h2>
    <form novalidate (submit)="onSubmit($event)">
      <label for="email">Email</label>
      <input
        id="email"
        type="email"
        autocomplete="email"
        [formField]="loginForm.email"
        [class.invalid]="showErrors(loginForm.email)"
        [attr.aria-invalid]="showErrors(loginForm.email)"
        aria-describedby="email-errors"
      />
      <ul id="email-errors" class="field-errors">
        @if (showErrors(loginForm.email)) {
          @for (error of loginForm.email().errors(); track error.kind) {
            <li>{{ error.message }}</li>
          }
        }
      </ul>

      <label for="password">Mot de passe</label>
      <input
        id="password"
        type="password"
        autocomplete="current-password"
        [formField]="loginForm.password"
        [class.invalid]="showErrors(loginForm.password)"
        [attr.aria-invalid]="showErrors(loginForm.password)"
        aria-describedby="password-errors"
      />
      <ul id="password-errors" class="field-errors">
        @if (showErrors(loginForm.password)) {
          @for (error of loginForm.password().errors(); track error.kind) {
            <li>{{ error.message }}</li>
          }
        }
      </ul>

      @for (error of loginForm().errors(); track error.kind) {
        <p class="form-error" role="alert">{{ error.message }}</p>
      }

      <button type="submit" [disabled]="loginForm().invalid() || loginForm().submitting()">
        {{ loginForm().submitting() ? 'Connexion…' : 'Envoyer' }}
      </button>
    </form>
  `,
  styles: `
    form {
      display: flex;
      flex-direction: column;
      max-width: 28rem;
    }
    label {
      margin-top: 0.75rem;
      font-weight: bold;
    }
    input {
      margin-top: 0.25rem;
      min-height: 44px;
      padding: 0 0.5rem;
      border: 1px solid #6b7280;
      border-radius: 4px;
      font: inherit;
    }
    input.invalid {
      border: 2px solid #b3261e;
    }
    .field-errors {
      margin: 0.25rem 0 0;
      padding: 0;
      list-style: none;
      color: #b3261e;
      font-size: 0.875rem;
    }
    .form-error {
      margin: 1rem 0 0;
      padding: 0.5rem 0.75rem;
      background: #fdecea;
      color: #8c1d18;
    }
    button {
      align-self: flex-start;
      margin-top: 1rem;
      min-height: 44px;
      padding: 0 1.25rem;
      border: 0;
      border-radius: 4px;
      background: #1e6b34;
      color: white;
      font: inherit;
      cursor: pointer;
    }
    button:disabled {
      background: #9aa5a0;
      color: #1f2937;
      cursor: not-allowed;
    }
  `,
})
export class Login {
  // Filled from ?returnUrl= by withComponentInputBinding.
  readonly returnUrl = input<string>();

  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  private readonly credentials = signal<Credentials>({ email: '', password: '' });

  protected readonly loginForm = form(this.credentials, (path) => {
    required(path.email, { message: "L'email est obligatoire." });
    email(path.email, { message: "Cet email n'est pas valide." });
    notBlacklisted(path.email, BLACKLISTED_EMAILS);
    required(path.password, { message: 'Le mot de passe est obligatoire.' });
    minLength(path.password, 4, {
      message: 'Le mot de passe doit contenir au moins 4 caractères.',
    });
  });

  // An untouched, unmodified field stays neutral even when it is empty.
  protected showErrors(field: FieldTree<string>): boolean {
    const state = field();
    return state.invalid() && (state.touched() || state.dirty());
  }

  protected onSubmit(event: Event) {
    event.preventDefault();
    void submit(this.loginForm, async () => {
      try {
        await firstValueFrom(this.auth.login(this.credentials()));
      } catch (error) {
        const wrongCredentials = error instanceof HttpErrorResponse && error.status === 401;
        return {
          kind: 'server',
          message: wrongCredentials
            ? 'Email ou mot de passe incorrect.'
            : 'Connexion impossible pour le moment, réessayez plus tard.',
        };
      }
      this.toast.success('Vous êtes connecté.');
      await this.router.navigateByUrl(this.returnUrl() ?? '/cv');
      return null;
    });
  }
}
