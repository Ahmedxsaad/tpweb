import { Service, signal } from '@angular/core';

// The service that shows a short pop-up message (a "toast").
// Any part of the app can call show('...').
@Service()
export class ToastService {
  // The message on screen. null = no toast.
  private readonly message = signal<string | null>(null);

  // The number of the timer that will hide the toast (0 = no timer).
  private timerId = 0;

  // Get the current message (read-only).
  getMessage() {
    return this.message.asReadonly();
  }

  // Show a message, and hide it by itself after 5 seconds.
  show(text: string) {
    this.message.set(text);
    clearTimeout(this.timerId); // cancel the timer of an older toast, if any
    this.timerId = setTimeout(() => this.hide(), 5000);
  }

  // Hide the message now.
  hide() {
    this.message.set(null);
  }
}
