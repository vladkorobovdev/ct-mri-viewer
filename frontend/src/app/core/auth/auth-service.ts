import { computed, inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize, firstValueFrom, Observable } from 'rxjs';
import { LoginRequest, SignupRequest, UserResponse } from './auth.model';

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/v1/auth'; // TODO: move it to environments file

  readonly currentUser = signal<UserResponse | null>(null);
  readonly isAuthenticated = computed(() => this.currentUser() !== null);

  async checkSession(): Promise<boolean> {
    if (this.currentUser() !== null) {
      return true;
    }

    try {
      const user = await firstValueFrom(this.http.get<UserResponse>(`${this.apiUrl}/me`));
      this.currentUser.set(user);
      return true;
    } catch {
      this.currentUser.set(null);
      return false;
    }
  }

  clearSession() {
    this.currentUser.set(null);
  }

  signUp(data: SignupRequest): Observable<string> {
    return this.http.post(`${this.apiUrl}/register`, data, {
      responseType: 'text',
    });
  }

  signIn(data: LoginRequest): Observable<string> {
    return this.http.post(`${this.apiUrl}/login`, data, {
      responseType: 'text',
    });
  }

  logout(): Observable<void> {
    return this.http
      .post<void>(`${this.apiUrl}/logout`, {})
      .pipe(finalize(() => this.clearSession()));
  }

  getUserRoles(): string[] {
    const user = this.currentUser();
    if (!user?.roles?.length) {
      return [];
    }
    return user.roles.map((r) => r.replace(/^ROLE_/, '').toLowerCase());
  }

  getPrimaryRole(): string | null {
    return this.getUserRoles()[0] ?? null;
  }

  hasAnyRole(allowedRoles: string[]): boolean {
    const userRoles = this.getUserRoles();
    return allowedRoles.some((role) => userRoles.includes(role.toLowerCase()));
  }

  // TODO: remove, it's for demo
  getUserData(): Observable<string> {
    return this.http.get(`${this.apiUrl}/employee`, {
      responseType: 'text',
    });
  }

  getAdminData(): Observable<string> {
    return this.http.get(`${this.apiUrl}/authenticated`, {
      responseType: 'text',
    });
  }
}
