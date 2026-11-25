import { Component, inject } from '@angular/core';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-toast',
  template: `
    <div class="region" aria-live="polite" aria-atomic="true">
      @if (toast.current(); as message) {
        <div class="toast" [class.error]="message.kind === 'error'">
          <span>{{ message.text }}</span>
          <button type="button" (click)="toast.dismiss()">Fermer</button>
        </div>
      }
    </div>
  `,
  styles: `
    .region {
      position: fixed;
      top: 1rem;
      right: 1rem;
      left: 1rem;
      display: flex;
      justify-content: flex-end;
      pointer-events: none;
    }
    .toast {
      display: flex;
      align-items: center;
      gap: 1rem;
      max-width: 28rem;
      padding: 0.5rem 0.5rem 0.5rem 1rem;
      border-radius: 4px;
      background: #1e6b34;
      color: white;
      pointer-events: auto;
    }
    .toast.error {
      background: #b3261e;
    }
    button {
      min-height: 44px;
      padding: 0 0.75rem;
      border: 1px solid white;
      border-radius: 4px;
      background: transparent;
      color: white;
      font: inherit;
      cursor: pointer;
    }
  `,
})
export class Toast {
  protected readonly toast = inject(ToastService);
}
