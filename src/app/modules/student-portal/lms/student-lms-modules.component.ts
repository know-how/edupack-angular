import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { LmsApiService } from '../../workspace-shared/lms-api.service';

@Component({
  selector: 'app-student-lms-modules',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper lms-page">
      <app-breadcrumb [title]="'My Modules'" [breadcrumb]="['Student Portal', 'Modules']"></app-breadcrumb>
      <header class="page-head">
        <div><h2>My Programme Modules</h2><p>{{ data?.studentName || 'Student' }} · {{ data?.studentNumber || '' }} · {{ data?.programme || 'Programme' }}</p></div>
        <button type="button" class="btn ghost" (click)="load()"><span class="material-icons">refresh</span> Refresh</button>
      </header>
      @if (loading) { <div class="state"><span class="spinner"></span> Loading your modules...</div> }
      @else if (error) { <div class="state">{{ error }}</div> }
      @else if (!modules.length) { <div class="state empty"><span class="material-icons">menu_book</span> No programme modules found.</div> }
      @else {
        <div class="cards">
          @for (m of modules; track m.id) {
            <article class="card" [class.enrolled]="m.enrolled">
              <div class="card-head">
                <span class="type-chip">{{ m.code }}</span>
                <span class="chip" [class.on]="m.enrolled">{{ m.enrolled ? 'ENROLLED' : 'PROGRAMME MODULE' }}</span>
              </div>
              <h3>{{ m.title }}</h3>
              <small class="course-code">{{ m.programme || 'Programme' }} · Lecturer: {{ m.lecturer || 'TBA' }}</small>
              <p>{{ m.description || 'No module description.' }}</p>
              @if (m.enrolled) { <div class="meta"><span><span class="material-icons">grade</span>Grade: {{ m.grade || 'In progress' }}</span><span><span class="material-icons">credit_score</span>{{ m.credits || 0 }} credits</span></div> }
              <div class="section-title">Learning materials ({{ m.contents?.length || 0 }})</div>
              @if (!m.contents?.length) { <small class="muted">No materials uploaded yet.</small> }
              @else {
                <div class="list">
                  @for (c of m.contents; track c.id) {
                    <div class="row">
                      <span class="material-icons">{{ c.contentType === 'VIDEO' ? 'play_circle' : (c.contentType === 'LINK' ? 'link' : 'description') }}</span>
                      <div><strong>{{ c.title }}</strong><small>{{ c.description || c.contentType }}</small></div>
                      @if (c.fileUrl) { <a [href]="c.fileUrl" target="_blank" rel="noopener">Open</a> }
                      @else if (c.externalUrl) { <a [href]="c.externalUrl" target="_blank" rel="noopener">Open</a> }
                    </div>
                  }
                </div>
              }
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
    .btn { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 12px; border-radius: 8px; border: 1px solid rgba(148,163,184,.28); background: rgba(148,163,184,.08); color: #cbd5e1; font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .btn .material-icons { font-size: 16px; }
    .state { display: flex; align-items: center; gap: 9px; padding: 18px; border-radius: 12px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.55); font-size: 12px; color: #cbd5e1; }
    .state.empty { flex-direction: column; }
    .state.empty .material-icons { font-size: 30px; color: #67e8f9; }
    .spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #22d3ee; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 11px; }
    .card { display: flex; flex-direction: column; gap: 7px; padding: 13px; border-radius: 12px; border: 1px solid rgba(148,163,184,.18); background: linear-gradient(160deg, rgba(30,41,82,.55), rgba(15,23,42,.72)); }
    .card.enrolled { border-color: rgba(34,197,94,.25); }
    .card-head { display: flex; justify-content: space-between; gap: 6px; }
    .type-chip, .chip { padding: 2px 8px; border-radius: 999px; font-size: 8.5px; font-weight: 750; background: rgba(148,163,184,.13); border: 1px solid rgba(148,163,184,.26); color: #cbd5e1; }
    .type-chip { color: #67e8f9; border-color: rgba(34,211,238,.35); background: rgba(34,211,238,.12); }
    .chip.on { color: #86efac; border-color: rgba(34,197,94,.36); background: rgba(34,197,94,.14); }
    .card h3 { margin: 0; font-size: 12.5px; color: #f8fafc; }
    .course-code { font-size: 9.5px; color: #67e8f9; }
    .card p { margin: 0; font-size: 10.5px; color: #94a3b8; }
    .meta { display: flex; gap: 9px; flex-wrap: wrap; font-size: 9.5px; color: #94a3b8; }
    .meta span { display: inline-flex; align-items: center; gap: 3px; }
    .meta .material-icons { font-size: 13px; color: #67e8f9; }
    .section-title { font-size: 9px; text-transform: uppercase; letter-spacing: .06em; color: #94a3b8; font-weight: 650; padding-top: 7px; border-top: 1px solid rgba(148,163,184,.12); }
    .muted { font-size: 9.5px; color: #64748b; }
    .list { display: flex; flex-direction: column; gap: 5px; }
    .row { display: flex; gap: 7px; align-items: center; padding: 6px 7px; border-radius: 7px; background: rgba(148,163,184,.05); font-size: 10px; color: #cbd5e1; }
    .row > .material-icons { font-size: 16px; color: #93c5fd; }
    .row div { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    .row strong { font-size: 10px; color: #f1f5f9; }
    .row small { font-size: 8.5px; color: #94a3b8; }
    .row a { color: #93c5fd; font-size: 9.5px; font-weight: 650; text-decoration: none; }
  `]
})
export class StudentLmsModulesComponent implements OnInit {
  private readonly api = inject(LmsApiService);
  loading = true;
  error = '';
  data: any = null;
  modules: any[] = [];

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.error = '';
    this.api.studentModules().subscribe({
      next: res => { this.data = res; this.modules = res?.modules || []; this.loading = false; },
      error: err => { this.loading = false; this.error = err?.error?.message || 'Could not load your modules.'; }
    });
  }
}
