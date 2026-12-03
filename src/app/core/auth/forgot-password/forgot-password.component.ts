import { ChangeDetectorRef, Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../auth.service';
import { ThemeService } from '../../services/theme.service';
import { PasswordResetResponse } from '../login/types/password-reset-response.type';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, RouterLink, MatIcon],
  styleUrls: ['./forgot-password.component.scss', '../auth-shell.scss'],
  templateUrl: './forgot-password.component.html',
})
export class ForgotPasswordComponent implements OnInit {
  private readonly authSvc = inject(AuthService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly themeService = inject(ThemeService);

  readonly theme = this.themeService.theme;

  forgotForm!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  success: PasswordResetResponse | null = null;

  ngOnInit(): void {
    this.forgotForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  onRequestReset(): void {
    if (this.forgotForm.invalid || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    this.authSvc.requestPasswordReset(this.forgotForm.get('email')?.value).pipe(
      takeUntilDestroyed(this.destroyRef),
    ).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.success = response;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.isSubmitting = false;
        this.errorMessage = error?.error?.message ?? 'An error has occurred. Please try again.';
        this.cdr.detectChanges();
      },
    });
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
