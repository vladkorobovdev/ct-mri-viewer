import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../../core/auth/auth';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.page.css',
  templateUrl: './register.page.html',
})
export class RegisterPage {
  private authService = inject(Auth);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  registerForm = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.minLength(3)]],
    lastName: ['', [Validators.required, Validators.minLength(3)]],
    phone: [
      '',
      [Validators.required, Validators.pattern(/^(\+48)?\s?\d{3}[\s-]?\d{3}[\s-]?\d{3}$/)],
    ],
    pesel: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]], // TODO: add some logic for creating a strong password
  });

  async onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const payload = this.registerForm.getRawValue();
    const res = await this.authService.signUp(payload.email, payload.password); // TODO: add the rest of payload later

    await this.authService.signIn(payload.email, payload.password);

    await this.router.navigateByUrl('/');
  }
}
