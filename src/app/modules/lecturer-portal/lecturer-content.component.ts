import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortalToBodyDirective } from '../../utilities/directives/portal-to-body.directive';
import { FormsModule } from '@angular/forms';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { LmsApiService } from '../workspace-shared/lms-api.service';

@Component({
  selector: 'app-lecturer-content',
  standalone: true,
  imports: [CommonModule, PortalToBodyDirective, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper lms-page">
      <app-breadcrumb [title]="'Course Content'" [breadcrumb]="['Lecturer Portal', 'Course Content']"></app-breadcrumb>
      <header class="page-head">
        <div><h2>Course Content Library</h2><p>Upload documents, videos, images, slides and links for your assigned modules.</p></div>
        <button type="button" class="btn primary" (click)="openCreate()"><span class="material-icons">upload</span> Add Content</button>
      </header>

      <section class="toolbar">
        <select class="select-input" [(ngModel)]="filterCourseId" (ngModelChange)="loadContents()">
          <option [ngValue]="null">All courses</option>
          @for (c of courses; track c.id) { <option [ngValue]="c.id">{{ c.code }} - {{ c.title }}</option> }
        </select>
        <button type="button" class="btn ghost" (click)="loadContents()"><span class="material-icons">refresh</span> Refresh</button>
      </section>

      @if (loading) { <div class="state"><span class="spinner"></span> Loading content...</div> }
      @else if (!contents.length) { <div class="state empty"><span class="material-icons">folder_open</span> No course content yet. Upload your first learning material.</div> }
      @else {
        <div class="cards">
          @for (item of contents; track item.id) {
            <article class="card">
              <div class="card-head">
                <span class="type-chip">{{ item.contentType }}</span>
                <span class="chip" [class.on]="item.published">{{ item.published ? 'PUBLISHED' : 'DRAFT' }}</span>
              </div>
              <h3>{{ item.title }}</h3>
              <small class="course-code">{{ item.courseCode || 'Course' }} Â· {{ item.publishedDate | date: 'dd MMM yyyy' }}</small>
              <p>{{ item.description || 'No description provided.' }}</p>
              <div class="links">
                @if (item.fileUrl) { <a [href]="item.fileUrl" target="_blank" rel="noopener"><span class="material-icons">attach_file</span> Open file</a> }
                @if (item.externalUrl) { <a [href]="item.externalUrl" target="_blank" rel="noopener"><span class="material-icons">link</span> Open link</a> }
              </div>
              <div class="actions">
                <button type="button" class="mini" (click)="openEdit(item)">Edit</button>
                <button type="button" class="mini danger" (click)="remove(item)">Delete</button>
              </div>
            </article>
          }
        </div>
      }

      @if (modalOpen) {
        <div class="backdrop" appPortalToBody (click)="modalOpen = false">
          <div class="modal" (click)="$event.stopPropagation()">
            <header><h3>{{ editingId ? 'Edit Content' : 'Add Course Content' }}</h3><button type="button" class="icon-btn" (click)="modalOpen = false"><span class="material-icons">close</span></button></header>
            <form (ngSubmit)="save()" class="form">
              <label><span>Course *</span><select [(ngModel)]="form.courseId" name="courseId"><option [ngValue]="null">Select course</option>@for (c of courses; track c.id) { <option [ngValue]="c.id">{{ c.code }} - {{ c.title }}</option> }</select></label>
              <label><span>Title *</span><input [(ngModel)]="form.title" name="title" placeholder="Content title" /></label>
              <label><span>Content Type</span><select [(ngModel)]="form.contentType" name="contentType"><option value="DOCUMENT">Document</option><option value="VIDEO">Video</option><option value="IMAGE">Image</option><option value="SLIDES">Slides</option><option value="AUDIO">Audio</option><option value="LINK">Link</option></select></label>
              <label><span>Description</span><textarea rows="3" [(ngModel)]="form.description" name="description" placeholder="Description"></textarea></label>
              <label><span>Upload File (doc, video, image)</span><input type="file" (change)="uploadFile($event)" /><small *ngIf="uploading">Uploading...</small><small *ngIf="form.fileUrl" class="ok">Attached: {{ form.fileUrl }}</small></label>
              <label><span>External Link (optional)</span><input [(ngModel)]="form.externalUrl" name="externalUrl" placeholder="https://..." /></label>
              <label class="check"><input type="checkbox" [(ngModel)]="form.published" name="published" /> Publish immediately</label>
              @if (error) { <div class="error">{{ error }}</div> }
              <footer><button type="button" class="btn ghost" (click)="modalOpen = false">Cancel</button><button type="submit" class="btn primary" [disabled]="saving || uploading || !form.courseId || !form.title">{{ saving ? 'Saving...' : 'Save Content' }}</button></footer>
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
    .btn,.mini { display: inline-flex; align-items: center; gap: 5px; border-radius: 8px; font-weight: 650; cursor: pointer; }
    .btn { height: 34px; padding: 0 12px; font-size: 11.5px; border: 1px solid transparent; }
    .btn .material-icons { font-size: 16px; }
    .btn.primary { background: linear-gradient(135deg,#0891b2,#2563eb); color: #fff; }
    .btn.primary:disabled { opacity: .5; }
    .btn.ghost { background: rgba(148,163,184,.08); border-color: rgba(148,163,184,.28); color: #cbd5e1; }
    .mini { height: 26px; padding: 0 8px; font-size: 10px; border: 1px solid rgba(148,163,184,.28); background: rgba(148,163,184,.07); color: #cbd5e1; }
    .mini.danger { color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .toolbar { display: flex; gap: 8px; flex-wrap: wrap; }
    .select-input, .form input, .form select, .form textarea { height: 34px; padding: 0 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,.26); background: rgba(15,23,42,.6); color: #e2e8f0; font-size: 11.5px; font-family: inherit; outline: none; }
    .state { display: flex; align-items: center; gap: 9px; padding: 18px; border-radius: 12px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.55); font-size: 12px; color: #cbd5e1; }
    .state.empty { flex-direction: column; text-align: center; }
    .state.empty .material-icons { font-size: 32px; color: #67e8f9; }
    .spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #22d3ee; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 11px; }
    .card { display: flex; flex-direction: column; gap: 7px; padding: 13px; border-radius: 12px; border: 1px solid rgba(148,163,184,.18); background: linear-gradient(160deg, rgba(30,41,82,.55), rgba(15,23,42,.72)); }
    .card-head { display: flex; justify-content: space-between; gap: 6px; }
    .type-chip, .chip { padding: 2px 8px; border-radius: 999px; font-size: 8.5px; font-weight: 750; letter-spacing: .04em; background: rgba(148,163,184,.13); border: 1px solid rgba(148,163,184,.26); color: #cbd5e1; }
    .type-chip { color: #67e8f9; border-color: rgba(34,211,238,.35); background: rgba(34,211,238,.12); }
    .chip.on { color: #86efac; border-color: rgba(34,197,94,.36); background: rgba(34,197,94,.14); }
    .card h3 { margin: 0; font-size: 12.5px; color: #f8fafc; }
    .course-code { font-size: 9.5px; color: #67e8f9; }
    .card p { margin: 0; font-size: 10.5px; color: #94a3b8; line-height: 1.4; }
    .links { display: flex; gap: 9px; flex-wrap: wrap; }
    .links a { display: inline-flex; align-items: center; gap: 3px; color: #93c5fd; font-size: 10px; text-decoration: none; font-weight: 650; }
    .links .material-icons { font-size: 14px; }
    .actions { display: flex; gap: 5px; margin-top: auto; padding-top: 7px; border-top: 1px solid rgba(148,163,184,.12); }
    .backdrop { position: fixed; inset: 0; z-index: 20000; background: rgba(2,6,23,.68); display: grid; place-items: center; padding: 18px; }
    .modal { width: min(560px, 96vw); max-height: 90vh; overflow: auto; padding: 16px; border-radius: 14px; border: 1px solid rgba(148,163,184,.24); background: #0f172a; display: flex; flex-direction: column; gap: 11px; }
    .modal header { display: flex; justify-content: space-between; align-items: center; }
    .modal h3 { margin: 0; font-size: 15px; color: #f8fafc; }
    .icon-btn { width: 28px; height: 28px; border-radius: 7px; border: 1px solid rgba(148,163,184,.25); background: transparent; color: #94a3b8; cursor: pointer; display: grid; place-items: center; }
    .form { display: flex; flex-direction: column; gap: 9px; }
    .form label { display: flex; flex-direction: column; gap: 3px; font-size: 9px; text-transform: uppercase; letter-spacing: .05em; color: #94a3b8; font-weight: 650; }
    .form label.check { flex-direction: row; align-items: center; gap: 6px; text-transform: none; font-size: 10.5px; color: #cbd5e1; }
    .form textarea { padding: 8px 10px; resize: vertical; height: auto; }
    .form footer { display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px; }
    .error { color: #fca5a5; font-size: 10.5px; }
    .ok { color: #86efac; font-size: 9.5px; text-transform: none; letter-spacing: 0; }
  `]
})
export class LecturerContentComponent implements OnInit {
  private readonly api = inject(LmsApiService);
  courses: any[] = [];
  contents: any[] = [];
  loading = true;
  filterCourseId: number | null = null;
  modalOpen = false;
  editingId: number | null = null;
  saving = false;
  uploading = false;
  error = '';
  form: any = this.emptyForm();

  ngOnInit(): void {
    this.api.lecturerCourses().subscribe({
      next: res => { this.courses = res?.courses || []; },
      error: () => {}
    });
    this.loadContents();
  }

  emptyForm(): any {
    return { courseId: null, title: '', contentType: 'DOCUMENT', description: '', fileUrl: '', externalUrl: '', published: true };
  }

  loadContents(): void {
    this.loading = true;
    this.api.lecturerContents(this.filterCourseId).subscribe({
      next: rows => { this.contents = rows || []; this.loading = false; },
      error: err => { this.loading = false; this.error = err?.error?.message || 'Could not load content.'; }
    });
  }

  openCreate(): void {
    this.editingId = null;
    this.form = this.emptyForm();
    this.form.courseId = this.filterCourseId;
    this.error = '';
    this.modalOpen = true;
  }

  openEdit(item: any): void {
    this.editingId = item.id;
    this.form = {
      courseId: item.courseId, title: item.title, contentType: item.contentType || 'DOCUMENT',
      description: item.description || '', fileUrl: item.fileUrl || '', externalUrl: item.externalUrl || '', published: item.published !== false
    };
    this.error = '';
    this.modalOpen = true;
  }

  uploadFile(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.uploading = true;
    this.api.uploadLecturer(file).subscribe({
      next: res => { this.form.fileUrl = res?.url || ''; this.uploading = false; },
      error: err => { this.uploading = false; this.error = err?.error?.message || 'Upload failed.'; }
    });
  }

  save(): void {
    if (!this.form.courseId || !this.form.title) { this.error = 'Course and title are required.'; return; }
    this.saving = true;
    this.error = '';
    const req = this.editingId ? this.api.updateContent(this.editingId, this.form) : this.api.createContent(this.form);
    req.subscribe({
      next: () => { this.saving = false; this.modalOpen = false; this.loadContents(); },
      error: err => { this.saving = false; this.error = err?.error?.message || 'Could not save content.'; }
    });
  }

  remove(item: any): void {
    if (!confirm(`Delete "${item.title}"?`)) return;
    this.api.deleteContent(item.id).subscribe({ next: () => this.loadContents() });
  }
}


