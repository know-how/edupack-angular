import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { HostelService } from '../services/hostel.service';

@Component({
    selector: 'app-hostel-dashboard',
    standalone: true,
    imports: [CommonModule, MatCardModule, BreadcrumbComponent],
    template: `
    <app-breadcrumb [title]="'Hostel Dashboard'" [breadcrumb]="['Hostel Management', 'Dashboard']"></app-breadcrumb>
    
    <div class="row">
      <div class="col-md-3" *ngFor="let metric of metrics">
        <mat-card class="dashboard-card" [ngClass]="metric.color">
          <mat-card-content>
            <div class="d-flex align-items-center justify-content-between">
              <div>
                <div class="card-value">{{ metric.value }}</div>
                <div class="card-title">{{ metric.title }}</div>
              </div>
              <div class="card-icon">
                <i [class]="metric.icon"></i>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
    
    <div class="row mt-4">
        <div class="col-md-12">
            <h3>Recent Activities</h3>
            <!-- Placeholder for chart or list -->
            <p>Activity feed coming soon...</p>
        </div>
    </div>
  `,
    styles: [`
    .dashboard-card {
      margin-bottom: 20px;
    }
    .card-value {
      font-size: 24px;
      font-weight: bold;
    }
    .card-title {
      font-size: 14px;
      opacity: 0.8;
    }
    .card-icon {
      font-size: 32px;
      opacity: 0.5;
    }
    .primary { border-left: 4px solid #007bff; }
    .accent { border-left: 4px solid #6c757d; }
    .warn { border-left: 4px solid #ffc107; }
  `]
})
export class HostelDashboardComponent implements OnInit {
    private service = inject(HostelService);
    metrics: any[] = [];

    ngOnInit() {
        this.service.getDashboardMetrics().subscribe(data => this.metrics = data);
    }
}
