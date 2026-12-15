import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  OnInit,
  viewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tsParticles, type Container } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';
import { AuthService } from '../../auth.service';
import { ThemeService } from '../../../services/theme.service';
import { Login } from '../interfaces';

interface LiveStat {
  label: string;
  value: number;
  suffix: string;
}

interface EcosystemNode {
  icon: string;
  label: string;
  x: number;
  y: number;
  delay: number;
}

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink, MatIcon],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss', '../../auth-shell.scss'],
})
export class LoginComponent implements OnInit, AfterViewInit {
  private readonly authSvc = inject(AuthService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly themeService = inject(ThemeService);

  /** Reactive theme signal — flips with the toggle and updates the icon. */
  readonly theme = this.themeService.theme;

  private readonly particlesHost = viewChild<ElementRef<HTMLDivElement>>('particlesHost');
  private container: Container | null = null;

  loginForm!: FormGroup;
  errorMessage: string | null = null;
  isSubmitting = false;
  passwordVisible = false;
  twoFactorRequired = false;
  challengeToken = '';
  verificationCode = '';
  verifying = false;

  readonly stats: LiveStat[] = [
    { label: 'Students', value: 12480, suffix: '+' },
    { label: 'Staff', value: 1240, suffix: '+' },
    { label: 'Courses', value: 386, suffix: '' },
    { label: 'Campuses', value: 4, suffix: '' },
  ];

  /**
   * Educational ecosystem modules — one floating node per area of the
   * campus, arranged around the card perimeter so the sign-in form keeps
   * the center. Coordinates are % inside the card canvas.
   */
  readonly ecosystem: EcosystemNode[] = [
    { icon: 'school', label: 'Graduation', x: 9, y: 18, delay: 0 },
    { icon: 'assignment_ind', label: 'Admissions', x: 22, y: 7, delay: 0.6 },
    { icon: 'person', label: 'Students', x: 40, y: 13, delay: 1.2 },
    { icon: 'auto_stories', label: 'Curriculum', x: 58, y: 7, delay: 0.3 },
    { icon: 'local_library', label: 'Library', x: 76, y: 15, delay: 1.5 },
    { icon: 'science', label: 'Laboratories', x: 92, y: 34, delay: 0.9 },
    { icon: 'quiz', label: 'Exams', x: 84, y: 56, delay: 1.8 },
    { icon: 'payments', label: 'Finance', x: 66, y: 72, delay: 0.2 },
    { icon: 'groups', label: 'Staff', x: 40, y: 70, delay: 1.1 },
    { icon: 'sports_soccer', label: 'Sports', x: 16, y: 50, delay: 0.7 },
  ];

  /** Ecosystem web — ring adjacency plus chords, same % coordinate space. */
  readonly links: Array<[number, number, number, number]> = this.buildLinks();

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      password: ['', Validators.required],
      rememberMe: [false],
    });
  }

  async ngAfterViewInit(): Promise<void> {
    await this.initParticles();
    this.animateStats();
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
        // Otherwise AuthService stores tokens and navigates to /home.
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

  private buildLinks(): Array<[number, number, number, number]> {
    const n = this.ecosystem.length;
    const links: Array<[number, number, number, number]> = [];
    for (let i = 0; i < n; i++) {
      const a = this.ecosystem[i];
      const b1 = this.ecosystem[(i + 1) % n];
      const b2 = this.ecosystem[(i + 2) % n];
      links.push([a.x, a.y, b1.x, b1.y]);
      links.push([a.x, a.y, b2.x, b2.y]);
    }
    return links;
  }

  private async initParticles(): Promise<void> {
    const host = this.particlesHost()?.nativeElement;
    if (!host) {
      return;
    }

    try {
      await loadSlim(tsParticles);
      this.container = (await tsParticles.load({
        id: 'edupack-login-particles',
        element: host,
        options: {
          fullScreen: { enable: false },
          fpsLimit: 60,
          detectRetina: true,
          background: { color: 'transparent' },
          particles: {
            number: {
              value: 60,
              density: { enable: true, width: 1400, height: 900 },
            },
            color: { value: ['#0f62fe', '#4589ff', '#78a9ff', '#f7c948'] },
            links: {
              enable: true,
              distance: 150,
              color: '#0f62fe',
              opacity: 0.25,
              width: 1,
            },
            move: {
              enable: true,
              speed: 0.5,
              outModes: { default: 'out' },
            },
            size: {
              value: { min: 1, max: 2.4 },
            },
            opacity: {
              value: { min: 0.25, max: 0.6 },
            },
          },
          interactivity: {
            events: {
              onHover: { enable: true, mode: 'grab' },
              onClick: { enable: true, mode: 'push' },
            },
            modes: {
              grab: { distance: 170, links: { opacity: 0.5 } },
              push: { quantity: 3 },
            },
          },
        },
      })) ?? null;
      this.destroyRef.onDestroy(() => this.container?.destroy());
    } catch (error) {
      // Particles are decorative — never block the login experience.
      console.warn('tsParticles failed to initialise', error);
    }
  }

  private animateStats(): void {
    const elements = document.querySelectorAll<HTMLElement>('[data-stat-count]');
    elements.forEach((el, index) => {
      const final = Number(el.getAttribute('data-stat-count') ?? 0);
      const duration = 1600 + index * 180;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(final * eased).toLocaleString('en-US');
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = final.toLocaleString('en-US');
        }
      };
      requestAnimationFrame(tick);
    });
  }
}
