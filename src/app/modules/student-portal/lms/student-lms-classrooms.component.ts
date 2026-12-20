import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { LmsApiService } from '../../workspace-shared/lms-api.service';

@Component({
  selector: 'app-student-lms-classrooms',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper lms-page">
      <app-breadcrumb [title]="'My Virtual Classes'" [breadcrumb]="['Student Portal', 'Virtual Classes']"></app-breadcrumb>
      <header class="page-head">
        <div><h2>Virtual Classes &amp; Meetings</h2><p>Join live online sessions scheduled by your lecturers.</p></div>
        <button type="button" class="btn ghost" (click)="load()"><span class="material-icons">refresh</span> Refresh</button>
      </header>
      @if (loading) { <div class="state"><span class="spinner"></span> Loading virtual classes...</div> }
      @else if (error) { <div class="state">{{ error }}</div> }
      @else if (!rooms.length) { <div class="state empty"><span class="material-icons">videocam_off</span> No virtual classrooms scheduled for your modules.</div> }
      @else {
        <div class="cards">
          @for (r of rooms; track r.id) {
            <article class="card">
              <div class="card-head"><span class="type-chip">{{ r.platform }}</span><span class="chip" [class.on]="r.status === 'LIVE' || r.status === 'SCHEDULED'">{{ r.status }}</span></div>
              <h3>{{ r.title }}</h3>
              <small class="course-code">{{ r.courseCode }} - {{ r.courseTitle }}</small>
              <p>{{ r.description || 'Live online session.' }}</p>
              <div class="meta"><span><span class="material-icons">schedule</span>{{ r.scheduledStart | date: 'dd MMM yyyy HH:mm' }} - {{ r.scheduledEnd ? (r.scheduledEnd | date: 'HH:mm') : '' }}</span></div>
              <div class="actions">
                @if (r.meetingLink) { <a class="btn primary small" [href]="r.meetingLink" target="_blank" rel="noopener"><span class="material-icons">videocam</span> Join Meeting</a> }
                @if (r.recordingUrl) { <a class="btn ghost small" [href]="r.recordingUrl" target="_blank" rel="noopener"><span class="material-icons">play_circle</span> Recording</a> }
              </div>
            </article>
          }
        </div>
      }
    </main>
  `,
  styles: [`
    .lms-page { display: flex; flex-direction: column; gap: 13px; color: var(--text-primary, #e6edf7); }
    .page-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .page-head h2 { margin: 0; font-size: 17px; color: #f8fafc; }
    .page-head p { margin: 2px 0 0; font-size: 11.5px; color: #94a3b8; }
    .btn { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 12px; border-radius: 8px; font-size: 11.5px; font-weight: 650; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
    .btn.small { height: 30px; padding: 0 10px; font-size: 10.5px; }
    .btn .material-icons { font-size: 15px; }
    .btn.primary { background: linear-gradient(135deg,#0891b2,#2563eb); color: #fff; }
    .btn.ghost { background: rgba(148,163,184,.08); border-color: rgba(148,163,184,.28); color: #cbd5e1; }
    .state { display: flex; align-items: center; gap: 9px; padding: 18px; border-radius: 12px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.55); font-size: 12px; color: #cbd5e1; }
    .state.empty { flex-direction: column; }
    .state.empty .material-icons { font-size: 30px; color: #67e8f9; }
    .spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #22d3ee; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 11px; }
    .card { display: flex; flex-direction: column; gap: 7px; padding: 13px; border-radius: 12px; border: 1px solid rgba(148,163,184,.18); background: linear-gradient(160deg, rgba(30,41,82,.55), rgba(15,23,42,.72)); }
    .card-head { display: flex; justify-content: space-between; }
    .type-chip, .chip { padding: 2px 8px; border-radius: 999px; font-size: 8.5px; font-weight: 750; background: rgba(148,163,184,.13); border: 1px solid rgba(148,163,184,.26); color: #cbd5e1; }
    .type-chip { color: #c4b5fd; border-color: rgba(139,92,246,.35); background: rgba(139,92,246,.12); }
    .chip.on { color: #86efac; border-color: rgba(34,197,94,.36); background: rgba(34,197,94,.14); }
    .card h3 { margin: 0; font-size: 12.5px; color: #f8fafc; }
    .course-code { font-size: 9.5px; color: #67e8f9; }
    .card p { margin: 0; font-size: 10.5px; color: #94a3b8; }
    .meta { font-size: 9.5px; color: #94a3b8; }
    .meta span { display: inline-flex; align-items: center; gap: 4px; }
    .meta .material-icons { font-size: 13px; color: #67e8f9; }
    .actions { display: flex; gap: 6px; margin-top: auto; padding-top: 7px; border-top: 1px solid rgba(148,163,184,.12); }
  `]
})
export class StudentLmsClassroomsComponent implements OnInit {
  private readonly api = inject(LmsApiService);
  loading = true;
  error = '';
  rooms: any[] = [];

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.error = '';
    this.api.studentClassrooms().subscribe({
      next: rows => { this.rooms = rows || []; this.loading = false; },
      error: err => { this.loading = false; this.error = err?.error?.message || 'Could not load virtual classes.'; }
    });
  }
}
