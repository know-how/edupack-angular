import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { BackendHealthService } from './backend-health.service';

@Component({
  selector: 'app-backend-status-banner',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (visible()) {
      <div class="backend-banner" [class.backend-banner--offline]="isOffline()" role="alert" aria-live="assertive">
        <span class="backend-banner__dot" aria-hidden="true"></span>
        <div class="backend-banner__text">
          <strong>{{ title() }}</strong>
          <small>{{ detail() }}</small>
        </div>
        <button type="button" class="backend-banner__retry" (click)="retry()" [disabled]="checking()">
          {{ checking() ? 'Retrying…' : 'Retry' }}
        </button>
      </div>
    }
  `,
  styles: [`
    .backend-banner {
      position: fixed;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%);
      z-index: 10000;
      display: flex;
      align-items: center;
      gap: 12px;
      max-width: min(560px, calc(100vw - 32px));
      padding: 12px 14px;
      border-radius: 12px;
      background: rgba(20, 10, 10, 0.92);
      border: 1px solid rgba(248, 113, 113, 0.55);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      color: #fecaca;
      backdrop-filter: blur(8px);
      animation: backend-banner-in 0.25s ease-out;
    }
    .backend-banner--offline {
      background: rgba(30, 20, 5, 0.92);
      border-color: rgba(251, 191, 36, 0.55);
      color: #fde68a;
    }
    .backend-banner__dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      flex: none;
      background: #f87171;
      box-shadow: 0 0 0 0 rgba(248, 113, 113, 0.7);
      animation: backend-pulse 1.6s infinite;
    }
    .backend-banner--offline .backend-banner__dot {
      background: #fbbf24;
      box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.7);
    }
    .backend-banner__text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .backend-banner__text strong { font-size: 0.875rem; font-weight: 650; }
    .backend-banner__text small { font-size: 0.75rem; opacity: 0.85; }
    .backend-banner__retry {
      flex: none;
      margin-left: 4px;
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid currentColor;
      background: transparent;
      color: inherit;
      font-weight: 650;
      font-size: 0.8rem;
      cursor: pointer;
    }
    .backend-banner__retry:disabled { opacity: 0.6; cursor: default; }
    .backend-banner__retry:not(:disabled):hover { background: rgba(255, 255, 255, 0.1); }
    @keyframes backend-pulse {
      0% { box-shadow: 0 0 0 0 rgba(248, 113, 113, 0.55); }
      70% { box-shadow: 0 0 0 9px rgba(248, 113, 113, 0); }
      100% { box-shadow: 0 0 0 0 rgba(248, 113, 113, 0); }
    }
    @keyframes backend-banner-in {
      from { opacity: 0; transform: translate(-50%, 12px); }
      to { opacity: 1; transform: translate(-50%, 0); }
    }
  `],
})
export class BackendStatusBannerComponent {
  private readonly health = inject(BackendHealthService);

  readonly visible = this.health.showBanner;
  readonly checking = this.health.checking;

  readonly isOffline = computed(() => this.health.reason() === 'offline');

  readonly title = computed(() =>
    this.health.reason() === 'offline'
      ? 'You are offline'
      : 'Cannot reach Edupack backend',
  );

  readonly detail = computed(() => {
    const last = this.health.lastChecked();
    const when = last ? ` · last check ${last.toLocaleTimeString()}` : '';
    return this.health.reason() === 'offline'
      ? `Check your network connection${when}.`
      : `The app can't connect to the server${when}. Your work is safe — retry when ready.`;
  });

  retry(): void {
    this.health.checkNow();
  }
}
