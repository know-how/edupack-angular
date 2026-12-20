import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortalToBodyDirective } from '../../utilities/directives/portal-to-body.directive';
import { FormsModule } from '@angular/forms';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { LmsApiService } from '../workspace-shared/lms-api.service';

@Component({
  selector: 'app-lecturer-classrooms',
  standalone: true,
  imports: [CommonModule, PortalToBodyDirective, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper lms-page">
      <app-breadcrumb [title]="'Virtual Classrooms & Meetings'" [breadcrumb]="['Lecturer Portal', 'Virtual Classrooms']"></app-breadcrumb>
      <header class="page-head">
        <div><h2>Virtual Classrooms &amp; Meetings</h2><p>Schedule live online classes, share meeting links and record sessions for your modules.</p></div>
        <button type="button" class="btn primary" (click)="openCreate()"><span class="material-icons">video_call</span> Schedule Session</button>
      </header>
      <section class="toolbar">
        <select class="select-input" [(ngModel)]="filterCourseId" (ngModelChange)="load()">
          <option [ngValue]="null">All courses</option>
          @for (c of courses; track c.id) { <option [ngValue]="c.id">{{ c.code }} - {{ c.title }}</option> }
        </select>
        <button type="button" class="btn ghost" (click)="load()"><span class="material-icons">refresh</span> Refresh</button>
      </section>
      @if (loading) { <div class="state"><span class="spinner"></span> Loading virtual classrooms...</div> }
      @else if (!rooms.length) { <div class="state empty"><span class="material-icons">videocam_off</span> No virtual classroom sessions scheduled.</div> }
      @else {
        <div class="cards">
          @for (r of rooms; track r.id) {
            <article class="card">
              <div class="card-head">
                <span class="type-chip">{{ r.platform }}</span>
                <span class="chip" [class.on]="r.status === 'LIVE' || r.status === 'SCHEDULED'">{{ r.status }}</span>
              </div>
              <h3>{{ r.title }}</h3>
              <small class="course-code">{{ r.courseCode || 'Course' }} Â· {{ r.courseTitle }}</small>
              <p>{{ r.description || 'No description.' }}</p>
              <div class="meta">
                <span><span class="material-icons">schedule</span>{{ r.scheduledStart ? (r.scheduledStart | date: 'dd MMM yyyy HH:mm') : 'TBD' }} - {{ r.scheduledEnd ? (r.scheduledEnd | date: 'HH:mm') : '' }}</span>
              </div>
              <div class="actions">
                @if (r.meetingLink) { <a class="mini primary link" [href]="r.meetingLink" target="_blank" rel="noopener">Join Meeting</a> }
                <button type="button" class="mini" (click)="openEdit(r)">Edit</button>
                <button type="button" class="mini danger" (click)="remove(r)">Delete</button>
              </div>
            </article>
          }
        </div>
      }
      @if (modalOpen) {
        <div class="backdrop" appPortalToBody (click)="modalOpen = false">
          <div class="modal" (click)="$event.stopPropagation()">
            <header><h3>{{ editingId ? 'Edit Session' : 'Schedule Virtual Session' }}</h3><button type="button" class="icon-btn" (click)="modalOpen = false"><span class="material-icons">close</span></button></header>
            <form (ngSubmit)="save()" class="form">
              <label><span>Course *</span><select [(ngModel)]="form.courseId" name="courseId"><option [ngValue]="null">Select course</option>@for (c of courses; track c.id) { <option [ngValue]="c.id">{{ c.code }} - {{ c.title }}</option> }</select></label>
              <label><span>Title *</span><input [(ngModel)]="form.title" name="title" placeholder="e.g. Week 3 Live Tutorial" /></label>
              <div class="grid2">
                <label><span>Platform</span><select [(ngModel)]="form.platform" name="platform"><option value="EDUPACK_MEET">Edupack Meet</option><option value="ZOOM">Zoom</option><option value="TEAMS">Microsoft Teams</option><option value="GOOGLE_MEET">Google Meet</option><option value="OTHER">Other</option></select></label>
                <label><span>Status</span><select [(ngModel)]="form.status" name="status"><option value="SCHEDULED">Scheduled</option><option value="LIVE">Live</option><option value="ENDED">Ended</option><option value="CANCELLED">Cancelled</option></select></label>
                <label><span>Start</span><input type="datetime-local" [(ngModel)]="form.scheduledStart" name="scheduledStart" /></label>
                <label><span>End</span><input type="datetime-local" [(ngModel)]="form.scheduledEnd" name="scheduledEnd" /></label>
              </div>
              <label><span>Meeting Link</span><input [(ngModel)]="form.meetingLink" name="meetingLink" placeholder="https://..." /></label>
              <label><span>Description</span><textarea rows="2" [(ngModel)]="form.description" name="description"></textarea></label>
              <label><span>Recording URL (after session)</span><input [(ngModel)]="form.recordingUrl" name="recordingUrl" placeholder="https://..." /></label>
              @if (error) { <div class="error">{{ error }}</div> }
              <footer><button type="button" class="btn ghost" (click)="modalOpen = false">Cancel</button><button type="submit" class="btn primary" [disabled]="saving || !form.courseId || !form.title">{{ saving ? 'Saving...' : 'Save Session' }}</button></footer>
            </form>
          </div>
        </div>
      }
    </main>
  `,
  styles: [`
    .lms-page { display: flex; flex-direction: column; gap: 13px; color: var(--text-primary, #e6edf7); }
    .page-head { display: flex; justify-content: space-between; gap: 12px; align-items: center; flex-wrap: wrap; }
    .page-head h2 { margin: 0; font-size: 17px; color: #f8fafc; }
    .page-head p { margin: 2px 0 0; font-size: 11.5px; color: #94a3b8; }
    .btn,.mini { display: inline-flex; align-items: center; gap: 4px; border-radius: 8px; font-weight: 650; cursor: pointer; text-decoration: none; }
    .btn { height: 34px; padding: 0 12px; font-size: 11.5px; border: 1px solid transparent; }
    .btn .material-icons { font-size: 16px; }
    .btn.primary,.mini.primary { background: linear-gradient(135deg,#0891b2,#2563eb); color: #fff; border-color: transparent; }
    .btn.primary:disabled { opacity: .5; }
    .btn.ghost { background: rgba(148,163,184,.08); border-color: rgba(148,163,184,.28); color: #cbd5e1; }
    .mini { height: 26px; padding: 0 8px; font-size: 9.5px; border: 1px solid rgba(148,163,184,.28); background: rgba(148,163,184,.07); color: #cbd5e1; }
    .mini.link { display: inline-flex; align-items: center; }
    .mini.danger { color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .toolbar { display: flex; gap: 8px; flex-wrap: wrap; }
    .select-input, .form input, .form select, .form textarea { height: 34px; padding: 0 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,.26); background: rgba(15,23,42,.6); color: #e2e8f0; font-size: 11.5px; font-family: inherit; outline: none; }
    .state { display: flex; align-items: center; gap: 9px; padding: 18px; border-radius: 12px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.55); font-size: 12px; color: #cbd5e1; }
    .state.empty { flex-direction: column; text-align: center; }
    .state.empty .material-icons { font-size: 30px; color: #67e8f9; }
    .spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #22d3ee; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 11px; }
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
    .actions { display: flex; gap: 5px; flex-wrap: wrap; margin-top: auto; padding-top: 7px; border-top: 1px solid rgba(148,163,184,.12); }
    .backdrop { position: fixed; inset: 0; z-index: 20000; background: rgba(2,6,23,.68); display: grid; place-items: center; padding: 18px; }
    .modal { width: min(600px, 96vw); max-height: 90vh; overflow: auto; padding: 16px; border-radius: 14px; border: 1px solid rgba(148,163,184,.24); background: #0f172a; display: flex; flex-direction: column; gap: 11px; }
    .modal header { display: flex; justify-content: space-between; align-items: center; }
    .modal h3 { margin: 0; font-size: 15px; color: #f8fafc; }
    .icon-btn { width: 28px; height: 28px; border-radius: 7px; border: 1px solid rgba(148,163,184,.25); background: transparent; color: #94a3b8; cursor: pointer; display: grid; place-items: center; }
    .form { display: flex; flex-direction: column; gap: 9px; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
    .form label { display: flex; flex-direction: column; gap: 3px; font-size: 9px; text-transform: uppercase; letter-spacing: .05em; color: #94a3b8; font-weight: 650; }
    .form textarea { padding: 8px 10px; height: auto; resize: vertical; }
    .form footer { display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px; }
    .error { color: #fca5a5; font-size: 10.5px; }
  `]
})
export class LecturerClassroomsComponent implements OnInit {
  private readonly api = inject(LmsApiService);
  courses: any[] = [];
  rooms: any[] = [];
  loading = true;
  filterCourseId: number | null = null;
  modalOpen = false;
  editingId: number | null = null;
  saving = false;
  error = '';
  form: any = this.emptyForm();

  ngOnInit(): void {
    this.api.lecturerCourses().subscribe({ next: res => this.courses = res?.courses || [], error: () => {} });
    this.load();
  }

  emptyForm(): any {
    return { courseId: null, title: '', platform: 'EDUPACK_MEET', status: 'SCHEDULED', scheduledStart: '', scheduledEnd: '', meetingLink: '', description: '', recordingUrl: '' };
  }

  load(): void {
    this.loading = true;
    this.api.lecturerClassrooms(this.filterCourseId).subscribe({
      next: rows => { this.rooms = rows || []; this.loading = false; },
      error: err => { this.loading = false; this.error = err?.error?.message || 'Could not load virtual classrooms.'; }
    });
  }

  openCreate(): void { this.editingId = null; this.form = this.emptyForm(); this.form.courseId = this.filterCourseId; this.error = ''; this.modalOpen = true; }

  openEdit(r: any): void {
    this.editingId = r.id;
    this.form = { ...r, scheduledStart: r.scheduledStart ? String(r.scheduledStart).substring(0, 16) : '', scheduledEnd: r.scheduledEnd ? String(r.scheduledEnd).substring(0, 16) : '' };
    this.error = '';
    this.modalOpen = true;
  }

  save(): void {
    if (!this.form.courseId || !this.form.title) { this.error = 'Course and title are required.'; return; }
    this.saving = true;
    const req = this.editingId ? this.api.updateClassroom(this.editingId, this.form) : this.api.createClassroom(this.form);
    req.subscribe({
      next: () => { this.saving = false; this.modalOpen = false; this.load(); },
      error: err => { this.saving = false; this.error = err?.error?.message || 'Could not save session.'; }
    });
  }

  remove(r: any): void {
    if (!confirm(`Delete "${r.title}"?`)) return;
    this.api.deleteClassroom(r.id).subscribe({ next: () => this.load() });
  }
}


