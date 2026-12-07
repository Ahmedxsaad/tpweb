import { Component, inject } from '@angular/core';
import { ToastService } from './toast-service';

// Shows the ToastService's message in the bottom-right corner.
@Component({
  imports: [],
  selector: 'app-toast',
  styleUrl: './toast.css',
  templateUrl: './toast.html',
})
export class Toast {
  private readonly toastService = inject(ToastService);

  readonly message = this.toastService.getMessage();

  close() {
    this.toastService.hide();
  }
}
