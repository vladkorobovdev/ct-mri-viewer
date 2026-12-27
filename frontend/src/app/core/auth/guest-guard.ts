import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Auth } from './auth';

export const guestGuard: CanActivateFn = async (route, state) => {
  const authService = inject(Auth);
  const router = inject(Router);

  if (await authService.getAccessToken()) {
    return router.createUrlTree(['/']);
  }

  return true;
};
