import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth-guard';
import { guestGuard } from './core/auth/guest-guard';
import { roleGuard, roleRedirectGuard } from './core/access/role-guard';
import { NotFound } from './features/errors/not-found/not-found';
import { Forbidden } from './features/errors/forbidden/forbidden';
import { DashboardShell } from './shared/components/dashboard-shell/dashboard-shell';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
    canActivate: [guestGuard],
  },

  {
    path: 'dashboard',
    component: DashboardShell,
    canActivate: [authGuard],
    children: [
      {
        path: 'patient',
        canActivate: [roleGuard(['patient'])],
        loadChildren: () =>
          import('./features/patient-panel/patient.routes').then((m) => m.PATIENT_ROUTES),
      },
      {
        path: 'technician',
        canActivate: [roleGuard(['technician'])],
        loadChildren: () =>
          import('./features/technician-panel/technician.routes').then((m) => m.TECHNICIAN_ROUTES),
      },
      {
        path: 'doctor',
        canActivate: [roleGuard(['doctor'])],
        loadChildren: () =>
          import('./features/doctor-panel/doctor.routes').then((m) => m.DOCTOR_ROUTES),
      },
      {
        path: 'admin',
        canActivate: [roleGuard(['admin'])],
        loadChildren: () =>
          import('./features/admin-panel/admin.routes').then((m) => m.ADMIN_ROUTES),
      },
      {
        path: '',
        canActivate: [roleRedirectGuard],
        children: [],
      },
    ],
  },

  // TODO: remove, now it's just a demo page
  {
    path: 'viewer',
    loadComponent: () => import('./features/viewer/viewer').then((m) => m.Viewer),
    canActivate: [authGuard],
  },

  {
    path: 'forbidden',
    component: Forbidden,
  },

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },

  {
    path: '**',
    component: NotFound,
  },
];
