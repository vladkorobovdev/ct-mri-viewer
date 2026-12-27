import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Auth } from './auth';

export const authGuard: CanActivateFn = async (route, state) => {
  const authService = inject(Auth);
  const router = inject(Router);

  if (await authService.getAccessToken()) {
    return true;
  }

  // if a user is not logged in, navigate him to the login page and then get him back
  return router.createUrlTree(['/auth'], {
    queryParams: { returnUrl: state.url },
  });
};
