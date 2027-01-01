import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { ROLE_NAVIGATION } from '../../../core/access/navigation.config';
import { UserRole } from '../../../core/access/roles';
import { SidebarNav } from '../sidebar-nav/sidebar-nav';
import { AuthService } from '../../../core/auth/auth-service';

@Component({
  selector: 'app-dashboard-shell',
  imports: [RouterOutlet, SidebarNav],
  templateUrl: './dashboard-shell.html',
  styleUrl: './dashboard-shell.css',
})
export class DashboardShell {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);

  private navEnd$ = this.router.events.pipe(
    filter((e): e is NavigationEnd => e instanceof NavigationEnd),
    startWith(null),
  );

  private currentUrl = toSignal(this.navEnd$.pipe(map(() => this.router.url)), {
    initialValue: this.router.url,
  });

  pageTitle = toSignal(
    this.navEnd$.pipe(
      map(() => {
        let active = this.route;
        while (active.firstChild) {
          active = active.firstChild;
        }
        return (active.snapshot?.data?.['title'] ?? active.snapshot?.title ?? '') as string;
      }),
    ),
    { initialValue: '' },
  );

  currentRole = computed<UserRole>(() => {
    const url = this.currentUrl();
    if (url.includes('/dashboard/technician')) return 'technician';
    if (url.includes('/dashboard/doctor')) return 'doctor';
    if (url.includes('/dashboard/admin')) return 'admin';
    return 'patient';
  });

  navItems = computed(() => ROLE_NAVIGATION[this.currentRole()]);

  async onLogout(): Promise<void> {
    try {
      this.authService.logout().subscribe({
        next: async () => await this.router.navigate(['/auth']),
        error: err => console.log("Error: ", err)
      });
    } catch (error) {
      console.error('Error while logging out:', error);
    }
  }
}
