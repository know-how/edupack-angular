import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { StatsCardComponent } from '../../../shared/ui/stats-card/stats-card.component';
import { NotificationService } from '../../../core/services/notification.service';
import { FileMovementDashboardStats, FileMovementService } from '../services/file-movement.service';

@Component({
  selector: 'app-file-movement-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    BreadcrumbComponent,
    StatsCardComponent
  ],
  templateUrl: './file-movement-dashboard.component.html',
  styleUrl: './file-movement-dashboard.component.scss'
})
export class FileMovementDashboardComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);

  stats: FileMovementDashboardStats | null = null;
  isLoading = true;

  constructor(
    private fileMovementService: FileMovementService,
    private notification: NotificationService
  ) { }

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.isLoading = true;
    this.fileMovementService.getDashboard().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load file movement dashboard', err);
        this.notification.showError('Failed to load file movement dashboard');
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }
}
