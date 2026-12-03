import { ChangeDetectorRef, Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../auth.service';
import { ThemeService } from '../../services/theme.service';
import { PasswordResetResponse } from '../login/types/password-reset-response.type';

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule, RouterLink, MatIcon],
  styleUrls: ['./reset-password.component.scss', '../auth-shell.scss'],
  templateUrl: './reset-password.component.html',
})
export class ResetPasswordComponent implements OnInit {
  private readonly authSvc = inject(AuthService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly route = inject(ActivatedRoute);
  private readonly themeService = inject(ThemeService);

  readonly theme = this.themeService.theme;

  resetForm!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  success: PasswordResetResponse | null = null;
  passwordVisible = false;

  ngOnInit(): void {
    const token = this.route.snapshot.queryParamMap.get('token') ?? '';
    this.resetForm = this.formBuilder.group({
      token: [token, [Validators.required]],
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
    }, {
      validators: (group) => group.get('newPassword')?.value === group.get('confirmPassword')?.value
        ? null
        : { passwordsMismatch: true },
    });
  }

  onConfirmReset(): void {
    if (this.resetForm.invalid || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    const { token, newPassword } = this.resetForm.value;
    this.authSvc.confirmPasswordReset(token, newPassword).pipe(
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

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
