import { CanActivateFn, Router } from '@angular/router';
import { UserRole } from './roles';
import { inject } from '@angular/core';
import { Auth } from '../auth/auth';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return () => {
    const authService = inject(Auth);
    const router = inject(Router);

    // TODO: handle roles
    // const userRole = authService.getUserRole() as UserRole | null;

    const userRole = 'patient';
    if (!userRole) {
      return router.createUrlTree(['/auth/login']);
    }

    if (allowedRoles.includes(userRole)) {
      return true;
    }

    return router.createUrlTree(['/forbidden']);
  };
};

export const roleRedirectGuard: CanActivateFn = () => {
  const authService = inject(Auth);
  const router = inject(Router);

  // TODO: handle roles
  // const userRole = authService.getUserRole() as UserRole | null;

  const userRole = 'patient';
  if (!userRole) {
    return router.createUrlTree(['/auth/login']);
  }

  return router.createUrlTree([`/dashboard/${userRole}`]);
};

