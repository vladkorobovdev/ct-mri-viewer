import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    data: { title: 'Wizyty' },
    loadComponent: () => import('./pages/admin-visits/admin-visits').then((m) => m.AdminVisits),
  },
  {
    path: 'exams',
    data: { title: 'Badania pacjentów' },
    loadComponent: () =>
      import('./pages/admin-patient-exams/admin-patient-exams').then((m) => m.AdminPatientExams),
  },
  {
    path: 'shared',
    data: { title: 'Udostępnione' },
    loadComponent: () =>
      import('./pages/admin-shared-exams/admin-shared-exams').then((m) => m.AdminSharedExams),
  },
];
