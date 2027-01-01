import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth-service';

export const guestGuard: CanActivateFn = async (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // if (await authService.me()) { // TODO: create /me endpoint for checking users's session
  //   return router.createUrlTree(['/']);
  // }

  return true;
};
