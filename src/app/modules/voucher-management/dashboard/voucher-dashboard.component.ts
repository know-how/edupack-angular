import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../../core/services/notification.service';
import { VoucherService } from '../services/voucher.service';
import { VoucherDashboard } from '../interfaces/voucher.interfaces';

type DashboardCard = {
  key: string;
  label: string;
  icon: string;
  tone: string;
};

@Component({
  selector: 'app-voucher-dashboard',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper voucher-dashboard">
      <app-breadcrumb title="Voucher Dashboard" [breadcrumb]="['Voucher Management', 'Dashboard']"></app-breadcrumb>

      @if (loading) {
        <div class="dashboard-loading">
          <div class="dashboard-spinner"></div>
          <span>Loading voucher metrics...</span>
        </div>
      }

      @if (!loading && dashboard) {
        <section class="stat-grid">
          @for (card of statusCards; track card.key) {
            <article class="stat-card" [ngClass]="card.tone">
              <div class="stat-card-head">
                <span class="stat-label">{{ card.label }}</span>
                <span class="material-icons stat-icon">{{ card.icon }}</span>
              </div>
              <span class="stat-value">{{ count(card.key) }}</span>
              <span class="stat-caption">Vouchers at this status</span>
            </article>
          }

          <article class="stat-card tone-total">
            <div class="stat-card-head">
              <span class="stat-label">Total Vouchers</span>
              <span class="material-icons stat-icon">confirmation_number</span>
            </div>
            <span class="stat-value">{{ dashboard.totalVouchers }}</span>
            <span class="stat-caption">All live voucher records</span>
          </article>

          <article class="stat-card tone-paid-amount">
            <div class="stat-card-head">
              <span class="stat-label">Total Paid</span>
              <span class="material-icons stat-icon">payments</span>
            </div>
            <span class="stat-value">{{ dashboard.totalPaid | currency }}</span>
            <span class="stat-caption">Sum of processed payments</span>
          </article>
        </section>
      }
    </main>
  `,
  styles: [`
    :host { display: block; height: 100%; }
    .voucher-dashboard { display: flex; flex-direction: column; gap: 16px; }
    .stat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; }
    .stat-card { position: relative; display: flex; flex-direction: column; gap: 6px; padding: 18px; border: 1px solid var(--border-glass); border-radius: 14px; background: rgba(255, 255, 255, 0.03); overflow: hidden; }
    .stat-card::after { content: ''; position: absolute; inset: auto -30px -55px auto; width: 130px; height: 130px; border-radius: 50%; background: currentColor; opacity: 0.06; }
    .stat-card-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .stat-label { font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-secondary); }
    .stat-icon { font-size: 20px; color: currentColor; opacity: 0.85; }
    .stat-value { font-size: 28px; font-weight: 750; line-height: 1.1; color: var(--text-primary); }
    .stat-caption { font-size: 10.5px; color: var(--text-tertiary); }
    .tone-pending { color: #fbbf24; }
    .tone-approved { color: #34d399; }
    .tone-rejected { color: #f87171; }
    .tone-paid { color: #60a5fa; }
    .tone-reversed { color: #c084fc; }
    .tone-total { color: #22d3ee; }
    .tone-paid-amount { color: #facc15; }
    .tone-total .stat-value, .tone-paid-amount .stat-value { color: var(--text-primary); }
    .dashboard-loading { display: flex; align-items: center; gap: 12px; padding: 26px; border: 1px solid var(--border-glass); border-radius: 14px; color: var(--text-secondary); font-size: 12px; }
    .dashboard-spinner { width: 22px; height: 22px; border-radius: 50%; border: 2px solid rgba(34, 211, 238, 0.2); border-top-color: #22d3ee; animation: voucher-spin 0.8s linear infinite; }
    @keyframes voucher-spin { to { transform: rotate(360deg); } }
  `],
})
export class VoucherDashboardComponent implements OnInit {
  private readonly voucherService = inject(VoucherService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly statusCards: DashboardCard[] = [
    { key: 'PENDING', label: 'Pending', icon: 'hourglass_top', tone: 'tone-pending' },
    { key: 'APPROVED', label: 'Approved', icon: 'verified', tone: 'tone-approved' },
    { key: 'REJECTED', label: 'Rejected', icon: 'block', tone: 'tone-rejected' },
    { key: 'PAID', label: 'Paid', icon: 'paid', tone: 'tone-paid' },
    { key: 'REVERSED', label: 'Reversed', icon: 'undo', tone: 'tone-reversed' },
  ];

  dashboard: VoucherDashboard | null = null;
  loading = false;

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;
    this.voucherService.getDashboard().subscribe({
      next: dashboard => {
        this.dashboard = dashboard;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.loading = false;
        this.notifications.showError(this.errorMessage(error, 'Could not load voucher dashboard'));
        this.cdr.markForCheck();
      },
    });
  }

  count(status: string): number {
    return this.dashboard?.countsByStatus?.[status] ?? 0;
  }

  private errorMessage(error: unknown, fallback: string): string {
    const message = (error as { error?: { message?: string } })?.error?.message;
    return message || fallback;
  }
}
