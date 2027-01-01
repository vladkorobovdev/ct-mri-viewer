import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { UserRole } from './roles';
import { AuthService } from '../auth/auth-service';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return async () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const isLoggedIn = await authService.checkSession();
    if (!isLoggedIn) {
      return router.createUrlTree(['/auth']);
    }

    if (!authService.hasAnyRole(allowedRoles)) {
      return router.createUrlTree(['/forbidden']);
    }

    return true;
  };
};

export const roleRedirectGuard: CanActivateFn = async () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const isLoggedIn = await authService.checkSession();
  if (!isLoggedIn) {
    return router.createUrlTree(['/auth']);
  }

  const userRole = authService.getPrimaryRole();
  if (!userRole) {
    return router.createUrlTree(['/forbidden']);
  }

  return router.createUrlTree([`/dashboard/${userRole}`]);
};
