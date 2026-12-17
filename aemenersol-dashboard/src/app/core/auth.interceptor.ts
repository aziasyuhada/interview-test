import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LOGIN_URL } from './api';
import { AuthService, LOCAL_TOKEN } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  if (!token || token === LOCAL_TOKEN || req.url === LOGIN_URL) {
    return next(req);
  }

  return next(
    req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    }),
  );
};
