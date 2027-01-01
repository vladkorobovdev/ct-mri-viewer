import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/auth/auth-service';
import { Router } from '@angular/router';
import { SignupRequest } from '../../../../core/auth/auth.model';
import { switchMap } from 'rxjs';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.page.css',
  templateUrl: './register.page.html',
})
export class RegisterPage {
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  registerForm = this.fb.nonNullable.group({
    first_name: ['', [Validators.required, Validators.minLength(3)]],
    last_name: ['', [Validators.required, Validators.minLength(3)]],
    phone: [
      '',
      [Validators.required, Validators.pattern(/^(\+48)?\s?\d{3}[\s-]?\d{3}[\s-]?\d{3}$/)],
    ],
    pesel: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]], // TODO: add some logic for creating a strong password
  });

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const payload: SignupRequest = this.registerForm.getRawValue();

    this.authService
      .signUp(payload)
      .pipe(
        switchMap(() =>
          this.authService.signIn({ email: payload.email, password: payload.password }),
        ),
      )
      .subscribe({
        next: () => this.router.navigateByUrl('/'),
        error: (err) => console.error('Signup/login error:', err),
      });
  }
}
