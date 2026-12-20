import { Injectable, inject, signal } from '@angular/core';
import { AuthService } from '../auth/auth.service';

const WELCOME_PREFIX = 'edupack.onboarding.welcome.v2';
const INTRO_PREFIX = 'edupack.onboarding.workflows';
const STEP_PREFIX = 'edupack.onboarding.step';
const TOUR_STEP_IDS = ['start', 'notifications'];

/**
 * Coordinates the first-login onboarding sequence per user:
 * Welcome dialog -> Workflow FAB hint -> desktop shell tour steps.
 * All flags are scoped to the signed-in username so each user gets one clean
 * first-run experience while both timing and dismissal persist locally.
 */
@Injectable({ providedIn: 'root' })
export class OnboardingService {
  private readonly auth = inject(AuthService);

  /** True while the first-login welcome dialog is open; blocks later hints. */
  readonly welcomeVisible = signal(false);

  private readonly introDismissedSignal = signal<boolean>(this.readIntroDismissed());
  readonly introDismissed = this.introDismissedSignal.asReadonly();

  private currentUsername(): string {
    try {
      const user = this.auth.user();
      return (user?.username || 'guest').toLowerCase();
    } catch {
      return 'guest';
    }
  }

  private scoped(prefix: string): string {
    return `${prefix}.${this.currentUsername()}`;
  }

  private storageGet(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private storageSet(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch { /* storage unavailable */ }
  }

  private storageRemove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch { /* storage unavailable */ }
  }

  /** Re-read persisted hint flags after the desktop user is known. */
  syncForCurrentUser(): void {
    this.introDismissedSignal.set(this.readIntroDismissed());
  }

  hasSeenWelcome(): boolean {
    return this.storageGet(this.scoped(WELCOME_PREFIX)) === '1';
  }

  markWelcomeSeen(): void {
    this.storageSet(this.scoped(WELCOME_PREFIX), '1');
  }

  openWelcome(): void {
    this.welcomeVisible.set(true);
  }

  closeWelcome(): void {
    this.welcomeVisible.set(false);
  }

  private readIntroDismissed(): boolean {
    try {
      return localStorage.getItem(this.scoped(INTRO_PREFIX)) === '1';
    } catch {
      return true;
    }
  }

  isIntroDismissed(): boolean {
    return this.introDismissedSignal();
  }

  dismissIntro(): void {
    this.introDismissedSignal.set(true);
    this.storageSet(this.scoped(INTRO_PREFIX), '1');
  }

  /** Re-enables workflow + shell tour hints (welcome dialog stays seen). */
  reEnableIntro(): void {
    this.introDismissedSignal.set(false);
    this.storageRemove(this.scoped(INTRO_PREFIX));
    try {
      const suffix = `.${this.currentUsername()}`;
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const key = localStorage.key(i);
        if (key && key.startsWith(`${STEP_PREFIX}.`) && key.endsWith(suffix)) {
          localStorage.removeItem(key);
        }
      }
    } catch { /* storage unavailable */ }
  }

  isStepDismissed(stepId: string): boolean {
    try {
      return localStorage.getItem(`${this.scoped(STEP_PREFIX)}.${stepId}`) === '1';
    } catch {
      return true;
    }
  }

  dismissStep(stepId: string): void {
    this.storageSet(`${this.scoped(STEP_PREFIX)}.${stepId}`, '1');
  }

  /** Marks the entire onboarding sequence as completed/skipped for this user. */
  completeAll(): void {
    this.markWelcomeSeen();
    this.dismissIntro();
    for (const stepId of TOUR_STEP_IDS) {
      this.dismissStep(stepId);
    }
    this.welcomeVisible.set(false);
  }
}
