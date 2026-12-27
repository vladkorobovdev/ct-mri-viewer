import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth-guard';
import { guestGuard } from './core/auth/guest-guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => {
      return import('./features/auth/auth.routes')
        .then(m => m.AUTH_ROUTES)
    },
    canActivate: [guestGuard],
  },

  // TODO: replace viewer with dashboard / home page
  {
    path: '',
    redirectTo: 'viewer',
    pathMatch: 'full',
  },

  // TODO: remove, now it's just a demo page
  {
    path: 'viewer',
    loadComponent: () => {
      return import('./features/viewer/viewer').then(m => m.Viewer)
    },
    canActivate: [authGuard],
  }

  // TODO: create error 404 not found page for unmatched routes
  // {
  //   path: '**',
  //   component: ErrorPage
  // }
];
