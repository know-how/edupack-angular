import { Component, ElementRef, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortalToBodyDirective } from '../../utilities/directives/portal-to-body.directive';
import { FormsModule } from '@angular/forms';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { LmsApiService } from '../workspace-shared/lms-api.service';

@Component({
  selector: 'app-lecturer-lms-assignments',
  standalone: true,
  imports: [CommonModule, PortalToBodyDirective, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper lms-page">
      <app-breadcrumb [title]="'Assignments, Quizzes & Tests'" [breadcrumb]="['Lecturer Portal', 'Assignments & Assessments']"></app-breadcrumb>
      <header class="page-head">
        <div><h2>Assignments, Quizzes &amp; Tests</h2><p>Create rich-text assignments, quizzes and tests, publish them and grade student submissions.</p></div>
        <button type="button" class="btn primary" (click)="openCreate()"><span class="material-icons">add</span> New Assessment</button>
      </header>

      <section class="toolbar">
        <select class="select-input" [(ngModel)]="filterCourseId" (ngModelChange)="loadAssignments()">
          <option [ngValue]="null">All courses</option>
          @for (c of courses; track c.id) { <option [ngValue]="c.id">{{ c.code }} - {{ c.title }}</option> }
        </select>
        <button type="button" class="btn ghost" (click)="loadAssignments()"><span class="material-icons">refresh</span> Refresh</button>
      </section>

      @if (loading) { <div class="state"><span class="spinner"></span> Loading assessments...</div> }
      @else if (!assignments.length) { <div class="state empty"><span class="material-icons">assignment</span> No assessments created yet.</div> }
      @else {
        <div class="cards">
          @for (a of assignments; track a.id) {
            <article class="card">
              <div class="card-head">
                <span class="type-chip">{{ a.assignmentType }}</span>
                <span class="chip" [class.on]="a.published">{{ a.published ? 'PUBLISHED' : 'DRAFT' }}</span>
              </div>
              <h3>{{ a.title }}</h3>
              <small class="course-code">{{ a.courseCode || 'Course' }} Â· Max {{ a.maxScore }} marks</small>
              <div class="desc" [innerHTML]="a.description || 'No instructions provided.'"></div>
              <div class="meta">
                <span><span class="material-icons">event</span>{{ a.dueDate ? (a.dueDate | date: 'dd MMM yyyy HH:mm') : 'No due date' }}</span>
                <span><span class="material-icons">groups</span>{{ a.submissionsCount || 0 }} submission(s) Â· {{ a.gradedCount || 0 }} graded</span>
              </div>
              <div class="actions">
                <button type="button" class="mini primary" (click)="openSubmissions(a)">Submissions &amp; Grading</button>
                <button type="button" class="mini" (click)="togglePublish(a)">{{ a.published ? 'Unpublish' : 'Publish' }}</button>
                <button type="button" class="mini" (click)="openEdit(a)">Edit</button>
                <button type="button" class="mini danger" (click)="remove(a)">Delete</button>
              </div>
            </article>
          }
        </div>
      }

      @if (modalOpen) {
        <div class="backdrop" appPortalToBody (click)="modalOpen = false">
          <div class="modal wide" (click)="$event.stopPropagation()">
            <header><h3>{{ editingId ? 'Edit Assessment' : 'New Assessment' }}</h3><button type="button" class="icon-btn" (click)="modalOpen = false"><span class="material-icons">close</span></button></header>
            <form (ngSubmit)="save()" class="form">
              <div class="grid2">
                <label><span>Course *</span><select [(ngModel)]="form.courseId" name="courseId"><option [ngValue]="null">Select course</option>@for (c of courses; track c.id) { <option [ngValue]="c.id">{{ c.code }} - {{ c.title }}</option> }</select></label>
                <label><span>Type</span><select [(ngModel)]="form.assignmentType" name="assignmentType"><option value="ASSIGNMENT">Assignment</option><option value="QUIZ">Quiz</option><option value="TEST">Test</option><option value="EXAM">Exam</option><option value="PROJECT">Project</option></select></label>
                <label><span>Title *</span><input [(ngModel)]="form.title" name="title" placeholder="Assessment title" /></label>
                <label><span>Max Score</span><input type="number" min="1" [(ngModel)]="form.maxScore" name="maxScore" /></label>
                <label><span>Due Date &amp; Time</span><input type="datetime-local" [(ngModel)]="form.dueDate" name="dueDate" /></label>
                <label><span>Attachment</span><input type="file" (change)="uploadFile($event)" /><small *ngIf="uploading">Uploading...</small><small *ngIf="form.attachmentUrl" class="ok">Attached</small></label>
              </div>
              <label><span>Instructions / Description (Rich Text)</span></label>
              <div class="rte-toolbar">
                <button type="button" (mousedown)="$event.preventDefault(); format('bold')" title="Bold"><b>B</b></button>
                <button type="button" (mousedown)="$event.preventDefault(); format('italic')" title="Italic"><i>I</i></button>
                <button type="button" (mousedown)="$event.preventDefault(); format('underline')" title="Underline"><u>U</u></button>
                <button type="button" (mousedown)="$event.preventDefault(); format('insertUnorderedList')" title="Bullet list">â€¢ List</button>
                <button type="button" (mousedown)="$event.preventDefault(); format('insertOrderedList')" title="Numbered list">1. List</button>
                <button type="button" (mousedown)="$event.preventDefault(); format('formatBlock', 'h3')" title="Heading">H3</button>
                <button type="button" (mousedown)="$event.preventDefault(); format('removeFormat')" title="Clear formatting">Clear</button>
              </div>
              <div #descEditor class="rte-editor" contenteditable="true" (input)="onDescriptionInput($event)"></div>
              <label class="check"><input type="checkbox" [(ngModel)]="form.published" name="published" /> Publish to students</label>
              @if (error) { <div class="error">{{ error }}</div> }
              <footer><button type="button" class="btn ghost" (click)="modalOpen = false">Cancel</button><button type="submit" class="btn primary" [disabled]="saving || uploading || !form.courseId || !form.title">{{ saving ? 'Saving...' : 'Save Assessment' }}</button></footer>
            </form>
          </div>
        </div>
      }

      @if (selectedAssignment) {
        <div class="backdrop" appPortalToBody (click)="closedSubmissions()">
          <div class="modal wide" (click)="$event.stopPropagation()">
            <header>
              <div><span class="eyebrow">{{ selectedAssignment.assignmentType }} Â· {{ selectedAssignment.courseCode }}</span><h3>{{ selectedAssignment.title }} â€” Submissions</h3></div>
              <button type="button" class="icon-btn" (click)="closedSubmissions()"><span class="material-icons">close</span></button>
            </header>
            @if (loadingSubmissions) { <div class="state"><span class="spinner"></span> Loading submissions...</div> }
            @else if (!submissions.length) { <div class="state empty"><span class="material-icons">inbox</span> No student submissions yet.</div> }
            @else {
              <div class="sub-list">
                @for (s of submissions; track s.id) {
                  <div class="sub-card">
                    <div class="sub-head">
                      <div><strong>{{ s.studentName || ('Student #' + s.studentId) }}</strong><small>Submitted {{ s.submittedAt ? (s.submittedAt | date: 'dd MMM yyyy HH:mm') : 'â€”' }}</small></div>
                      <span class="chip" [class.on]="s.status === 'GRADED'" [class.late]="s.status === 'LATE'">{{ s.status }}</span>
                    </div>
                    <div class="sub-content" [innerHTML]="s.content || 'No text submission.'"></div>
                    @if (s.fileUrl) { <a class="file-link" [href]="s.fileUrl" target="_blank" rel="noopener"><span class="material-icons">attach_file</span>View submitted file</a> }
                    <div class="grade-row">
                      <input type="number" min="0" step="0.01" placeholder="Score" [(ngModel)]="drafts[s.id].score" [name]="'score' + s.id" />
                      <input placeholder="Feedback..." [(ngModel)]="drafts[s.id].feedback" [name]="'feedback' + s.id" />
                      <button type="button" class="mini primary" (click)="grade(s)">Save Grade</button>
                    </div>
                    @if (s.score !== null && s.score !== undefined) { <small class="ok">Current score: {{ s.score }} / {{ selectedAssignment.maxScore }} Â· {{ s.feedback || '' }}</small> }
                  </div>
                }
              </div>
            }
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
    .btn,.mini { display: inline-flex; align-items: center; gap: 4px; border-radius: 8px; font-weight: 650; cursor: pointer; }
    .btn { height: 34px; padding: 0 12px; font-size: 11.5px; border: 1px solid transparent; }
    .btn .material-icons { font-size: 16px; }
    .btn.primary,.mini.primary { background: linear-gradient(135deg,#0891b2,#2563eb); color: #fff; border-color: transparent; }
    .btn.primary:disabled { opacity: .5; }
    .btn.ghost { background: rgba(148,163,184,.08); border-color: rgba(148,163,184,.28); color: #cbd5e1; }
    .mini { height: 26px; padding: 0 8px; font-size: 9.5px; border: 1px solid rgba(148,163,184,.28); background: rgba(148,163,184,.07); color: #cbd5e1; }
    .mini.danger { color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .toolbar { display: flex; gap: 8px; flex-wrap: wrap; }
    .select-input, .form input, .form select, .grade-row input { height: 32px; padding: 0 9px; border-radius: 8px; border: 1px solid rgba(148,163,184,.26); background: rgba(15,23,42,.6); color: #e2e8f0; font-size: 11px; font-family: inherit; outline: none; }
    .state { display: flex; align-items: center; gap: 9px; padding: 18px; border-radius: 12px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.55); font-size: 12px; color: #cbd5e1; }
    .state.empty { flex-direction: column; text-align: center; }
    .state.empty .material-icons { font-size: 30px; color: #67e8f9; }
    .spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #22d3ee; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr)); gap: 11px; }
    .card { display: flex; flex-direction: column; gap: 7px; padding: 13px; border-radius: 12px; border: 1px solid rgba(148,163,184,.18); background: linear-gradient(160deg, rgba(30,41,82,.55), rgba(15,23,42,.72)); }
    .card-head { display: flex; justify-content: space-between; gap: 6px; }
    .type-chip, .chip, .eyebrow { padding: 2px 8px; border-radius: 999px; font-size: 8.5px; font-weight: 750; letter-spacing: .04em; background: rgba(148,163,184,.13); border: 1px solid rgba(148,163,184,.26); color: #cbd5e1; }
    .type-chip { color: #c4b5fd; border-color: rgba(139,92,246,.35); background: rgba(139,92,246,.12); }
    .chip.on { color: #86efac; border-color: rgba(34,197,94,.36); background: rgba(34,197,94,.14); }
    .chip.late { color: #fcd34d; border-color: rgba(245,158,11,.35); background: rgba(245,158,11,.12); }
    .card h3 { margin: 0; font-size: 12.5px; color: #f8fafc; }
    .course-code { font-size: 9.5px; color: #67e8f9; }
    .desc { font-size: 10.5px; color: #94a3b8; line-height: 1.4; max-height: 72px; overflow: hidden; }
    .meta { display: flex; flex-direction: column; gap: 3px; font-size: 9.5px; color: #94a3b8; }
    .meta span { display: inline-flex; gap: 4px; align-items: center; }
    .meta .material-icons { font-size: 13px; color: #67e8f9; }
    .actions { display: flex; gap: 5px; flex-wrap: wrap; margin-top: auto; padding-top: 7px; border-top: 1px solid rgba(148,163,184,.12); }
    .backdrop { position: fixed; inset: 0; z-index: 20000; background: rgba(2,6,23,.68); display: grid; place-items: center; padding: 18px; }
    .modal { width: min(640px, 96vw); max-height: 90vh; overflow: auto; padding: 16px; border-radius: 14px; border: 1px solid rgba(148,163,184,.24); background: #0f172a; display: flex; flex-direction: column; gap: 11px; }
    .modal.wide { width: min(860px, 96vw); }
    .modal header { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
    .modal h3 { margin: 0; font-size: 15px; color: #f8fafc; }
    .eyebrow { color: #a78bfa; background: rgba(139,92,246,.12); border-color: rgba(139,92,246,.35); }
    .icon-btn { width: 28px; height: 28px; border-radius: 7px; border: 1px solid rgba(148,163,184,.25); background: transparent; color: #94a3b8; cursor: pointer; display: grid; place-items: center; }
    .form { display: flex; flex-direction: column; gap: 9px; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
    .form label { display: flex; flex-direction: column; gap: 3px; font-size: 9px; text-transform: uppercase; letter-spacing: .05em; color: #94a3b8; font-weight: 650; }
    .form label.check { flex-direction: row; align-items: center; gap: 6px; text-transform: none; letter-spacing: 0; font-size: 10.5px; color: #cbd5e1; }
    .form footer { display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px; }
    .rte-toolbar { display: flex; gap: 4px; flex-wrap: wrap; }
    .rte-toolbar button { height: 26px; padding: 0 7px; border-radius: 6px; border: 1px solid rgba(148,163,184,.28); background: rgba(148,163,184,.07); color: #cbd5e1; font-size: 10px; cursor: pointer; }
    .rte-editor { min-height: 130px; max-height: 240px; overflow: auto; padding: 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,.26); background: rgba(15,23,42,.6); color: #e2e8f0; font-size: 11.5px; line-height: 1.5; outline: none; }
    .error { color: #fca5a5; font-size: 10.5px; }
    .ok { color: #86efac; font-size: 9.5px; }
    .sub-list { display: flex; flex-direction: column; gap: 8px; }
    .sub-card { padding: 10px; border-radius: 10px; border: 1px solid rgba(148,163,184,.16); background: rgba(148,163,184,.04); display: flex; flex-direction: column; gap: 6px; }
    .sub-head { display: flex; justify-content: space-between; gap: 8px; align-items: center; }
    .sub-head div { display: flex; flex-direction: column; }
    .sub-head strong { font-size: 11.5px; color: #f1f5f9; }
    .sub-head small { font-size: 9.5px; color: #94a3b8; }
    .sub-content { font-size: 10.5px; color: #cbd5e1; line-height: 1.45; }
    .file-link { display: inline-flex; align-items: center; gap: 4px; color: #93c5fd; font-size: 10px; text-decoration: none; }
    .file-link .material-icons { font-size: 14px; }
    .grade-row { display: flex; gap: 6px; flex-wrap: wrap; }
    .grade-row input { flex: 1; min-width: 100px; }
    .grade-row input:first-child { max-width: 95px; }
  `]
})
export class LecturerLmsAssignmentsComponent implements OnInit {
  private readonly api = inject(LmsApiService);
  @ViewChild('descEditor') descEditor?: ElementRef<HTMLDivElement>;

  courses: any[] = [];
  assignments: any[] = [];
  loading = true;
  filterCourseId: number | null = null;
  modalOpen = false;
  editingId: number | null = null;
  saving = false;
  uploading = false;
  error = '';
  form: any = this.emptyForm();

  selectedAssignment: any = null;
  submissions: any[] = [];
  loadingSubmissions = false;
  drafts: Record<number, { score: number | null; feedback: string }> = {};

  ngOnInit(): void {
    this.api.lecturerCourses().subscribe({ next: res => this.courses = res?.courses || [], error: () => {} });
    this.loadAssignments();
  }

  emptyForm(): any {
    return { courseId: null, title: '', assignmentType: 'ASSIGNMENT', description: '', maxScore: 100, dueDate: '', published: false, attachmentUrl: null };
  }

  loadAssignments(): void {
    this.loading = true;
    this.api.lecturerAssignments(this.filterCourseId).subscribe({
      next: rows => { this.assignments = rows || []; this.loading = false; },
      error: err => { this.loading = false; this.error = err?.error?.message || 'Could not load assessments.'; }
    });
  }

  openCreate(): void {
    this.editingId = null;
    this.form = this.emptyForm();
    this.form.courseId = this.filterCourseId;
    this.error = '';
    this.modalOpen = true;
    setTimeout(() => this.setEditorContent(''));
  }

  openEdit(a: any): void {
    this.editingId = a.id;
    this.form = {
      courseId: a.courseId, title: a.title, assignmentType: a.assignmentType || 'ASSIGNMENT',
      description: a.description || '', maxScore: a.maxScore ?? 100,
      dueDate: a.dueDate ? String(a.dueDate).substring(0, 16) : '', published: !!a.published, attachmentUrl: a.attachmentUrl || null
    };
    this.error = '';
    this.modalOpen = true;
    setTimeout(() => this.setEditorContent(this.form.description));
  }

  private setEditorContent(html: string): void {
    if (this.descEditor) this.descEditor.nativeElement.innerHTML = html || '';
  }

  format(command: string, value?: string): void {
    this.descEditor?.nativeElement.focus();
    document.execCommand(command, false, value);
    if (this.descEditor) this.form.description = this.descEditor.nativeElement.innerHTML;
  }

  onDescriptionInput(event: Event): void {
    this.form.description = (event.target as HTMLElement).innerHTML;
  }

  uploadFile(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.uploading = true;
    this.api.uploadLecturer(file).subscribe({
      next: res => { this.form.attachmentUrl = res?.url || null; this.uploading = false; },
      error: err => { this.uploading = false; this.error = err?.error?.message || 'Upload failed.'; }
    });
  }

  save(): void {
    if (!this.form.courseId || !this.form.title) { this.error = 'Course and title are required.'; return; }
    this.saving = true;
    this.error = '';
    const req = this.editingId ? this.api.updateAssignment(this.editingId, this.form) : this.api.createAssignment(this.form);
    req.subscribe({
      next: () => { this.saving = false; this.modalOpen = false; this.loadAssignments(); },
      error: err => { this.saving = false; this.error = err?.error?.message || 'Could not save assessment.'; }
    });
  }

  togglePublish(a: any): void {
    this.api.publishAssignment(a.id, !a.published).subscribe({ next: () => this.loadAssignments() });
  }

  remove(a: any): void {
    if (!confirm(`Delete "${a.title}"?`)) return;
    this.api.deleteAssignment(a.id).subscribe({ next: () => this.loadAssignments() });
  }

  openSubmissions(a: any): void {
    this.selectedAssignment = a;
    this.loadingSubmissions = true;
    this.submissions = [];
    this.drafts = {};
    this.api.submissions(a.id).subscribe({
      next: rows => {
        this.submissions = rows || [];
        rows.forEach((s: any) => {
          this.drafts[s.id] = { score: s.score ?? null, feedback: s.feedback || '' };
        });
        this.loadingSubmissions = false;
      },
      error: err => { this.loadingSubmissions = false; this.error = err?.error?.message || 'Could not load submissions.'; }
    });
  }

  closedSubmissions(): void {
    this.selectedAssignment = null;
    this.submissions = [];
  }

  grade(s: any): void {
    const draft = this.drafts[s.id];
    this.api.gradeSubmission(s.id, { score: draft?.score ?? null, feedback: draft?.feedback }).subscribe({
      next: () => { if (this.selectedAssignment) this.openSubmissions(this.selectedAssignment); this.loadAssignments(); }
    });
  }
}


