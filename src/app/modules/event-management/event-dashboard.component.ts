import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortalToBodyDirective } from '../../utilities/directives/portal-to-body.directive';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { EventItem, EventManagementService, EventSummary } from './event-management.service';
import { ModuleNavigationService } from '../../core/services/module-navigation.service';

@Component({
  selector: 'app-event-dashboard',
  standalone: true,
  imports: [CommonModule, PortalToBodyDirective, BreadcrumbComponent],
  template: `
    <main class="pageWrapper ev-page">
      <app-breadcrumb [title]="'Event Management'" [breadcrumb]="['Events', 'Dashboard']"></app-breadcrumb>

      <header class="page-head">
        <div class="title-block">
          <span class="title-icon"><span class="material-icons">event</span></span>
          <div><h2>Events Overview</h2><p>Plan, organise and track institutional events, attendance and calendars.</p></div>
        </div>
        <div class="head-actions">
          <button type="button" class="btn ghost" (click)="go('/events/calendar')"><span class="material-icons">calendar_month</span> Calendar</button>
          <button type="button" class="btn ghost" (click)="go('/events/registrations')"><span class="material-icons">how_to_reg</span> Registrations</button>
          <button type="button" class="btn primary" (click)="go('/events/list')"><span class="material-icons">add</span> Manage Events</button>
        </div>
      </header>

      @if (loading) {
        <div class="state-card"><span class="spinner"></span> Loading event dashboard...</div>
      } @else if (error) {
        <div class="state-card error"><span>{{ error }}</span><button type="button" class="btn ghost" (click)="load()">Retry</button></div>
      } @else if (summary) {
        <section class="stats-grid">
          <div class="stat-card"><span class="material-icons cyan">event</span><div><small>Total events</small><strong>{{ summary.totalEvents }}</strong><em>{{ summary.eventsThisMonth }} this month</em></div></div>
          <div class="stat-card"><span class="material-icons green">event_upcoming</span><div><small>Upcoming</small><strong>{{ summary.upcomingEvents }}</strong><em>{{ summary.confirmedEvents }} confirmed</em></div></div>
          <div class="stat-card"><span class="material-icons violet">task_alt</span><div><small>Completed</small><strong>{{ summary.completedEvents }}</strong><em>{{ summary.cancelledEvents }} cancelled</em></div></div>
          <div class="stat-card"><span class="material-icons amber">how_to_reg</span><div><small>Registrations</small><strong>{{ summary.totalRegistrations }}</strong><em>{{ summary.attendedRegistrations }} attended</em></div></div>
        </section>

        <div class="dash-grid">
          <section class="panel">
            <div class="panel-head">
              <div><h3>Upcoming events</h3><p>Next scheduled institutional activities.</p></div>
              <button type="button" class="link-btn" (click)="go('/events/list')">All events <span class="material-icons">chevron_right</span></button>
            </div>
            @if (!summary.upcoming?.length) {
              <p class="empty">No upcoming events. Create one from the Events page.</p>
            } @else {
              <div class="event-list">
                @for (event of summary.upcoming; track event.id) {
                  <article class="event-row" [style.border-left-color]="event.color || '#2563eb'">
                    <div class="date-box">
                      <strong>{{ event.startDateTime | date: 'dd' }}</strong>
                      <span>{{ event.startDateTime | date: 'MMM' }}</span>
                    </div>
                    <div class="event-main">
                      <div class="event-head">
                        <h4>{{ event.title }}</h4>
                        <span class="status-chip" [ngClass]="(event.status || '').toLowerCase()">{{ event.status }}</span>
                      </div>
                      <p>{{ event.description || 'No description provided.' }}</p>
                      <div class="meta">
                        <span><span class="material-icons">schedule</span>{{ event.startDateTime | date: 'HH:mm' }} - {{ event.endDateTime ? (event.endDateTime | date: 'HH:mm') : 'â€”' }}</span>
                        <span><span class="material-icons">place</span>{{ event.venue || 'Venue TBC' }}</span>
                        <span class="type-chip">{{ event.eventType }}</span>
                      </div>
                    </div>
                    <button type="button" class="details-link" (click)="viewDetails(event)">View more details <span class="material-icons">arrow_forward</span></button>
                  </article>
                }
              </div>
            }
          </section>

          <div class="side-col">
            <section class="panel">
              <div class="panel-head"><div><h3>By status</h3><p>Lifecycle distribution.</p></div></div>
              <div class="bar-list">
                @for (row of statusRows; track row.key) {
                  <div class="bar-row">
                    <div class="bar-label"><span>{{ row.key }}</span><strong>{{ row.count }}</strong></div>
                    <div class="bar-track"><div class="bar-fill" [style.width.%]="row.percent" [style.background]="row.color"></div></div>
                  </div>
                }
              </div>
            </section>
            <section class="panel">
              <div class="panel-head"><div><h3>By event type</h3><p>Programme mix.</p></div></div>
              <div class="chip-wrap">
                @for (row of typeRows; track row.key) {
                  <span class="type-pill"><strong>{{ row.count }}</strong> {{ row.key | titlecase }}</span>
                }
                @if (!typeRows.length) { <span class="empty">No event types yet.</span> }
              </div>
            </section>
          </div>
        </div>
      }

      @if (selected) {
        <div class="modal-backdrop" appPortalToBody (click)="closeDetail()">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <header class="modal-head">
              <div><span class="eyebrow">{{ selected.eventType }} Â· {{ selected.category || 'General' }}</span><h3>{{ selected.title }}</h3></div>
              <button type="button" class="icon-btn" (click)="closeDetail()"><span class="material-icons">close</span></button>
            </header>
            <div class="chips">
              <span class="status-chip" [ngClass]="(selected.status || '').toLowerCase()">{{ selected.status }}</span>
              <span class="type-chip">{{ selected.visibility }}</span>
              <span class="type-chip" *ngIf="selected.campusName">{{ selected.campusName }}</span>
            </div>
            <p class="detail-desc">{{ selected.description || 'No description provided.' }}</p>
            <dl class="detail-grid">
              <div><dt>Start</dt><dd>{{ selected.startDateTime | date: 'EEEE, dd MMM yyyy HH:mm' }}</dd></div>
              <div><dt>End</dt><dd>{{ selected.endDateTime ? (selected.endDateTime | date: 'EEEE, dd MMM yyyy HH:mm') : 'â€”' }}</dd></div>
              <div><dt>Venue</dt><dd>{{ selected.venue || 'â€”' }}</dd></div>
              <div><dt>Organizer</dt><dd>{{ selected.organizer || 'â€”' }}<span *ngIf="selected.organizerEmail"> Â· {{ selected.organizerEmail }}</span></dd></div>
              <div><dt>Department</dt><dd>{{ selected.department || 'â€”' }}</dd></div>
              <div><dt>Attendance</dt><dd>{{ selected.registeredCount || 0 }} / {{ selected.capacity || 'âˆž' }}</dd></div>
            </dl>
            @if (selected.registrations?.length) {
              <div class="sub-title">Registrations ({{ selected.registrations?.length }})</div>
              <div class="reg-list">
                @for (reg of selected.registrations; track reg.id) {
                  <div class="reg-row"><strong>{{ reg.attendeeName }}</strong><span>{{ reg.email || 'â€”' }}</span><span class="status-chip" [ngClass]="(reg.status || '').toLowerCase()">{{ reg.status }}</span></div>
                }
              </div>
            }
            <footer class="modal-actions">
              <button type="button" class="btn ghost" (click)="closeDetail()">Close</button>
              <button type="button" class="btn primary" (click)="go('/events/list')"><span class="material-icons">open_in_new</span> Open in Events List</button>
            </footer>
          </div>
        </div>
      }
    </main>
  `,
  styles: [`
    .ev-page { display: flex; flex-direction: column; gap: 14px; color: var(--text-primary, #e6edf7); }
    .page-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .title-block { display: flex; align-items: center; gap: 11px; }
    .title-icon { width: 42px; height: 42px; border-radius: 12px; display: grid; place-items: center; background: linear-gradient(135deg, rgba(139,92,246,.25), rgba(59,130,246,.22)); border: 1px solid rgba(139,92,246,.4); }
    .title-icon .material-icons { color: #c4b5fd; font-size: 22px; }
    .page-head h2 { margin: 0; font-size: 18px; font-weight: 760; color: #f8fafc; }
    .page-head p { margin: 2px 0 0; font-size: 11.5px; color: #94a3b8; }
    .head-actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .btn { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 13px; border-radius: 8px; border: 1px solid transparent; font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .btn .material-icons { font-size: 16px; }
    .btn.primary { background: linear-gradient(135deg, #7c3aed, #2563eb); color: #fff; }
    .btn.ghost { background: rgba(148,163,184,.08); border-color: rgba(148,163,184,.28); color: #cbd5e1; }
    .btn.ghost:hover { background: rgba(148,163,184,.16); }
    .state-card { display: flex; align-items: center; gap: 9px; padding: 18px; border-radius: 12px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.55); font-size: 12px; color: #cbd5e1; }
    .state-card.error { justify-content: space-between; color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #a78bfa; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 11px; }
    .stat-card { display: flex; align-items: center; gap: 11px; padding: 13px 14px; border-radius: 12px; border: 1px solid rgba(148,163,184,.18); background: linear-gradient(160deg, rgba(30,41,82,.55), rgba(15,23,42,.7)); }
    .stat-card > .material-icons { font-size: 26px; padding: 8px; border-radius: 10px; background: rgba(148,163,184,.1); }
    .material-icons.cyan { color: #67e8f9; } .material-icons.green { color: #86efac; } .material-icons.violet { color: #c4b5fd; } .material-icons.amber { color: #fcd34d; }
    .stat-card div { display: flex; flex-direction: column; }
    .stat-card small { font-size: 9.5px; text-transform: uppercase; letter-spacing: .07em; color: #94a3b8; font-weight: 650; }
    .stat-card strong { font-size: 22px; font-weight: 780; color: #f8fafc; line-height: 1.1; }
    .stat-card em { font-style: normal; font-size: 10px; color: #94a3b8; }
    .dash-grid { display: grid; grid-template-columns: minmax(0, 2fr) minmax(260px, 1fr); gap: 12px; align-items: start; }
    .side-col { display: flex; flex-direction: column; gap: 12px; }
    .panel { padding: 15px; border-radius: 13px; border: 1px solid rgba(148,163,184,.18); background: rgba(15,23,42,.55); display: flex; flex-direction: column; gap: 11px; }
    .panel-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 9px; }
    .panel-head h3 { margin: 0; font-size: 13.5px; color: #f1f5f9; font-weight: 750; }
    .panel-head p { margin: 2px 0 0; font-size: 10.5px; color: #94a3b8; }
    .link-btn, .details-link { display: inline-flex; align-items: center; gap: 3px; border: none; background: transparent; color: #93c5fd; font-size: 10.5px; font-weight: 650; cursor: pointer; padding: 0; white-space: nowrap; }
    .link-btn .material-icons, .details-link .material-icons { font-size: 15px; }
    .event-list { display: flex; flex-direction: column; gap: 8px; }
    .event-row { display: flex; gap: 11px; align-items: center; padding: 10px 11px; border-radius: 10px; border: 1px solid rgba(148,163,184,.14); border-left: 4px solid #2563eb; background: rgba(148,163,184,.04); flex-wrap: wrap; }
    .date-box { width: 46px; height: 46px; border-radius: 9px; background: rgba(59,130,246,.14); border: 1px solid rgba(96,165,250,.3); display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none; }
    .date-box strong { font-size: 16px; color: #f8fafc; line-height: 1; }
    .date-box span { font-size: 9px; text-transform: uppercase; color: #93c5fd; font-weight: 700; }
    .event-main { flex: 1; min-width: 170px; }
    .event-head { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
    .event-head h4 { margin: 0; font-size: 12px; color: #f8fafc; font-weight: 720; }
    .event-main p { margin: 2px 0 4px; font-size: 10.5px; color: #94a3b8; line-height: 1.35; }
    .meta { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; font-size: 9.5px; color: #94a3b8; }
    .meta span { display: inline-flex; align-items: center; gap: 3px; }
    .meta .material-icons { font-size: 13px; color: #a78bfa; }
    .status-chip, .type-chip { padding: 2px 8px; border-radius: 999px; font-size: 8.5px; font-weight: 750; letter-spacing: .04em; text-transform: uppercase; background: rgba(148,163,184,.14); border: 1px solid rgba(148,163,184,.28); color: #cbd5e1; white-space: nowrap; }
    .type-chip { color: #c4b5fd; border-color: rgba(139,92,246,.35); background: rgba(139,92,246,.13); }
    .status-chip.confirmed, .status-chip.attended, .status-chip.completed { background: rgba(34,197,94,.14); border-color: rgba(34,197,94,.38); color: #86efac; }
    .status-chip.planned, .status-chip.registered { background: rgba(56,189,248,.13); border-color: rgba(56,189,248,.36); color: #7dd3fc; }
    .status-chip.cancelled { background: rgba(239,68,68,.14); border-color: rgba(239,68,68,.38); color: #fca5a5; }
    .status-chip.ongoing { background: rgba(245,158,11,.14); border-color: rgba(245,158,11,.38); color: #fcd34d; }
    .empty { margin: 0; padding: 18px; text-align: center; font-size: 11.5px; color: #94a3b8; }
    .bar-list { display: flex; flex-direction: column; gap: 9px; }
    .bar-label { display: flex; justify-content: space-between; font-size: 10px; color: #94a3b8; margin-bottom: 3px; }
    .bar-label strong { color: #e2e8f0; }
    .bar-track { height: 7px; border-radius: 999px; background: rgba(148,163,184,.14); overflow: hidden; }
    .bar-fill { height: 100%; border-radius: 999px; transition: width .25s ease; }
    .chip-wrap { display: flex; flex-wrap: wrap; gap: 6px; }
    .type-pill { padding: 4px 9px; border-radius: 8px; border: 1px solid rgba(148,163,184,.2); background: rgba(148,163,184,.06); font-size: 10px; color: #cbd5e1; }
    .type-pill strong { color: #f8fafc; margin-right: 3px; }
    .modal-backdrop { position: fixed; inset: 0; z-index: 20000; background: rgba(2,6,23,.68); display: grid; place-items: center; padding: 18px; }
    .modal-card { width: min(660px, 96vw); max-height: 88vh; overflow: auto; padding: 17px; border-radius: 14px; border: 1px solid rgba(148,163,184,.24); background: #0f172a; box-shadow: 0 24px 60px rgba(2,6,23,.65); display: flex; flex-direction: column; gap: 11px; }
    .modal-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 9px; }
    .eyebrow { font-size: 9px; text-transform: uppercase; letter-spacing: .08em; color: #a78bfa; font-weight: 750; }
    .modal-head h3 { margin: 2px 0 0; font-size: 16px; color: #f8fafc; }
    .icon-btn { width: 28px; height: 28px; border-radius: 7px; border: 1px solid rgba(148,163,184,.25); background: transparent; color: #94a3b8; cursor: pointer; display: grid; place-items: center; }
    .icon-btn .material-icons { font-size: 16px; }
    .chips { display: flex; gap: 5px; flex-wrap: wrap; }
    .detail-desc { margin: 0; font-size: 12px; line-height: 1.5; color: #cbd5e1; }
    .detail-grid { margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 9px 13px; }
    .detail-grid > div { display: flex; flex-direction: column; gap: 2px; padding-bottom: 6px; border-bottom: 1px solid rgba(148,163,184,.12); }
    .detail-grid dt { font-size: 9px; text-transform: uppercase; letter-spacing: .06em; color: #94a3b8; font-weight: 650; }
    .detail-grid dd { margin: 0; font-size: 11px; color: #e2e8f0; font-weight: 600; }
    .sub-title { font-size: 9.5px; text-transform: uppercase; letter-spacing: .06em; color: #94a3b8; font-weight: 650; }
    .reg-list { display: flex; flex-direction: column; gap: 5px; max-height: 170px; overflow: auto; }
    .reg-row { display: flex; gap: 8px; align-items: center; padding: 6px 8px; border-radius: 7px; background: rgba(148,163,184,.05); font-size: 10.5px; color: #cbd5e1; flex-wrap: wrap; }
    .reg-row span { color: #94a3b8; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px; }
    @media (max-width: 860px) { .dash-grid { grid-template-columns: 1fr; } }
  `]
})
export class EventDashboardComponent implements OnInit {
  private readonly service = inject(EventManagementService);
  private readonly navigation = inject(ModuleNavigationService);

