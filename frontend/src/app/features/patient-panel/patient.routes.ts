import { Routes } from '@angular/router';

export const PATIENT_ROUTES: Routes = [
  {
    path: '',
    data: { title: 'Moje badania' },
    loadComponent: () => import('./pages/my-exams/my-exams').then((m) => m.MyExams),
  },
  {
    path: 'visits',
    data: { title: 'Wizyty' },
    loadComponent: () => import('./pages/visits/visits').then((m) => m.Visits),
  },
  {
    path: 'book',
    data: { title: 'Zapis na badanie' },
    loadComponent: () => import('./pages/book-exam/book-exam').then((m) => m.BookExam),
  },
  {
    path: 'share',
    data: { title: 'Udostępnienie' },
    loadComponent: () => import('./pages/share-exams/share-exams').then((m) => m.ShareExams),
  },
];
