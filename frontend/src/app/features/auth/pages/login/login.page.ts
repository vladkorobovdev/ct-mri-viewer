import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../../core/auth/auth';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.page.css',
  templateUrl: './login.page.html',
})
export class LoginPage {
  private authService = inject(Auth);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  async onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const payload = this.loginForm.getRawValue();
    const res = await this.authService.signIn(payload.email, payload.password);

    await this.authService.signIn(payload.email, payload.password);

    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/';
    const safeUrl = returnUrl.startsWith('/') ? returnUrl : '/'; // Open Redirect protection - Internal-only redirects (Restrict redirects to internal URLs / same domain)

    await this.router.navigateByUrl(safeUrl);
  }
}
