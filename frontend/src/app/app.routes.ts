import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => {
      return import('./features/auth/auth.routes')
        .then(m => m.AUTH_ROUTES)
    }
  },

  // TODO: replace with guards / home page
  {
    path: '',
    redirectTo: 'auth',
    pathMatch: 'full',
  },

  // TODO: remove, now it's just a demo page
  {
    path: 'viewer',
    loadComponent: () => {
      return import('./features/viewer/viewer').then(m => m.Viewer)
    }
  }

  // TODO: create error 404 not found page for unmatched routes
  // {
  //   path: '**',
  //   component: ErrorPage
  // }
];
