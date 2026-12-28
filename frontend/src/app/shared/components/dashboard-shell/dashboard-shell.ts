import { Component, computed, inject, input } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';
import { UserRole } from '../../../core/access/roles';
import { ROLE_NAVIGATION } from '../../../core/access/navigation.config';
import { SidebarNav } from '../sidebar-nav/sidebar-nav';

@Component({
  imports: [SidebarNav, RouterOutlet],
  selector: 'app-dashboard-shell',
  styleUrl: './dashboard-shell.css',
  templateUrl: './dashboard-shell.html',
})
export class DashboardShell {
  private router = inject(Router);

  pageTitle = input<string>('');

  private currentUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  currentRole = computed<UserRole>(() => {
    const url = this.currentUrl();
    if (url.includes('/dashboard/technician')) return 'technician';
    if (url.includes('/dashboard/doctor')) return 'doctor';
    if (url.includes('/dashboard/admin')) return 'admin';
    return 'patient';
  });

  navItems = computed(() => ROLE_NAVIGATION[this.currentRole()]);
}
