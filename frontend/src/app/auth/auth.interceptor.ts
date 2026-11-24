import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_URL } from '../api';
import { AuthService } from '../services/auth.service';

// Only our API gets the token, so it never leaks to another host.
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const token = inject(AuthService).token();
  if (!token || !request.url.startsWith(API_URL)) {
    return next(request);
  }
  return next(request.clone({ setHeaders: { Authorization: token } }));
};
