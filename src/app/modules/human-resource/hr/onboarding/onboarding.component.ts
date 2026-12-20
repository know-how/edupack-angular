import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-onboarding',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper onboarding-page">
      <app-breadcrumb [title]="'Employee Onboarding'" [breadcrumb]="['Human Resource', 'Onboarding']"></app-breadcrumb>

      @if (selectedCase) {
        <section class="detail-view">
          <header class="detail-head">
            <button type="button" class="back-btn" (click)="backToList()">
              <span class="material-icons">arrow_back</span> Back to Onboarding Cases
            </button>
            <span class="status-chip" [ngClass]="statusClass(selectedCase.status)">{{ selectedCase.status }}</span>
          </header>

          <div class="hero">
            <div class="avatar">{{ initials(selectedCase.employeeName) }}</div>
            <div class="hero-info">
              <span class="eyebrow">New hire onboarding</span>
              <h2>{{ selectedCase.employeeName || 'Employee' }}</h2>
              <p>{{ selectedCase.positionTitle || 'Employee' }}<span *ngIf="selectedCase.departmentName"> · {{ selectedCase.departmentName }}</span></p>
              <div class="chips">
                <span class="chip cyan" *ngIf="selectedCase.employeeNumber">{{ selectedCase.employeeNumber }}</span>
                <span class="chip" *ngIf="selectedCase.vacancyTitle">{{ selectedCase.vacancyTitle }}</span>
                <span class="chip" [class.internal]="selectedCase.vacancySource === 'Internal'">{{ selectedCase.vacancySource || 'Vacancy' }}</span>
                <span class="chip violet" *ngIf="selectedCase.joiningDate">Joined {{ selectedCase.joiningDate | date: 'dd MMM yyyy' }}</span>
              </div>
            </div>
            <div class="progress-ring">
              <strong>{{ selectedCase.progress || 0 }}%</strong>
              <small>{{ selectedCase.tasksCompleted }}/{{ selectedCase.tasksTotal }} tasks</small>
            </div>
          </div>

          <div class="progress-track"><div class="progress-fill" [style.width]="(selectedCase.progress || 0) + '%'"></div></div>

          <div class="grid two">
            <article class="card">
              <header><span class="material-icons">badge</span><div><h3>New hire details</h3><p>Employee and vacancy linkage.</p></div></header>
              <dl class="info-list">
                <div><dt>Email</dt><dd>{{ selectedCase.email || '—' }}</dd></div>
                <div><dt>Start date</dt><dd>{{ selectedCase.startDate ? (selectedCase.startDate | date: 'dd MMM yyyy') : '—' }}</dd></div>
                <div><dt>Completed date</dt><dd>{{ selectedCase.completedDate ? (selectedCase.completedDate | date: 'dd MMM yyyy') : '—' }}</dd></div>
                <div><dt>Vacancy source</dt><dd>{{ selectedCase.vacancySource || '—' }}</dd></div>
                <div><dt>Notes</dt><dd>{{ selectedCase.notes || '—' }}</dd></div>
              </dl>
            </article>
            <article class="card">
              <header><span class="material-icons">fact_check</span><div><h3>Onboarding checklist</h3><p>Toggle tasks as they are completed.</p></div></header>
              @if (!selectedCase.tasks?.length) {
                <p class="muted">No onboarding tasks configured.</p>
              } @else {
                <div class="task-list">
                  <div class="task-row" *ngFor="let task of selectedCase.tasks" [class.done]="task.status === 'COMPLETED'">
                    <div class="task-status-icon">
                      <span class="material-icons">{{ task.status === 'COMPLETED' ? 'check_circle' : (task.status === 'IN_PROGRESS' ? 'timelapse' : 'radio_button_unchecked') }}</span>
                    </div>
                    <div class="task-main">
                      <div class="task-title-row">
                        <strong>{{ task.title }}</strong>
                        <span class="chip">{{ task.category || 'General' }}</span>
                        <span class="status-chip small" [ngClass]="statusClass(task.status)">{{ task.status }}</span>
                      </div>
                      <p>{{ task.description || '' }}</p>
                      <small>Due {{ task.dueDate ? (task.dueDate | date: 'dd MMM yyyy') : '—' }} · Assigned to {{ task.assignedTo || 'HR' }}<span *ngIf="task.completedDate"> · Completed {{ task.completedDate | date: 'dd MMM yyyy' }}</span></small>
                    </div>
                    <div class="task-actions">
                      <button *ngIf="task.status === 'PENDING'" type="button" class="mini-btn" (click)="setTaskStatus(task, 'IN_PROGRESS')">Start</button>
                      <button *ngIf="task.status !== 'COMPLETED'" type="button" class="mini-btn primary" (click)="setTaskStatus(task, 'COMPLETED')">Complete</button>
                      <button *ngIf="task.status === 'COMPLETED'" type="button" class="mini-btn" (click)="setTaskStatus(task, 'PENDING')">Reopen</button>
                    </div>
                  </div>
                </div>
              }
            </article>
          </div>
        </section>
      } @else {
        <header class="page-head">
          <div class="title-block">
            <span class="title-icon"><span class="material-icons">rocket_launch</span></span>
            <div>
              <h2>Employee Onboarding</h2>
              <p>Track new hires from accepted vacancy through completed onboarding checklists.</p>
            </div>
          </div>
          <button type="button" class="primary-btn" (click)="load()">
            <span class="material-icons">refresh</span> Refresh
          </button>
        </header>

        <section class="stats-row">
          <div class="stat-card"><span>Total cases</span><strong>{{ summary.totalCases || 0 }}</strong><small>{{ summary.completedCases || 0 }} completed</small></div>
          <div class="stat-card"><span>In progress</span><strong>{{ summary.inProgressCases || 0 }}</strong><small>active onboarding</small></div>
          <div class="stat-card"><span>Checklist tasks</span><strong>{{ summary.completedTasks || 0 }}/{{ summary.totalTasks || 0 }}</strong><small>{{ summary.overallProgress || 0 }}% overall</small></div>
          <div class="stat-card"><span>Not started</span><strong>{{ summary.notStartedCases || 0 }}</strong><small>awaiting kick-off</small></div>
        </section>

        <section class="toolbar">
          <input class="search-input" placeholder="Search employee, number, vacancy..." [(ngModel)]="search" (ngModelChange)="applyFilter()" />
          <select class="filter-select" [(ngModel)]="filterStatus" (ngModelChange)="applyFilter()">
            <option value="ALL">All statuses</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
            <option value="NOT_STARTED">Not Started</option>
          </select>
        </section>

        @if (loading) {
          <div class="state-card"><span class="spinner"></span> Loading onboarding cases...</div>
        } @else if (error) {
          <div class="state-card error"><span>{{ error }}</span><button type="button" class="mini-btn" (click)="load()">Retry</button></div>
        } @else if (!filteredCases.length) {
          <div class="state-card">No onboarding cases match the current filters.</div>
        } @else {
          <section class="case-grid">
            <article class="case-card" *ngFor="let c of filteredCases" (click)="openCase(c)">
              <div class="case-top">
                <div class="avatar small">{{ initials(c.employeeName) }}</div>
                <div class="case-title">
                  <h3>{{ c.employeeName || 'Employee' }}</h3>
                  <p>{{ c.positionTitle || '—' }} · {{ c.departmentName || '—' }}</p>
                </div>
                <span class="status-chip" [ngClass]="statusClass(c.status)">{{ c.status }}</span>
              </div>
              <div class="case-meta">
                <span><span class="material-icons">badge</span>{{ c.employeeNumber || '—' }}</span>
                <span><span class="material-icons">event</span>{{ c.joiningDate ? (c.joiningDate | date: 'dd MMM yyyy') : '—' }}</span>
                <span *ngIf="c.vacancyTitle"><span class="material-icons">work</span>{{ c.vacancyTitle }}</span>
                <span class="chip" [class.internal]="c.vacancySource === 'Internal'">{{ c.vacancySource || 'Vacancy' }}</span>
              </div>
              <div class="case-progress">
                <div class="progress-label"><span>Onboarding progress</span><strong>{{ c.progress || 0 }}%</strong></div>
                <div class="progress-track"><div class="progress-fill" [style.width]="(c.progress || 0) + '%'"></div></div>
                <small>{{ c.tasksCompleted }}/{{ c.tasksTotal }} checklist tasks completed</small>
              </div>
              <button type="button" class="view-btn" (click)="openCase(c); $event.stopPropagation()">View Checklist <span class="material-icons">chevron_right</span></button>
            </article>
          </section>
        }
      }
    </main>
  `,
  styles: [`
    .onboarding-page { display: flex; flex-direction: column; gap: 14px; color: var(--text-primary, #e6edf7); }
    .page-head, .detail-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .title-block { display: flex; align-items: center; gap: 11px; }
    .title-icon { width: 40px; height: 40px; border-radius: 11px; display: grid; place-items: center; background: linear-gradient(135deg, rgba(34,211,238,.2), rgba(99,102,241,.2)); border: 1px solid rgba(56,189,248,.35); }
    .title-icon .material-icons { font-size: 21px; color: #67e8f9; }
    .page-head h2 { margin: 0; font-size: 17px; font-weight: 750; color: #f8fafc; }
    .page-head p { margin: 2px 0 0; font-size: 11.5px; color: #94a3b8; }
    .primary-btn, .back-btn, .view-btn, .mini-btn { display: inline-flex; align-items: center; gap: 5px; border-radius: 8px; font-weight: 650; cursor: pointer; font-size: 11px; }
    .primary-btn { height: 34px; padding: 0 13px; border: none; background: linear-gradient(135deg, #0891b2, #2563eb); color: #fff; }
    .primary-btn .material-icons { font-size: 16px; }
    .back-btn { height: 32px; padding: 0 11px; border: 1px solid rgba(148,163,184,.28); background: rgba(148,163,184,.08); color: #dbeafe; }
    .back-btn .material-icons { font-size: 16px; }
    .stats-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; }
    .stat-card { display: flex; flex-direction: column; gap: 2px; padding: 12px 14px; border-radius: 12px; border: 1px solid rgba(148,163,184,.16); background: rgba(15,23,42,.55); }
    .stat-card span { font-size: 9.5px; text-transform: uppercase; letter-spacing: .07em; color: #94a3b8; font-weight: 650; }
    .stat-card strong { font-size: 22px; font-weight: 780; color: #f8fafc; }
    .stat-card small { font-size: 10px; color: #67e8f9; }
    .toolbar { display: flex; gap: 8px; flex-wrap: wrap; }
    .search-input, .filter-select { height: 34px; padding: 0 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,.26); background: rgba(15,23,42,.6); color: #e2e8f0; font-size: 12px; outline: none; }
    .search-input { flex: 1; min-width: 200px; max-width: 380px; }
    .state-card { display: flex; align-items: center; gap: 9px; padding: 18px; border-radius: 12px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.5); font-size: 12px; color: #cbd5e1; }
    .state-card.error { justify-content: space-between; color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #22d3ee; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .case-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr)); gap: 12px; }
    .case-card { display: flex; flex-direction: column; gap: 11px; padding: 14px; border-radius: 13px; border: 1px solid rgba(148,163,184,.18); background: linear-gradient(160deg, rgba(30,41,82,.55), rgba(15,23,42,.72)); cursor: pointer; transition: border-color .16s, transform .16s; }
    .case-card:hover { border-color: rgba(56,189,248,.48); transform: translateY(-1px); }
    .case-top { display: flex; align-items: flex-start; gap: 9px; }
    .avatar { width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center; font-weight: 800; font-size: 18px; color: #fff; background: linear-gradient(135deg,#0891b2,#6366f1); flex: none; }
    .avatar.small { width: 38px; height: 38px; font-size: 13px; }
    .case-title { flex: 1; min-width: 0; }
    .case-title h3 { margin: 0; font-size: 13px; color: #f8fafc; font-weight: 750; }
    .case-title p { margin: 2px 0 0; font-size: 10.5px; color: #94a3b8; }
    .hero { display: flex; align-items: center; gap: 14px; padding: 15px; border-radius: 14px; border: 1px solid rgba(148,163,184,.22); background: linear-gradient(135deg, rgba(34,211,238,.12), rgba(99,102,241,.12) 55%, rgba(15,23,42,.65)); flex-wrap: wrap; }
    .hero-info { flex: 1; min-width: 200px; }
    .eyebrow { font-size: 9px; text-transform: uppercase; letter-spacing: .08em; color: #67e8f9; font-weight: 750; }
    .hero h2 { margin: 2px 0; font-size: 19px; color: #f8fafc; }
    .hero p { margin: 0 0 7px; font-size: 11.5px; color: #94a3b8; }
    .progress-ring { width: 86px; height: 86px; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 4px solid rgba(56,189,248,.3); border-top-color: #22d3ee; background: rgba(15,23,42,.45); flex: none; }
    .progress-ring strong { font-size: 18px; color: #f8fafc; }
    .progress-ring small { font-size: 8.5px; color: #94a3b8; }
    .chips, .case-meta { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; }
    .chip, .status-chip { padding: 2px 8px; border-radius: 999px; font-size: 9px; font-weight: 700; letter-spacing: .03em; background: rgba(148,163,184,.16); border: 1px solid rgba(148,163,184,.3); color: #cbd5e1; white-space: nowrap; }
    .chip.cyan { background: rgba(34,211,238,.14); border-color: rgba(34,211,238,.38); color: #67e8f9; }
    .chip.violet { background: rgba(139,92,246,.16); border-color: rgba(139,92,246,.4); color: #c4b5fd; }
    .chip.internal { background: rgba(245,158,11,.16); border-color: rgba(245,158,11,.4); color: #fcd34d; }
    .status-chip { text-transform: uppercase; }
    .status-chip.small { padding: 1px 6px; font-size: 8px; }
    .status-chip.completed, .status-chip.on { background: rgba(34,197,94,.16); border-color: rgba(34,197,94,.4); color: #86efac; }
    .status-chip.in-progress { background: rgba(34,211,238,.14); border-color: rgba(34,211,238,.38); color: #67e8f9; }
    .status-chip.not-started, .status-chip.pending { background: rgba(148,163,184,.14); color: #cbd5e1; }
    .case-meta { font-size: 10px; color: #94a3b8; gap: 9px; }
    .case-meta span { display: inline-flex; align-items: center; gap: 3px; }
    .case-meta .material-icons { font-size: 13px; color: #67e8f9; }
    .case-progress { display: flex; flex-direction: column; gap: 4px; }
    .progress-label { display: flex; justify-content: space-between; font-size: 10px; color: #94a3b8; }
    .progress-label strong { color: #e2e8f0; }
    .progress-track { height: 7px; border-radius: 999px; background: rgba(148,163,184,.16); overflow: hidden; width: 100%; }
    .progress-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg,#06b6d4,#6366f1); transition: width .25s ease; }
    .case-progress small { font-size: 9.5px; color: #94a3b8; }
    .view-btn { justify-content: space-between; width: 100%; height: 30px; padding: 0 9px; border: 1px solid rgba(56,189,248,.32); background: rgba(56,189,248,.1); color: #7dd3fc; margin-top: auto; }
    .view-btn .material-icons { font-size: 15px; }
    .grid.two { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 12px; }
    .card { padding: 15px; border-radius: 13px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.55); display: flex; flex-direction: column; gap: 11px; }
    .card header { display: flex; gap: 9px; align-items: flex-start; }
    .card header > .material-icons { font-size: 19px; color: #67e8f9; }
    .card h3 { margin: 0; font-size: 13px; color: #f1f5f9; }
    .card header p { margin: 2px 0 0; font-size: 10.5px; color: #94a3b8; }
    .info-list { margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 9px 14px; }
    .info-list > div { display: flex; flex-direction: column; gap: 2px; padding-bottom: 6px; border-bottom: 1px solid rgba(148,163,184,.1); }
    .info-list dt { font-size: 9px; text-transform: uppercase; letter-spacing: .06em; color: #94a3b8; font-weight: 650; }
    .info-list dd { margin: 0; font-size: 11.5px; color: #e2e8f0; font-weight: 600; word-break: break-word; }
    .task-list { display: flex; flex-direction: column; gap: 7px; }
    .task-row { display: flex; gap: 9px; align-items: flex-start; padding: 9px; border-radius: 9px; border: 1px solid rgba(148,163,184,.14); background: rgba(148,163,184,.04); }
    .task-row.done { opacity: .75; }
    .task-status-icon .material-icons { font-size: 19px; color: #67e8f9; }
    .task-row.done .task-status-icon .material-icons { color: #4ade80; }
    .task-main { flex: 1; min-width: 0; }
    .task-title-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .task-title-row strong { font-size: 11.5px; color: #f1f5f9; }
    .task-main p { margin: 3px 0; font-size: 10px; color: #94a3b8; }
    .task-main small { font-size: 9.5px; color: #64748b; }
    .task-actions { display: flex; flex-direction: column; gap: 4px; }
    .mini-btn { height: 26px; padding: 0 8px; border: 1px solid rgba(148,163,184,.3); background: rgba(148,163,184,.08); color: #cbd5e1; white-space: nowrap; }
    .mini-btn.primary { border-color: rgba(56,189,248,.4); background: rgba(56,189,248,.16); color: #7dd3fc; }
    .muted { margin: 0; font-size: 11px; color: #94a3b8; }
  `]
})
export class OnboardingComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/hr/onboarding`;

  cases: any[] = [];
  filteredCases: any[] = [];
  summary: any = {};
  selectedCase: any = null;
  loading = false;
  error = '';
  search = '';
  filterStatus = 'ALL';

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.http.get<any>(`${this.base}/cases`).subscribe({
      next: res => {
        this.cases = res?.cases || [];
        this.summary = res?.summary || {};
        this.loading = false;
        this.applyFilter();
      },
      error: err => {
        this.loading = false;
        this.error = err?.error?.message || 'Could not load onboarding cases.';
      }
    });
  }

  applyFilter(): void {
    const q = this.search.trim().toLowerCase();
    this.filteredCases = this.cases.filter(c => {
      if (this.filterStatus !== 'ALL' && c.status !== this.filterStatus) return false;
      if (!q) return true;
      const haystack = `${c.employeeName || ''} ${c.employeeNumber || ''} ${c.positionTitle || ''} ${c.departmentName || ''} ${c.vacancyTitle || ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }

  openCase(c: any): void {
    this.http.get<any>(`${this.base}/cases/${c.id}`).subscribe({
      next: detail => { this.selectedCase = detail; },
      error: err => { this.error = err?.error?.message || 'Could not load onboarding case.'; }
    });
  }

  backToList(): void {
    this.selectedCase = null;
    this.load();
  }

  setTaskStatus(task: any, status: string): void {
    this.http.patch<any>(`${this.base}/tasks/${task.id}/status`, { status }).subscribe({
      next: updated => {
        this.selectedCase = updated;
        this.load();
      },
      error: err => { this.error = err?.error?.message || 'Could not update task.'; }
    });
  }

  statusClass(status?: string): string {
    return (status || '').toLowerCase().replace(/_/g, '-');
  }

  initials(name?: string): string {
    return (name || 'E').split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase() || 'E';
  }
}
