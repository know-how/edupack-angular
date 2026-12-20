import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { FeesService } from '../services/fees.service';
import { FeesManagementService } from '../services/fees-management.service';

@Component({
  selector: 'app-fees-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, BreadcrumbComponent],
  template: `
    <app-breadcrumb [title]="'Fees Dashboard'" [breadcrumb]="['Fees Management', 'Dashboard']"></app-breadcrumb>
    <div class="fees-dashboard">
      <div class="metric-grid">
        @for (m of metrics; track m.title) {
          <div class="metric-card">
            <div class="metric-icon" [style.background]="m.bg"><mat-icon>{{ m.icon }}</mat-icon></div>
            <div><div class="metric-value">{{ m.value }}</div><div class="metric-label">{{ m.title }}</div></div>
          </div>
        }
      </div>
      <div class="card">
        <h4>Fee lifecycle</h4>
        <p>Define reusable Fee Items, build a Fee Structure with fee items and publish it, attach fee structures to students through billing, then apply discounts and waivers.</p>
      </div>
    </div>
  `,
  styles: [`
    .fees-dashboard { display: flex; flex-direction: column; gap: 14px; }
    .metric-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
    .metric-card { display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .metric-icon { width: 44px; height: 44px; border-radius: 11px; display: grid; place-items: center; color: #fff; }
    .metric-value { font-size: 23px; font-weight: 750; color: var(--text-primary); }
    .metric-label { font-size: 11px; color: var(--text-secondary); }
    .card { padding: 16px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .card h4 { margin: 0 0 6px; font-size: 14px; color: var(--text-primary); }
    .card p { margin: 0; font-size: 11.5px; color: var(--text-secondary); line-height: 1.5; }
  `]
})
export class FeesDashboardComponent implements OnInit {
  private readonly svc = inject(FeesService);
  private readonly fees = inject(FeesManagementService);
  metrics: any[] = [];

  ngOnInit(): void {
    this.svc.getAnalytics().subscribe(d => {
      this.metrics = [
        { title: 'Fee Structures', value: d.totalFeeStructures ?? 0, icon: 'account_tree', bg: 'linear-gradient(135deg,#0ea5e9,#0284c7)' },
        { title: 'Fee Items', value: d.totalFeeItems ?? 0, icon: 'list', bg: 'linear-gradient(135deg,#22c55e,#16a34a)' },
        { title: 'Structure Items', value: d.totalStructureItems ?? 0, icon: 'layers', bg: 'linear-gradient(135deg,#f59e0b,#d97706)' }
      ];
    });
    this.fees.listFeeStructures().subscribe({
      next: structures => {
        const active = structures.filter(s => s.status === 'ACTIVE');
        const programmeIds = new Set(active.map(s => s.program?.id).filter((id: any) => id != null));
        this.metrics = [
          ...this.metrics,
          { title: 'Active structures', value: active.length, icon: 'verified', bg: 'linear-gradient(135deg,#10b981,#047857)' }
        ];
        this.fees.lookup('/api/v1/curriculum/programs/lookup', { size: 200 }).subscribe({
          next: page => {
            const missing = (page.items || []).filter(p => !programmeIds.has(p.id)).length;
            this.metrics = [
              ...this.metrics,
              { title: 'Programmes without active structure', value: missing, icon: 'warning', bg: 'linear-gradient(135deg,#ef4444,#b91c1c)' }
            ];
          },
          error: () => {}
        });
      },
      error: () => {}
    });
    this.fees.listDiscounts().subscribe({
      next: discounts => {
        const pending = discounts.filter(d => d.requiresApproval && d.active !== false).length;
        this.metrics = [
          ...this.metrics,
          { title: 'Discounts requiring approval', value: pending, icon: 'approval', bg: 'linear-gradient(135deg,#8b5cf6,#6d28d9)' }
        ];
      },
      error: () => {}
    });
  }
}
