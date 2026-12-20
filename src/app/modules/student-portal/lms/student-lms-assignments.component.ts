import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortalToBodyDirective } from '../../../utilities/directives/portal-to-body.directive';
import { FormsModule } from '@angular/forms';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { LmsApiService } from '../../workspace-shared/lms-api.service';

@Component({
  selector: 'app-student-lms-assignments',
  standalone: true,
  imports: [CommonModule, PortalToBodyDirective, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper lms-page">
      <app-breadcrumb [title]="'My Assignments'" [breadcrumb]="['Student Portal', 'Assignments']"></app-breadcrumb>
      <header class="page-head">
        <div><h2>Assignments, Quizzes &amp; Tests</h2><p>View work set by lecturers, submit your responses, upload files and check your marks.</p></div>
        <button type="button" class="btn ghost" (click)="load()"><span class="material-icons">refresh</span> Refresh</button>
      </header>
      @if (loading) { <div class="state"><span class="spinner"></span> Loading assignments...</div> }
      @else if (error) { <div class="state">{{ error }}</div> }
      @else if (!assignments.length) { <div class="state empty"><span class="material-icons">assignment</span> No assignments have been published for your modules.</div> }
      @else {
        <div class="cards">
          @for (a of assignments; track a.id) {
            <article class="card">
              <div class="card-head">
                <span class="type-chip">{{ a.assignmentType }}</span>
                <span class="chip" [class.on]="a.submission && a.submission.status === 'GRADED'" [class.warn]="a.submission && a.submission.status !== 'GRADED'">{{ a.submission ? a.submission.status : 'NOT SUBMITTED' }}</span>
              </div>
              <h3>{{ a.title }}</h3>
              <small class="course-code">{{ a.courseCode }} - {{ a.courseTitle }}</small>
              <div class="desc" [innerHTML]="a.description || 'No instructions provided.'"></div>
              <div class="meta">
                <span><span class="material-icons">event</span>Due {{ a.dueDate ? (a.dueDate | date: 'dd MMM yyyy HH:mm') : 'â€”' }}</span>
                <span><span class="material-icons">grade</span>Max {{ a.maxScore }} marks</span>
              </div>
              @if (a.attachmentUrl) { <a class="file-link" [href]="a.attachmentUrl" target="_blank" rel="noopener"><span class="material-icons">attach_file</span>Download assignment file</a> }
              @if (a.submission) {
                <div class="submitted-box">
                  <div><strong>Submitted {{ a.submission.submittedAt | date: 'dd MMM yyyy HH:mm' }}</strong><small>{{ a.submission.feedback || 'Awaiting lecturer feedback' }}</small></div>
                  @if (a.submission.score !== null && a.submission.score !== undefined) { <span class="score">{{ a.submission.score }} / {{ a.maxScore }}</span> }
                  @if (a.submission.fileUrl) { <a [href]="a.submission.fileUrl" target="_blank" rel="noopener" class="file-link"><span class="material-icons">attach_file</span>Your file</a> }
                </div>
              }
              <div class="actions">
                @if (a.submission?.status !== 'GRADED') { <button type="button" class="btn primary small" (click)="openSubmit(a)"><span class="material-icons">upload</span>{{ a.submission ? 'Resubmit' : 'Submit Work' }}</button> }
                <button type="button" class="btn ghost small" (click)="openSubmit(a)">View / Submit</button>
              </div>
            </article>
          }
        </div>
      }

      @if (modalOpen && selected) {
        <div class="backdrop" appPortalToBody (click)="modalOpen = false">
          <div class="modal" (click)="$event.stopPropagation()">
            <header><div><span class="eyebrow">{{ selected.assignmentType }} Â· {{ selected.courseCode }}</span><h3>{{ selected.title }}</h3></div><button type="button" class="icon-btn" (click)="modalOpen = false"><span class="material-icons">close</span></button></header>
            <div class="desc" [innerHTML]="selected.description || 'No instructions provided.'"></div>
            <form (ngSubmit)="submit()" class="form">
              <label><span>Your Response</span><textarea rows="5" [(ngModel)]="form.content" name="content" placeholder="Type your answer or response here..."></textarea></label>
              <label><span>Upload File (pdf, docx, image, etc.)</span><input type="file" (change)="uploadFile($event)" /><small *ngIf="uploading">Uploading...</small><small *ngIf="form.fileUrl" class="ok">Attached: {{ form.fileUrl }}</small></label>
              @if (error) { <div class="error">{{ error }}</div> }
              <footer><button type="button" class="btn ghost" (click)="modalOpen = false">Close</button><button type="submit" class="btn primary" [disabled]="saving || uploading || (!form.content && !form.fileUrl)">{{ saving ? 'Submitting...' : 'Submit Assignment' }}</button></footer>
            </form>
          </div>
        </div>
      }
    </main>
  `,
  styles: [`
    .lms-page { display: flex; flex-direction: column; gap: 13px; color: var(--text-primary, #e6edf7); }
    .page-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .page-head h2 { margin: 0; font-size: 17px; color: #f8fafc; }
    .page-head p { margin: 2px 0 0; font-size: 11.5px; color: #94a3b8; }
    .btn { display: inline-flex; align-items: center; gap: 4px; height: 34px; padding: 0 12px; border-radius: 8px; font-size: 11.5px; font-weight: 650; cursor: pointer; border: 1px solid transparent; }
    .btn.small { height: 30px; padding: 0 10px; font-size: 10.5px; }
    .btn .material-icons { font-size: 15px; }
    .btn.primary { background: linear-gradient(135deg,#0891b2,#2563eb); color: #fff; }
    .btn.primary:disabled { opacity: .5; }
    .btn.ghost { background: rgba(148,163,184,.08); border-color: rgba(148,163,184,.28); color: #cbd5e1; }
    .state { display: flex; align-items: center; gap: 9px; padding: 18px; border-radius: 12px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.55); font-size: 12px; color: #cbd5e1; }
    .state.empty { flex-direction: column; }
    .state.empty .material-icons { font-size: 30px; color: #67e8f9; }
    .spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #22d3ee; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr)); gap: 11px; }
    .card { display: flex; flex-direction: column; gap: 7px; padding: 13px; border-radius: 12px; border: 1px solid rgba(148,163,184,.18); background: linear-gradient(160deg, rgba(30,41,82,.55), rgba(15,23,42,.72)); }
    .card-head { display: flex; justify-content: space-between; gap: 6px; }
    .type-chip, .chip, .eyebrow { padding: 2px 8px; border-radius: 999px; font-size: 8.5px; font-weight: 750; background: rgba(148,163,184,.13); border: 1px solid rgba(148,163,184,.26); color: #cbd5e1; }
    .type-chip { color: #67e8f9; border-color: rgba(34,211,238,.35); background: rgba(34,211,238,.12); }
    .chip.on { color: #86efac; border-color: rgba(34,197,94,.36); background: rgba(34,197,94,.14); }
    .chip.warn { color: #fcd34d; border-color: rgba(245,158,11,.35); background: rgba(245,158,11,.12); }
    .card h3 { margin: 0; font-size: 12.5px; color: #f8fafc; }
    .course-code { font-size: 9.5px; color: #67e8f9; }
    .desc { font-size: 10.5px; color: #94a3b8; line-height: 1.45; max-height: 100px; overflow: auto; }
    .meta { display: flex; flex-direction: column; gap: 3px; font-size: 9.5px; color: #94a3b8; }
    .meta span { display: inline-flex; gap: 4px; align-items: center; }
    .meta .material-icons { font-size: 13px; color: #67e8f9; }
    .file-link { display: inline-flex; align-items: center; gap: 4px; color: #93c5fd; font-size: 10px; text-decoration: none; }
    .file-link .material-icons { font-size: 14px; }
    .submitted-box { display: flex; flex-direction: column; gap: 4px; padding: 8px; border-radius: 8px; background: rgba(34,197,94,.08); border: 1px solid rgba(34,197,94,.24); font-size: 10px; color: #bbf7d0; }
    .submitted-box div { display: flex; flex-direction: column; }
    .submitted-box small { font-size: 9px; color: #94a3b8; }
    .score { font-size: 14px; font-weight: 800; color: #86efac; }
    .actions { display: flex; gap: 6px; margin-top: auto; padding-top: 7px; border-top: 1px solid rgba(148,163,184,.12); }
    .backdrop { position: fixed; inset: 0; z-index: 20000; background: rgba(2,6,23,.68); display: grid; place-items: center; padding: 18px; }
    .modal { width: min(620px, 96vw); max-height: 90vh; overflow: auto; padding: 16px; border-radius: 14px; border: 1px solid rgba(148,163,184,.24); background: #0f172a; display: flex; flex-direction: column; gap: 11px; }
    .modal header { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
    .modal h3 { margin: 0; font-size: 15px; color: #f8fafc; }
    .eyebrow { color: #a78bfa; background: rgba(139,92,246,.12); border-color: rgba(139,92,246,.35); }
    .icon-btn { width: 28px; height: 28px; border-radius: 7px; border: 1px solid rgba(148,163,184,.25); background: transparent; color: #94a3b8; cursor: pointer; display: grid; place-items: center; }
    .form { display: flex; flex-direction: column; gap: 9px; }
    .form label { display: flex; flex-direction: column; gap: 3px; font-size: 9px; text-transform: uppercase; letter-spacing: .05em; color: #94a3b8; font-weight: 650; }
    .form textarea { padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,.26); background: rgba(15,23,42,.6); color: #e2e8f0; font-size: 11.5px; font-family: inherit; outline: none; resize: vertical; }
    .form footer { display: flex; justify-content: flex-end; gap: 8px; }
    .error { color: #fca5a5; font-size: 10.5px; }
    .ok { color: #86efac; font-size: 9.5px; text-transform: none; letter-spacing: 0; }
  `]
})
export class StudentLmsAssignmentsComponent implements OnInit {
  private readonly api = inject(LmsApiService);
  assignments: any[] = [];
  loading = true;
  error = '';
  modalOpen = false;
  selected: any = null;
  saving = false;
  uploading = false;
  form: any = { content: '', fileUrl: '' };

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.error = '';
    this.api.studentAssignments().subscribe({
      next: rows => { this.assignments = rows || []; this.loading = false; },
      error: err => { this.loading = false; this.error = err?.error?.message || 'Could not load assignments.'; }
    });
  }

  openSubmit(a: any): void {
    this.selected = a;
    this.form = { content: a.submission?.content || '', fileUrl: a.submission?.fileUrl || '' };
    this.error = '';
    this.modalOpen = true;
  }

  uploadFile(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.uploading = true;
    this.api.uploadStudent(file).subscribe({
      next: res => { this.form.fileUrl = res?.url || ''; this.uploading = false; },
      error: err => { this.uploading = false; this.error = err?.error?.message || 'Upload failed.'; }
    });
  }

  submit(): void {
    if (!this.selected) return;
    this.saving = true;
    this.error = '';
    this.api.submitAssignment({ assignmentId: this.selected.id, ...this.form }).subscribe({
      next: () => { this.saving = false; this.modalOpen = false; this.load(); },
      error: err => { this.saving = false; this.error = err?.error?.message || 'Could not submit assignment.'; }
    });
  }
}


