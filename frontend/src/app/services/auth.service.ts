import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { API_URL } from '../api';

export interface Credentials {
  email: string;
  password: string;
}

// LoopBack returns the access token as `id`.
interface LoginResponse {
  id: string;
  ttl: number;
  userId: number;
}

const TOKEN_KEY = 'token';

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenState = signal(localStorage.getItem(TOKEN_KEY));

  readonly token = this.tokenState.asReadonly();
  readonly isAuthenticated = computed(() => this.tokenState() !== null);

  login(credentials: Credentials): Observable<void> {
    return this.http.post<LoginResponse>(`${API_URL}/Users/login`, credentials).pipe(
      tap(({ id }) => {
        localStorage.setItem(TOKEN_KEY, id);
        this.tokenState.set(id);
      }),
      map(() => undefined),
    );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    this.tokenState.set(null);
  }
}
