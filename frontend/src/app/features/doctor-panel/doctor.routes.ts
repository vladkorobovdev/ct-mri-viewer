import { Routes } from '@angular/router';

export const DOCTOR_ROUTES: Routes = [
  {
    path: '',
    data: { title: 'Wizyty' },
    loadComponent: () => import('./pages/doctor-visits/doctor-visits').then((m) => m.DoctorVisits),
  },
  {
    path: 'exams',
    data: { title: 'Badania pacjentów' },
    loadComponent: () => import('./pages/patient-exams/patient-exams').then((m) => m.PatientExams),
  },
  {
    path: 'shared',
    data: { title: 'Udostępnione' },
    loadComponent: () => import('./pages/shared-exams/shared-exams').then((m) => m.SharedExams),
  },
];
