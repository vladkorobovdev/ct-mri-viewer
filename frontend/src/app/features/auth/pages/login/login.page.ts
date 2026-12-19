import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.page.css',
  templateUrl: './login.page.html',
})
export class LoginPage {
  private fb = inject(FormBuilder);

  loginForm = this.fb.nonNullable.group({
    phone: [
      '',
      [Validators.required, Validators.pattern(/^(\+48)?\s?\d{3}[\s-]?\d{3}[\s-]?\d{3}$/)],
    ],
    pesel: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
  });

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const payload = this.loginForm.getRawValue();
    console.log('Login payload:', payload);
    // TODO: AuthService.login(payload)
  }
}
