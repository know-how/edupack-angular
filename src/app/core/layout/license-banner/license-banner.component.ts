import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LicenseService, LicenseStatus } from '../../services/license.service';
import { ModuleNavigationService } from '../../services/module-navigation.service';

@Component({
  selector: 'app-license-banner',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (visible && status) {
      <aside class="license-banner" [class.expired]="status.status === 'EXPIRED' || status.status === 'UNLICENSED'">
        <span class="material-icons">{{ status.status === 'EXPIRED' ? 'error' : 'event_repeat' }}</span>
        <div class="license-banner__copy">
          <strong>{{ status.status === 'EXPIRED' ? 'License expired' : 'License renewal required' }}</strong>
          <span>{{ status.message }} {{ status.daysRemaining }} day(s) remaining.</span>
        </div>
        <button type="button" class="license-banner__link" (click)="openLicense()">Manage license</button>
        @if (status.status !== 'EXPIRED' && status.status !== 'UNLICENSED') {
          <button type="button" class="license-banner__close" aria-label="Dismiss" (click)="dismiss()">
            <span class="material-icons">close</span>
          </button>
        }
      </aside>
    }
  `,
  styles: [`
    .license-banner { position: fixed; top: 14px; left: 50%; transform: translateX(-50%); z-index: 9500; display: flex; align-items: center; gap: 10px; width: min(760px, calc(100vw - 32px)); padding: 10px 14px; border-radius: 12px; border: 1px solid rgba(245,158,11,.45); background: rgba(69, 45, 12, .92); color: #fef3c7; box-shadow: 0 14px 34px rgba(0,0,0,.28); backdrop-filter: blur(18px); }
    .license-banner.expired { border-color: rgba(239,68,68,.55); background: rgba(69, 20, 20, .94); color: #fee2e2; }
    .license-banner > .material-icons { font-size: 20px; }
    .license-banner__copy { display: flex; flex-direction: column; flex: 1; min-width: 0; gap: 2px; }
    .license-banner__copy strong { font-size: 12px; }
    .license-banner__copy span { font-size: 10.5px; opacity: .88; }
    .license-banner__link { border: 0; background: transparent; color: inherit; font-family: inherit; font-size: 11px; font-weight: 750; white-space: nowrap; cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }
    .license-banner__link:hover { opacity: .82; }
    .license-banner__close { display: grid; place-items: center; width: 26px; height: 26px; border: 0; border-radius: 6px; background: transparent; color: inherit; cursor: pointer; }
    .license-banner__close:hover { background: rgba(255,255,255,.12); }
  `]
})
export class LicenseBannerComponent implements OnInit {
  private readonly licenseService = inject(LicenseService);
  private readonly navigation = inject(ModuleNavigationService);
  private readonly cdr = inject(ChangeDetectorRef);
  status: LicenseStatus | null = null;
  visible = false;

  ngOnInit(): void {
    this.licenseService.getStatus().subscribe({
      next: status => {
        this.status = status;
        this.visible = status.renewalRequired || status.daysRemaining <= status.renewalWarningDays;
        this.cdr.markForCheck();
      },
      error: () => this.visible = false
    });
  }

  dismiss(): void {
    this.visible = false;
  }

  openLicense(): void {
    this.navigation.openRoute('/system-settings/license');
  }
}
