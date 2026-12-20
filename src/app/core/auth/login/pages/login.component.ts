import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../../auth.service';
import { ThemeService } from '../../../services/theme.service';
import { Login } from '../interfaces';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink, MatIcon],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  private readonly authSvc = inject(AuthService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly themeService = inject(ThemeService);

  readonly theme = this.themeService.theme;

  loginForm!: FormGroup;
  errorMessage: string | null = null;
  isSubmitting = false;
  passwordVisible = false;
  twoFactorRequired = false;
  challengeToken = '';
  verificationCode = '';
  verifying = false;

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      password: ['', Validators.required],
      rememberMe: [false],
    });
  }

  onLoginFormSubmitted(): void {
    if (!this.loginForm.valid || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    this.authSvc.login(this.loginForm.value as Login).pipe(
      takeUntilDestroyed(this.destroyRef),
    ).subscribe({
      next: (data: any) => {
        this.isSubmitting = false;
        if (data?.twoFactorRequired) {
          this.twoFactorRequired = true;
          this.challengeToken = data.challengeToken || '';
          this.verificationCode = '';
        }
      },
      error: (error) => {
        this.isSubmitting = false;
        this.errorMessage = error?.error?.message ?? 'An error has occurred. Please try again.';
      },
    });
  }

  onVerifyCode(): void {
    if (!this.verificationCode || this.verificationCode.length !== 6 || this.verifying) {
      this.errorMessage = 'Enter the 6-digit code from your authenticator app.';
      return;
    }
    this.verifying = true;
    this.errorMessage = null;
    this.authSvc.verifyTwoFactor(this.challengeToken, this.verificationCode)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.verifying = false,
        error: (error) => {
          this.verifying = false;
          this.errorMessage = error?.error?.message ?? 'The verification code was not accepted.';
        }
      });
  }

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