  loading = true;
  error = '';
  summary: EventSummary | null = null;
  selected: EventItem | null = null;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.service.summary().subscribe({
      next: summary => { this.summary = summary; this.loading = false; },
      error: err => { this.loading = false; this.error = err?.error?.message || 'Could not load event dashboard.'; }
    });
  }

  get statusRows(): Array<{ key: string; count: number; percent: number; color: string }> {
    const colors: Record<string, string> = {
      PLANNED: '#3b82f6', CONFIRMED: '#22c55e', ONGOING: '#f59e0b', COMPLETED: '#8b5cf6', CANCELLED: '#ef4444'
    };
    const entries = Object.entries(this.summary?.byStatus || {});
    const total = entries.reduce((sum, [, count]) => sum + Number(count), 0) || 1;
    return entries.map(([key, count]) => ({
      key,
      count: Number(count),
      percent: Math.round((Number(count) * 100) / total),
      color: colors[key] || '#64748b'
    }));
  }

  get typeRows(): Array<{ key: string; count: number }> {
    return Object.entries(this.summary?.byType || {}).map(([key, count]) => ({ key, count: Number(count) }));
  }

  viewDetails(event: EventItem): void {
    if (!event.id) return;
    this.service.detail(event.id).subscribe({
      next: detail => { this.selected = detail; },
      error: err => { this.error = err?.error?.message || 'Could not load event details.'; }
    });
  }

  closeDetail(): void {
    this.selected = null;
  }

  go(route: string): void {
    this.closeDetail();
    this.navigation.openRoute(route);
  }
}


