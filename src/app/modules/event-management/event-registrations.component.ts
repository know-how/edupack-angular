import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortalToBodyDirective } from '../../utilities/directives/portal-to-body.directive';
import { FormsModule } from '@angular/forms';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { EventItem, EventManagementService, EventRegistration } from './event-management.service';

@Component({
  selector: 'app-event-registrations',
  standalone: true,
  imports: [CommonModule, PortalToBodyDirective, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper ev-page">
      <app-breadcrumb [title]="'Event Registrations'" [breadcrumb]="['Event Management', 'Registrations']"></app-breadcrumb>

      <header class="page-head">
        <div class="title-block">
          <span class="title-icon"><span class="material-icons">how_to_reg</span></span>
          <div><h2>Event Registrations &amp; Attendance</h2><p>Track registered attendees, mark attendance and manage cancellations.</p></div>
        </div>
        <button type="button" class="btn primary" (click)="openAdd()"><span class="material-icons">person_add</span> Add Registration</button>
      </header>

      <section class="toolbar">
        <input class="search-input" placeholder="Search attendee, email, organization..." [(ngModel)]="search" (keyup.enter)="load()" />
        <select class="select-input" [(ngModel)]="filterEventId" (ngModelChange)="load()">
          <option [ngValue]="null">All events</option>
          @for (e of events; track e.id) { <option [ngValue]="e.id">{{ e.title }}</option> }
        </select>
        <select class="select-input" [(ngModel)]="filterStatus" (ngModelChange)="load()">
          <option value="ALL">All statuses</option>
          <option value="REGISTERED">Registered</option>
          <option value="ATTENDED">Attended</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        <button type="button" class="btn ghost" (click)="load()"><span class="material-icons">search</span> Search</button>
        <button type="button" class="btn ghost" (click)="reset()"><span class="material-icons">clear</span> Clear</button>
      </section>

      @if (loading) {
        <div class="state-card"><span class="spinner"></span> Loading registrations...</div>
      } @else if (error) {
        <div class="state-card error"><span>{{ error }}</span><button type="button" class="btn ghost" (click)="load()">Retry</button></div>
      } @else if (!registrations.length) {
        <div class="state-card empty-state"><span class="material-icons">person_off</span><div><strong>No registrations found</strong><p>Try changing filters or add a registration.</p></div></div>
      } @else {
        <section class="reg-grid">
          @for (reg of registrations; track reg.id) {
            <article class="reg-card">
              <div class="reg-head">
                <div class="avatar">{{ initials(reg.attendeeName) }}</div>
                <div class="reg-title"><h3>{{ reg.attendeeName }}</h3><p>{{ reg.organization || 'Individual attendee' }}</p></div>
                <span class="status-chip" [ngClass]="(reg.status || '').toLowerCase()">{{ reg.status }}</span>
              </div>
              <div class="event-line">
                <span class="material-icons">event</span>
                <div><strong>{{ reg.eventTitle || 'Event' }}</strong><small>{{ reg.eventStartDateTime ? (reg.eventStartDateTime | date: 'dd MMM yyyy HH:mm') : 'â€”' }}</small></div>
              </div>
              <div class="contact-line">
                <span><span class="material-icons">mail</span>{{ reg.email || 'â€”' }}</span>
                <span><span class="material-icons">call</span>{{ reg.phone || 'â€”' }}</span>
                <span><span class="material-icons">schedule</span>Registered {{ reg.registrationDate ? (reg.registrationDate | date: 'dd MMM yyyy') : 'â€”' }}</span>
                @if (reg.attendedAt) { <span><span class="material-icons">check_circle</span>Attended {{ reg.attendedAt | date: 'dd MMM yyyy HH:mm' }}</span> }
              </div>
              <div class="card-actions">
                <button type="button" class="details-link" (click)="viewEvent(reg)">View more details <span class="material-icons">arrow_forward</span></button>
                <div class="action-buttons">
                  @if (reg.status !== 'ATTENDED') { <button type="button" class="mini-btn" (click)="setStatus(reg, 'ATTENDED')">Attend</button> }
                  @if (reg.status !== 'CANCELLED') { <button type="button" class="mini-btn" (click)="setStatus(reg, 'CANCELLED')">Cancel</button> }
                  @if (reg.status !== 'REGISTERED') { <button type="button" class="mini-btn" (click)="setStatus(reg, 'REGISTERED')">Reset</button> }
                  <button type="button" class="mini-btn danger" (click)="remove(reg)">Delete</button>
                </div>
              </div>
            </article>
          }
        </section>
      }

      @if (addOpen) {
        <div class="modal-backdrop" appPortalToBody (click)="addOpen = false">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <header class="modal-head">
              <div><span class="eyebrow">New registration</span><h3>Register Attendee</h3></div>
              <button type="button" class="icon-btn" (click)="addOpen = false"><span class="material-icons">close</span></button>
            </header>
            <form (ngSubmit)="submitAdd()" class="reg-form">
              <label><span>Event *</span>
                <select [(ngModel)]="form.eventId" name="eventId" required>
                  <option [ngValue]="null">Select event</option>
                  @for (e of events; track e.id) { <option [ngValue]="e.id">{{ e.title }} ({{ e.startDateTime | date: 'dd MMM yyyy' }})</option> }
                </select>
              </label>
              <label><span>Attendee Name *</span><input [(ngModel)]="form.attendeeName" name="attendeeName" required placeholder="Full name" /></label>
              <div class="two-col">
                <label><span>Email</span><input type="email" [(ngModel)]="form.email" name="email" placeholder="email@example.com" /></label>
                <label><span>Phone</span><input [(ngModel)]="form.phone" name="phone" placeholder="Phone number" /></label>
              </div>
              <label><span>Organization</span><input [(ngModel)]="form.organization" name="organization" placeholder="Organization / Department" /></label>
              <label><span>Notes</span><textarea rows="2" [(ngModel)]="form.notes" name="notes" placeholder="Optional notes"></textarea></label>
              @if (formError) { <div class="form-error">{{ formError }}</div> }
              <footer class="modal-actions">
                <button type="button" class="btn ghost" (click)="addOpen = false">Cancel</button>
                <button type="submit" class="btn primary" [disabled]="saving || !form.eventId || !form.attendeeName">{{ saving ? 'Saving...' : 'Register Attendee' }}</button>
              </footer>
            </form>
          </div>
        </div>
      }

      @if (selectedEvent) {
        <div class="modal-backdrop" appPortalToBody (click)="selectedEvent = null">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <header class="modal-head">
              <div><span class="eyebrow">{{ selectedEvent.eventType }} Â· {{ selectedEvent.category || 'General' }}</span><h3>{{ selectedEvent.title }}</h3></div>
              <button type="button" class="icon-btn" (click)="selectedEvent = null"><span class="material-icons">close</span></button>
            </header>
            <div class="chips">
              <span class="status-chip" [ngClass]="(selectedEvent.status || '').toLowerCase()">{{ selectedEvent.status }}</span>
              <span class="type-chip">{{ selectedEvent.visibility }}</span>
            </div>
            <p class="detail-desc">{{ selectedEvent.description || 'No description provided.' }}</p>
            <dl class="detail-grid">
              <div><dt>Start</dt><dd>{{ selectedEvent.startDateTime | date: 'EEEE, dd MMM yyyy HH:mm' }}</dd></div>
              <div><dt>End</dt><dd>{{ selectedEvent.endDateTime ? (selectedEvent.endDateTime | date: 'EEEE, dd MMM yyyy HH:mm') : 'â€”' }}</dd></div>
              <div><dt>Venue</dt><dd>{{ selectedEvent.venue || 'â€”' }}</dd></div>
              <div><dt>Organizer</dt><dd>{{ selectedEvent.organizer || 'â€”' }}</dd></div>
              <div><dt>Capacity</dt><dd>{{ selectedEvent.registeredCount || 0 }} / {{ selectedEvent.capacity || 'âˆž' }}</dd></div>
            </dl>
            <footer class="modal-actions"><button type="button" class="btn ghost" (click)="selectedEvent = null">Close</button></footer>
          </div>
        </div>
      }
    </main>
  `,
  styles: [`
    .ev-page { display: flex; flex-direction: column; gap: 13px; color: var(--text-primary, #e6edf7); }
    .page-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .title-block { display: flex; align-items: center; gap: 11px; }
    .title-icon { width: 42px; height: 42px; border-radius: 12px; display: grid; place-items: center; background: linear-gradient(135deg, rgba(139,92,246,.25), rgba(59,130,246,.22)); border: 1px solid rgba(139,92,246,.4); }
    .title-icon .material-icons { color: #c4b5fd; font-size: 22px; }
    .page-head h2 { margin: 0; font-size: 18px; font-weight: 760; color: #f8fafc; }
    .page-head p { margin: 2px 0 0; font-size: 11.5px; color: #94a3b8; }
    .btn { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 13px; border-radius: 8px; border: 1px solid transparent; font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .btn .material-icons { font-size: 16px; }
    .btn.primary { background: linear-gradient(135deg, #7c3aed, #2563eb); color: #fff; }
    .btn.primary:disabled { opacity: .5; cursor: default; }
    .btn.ghost { background: rgba(148,163,184,.08); border-color: rgba(148,163,184,.28); color: #cbd5e1; }
    .toolbar { display: flex; gap: 7px; flex-wrap: wrap; align-items: center; }
    .search-input, .select-input, .reg-form input, .reg-form select, .reg-form textarea { height: 34px; padding: 0 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,.26); background: rgba(15,23,42,.6); color: #e2e8f0; font-size: 11.5px; outline: none; font-family: inherit; }
    .search-input { flex: 1; min-width: 200px; max-width: 340px; }
    .state-card { display: flex; align-items: center; gap: 9px; padding: 18px; border-radius: 12px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.55); font-size: 12px; color: #cbd5e1; }
    .state-card.error { justify-content: space-between; color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .empty-state { justify-content: center; gap: 12px; }
    .empty-state > .material-icons { font-size: 28px; color: #a78bfa; }
    .empty-state strong { display: block; color: #f1f5f9; font-size: 13px; }
    .empty-state p { margin: 2px 0 0; font-size: 11px; color: #94a3b8; }
    .spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #a78bfa; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .reg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr)); gap: 11px; }
    .reg-card { display: flex; flex-direction: column; gap: 9px; padding: 13px; border-radius: 12px; border: 1px solid rgba(148,163,184,.18); background: linear-gradient(160deg, rgba(30,41,82,.55), rgba(15,23,42,.72)); }
    .reg-head { display: flex; gap: 9px; align-items: center; }
    .avatar { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; font-size: 12px; font-weight: 750; color: #fff; background: linear-gradient(135deg, #7c3aed, #2563eb); flex: none; }
    .reg-title { flex: 1; min-width: 0; }
    .reg-title h3 { margin: 0; font-size: 12.5px; color: #f8fafc; font-weight: 730; }
    .reg-title p { margin: 1px 0 0; font-size: 10px; color: #94a3b8; }
    .status-chip { padding: 2px 8px; border-radius: 999px; font-size: 8.5px; font-weight: 750; letter-spacing: .04em; text-transform: uppercase; background: rgba(148,163,184,.13); border: 1px solid rgba(148,163,184,.26); color: #cbd5e1; white-space: nowrap; }
    .status-chip.registered, .status-chip.confirmed, .status-chip.planned { background: rgba(56,189,248,.13); border-color: rgba(56,189,248,.34); color: #7dd3fc; }
    .status-chip.attended, .status-chip.completed { background: rgba(34,197,94,.14); border-color: rgba(34,197,94,.36); color: #86efac; }
    .status-chip.cancelled { background: rgba(239,68,68,.14); border-color: rgba(239,68,68,.36); color: #fca5a5; }
    .event-line { display: flex; gap: 7px; align-items: center; padding: 8px; border-radius: 8px; background: rgba(139,92,246,.09); border: 1px solid rgba(139,92,246,.22); }
    .event-line > .material-icons { font-size: 18px; color: #c4b5fd; }
    .event-line div { display: flex; flex-direction: column; min-width: 0; }
    .event-line strong { font-size: 10.5px; color: #f1f5f9; }
    .event-line small { font-size: 9px; color: #94a3b8; }
    .contact-line { display: flex; flex-direction: column; gap: 4px; font-size: 9.5px; color: #94a3b8; }
    .contact-line span { display: inline-flex; align-items: center; gap: 4px; }
    .contact-line .material-icons { font-size: 13px; color: #a78bfa; }
    .card-actions { display: flex; justify-content: space-between; align-items: center; gap: 7px; padding-top: 8px; border-top: 1px solid rgba(148,163,184,.12); flex-wrap: wrap; }
    .details-link { display: inline-flex; align-items: center; gap: 3px; border: none; background: transparent; color: #93c5fd; font-size: 10px; font-weight: 650; cursor: pointer; padding: 0; }
    .details-link .material-icons { font-size: 14px; }
    .action-buttons { display: flex; gap: 4px; flex-wrap: wrap; }
    .mini-btn { height: 25px; padding: 0 7px; border-radius: 6px; border: 1px solid rgba(148,163,184,.28); background: rgba(148,163,184,.07); color: #cbd5e1; font-size: 9px; font-weight: 650; cursor: pointer; white-space: nowrap; }
    .mini-btn.danger { color: #fca5a5; border-color: rgba(239,68,68,.35); background: rgba(239,68,68,.08); }
    .modal-backdrop { position: fixed; inset: 0; z-index: 20000; background: rgba(2,6,23,.68); display: grid; place-items: center; padding: 18px; }
    .modal-card { width: min(600px, 96vw); max-height: 90vh; overflow: auto; padding: 16px; border-radius: 14px; border: 1px solid rgba(148,163,184,.24); background: #0f172a; box-shadow: 0 24px 60px rgba(2,6,23,.65); display: flex; flex-direction: column; gap: 11px; }
    .modal-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 9px; }
    .eyebrow { font-size: 9px; text-transform: uppercase; letter-spacing: .08em; color: #a78bfa; font-weight: 750; }
    .modal-head h3 { margin: 2px 0 0; font-size: 16px; color: #f8fafc; }
    .icon-btn { width: 28px; height: 28px; border-radius: 7px; border: 1px solid rgba(148,163,184,.25); background: transparent; color: #94a3b8; cursor: pointer; display: grid; place-items: center; }
    .icon-btn .material-icons { font-size: 16px; }
    .reg-form { display: flex; flex-direction: column; gap: 9px; }
    .reg-form label { display: flex; flex-direction: column; gap: 3px; font-size: 9px; text-transform: uppercase; letter-spacing: .05em; color: #94a3b8; font-weight: 650; }
    .reg-form textarea { padding: 8px 10px; resize: vertical; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
    .form-error { padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(239,68,68,.35); background: rgba(239,68,68,.1); color: #fca5a5; font-size: 10.5px; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px; }
    .chips { display: flex; gap: 5px; flex-wrap: wrap; }
    .type-chip { padding: 2px 8px; border-radius: 999px; font-size: 8.5px; font-weight: 750; text-transform: uppercase; color: #c4b5fd; border: 1px solid rgba(139,92,246,.34); background: rgba(139,92,246,.12); }
    .detail-desc { margin: 0; font-size: 12px; line-height: 1.5; color: #cbd5e1; }
    .detail-grid { margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 9px 13px; }
    .detail-grid > div { display: flex; flex-direction: column; gap: 2px; padding-bottom: 6px; border-bottom: 1px solid rgba(148,163,184,.12); }
    .detail-grid dt { font-size: 9px; text-transform: uppercase; letter-spacing: .06em; color: #94a3b8; font-weight: 650; }
    .detail-grid dd { margin: 0; font-size: 11px; color: #e2e8f0; font-weight: 600; }
    @media (max-width: 560px) { .two-col { grid-template-columns: 1fr; } }
  `]
})
export class EventRegistrationsComponent implements OnInit {
  private readonly service = inject(EventManagementService);

  events: EventItem[] = [];
  registrations: EventRegistration[] = [];
  loading = true;
  error = '';
  search = '';
  filterStatus = 'ALL';
  filterEventId: number | null = null;

  addOpen = false;
  saving = false;
  formError = '';
  form: any = this.emptyForm();

  selectedEvent: EventItem | null = null;

  ngOnInit(): void {
    this.loadEvents();
    this.load();
  }

  loadEvents(): void {
    this.service.all().subscribe({ next: events => this.events = events || [], error: () => {} });
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.service.registrations({ eventId: this.filterEventId, status: this.filterStatus, search: this.search.trim() }).subscribe({
      next: regs => { this.registrations = regs || []; this.loading = false; },
      error: err => { this.loading = false; this.error = err?.error?.message || 'Could not load registrations.'; }
    });
  }

  reset(): void {
    this.search = '';
    this.filterStatus = 'ALL';
    this.filterEventId = null;
    this.load();
  }

  emptyForm(): any {
    return { eventId: null, attendeeName: '', email: '', phone: '', organization: '', notes: '' };
  }

  openAdd(): void {
    this.form = this.emptyForm();
    this.formError = '';
    this.addOpen = true;
    this.loadEvents();
  }

  submitAdd(): void {
    if (!this.form.eventId || !this.form.attendeeName?.trim()) {
      this.formError = 'Event and attendee name are required.';
      return;
    }
    this.saving = true;
    this.formError = '';
    this.service.createRegistration(this.form).subscribe({
      next: () => { this.saving = false; this.addOpen = false; this.load(); },
      error: err => { this.saving = false; this.formError = err?.error?.message || 'Could not create registration.'; }
    });
  }

  setStatus(reg: EventRegistration, status: string): void {
    this.service.updateRegistrationStatus(reg.id, status).subscribe({
      next: () => this.load(),
      error: err => { this.error = err?.error?.message || 'Could not update status.'; }
    });
  }

  remove(reg: EventRegistration): void {
    if (!confirm(`Remove registration for ${reg.attendeeName}?`)) return;
    this.service.deleteRegistration(reg.id).subscribe({
      next: () => this.load(),
      error: err => { this.error = err?.error?.message || 'Could not remove registration.'; }
    });
  }

  viewEvent(reg: EventRegistration): void {
    if (!reg.eventId) return;
    this.service.detail(reg.eventId).subscribe({
      next: detail => { this.selectedEvent = detail; },
      error: err => { this.error = err?.error?.message || 'Could not load event details.'; }
    });
  }

  initials(name?: string): string {
    return (name || 'A').split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase() || 'A';
  }
}


