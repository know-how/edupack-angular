import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ProcurementService, ProcurementMetric } from '../services/procurement.service';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-procurement-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, BreadcrumbComponent],
  templateUrl: './procurement-dashboard.component.html',
  styleUrl: './procurement-dashboard.component.scss'
})
export class ProcurementDashboardComponent implements OnInit {

  private service = inject(ProcurementService);
  metrics: ProcurementMetric[] = [];

  ngOnInit() {
    this.service.getDashboardMetrics().subscribe(data => {
      this.metrics = data;
    });
  }
}
