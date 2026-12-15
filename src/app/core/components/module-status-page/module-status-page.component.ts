import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-module-status-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <main class="status-page" [class.maintenance]="mode === 'maintenance'">
      <section class="status-card">
        <span class="status-icon material-icons">{{ mode === 'maintenance' ? 'construction' : 'block' }}</span>
        <span class="eyebrow">{{ mode === 'maintenance' ? 'Scheduled maintenance' : 'Module unavailable' }}</span>
        <h1>{{ title }}</h1>
        <p>
          @if (mode === 'maintenance') {
            This module is temporarily unavailable while maintenance is completed. Please try again later.
          } @else {
            This module has been disabled by your administrator and is no longer available.
          }
        </p>
        <a routerLink="/home" class="status-btn">
          <span class="material-icons">home</span>
          Back to desktop
        </a>
      </section>
    </main>
  `,
  styles: [`
    .status-page {
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      background:
        radial-gradient(900px 520px at 20% 15%, rgba(59,156,255,.16), transparent 60%),
        radial-gradient(900px 520px at 80% 85%, rgba(139,92,246,.14), transparent 60%),
        #061126;
      color: var(--text-primary, #fff);
      font-family: 'Segoe UI Variable', 'Segoe UI', system-ui, sans-serif;
    }
    .status-card {
      width: min(520px, 94vw);
      padding: 34px 32px;
      border-radius: 18px;
      text-align: center;
      border: 1px solid rgba(148, 190, 255, 0.18);
      background: rgba(8, 22, 44, 0.76);
      box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255,255,255,.06);
      backdrop-filter: blur(24px) saturate(140%);
    }
    .status-icon {
      width: 60px;
      height: 60px;
      display: grid;
      place-items: center;
      margin: 0 auto 16px;
      border-radius: 16px;
      font-size: 30px;
      color: #ffd48a;
      background: rgba(245, 158, 11, .16);
    }
    .eyebrow {
      display: block;
      margin-bottom: 8px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: .15em;
      text-transform: uppercase;
      color: #fbbf24;
    }
    h1 { margin: 0 0 10px; font-size: 24px; }
    p { margin: 0 auto 22px; max-width: 380px; font-size: 12.5px; line-height: 1.6; color: rgba(255,255,255,.62); }
    .status-btn {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      height: 38px;
      padding: 0 16px;
      border-radius: 9px;
      background: linear-gradient(135deg, #3b9cff, #2563eb);
      color: #fff;
      font-size: 12px;
      font-weight: 650;
      text-decoration: none;
    }
    .status-btn .material-icons { font-size: 17px; }
    .status-page:not(.maintenance) .status-icon { color: #ff9d9d; background: rgba(239, 68, 68, .16); }
    .status-page:not(.maintenance) .eyebrow { color: #f87171; }
  `],
})
export class ModuleStatusPageComponent implements OnInit {
  @Input() mode: 'maintenance' | 'unavailable' = 'maintenance';
  @Input() moduleName = '';

  private readonly route = inject(ActivatedRoute, { optional: true });

  ngOnInit(): void {
    const path = this.route?.snapshot.routeConfig?.path;
    if (path === 'module-unavailable') {
      this.mode = 'unavailable';
    } else if (path === 'module-maintenance') {
      this.mode = 'maintenance';
    }
    if (!this.moduleName) {
      this.moduleName = this.route?.snapshot.queryParamMap.get('module') || '';
    }
  }

  get title(): string {
    return this.moduleName
      ? `${this.moduleName} is ${this.mode === 'maintenance' ? 'under maintenance' : 'unavailable'}`
      : (this.mode === 'maintenance' ? 'Module under maintenance' : 'Module unavailable');
  }
}
