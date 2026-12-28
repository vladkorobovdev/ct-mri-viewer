import { CanActivateFn, Router } from '@angular/router';
import { UserRole } from './roles';
import { inject } from '@angular/core';
import { Auth } from '../auth/auth';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return async () => {
    const authService = inject(Auth);
    const router = inject(Router);

    // TODO: handle roles
    // const userRole = authService.getUserRole() as UserRole | null;

    const userRole = 'patient'
    if (!userRole || !allowedRoles.includes(userRole)) {
      return router.createUrlTree(['/forbidden']);
    }

    return true;
  };
};

export const roleRedirectGuard: CanActivateFn = async () => {
  const authService = inject(Auth);
  const router = inject(Router);

  // TODO: handle roles
  // const userRole = authService.getUserRole() as UserRole | null;
  const userRole = 'patient';
  if (!userRole) {
    return router.createUrlTree(['/forbidden']);
  }

  return router.createUrlTree([`/dashboard/${userRole}`]);
};

