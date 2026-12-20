import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { LmsApiService } from '../workspace-shared/lms-api.service';

@Component({
  selector: 'app-lecturer-reports',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper lms-page">
      <app-breadcrumb [title]="'Lecturer Reports & History'" [breadcrumb]="['Lecturer Portal', 'Reports']"></app-breadcrumb>
      <header class="page-head">
        <div><h2>Teaching Reports &amp; History</h2><p>Module performance, assessment progress, submissions and assigned events.</p></div>
        <button type="button" class="btn ghost" (click)="load()"><span class="material-icons">refresh</span> Refresh</button>
      </header>
      @if (loading) { <div class="state"><span class="spinner"></span> Loading reports...</div> }
      @else if (error) { <div class="state">{{ error }}</div> }
      @else if (reports) {
        <section class="stats">
          <div class="stat"><small>Modules / courses</small><strong>{{ reports.totalCourses }}</strong></div>
          <div class="stat"><small>Assessments</small><strong>{{ reports.totalAssignments }}</strong><em>{{ reports.publishedAssignments }} published</em></div>
          <div class="stat"><small>Submissions</small><strong>{{ reports.totalSubmissions }}</strong><em>{{ reports.gradedSubmissions }} graded</em></div>
          <div class="stat"><small>Average score</small><strong>{{ reports.averageScore !== null ? (reports.averageScore | number: '1.2-2') : '—' }}</strong><em>{{ reports.pendingGrading }} pending grading</em></div>
          <div class="stat"><small>Virtual classrooms</small><strong>{{ reports.classrooms }}</strong></div>
        </section>
        <div class="grid">
          <section class="panel">
            <h3>Module performance</h3>
            @if (!reports.perCourse?.length) { <p class="empty">No assessment performance data yet.</p> }
            @else {
              <table class="table">
                <thead><tr><th>Course</th><th>Assessments</th><th>Submissions</th><th>Graded</th><th>Avg Score</th></tr></thead>
                <tbody>
                  @for (row of reports.perCourse; track row.courseId) {
                    <tr><td><strong>{{ row.courseCode }}</strong><small>{{ row.courseTitle }}</small></td><td>{{ row.assignments }}</td><td>{{ row.submissions }}</td><td>{{ row.graded }}</td><td>{{ row.averageScore !== null ? (row.averageScore | number: '1.2-2') : '—' }}</td></tr>
                  }
                </tbody>
              </table>
            }
          </section>
          <section class="panel">
            <h3>Modules taught / history</h3>
            <div class="list">
              @for (c of reports.courses; track c.id) {
                <div class="row"><span class="chip">{{ c.code }}</span><div><strong>{{ c.title }}</strong><small>{{ c.programme || 'Programme' }} · {{ c.lecturer || 'Lecturer TBA' }} · {{ c.contentsCount || 0 }} content item(s)</small></div></div>
              }
            </div>
          </section>
          <section class="panel">
            <h3>Institutional events</h3>
            <div class="list">
              @for (e of reports.events; track e.id) {
                <div class="row"><span class="material-icons">event</span><div><strong>{{ e.title }}</strong><small>{{ e.startDateTime | date: 'dd MMM yyyy HH:mm' }} · {{ e.eventType }} · {{ e.venue || 'Venue TBC' }}</small></div><span class="chip">{{ e.status }}</span></div>
              }
              @if (!reports.events?.length) { <p class="empty">No institutional events found.</p> }
            </div>
          </section>
        </div>
      }
    </main>
  `,
  styles: [`
    .lms-page { display: flex; flex-direction: column; gap: 13px; color: var(--text-primary, #e6edf7); }
    .page-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .page-head h2 { margin: 0; font-size: 17px; color: #f8fafc; }
    .page-head p { margin: 2px 0 0; font-size: 11.5px; color: #94a3b8; }
    .btn { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 12px; border-radius: 8px; border: 1px solid rgba(148,163,184,.28); background: rgba(148,163,184,.08); color: #cbd5e1; font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .btn .material-icons { font-size: 16px; }
    .state { display: flex; align-items: center; gap: 9px; padding: 18px; border-radius: 12px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.55); font-size: 12px; color: #cbd5e1; }
    .spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #22d3ee; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
    .stat { padding: 12px; border-radius: 11px; border: 1px solid rgba(148,163,184,.18); background: rgba(15,23,42,.55); display: flex; flex-direction: column; gap: 2px; }
    .stat small { font-size: 9px; text-transform: uppercase; letter-spacing: .06em; color: #94a3b8; font-weight: 650; }
    .stat strong { font-size: 21px; color: #f8fafc; }
    .stat em { font-style: normal; font-size: 9.5px; color: #67e8f9; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 12px; align-items: start; }
    .panel { padding: 14px; border-radius: 12px; border: 1px solid rgba(148,163,184,.18); background: rgba(15,23,42,.55); display: flex; flex-direction: column; gap: 9px; min-width: 0; }
    .panel h3 { margin: 0; font-size: 13px; color: #f1f5f9; }
    .table { width: 100%; border-collapse: collapse; font-size: 10.5px; }
    .table th { text-align: left; padding: 6px 8px; font-size: 8.5px; text-transform: uppercase; letter-spacing: .05em; color: #94a3b8; border-bottom: 1px solid rgba(148,163,184,.18); }
    .table td { padding: 8px; border-bottom: 1px solid rgba(148,163,184,.1); color: #cbd5e1; }
    .table td strong { display: block; color: #f8fafc; }
    .table td small { font-size: 9px; color: #94a3b8; }
    .list { display: flex; flex-direction: column; gap: 6px; max-height: 330px; overflow: auto; }
    .row { display: flex; align-items: center; gap: 8px; padding: 7px 8px; border-radius: 8px; border: 1px solid rgba(148,163,184,.14); background: rgba(148,163,184,.04); }
    .row > .material-icons { font-size: 17px; color: #67e8f9; }
    .row div { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    .row strong { font-size: 10.5px; color: #f1f5f9; }
    .row small { font-size: 9px; color: #94a3b8; }
    .chip { padding: 2px 7px; border-radius: 999px; font-size: 8px; font-weight: 750; text-transform: uppercase; background: rgba(139,92,246,.13); border: 1px solid rgba(139,92,246,.33); color: #c4b5fd; white-space: nowrap; }
    .empty { margin: 0; padding: 12px; text-align: center; font-size: 10.5px; color: #94a3b8; }
  `]
})
export class LecturerReportsComponent implements OnInit {
  private readonly api = inject(LmsApiService);
  loading = true;
  error = '';
  reports: any = null;

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.error = '';
    this.api.lecturerReports().subscribe({
      next: res => { this.reports = res; this.loading = false; },
      error: err => { this.loading = false; this.error = err?.error?.message || 'Could not load lecturer reports.'; }
    });
  }
}
