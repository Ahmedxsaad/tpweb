import { Service, signal } from '@angular/core';

@Service()
export class ToastService {
  private readonly message = signal<string | null>(null);

  private timerId = 0;

  getMessage() {
    return this.message.asReadonly();
  }

  show(text: string) {
    this.message.set(text);
    clearTimeout(this.timerId); // cancel the previous timer
    this.timerId = setTimeout(() => this.hide(), 5000);
  }

  hide() {
    this.message.set(null);
  }
}
