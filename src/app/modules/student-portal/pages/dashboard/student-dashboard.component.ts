import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { RouterModule } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { HostelService } from '../../../hostel-management/services/hostel.service';
import { StudentHostelPortalData } from '../../../hostel-management/interfaces/HostelModels';
import { StudentPortalService } from '../../student-portal.service';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, RouterModule],
  template: `
    <div class="p-6">
      <h1 class="text-2xl font-bold mb-4">Welcome, {{ studentName }}</h1>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Stats Cards -->
        <mat-card class="dashboard-card bg-blue-50">
          <mat-card-header>
            <mat-card-title>Hostel Application</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <h2 class="text-xl">{{ latestApplicationStatus }}</h2>
          </mat-card-content>
        </mat-card>

        <mat-card class="dashboard-card bg-green-50">
           <mat-card-header>
            <mat-card-title>Course Enrolments</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <h2 class="text-xl">{{ enrollmentCount }}</h2>
          </mat-card-content>
        </mat-card>

        <mat-card class="dashboard-card bg-purple-50">
           <mat-card-header>
            <mat-card-title>Open Hostels</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <h2 class="text-xl text-green-700">{{ hostelCount }}</h2>
          </mat-card-content>
        </mat-card>
      </div>

      <mat-card class="hostel-cta">
        <mat-card-content>
          <span class="material-icons cta-icon">night_shelter</span>
          <div class="cta-copy">
            <h2>Need campus accommodation?</h2>
            <p>Apply for a hostel room, track your application and view your check-in history.</p>
          </div>
          <a mat-flat-button color="primary" routerLink="/student-portal/hostel">
            <span class="material-icons">send</span>
            Apply for Hostel
          </a>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .dashboard-card {
        min-height: 120px;
    }
    .hostel-cta {
        margin-top: 24px;
        border-left: 4px solid #0284c7;
    }
    .hostel-cta mat-card-content {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 18px;
    }
    .cta-icon {
        font-size: 34px;
        color: #0284c7;
    }
    .cta-copy {
        flex: 1;
    }
    .cta-copy h2 {
        margin: 0;
        font-size: 18px;
    }
    .cta-copy p {
        margin: 2px 0 0;
        color: #475569;
        font-size: 13px;
    }
    .hostel-cta a {
        display: inline-flex;
        align-items: center;
        gap: 5px;
    }
    .hostel-cta a .material-icons {
        font-size: 17px;
    }
  `]
})
export class StudentDashboardComponent implements OnInit {
  private readonly hostelService = inject(HostelService);
  private readonly studentPortal = inject(StudentPortalService);
  portal: StudentHostelPortalData | null = null;
  overview: any = {};
  enrollmentCount = 0;

  ngOnInit(): void {
    forkJoin({
      portal: this.hostelService.getStudentHostelPortal().pipe(catchError(() => of(null))),
      overview: this.studentPortal.dashboard().pipe(catchError(() => of({}))),
      me: this.studentPortal.me().pipe(catchError(() => of({})))
    }).subscribe(({ portal, overview, me }) => {
      this.portal = portal;
      this.overview = overview || {};
      const ownEnrollments = Array.isArray(me?.enrollments) ? me.enrollments.length : 0;
      this.enrollmentCount = ownEnrollments || Number(this.overview.activeEnrollments || this.overview.totalEnrollments || 0);
    });
  }

  get studentName(): string {
    const student = this.portal?.student;
    if (!student) return 'Student';
    const name = `${student.firstname || ''} ${student.lastname || ''}`.trim();
    return name || student.studentNumber || 'Student';
  }

  get requestCount(): number {
    return this.portal?.requests?.length ?? 0;
  }

  get hostelCount(): number {
    return this.portal?.hostels?.length ?? 0;
  }

  get latestApplicationStatus(): string {
    return this.portal?.requests?.[0]?.status || 'No application';
  }
}
