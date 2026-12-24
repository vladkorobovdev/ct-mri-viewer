import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../../core/auth/auth';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.page.css',
  templateUrl: './login.page.html',
})
export class LoginPage {
  private authService = inject(Auth)
  private fb = inject(FormBuilder);

  loginForm = this.fb.nonNullable.group({
    email: [
      '',
      [Validators.required],
    ],
    password: ['', [Validators.required]],
  });

  async onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const payload = this.loginForm.getRawValue();
    const res = await this.authService.signIn(payload.email, payload.password)
    console.log(res);


    // TODO: AuthService.login(payload)
  }
}
