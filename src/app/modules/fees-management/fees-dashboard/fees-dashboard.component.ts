import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { FeesService } from '../services/fees.service';

@Component({
  selector: 'app-fees-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, BreadcrumbComponent],
  template: `
    <app-breadcrumb [title]="'Fees Dashboard'" [breadcrumb]="['Fees Management', 'Dashboard']"></app-breadcrumb>

    <div class="row g-3 mb-4">
      @for (m of metrics; track m.title) {
        <div class="col-md-4">
          <mat-card class="metric-card">
            <mat-card-content>
              <div class="d-flex align-items-center gap-3">
                <div class="metric-icon" [style.background]="m.bg">
                  <mat-icon>{{ m.icon }}</mat-icon>
                </div>
                <div>
                  <div class="metric-value">{{ m.value }}</div>
                  <div class="metric-label">{{ m.title }}</div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      }
    </div>

    <div class="row">
      <div class="col-md-12">
        <mat-card>
          <mat-card-content class="p-3">
            <h5 class="mb-3">Quick Actions</h5>
            <p class="text-muted">Use the navigation panel to manage Fee Structures, Fee Items and Discounts.</p>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .metric-card { border-radius: 12px; }
    .metric-icon {
      width: 52px; height: 52px; border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      mat-icon { color: #fff; font-size: 28px; }
    }
    .metric-value { font-size: 28px; font-weight: 700; }
    .metric-label { font-size: 13px; color: var(--text-secondary, #666); }
  `]
})
export class FeesDashboardComponent implements OnInit {
  private svc = inject(FeesService);
  metrics: any[] = [];

  ngOnInit() {
    this.svc.getAnalytics().subscribe(d => {
      this.metrics = [
        { title: 'Fee Structures', value: d.totalFeeStructures ?? 0, icon: 'account_tree', bg: 'linear-gradient(135deg,#0ea5e9,#0284c7)' },
        { title: 'Fee Items',      value: d.totalFeeItems      ?? 0, icon: 'list',         bg: 'linear-gradient(135deg,#22c55e,#16a34a)' },
        { title: 'Structure Items', value: d.totalStructureItems ?? 0, icon: 'layers',      bg: 'linear-gradient(135deg,#f59e0b,#d97706)' },
      ];
    });
  }
}
