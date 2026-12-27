import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from './auth';
import { environment } from '../../../environments/environment';
import { from, switchMap } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(Auth);

  const isApiRequest = req.url.startsWith(environment.supabase.url); // be sure to send requests with Bearer token only to the own backend
  if (!isApiRequest) {
    return next(req);
  }

  return from(authService.getAccessToken()).pipe(
    switchMap((token) => {
      if (!token) {
        return next(req);
      }

      const authReq = req.clone({
        setHeaders: {
          "Authorization": `Bearer ${token}`
        }
      });

      return next(authReq);
    })
  );
};
