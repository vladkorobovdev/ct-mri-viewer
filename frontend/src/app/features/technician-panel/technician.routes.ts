import { Routes } from '@angular/router';

export const TECHNICIAN_ROUTES: Routes = [
  {
    path: '',
    data: { title: 'Do obsłużenia' },
    loadComponent: () => import('./pages/to-serve/to-serve').then((m) => m.ToServe),
  },
  {
    path: 'exam-data',
    data: { title: 'Dane badania' },
    loadComponent: () => import('./pages/exam-data/exam-data').then((m) => m.ExamData),
  },
  {
    path: 'dicom-files',
    data: { title: 'PLIKI DICOM' },
    loadComponent: () => import('./pages/dicom-files/dicom-files').then((m) => m.DicomFiles),
  },
];
