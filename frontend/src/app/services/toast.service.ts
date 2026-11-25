import { Service, signal } from '@angular/core';

export interface Toast {
  text: string;
  kind: 'error' | 'success';
}

const DISPLAY_MS = 4000;

@Service()
export class ToastService {
  private readonly state = signal<Toast | null>(null);
  private timer?: ReturnType<typeof setTimeout>;

  readonly current = this.state.asReadonly();

  error(text: string) {
    this.show({ text, kind: 'error' });
  }

  success(text: string) {
    this.show({ text, kind: 'success' });
  }

  dismiss() {
    clearTimeout(this.timer);
    this.state.set(null);
  }

  private show(toast: Toast) {
    clearTimeout(this.timer);
    this.state.set(toast);
    this.timer = setTimeout(() => this.state.set(null), DISPLAY_MS);
  }
}
