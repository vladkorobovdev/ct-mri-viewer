import { UserRole } from './roles';

export interface NavItem {
  label: string;
  route: string;
}

export const ROLE_NAVIGATION: Record<UserRole, NavItem[]> = {
  patient: [
    { label: 'Moje badania', route: '/dashboard/patient' },
    { label: 'Wizyty', route: '/dashboard/patient/visits' },
    { label: 'Zapis na badanie', route: '/dashboard/patient/book' },
    { label: 'Udostępnienie', route: '/dashboard/patient/share' },
  ],
  technician: [
    { label: 'Do obsłużenia', route: '/dashboard/technician' },
    { label: 'Dane badania', route: '/dashboard/technician/exam-data' },
    { label: 'PLIKI DICOM', route: '/dashboard/technician/dicom-files' },
  ],
  doctor: [
    { label: 'Wizyty', route: '/dashboard/doctor' },
    { label: 'Badania pacjentów', route: '/dashboard/doctor/exams' },
    { label: 'Udostępnione', route: '/dashboard/doctor/shared' },
  ],
  admin: [
    { label: 'Wizyty', route: '/dashboard/admin' },
    { label: 'Badania pacjentów', route: '/dashboard/admin/exams' },
    { label: 'Udostępnione', route: '/dashboard/admin/shared' },
  ],
};
