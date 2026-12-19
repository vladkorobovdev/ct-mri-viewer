import { Routes } from '@angular/router';
import { AuthLayout } from './pages/layout/auth-layout/auth-layout';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: AuthLayout,
    children: [
      {
        path: 'login',
        loadComponent: () => {
          return import('./pages/login/login.page').then((m) => m.LoginPage);
        },
      },
      {
        path: 'register',
        loadComponent: () => {
          return import('./pages/register/register.page').then((m) => m.RegisterPage);
        },
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      }
    ],
  },
];
