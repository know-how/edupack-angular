import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortalToBodyDirective } from '../../utilities/directives/portal-to-body.directive';
import { FormsModule } from '@angular/forms';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { EventItem, EventManagementService, EventRegistration } from './event-management.service';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, PortalToBodyDirective, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper ev-page">
      <app-breadcrumb [title]="'Events'" [breadcrumb]="['Event Management', 'Events']"></app-breadcrumb>

      <header class="page-head">
        <div class="title-block">
          <span class="title-icon"><span class="material-icons">event_note</span></span>
          <div><h2>Events</h2><p>Create, publish and manage institutional events and attendance.</p></div>
        </div>
        <button type="button" class="btn primary" (click)="openCreate()"><span class="material-icons">add</span> New Event</button>
      </header>

      <section class="toolbar">
        <input class="search-input" placeholder="Search events, venue, organizer..." [(ngModel)]="search" (keyup.enter)="load()" />
        <select class="select-input" [(ngModel)]="filterType" (ngModelChange)="load()">
          <option value="ALL">All types</option>
          @for (t of types; track t) { <option [value]="t">{{ t | titlecase }}</option> }
        </select>
        <select class="select-input" [(ngModel)]="filterStatus" (ngModelChange)="load()">
          <option value="ALL">All statuses</option>
          @for (s of statuses; track s) { <option [value]="s">{{ s | titlecase }}</option> }
        </select>
        <button type="button" class="btn ghost" (click)="load()"><span class="material-icons">search</span> Search</button>
        <button type="button" class="btn ghost" (click)="resetFilters()"><span class="material-icons">clear</span> Clear</button>
      </section>

      @if (loading) {
        <div class="state-card"><span class="spinner"></span> Loading events...</div>
      } @else if (error) {
        <div class="state-card error"><span>{{ error }}</span><button type="button" class="btn ghost" (click)="load()">Retry</button></div>
      } @else if (!events.length) {
        <div class="state-card empty-state">
          <span class="material-icons">event_busy</span>
          <div><strong>No events found</strong><p>Try changing the filters or create a new event.</p></div>
          <button type="button" class="btn primary" (click)="openCreate()"><span class="material-icons">add</span> New Event</button>
        </div>
      } @else {
        <div class="cards-grid">
          @for (event of events; track event.id) {
            <article class="event-card" [style.border-top-color]="event.color || '#7c3aed'">
              <div class="card-head">
                <div class="date-box">
                  <strong>{{ event.startDateTime | date: 'dd' }}</strong>
                  <span>{{ event.startDateTime | date: 'MMM yyyy' }}</span>
                </div>
                <div class="card-title">
                  <h3>{{ event.title }}</h3>
                  <div class="chips">
                    <span class="type-chip">{{ event.eventType }}</span>
                    <span class="status-chip" [ngClass]="(event.status || '').toLowerCase()">{{ event.status }}</span>
                    <span class="type-chip" *ngIf="event.category">{{ event.category }}</span>
                  </div>
                </div>
              </div>
              <p class="desc">{{ event.description || 'No description provided.' }}</p>
              <div class="meta-list">
                <span><span class="material-icons">schedule</span>{{ event.startDateTime | date: 'HH:mm' }} - {{ event.endDateTime ? (event.endDateTime | date: 'HH:mm') : 'â€”' }}</span>
                <span><span class="material-icons">place</span>{{ event.venue || 'Venue TBC' }}</span>
                <span><span class="material-icons">person</span>{{ event.organizer || 'Events Office' }}</span>
                <span><span class="material-icons">groups</span>{{ event.registeredCount || 0 }} / {{ event.capacity || 'âˆž' }} registered</span>
              </div>
              <div class="card-actions">
                <button type="button" class="details-link" (click)="viewDetails(event)">View more details <span class="material-icons">arrow_forward</span></button>
                <div class="action-buttons">
                  <button type="button" class="mini-btn" (click)="openEdit(event)">Edit</button>
                  <button type="button" class="mini-btn danger" (click)="deleteEvent(event)">Delete</button>
                </div>
              </div>
            </article>
          }
        </div>
      }

      @if (formOpen) {
        <div class="modal-backdrop" appPortalToBody (click)="closeForm()">
          <div class="modal-card wide ev-form-modal" (click)="$event.stopPropagation()">
            <header class="modal-head">
              <div><span class="eyebrow">{{ editingId ? 'Edit event' : 'Create event' }}</span><h3>{{ editingId ? form.title : 'New Event' }}</h3></div>
              <button type="button" class="icon-btn" (click)="closeForm()"><span class="material-icons">close</span></button>
            </header>
            <form (ngSubmit)="save()" class="event-form">
              <div class="ev-modal-body">
                <div class="form-grid">
                  <label class="span-2"><span>Title *</span><input [(ngModel)]="form.title" name="title" required placeholder="Event title" /></label>
                  <label><span>Event Type</span><select [(ngModel)]="form.eventType" name="eventType">@for (t of types; track t) { <option [value]="t">{{ t | titlecase }}</option> }</select></label>

                  <label class="span-3"><span>Description</span><textarea rows="2" [(ngModel)]="form.description" name="description" placeholder="Event description"></textarea></label>

                  <label><span>Category</span><select [(ngModel)]="form.category" name="category"><option value="">Uncategorised</option>@for (c of categories; track c) { <option [value]="c">{{ c }}</option> }</select></label>
                  <label><span>Status</span><select [(ngModel)]="form.status" name="status">@for (s of statuses; track s) { <option [value]="s">{{ s | titlecase }}</option> }</select></label>
                  <label><span>Visibility</span><select [(ngModel)]="form.visibility" name="visibility"><option value="PUBLIC">Public</option><option value="INTERNAL">Internal</option><option value="PRIVATE">Private</option></select></label>

                  <label><span>Start Date *</span><input type="date" [(ngModel)]="form.startDate" name="startDate" required /></label>
                  <label><span>Start Time</span><input type="time" [(ngModel)]="form.startTime" name="startTime" [disabled]="form.allDay" /></label>
                  <label><span>End Date</span><input type="date" [(ngModel)]="form.endDate" name="endDate" /></label>

                  <label><span>End Time</span><input type="time" [(ngModel)]="form.endTime" name="endTime" [disabled]="form.allDay" /></label>
                  <label class="check-label"><input type="checkbox" [(ngModel)]="form.allDay" name="allDay" /> <span>All-day event</span></label>
                  <label class="color-label"><span>Colour</span><input class="color-input" type="color" [(ngModel)]="form.color" name="color" /></label>

                  <label><span>Venue</span><input [(ngModel)]="form.venue" name="venue" placeholder="Venue" /></label>
                  <label><span>Organizer</span><input [(ngModel)]="form.organizer" name="organizer" placeholder="Organizer" /></label>
                  <label><span>Organizer Email</span><input type="email" [(ngModel)]="form.organizerEmail" name="organizerEmail" placeholder="email@edupack.local" /></label>

                  <label><span>Department</span><input [(ngModel)]="form.department" name="department" placeholder="Department" /></label>
                  <label><span>Campus</span><input [(ngModel)]="form.campusName" name="campusName" placeholder="Campus" /></label>
                  <label><span>Capacity</span><input type="number" min="0" [(ngModel)]="form.capacity" name="capacity" placeholder="Unlimited" /></label>

                  <label><span>Registration Deadline</span><input type="date" [(ngModel)]="form.registrationDeadline" name="registrationDeadline" /></label>
                  <label class="check-label"><input type="checkbox" [(ngModel)]="form.requiresRegistration" name="requiresRegistration" /> <span>Requires registration</span></label>
                  <label class="span-3"><span>Notes</span><textarea rows="2" [(ngModel)]="form.notes" name="notes" placeholder="Internal notes"></textarea></label>
                </div>
                @if (formError) { <div class="form-error">{{ formError }}</div> }
              </div>
              <footer class="modal-actions">
                <button type="button" class="btn ghost" (click)="closeForm()">Cancel</button>
                <button type="submit" class="btn primary" [disabled]="saving || !form.title || !form.startDate">{{ saving ? 'Saving...' : 'Save Event' }}</button>
              </footer>
            </form>
          </div>
        </div>
      }

      @if (detail) {
        <div class="modal-backdrop" appPortalToBody (click)="closeDetails()">
          <div class="modal-card wide" (click)="$event.stopPropagation()">
            <header class="modal-head">
              <div><span class="eyebrow">{{ detail.eventType }} Â· {{ detail.category || 'General' }}</span><h3>{{ detail.title }}</h3></div>
              <button type="button" class="icon-btn" (click)="closeDetails()"><span class="material-icons">close</span></button>
            </header>
            <div class="chips">
              <span class="status-chip" [ngClass]="(detail.status || '').toLowerCase()">{{ detail.status }}</span>
              <span class="type-chip">{{ detail.visibility }}</span>
              <span class="type-chip" *ngIf="detail.campusName">{{ detail.campusName }}</span>
              <span class="type-chip" *ngIf="detail.requiresRegistration">Registration required</span>
            </div>
            <p class="detail-desc">{{ detail.description || 'No description provided.' }}</p>
            <dl class="detail-grid">
              <div><dt>Start</dt><dd>{{ detail.startDateTime | date: 'EEEE, dd MMM yyyy HH:mm' }}</dd></div>
              <div><dt>End</dt><dd>{{ detail.endDateTime ? (detail.endDateTime | date: 'EEEE, dd MMM yyyy HH:mm') : 'â€”' }}</dd></div>
              <div><dt>Venue</dt><dd>{{ detail.venue || 'â€”' }}</dd></div>
              <div><dt>Organizer</dt><dd>{{ detail.organizer || 'â€”' }}<span *ngIf="detail.organizerEmail"> Â· {{ detail.organizerEmail }}</span></dd></div>
              <div><dt>Department</dt><dd>{{ detail.department || 'â€”' }}</dd></div>
              <div><dt>Registration deadline</dt><dd>{{ detail.registrationDeadline ? (detail.registrationDeadline | date: 'dd MMM yyyy') : 'â€”' }}</dd></div>
              <div><dt>Attendance</dt><dd>{{ detail.registeredCount || 0 }} / {{ detail.capacity || 'âˆž' }}</dd></div>
              <div><dt>Notes</dt><dd>{{ detail.notes || 'â€”' }}</dd></div>
            </dl>

            <div class="attendees-head">
              <div><span class="sub-title">Registrations ({{ detail.registrations?.length || 0 }})</span></div>
              <button type="button" class="mini-btn" (click)="editSelected()">Edit Event</button>
            </div>
            <div class="add-attendee">
              <input [(ngModel)]="attendeeForm.attendeeName" name="attendeeName" placeholder="Attendee name *" />
              <input [(ngModel)]="attendeeForm.email" name="attendeeEmail" placeholder="Email" />
              <input [(ngModel)]="attendeeForm.phone" name="attendeePhone" placeholder="Phone" />
              <input [(ngModel)]="attendeeForm.organization" name="attendeeOrg" placeholder="Organization" />
              <button type="button" class="btn primary small" [disabled]="addingAttendee || !attendeeForm.attendeeName" (click)="addAttendee()">{{ addingAttendee ? 'Adding...' : 'Add Attendee' }}</button>
            </div>
            @if (detailError) { <div class="form-error">{{ detailError }}</div> }
            @if (!detail.registrations?.length) {
              <p class="empty">No registrations yet for this event.</p>
            } @else {
              <div class="reg-list">
                @for (reg of detail.registrations; track reg.id) {
                  <div class="reg-row">
                    <div class="reg-main"><strong>{{ reg.attendeeName }}</strong><small>{{ reg.email || 'â€”' }} Â· {{ reg.phone || 'â€”' }} Â· {{ reg.organization || 'â€”' }}</small></div>
                    <span class="status-chip" [ngClass]="(reg.status || '').toLowerCase()">{{ reg.status }}</span>
                    <div class="reg-actions">
                      @if (reg.status !== 'ATTENDED') { <button type="button" class="mini-btn" (click)="setRegStatus(reg, 'ATTENDED')">Attend</button> }
                      @if (reg.status !== 'CANCELLED') { <button type="button" class="mini-btn" (click)="setRegStatus(reg, 'CANCELLED')">Cancel</button> }
                      <button type="button" class="mini-btn danger" (click)="deleteReg(reg)">Remove</button>
                    </div>
                  </div>
                }
              </div>
            }
            <footer class="modal-actions"><button type="button" class="btn ghost" (click)="closeDetails()">Close</button></footer>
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
    .btn.small { height: 30px; padding: 0 10px; font-size: 10.5px; }
    .btn .material-icons { font-size: 16px; }
    .btn.primary { background: linear-gradient(135deg, #7c3aed, #2563eb); color: #fff; }
    .btn.primary:disabled { opacity: .5; cursor: default; }
    .btn.ghost { background: rgba(148,163,184,.08); border-color: rgba(148,163,184,.28); color: #cbd5e1; }
    .toolbar { display: flex; gap: 7px; flex-wrap: wrap; align-items: center; }
    .search-input, .select-input, .event-form input, .event-form select, .event-form textarea, .add-attendee input { height: 34px; padding: 0 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,.26); background: rgba(15,23,42,.6); color: #e2e8f0; font-size: 11.5px; outline: none; font-family: inherit; }
    .search-input { flex: 1; min-width: 200px; max-width: 340px; }
    .state-card { display: flex; align-items: center; gap: 9px; padding: 18px; border-radius: 12px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.55); font-size: 12px; color: #cbd5e1; }
    .state-card.error { justify-content: space-between; color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .empty-state { justify-content: center; gap: 12px; flex-wrap: wrap; }
    .empty-state > .material-icons { font-size: 30px; color: #a78bfa; }
    .empty-state strong { display: block; color: #f1f5f9; font-size: 13px; }
    .empty-state p { margin: 2px 0 0; font-size: 11px; color: #94a3b8; }
    .spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #a78bfa; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 11px; }
    .event-card { display: flex; flex-direction: column; gap: 9px; padding: 13px; border-radius: 12px; border: 1px solid rgba(148,163,184,.18); border-top: 3px solid #7c3aed; background: linear-gradient(160deg, rgba(30,41,82,.55), rgba(15,23,42,.72)); }
    .card-head { display: flex; gap: 10px; align-items: flex-start; }
    .date-box { width: 50px; padding: 6px 4px; border-radius: 9px; background: rgba(139,92,246,.14); border: 1px solid rgba(139,92,246,.32); display: flex; flex-direction: column; align-items: center; flex: none; }
    .date-box strong { font-size: 17px; color: #f8fafc; line-height: 1.05; }
    .date-box span { font-size: 8px; text-transform: uppercase; color: #c4b5fd; font-weight: 700; }
    .card-title { min-width: 0; }
    .card-title h3 { margin: 0 0 4px; font-size: 13px; color: #f8fafc; font-weight: 750; }
    .chips { display: flex; flex-wrap: wrap; gap: 4px; }
    .type-chip, .status-chip { padding: 2px 8px; border-radius: 999px; font-size: 8.5px; font-weight: 750; letter-spacing: .04em; text-transform: uppercase; background: rgba(148,163,184,.13); border: 1px solid rgba(148,163,184,.26); color: #cbd5e1; white-space: nowrap; }
    .type-chip { color: #c4b5fd; border-color: rgba(139,92,246,.34); background: rgba(139,92,246,.12); }
    .status-chip.confirmed, .status-chip.attended, .status-chip.completed, .status-chip.registered { background: rgba(34,197,94,.14); border-color: rgba(34,197,94,.36); color: #86efac; }
    .status-chip.planned { background: rgba(56,189,248,.13); border-color: rgba(56,189,248,.34); color: #7dd3fc; }
    .status-chip.cancelled { background: rgba(239,68,68,.14); border-color: rgba(239,68,68,.36); color: #fca5a5; }
    .status-chip.ongoing { background: rgba(245,158,11,.14); border-color: rgba(245,158,11,.36); color: #fcd34d; }
    .desc { margin: 0; font-size: 10.5px; color: #94a3b8; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .meta-list { display: flex; flex-wrap: wrap; gap: 6px 11px; font-size: 9.5px; color: #94a3b8; }
    .meta-list span { display: inline-flex; align-items: center; gap: 3px; }
    .meta-list .material-icons { font-size: 13px; color: #a78bfa; }
    .card-actions { display: flex; justify-content: space-between; align-items: center; gap: 7px; padding-top: 8px; border-top: 1px solid rgba(148,163,184,.12); flex-wrap: wrap; }
    .details-link { display: inline-flex; align-items: center; gap: 3px; border: none; background: transparent; color: #93c5fd; font-size: 10.5px; font-weight: 650; cursor: pointer; padding: 0; }
    .details-link .material-icons { font-size: 15px; }
    .action-buttons { display: flex; gap: 4px; }
    .mini-btn { height: 26px; padding: 0 8px; border-radius: 6px; border: 1px solid rgba(148,163,184,.28); background: rgba(148,163,184,.07); color: #cbd5e1; font-size: 9.5px; font-weight: 650; cursor: pointer; white-space: nowrap; }
    .mini-btn.danger { color: #fca5a5; border-color: rgba(239,68,68,.35); background: rgba(239,68,68,.08); }
    .modal-backdrop { position: fixed; inset: 0; z-index: 20000; background: rgba(2,6,23,.68); display: grid; place-items: center; padding: 18px; }
    .modal-card { width: min(600px, 96vw); max-height: calc(100dvh - 32px); overflow-y: auto; padding: 0; border-radius: 14px; border: 1px solid rgba(148,163,184,.24); background: #0f172a; box-shadow: 0 24px 60px rgba(2,6,23,.65); display: flex; flex-direction: column; gap: 0; }
    .modal-card.wide { width: min(980px, 96vw); }
    .ev-form-modal { overflow: hidden !important; }
    .modal-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 9px; position: sticky; top: 0; z-index: 8; flex: 0 0 auto; padding: 16px 18px; background: #0f172a; border-bottom: 1px solid rgba(148,163,184,.18); }
    .eyebrow { font-size: 9px; text-transform: uppercase; letter-spacing: .08em; color: #a78bfa; font-weight: 750; }
    .modal-head h3 { margin: 2px 0 0; font-size: 16px; color: #f8fafc; }
    .icon-btn { width: 28px; height: 28px; border-radius: 7px; border: 1px solid rgba(148,163,184,.25); background: transparent; color: #94a3b8; cursor: pointer; display: grid; place-items: center; }
    .icon-btn .material-icons { font-size: 16px; }
    .event-form { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; overflow: hidden; }
    .ev-modal-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 16px 18px; overscroll-behavior: contain; }
    .form-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px 14px; align-items: start; }
    .form-grid label { display: flex; flex-direction: column; gap: 4px; font-size: 9px; text-transform: uppercase; letter-spacing: .05em; color: #94a3b8; font-weight: 650; min-width: 0; }
    .form-grid label > span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .form-grid .span-2 { grid-column: span 2; }
    .form-grid .span-3 { grid-column: 1 / -1; }
    .form-grid label.check-label { flex-direction: row; align-items: center; gap: 7px; align-self: end; min-height: 34px; padding: 0 2px; text-transform: none; letter-spacing: 0; font-size: 10.5px; color: #cbd5e1; }
    .form-grid label.check-label input[type="checkbox"] { width: 15px; height: 15px; flex: none; accent-color: #6366f1; }
    .form-grid .color-label { max-width: 130px; }
    .form-grid .color-input { width: 58px; height: 34px; padding: 3px; cursor: pointer; }
    .form-grid input, .form-grid select, .form-grid textarea { width: 100%; box-sizing: border-box; }
    .form-grid textarea { padding: 8px 10px; resize: vertical; }
    .form-error { margin-top: 10px; padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(239,68,68,.35); background: rgba(239,68,68,.1); color: #fca5a5; font-size: 10.5px; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 18px; position: sticky; bottom: 0; z-index: 8; flex: 0 0 auto; background: #0f172a; border-top: 1px solid rgba(148,163,184,.18); }
    .detail-desc { margin: 0; font-size: 12px; line-height: 1.5; color: #cbd5e1; }
    .detail-grid { margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 9px 13px; }
    .detail-grid > div { display: flex; flex-direction: column; gap: 2px; padding-bottom: 6px; border-bottom: 1px solid rgba(148,163,184,.12); }
    .detail-grid dt { font-size: 9px; text-transform: uppercase; letter-spacing: .06em; color: #94a3b8; font-weight: 650; }
    .detail-grid dd { margin: 0; font-size: 11px; color: #e2e8f0; font-weight: 600; }
    .attendees-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .sub-title { font-size: 9.5px; text-transform: uppercase; letter-spacing: .06em; color: #94a3b8; font-weight: 650; }
    .add-attendee { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; padding: 8px; border-radius: 9px; border: 1px solid rgba(148,163,184,.16); background: rgba(148,163,184,.04); }
    .add-attendee input { flex: 1; min-width: 120px; height: 30px; font-size: 10.5px; }
    .reg-list { display: flex; flex-direction: column; gap: 5px; max-height: 230px; overflow: auto; }
    .reg-row { display: flex; align-items: center; gap: 8px; padding: 7px 8px; border-radius: 8px; border: 1px solid rgba(148,163,184,.14); background: rgba(148,163,184,.04); flex-wrap: wrap; }
    .reg-main { flex: 1; min-width: 150px; display: flex; flex-direction: column; }
    .reg-main strong { font-size: 11px; color: #f1f5f9; }
    .reg-main small { font-size: 9.5px; color: #94a3b8; }
    .reg-actions { display: flex; gap: 4px; }
    .empty { margin: 0; padding: 14px; text-align: center; font-size: 11px; color: #94a3b8; }
    @media (max-width: 900px) { .form-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (max-width: 620px) { .form-grid { grid-template-columns: 1fr; } .form-grid .span-2, .form-grid .span-3 { grid-column: span 1; } }
  `]
})
export class EventListComponent implements OnInit {
  private readonly service = inject(EventManagementService);

  events: EventItem[] = [];
  types: string[] = ['MEETING', 'CONFERENCE', 'WORKSHOP', 'ACADEMIC', 'SPORTS', 'CULTURAL', 'CEREMONY', 'OTHER'];
  categories: string[] = ['Academic', 'Administration', 'Student Affairs', 'Research', 'Community', 'Sports & Culture', 'Governance', 'Other'];
  statuses: string[] = ['PLANNED', 'CONFIRMED', 'ONGOING', 'COMPLETED', 'CANCELLED'];
  loading = true;
  error = '';
  search = '';
  filterType = 'ALL';
  filterStatus = 'ALL';

  formOpen = false;
  editingId: number | null = null;
  saving = false;
  formError = '';
  form: any = this.emptyForm();

  detail: EventItem | null = null;
  detailError = '';
  attendeeForm = { attendeeName: '', email: '', phone: '', organization: '' };
  addingAttendee = false;

  ngOnInit(): void {
    this.loadMeta();
    this.load();
  }

  loadMeta(): void {
    this.service.categories().subscribe({
      next: meta => {
        if (meta?.types?.length) this.types = meta.types;
        if (meta?.categories?.length) this.categories = meta.categories;
        if (meta?.statuses?.length) this.statuses = meta.statuses;
      },
      error: () => {}
    });
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.service.list({ status: this.filterStatus, type: this.filterType, search: this.search.trim() }).subscribe({
      next: events => { this.events = events || []; this.loading = false; },
      error: err => { this.loading = false; this.error = err?.error?.message || 'Could not load events.'; }
    });
  }

  resetFilters(): void {
    this.search = '';
    this.filterType = 'ALL';
    this.filterStatus = 'ALL';
    this.load();
  }

  emptyForm(): any {
    return {
      title: '', description: '', eventType: 'MEETING', category: 'Academic', startDate: '', startTime: '09:00',
      endDate: '', endTime: '11:00', allDay: false, venue: '', organizer: '', organizerEmail: '', department: '',
      campusName: '', visibility: 'PUBLIC', status: 'PLANNED', capacity: null, requiresRegistration: false,
      registrationDeadline: '', color: '#7c3aed', notes: ''
    };
  }

  openCreate(): void {
    this.editingId = null;
    this.form = this.emptyForm();
    this.formError = '';
    this.formOpen = true;
  }

  openEdit(event: EventItem): void {
    const start = new Date(event.startDateTime);
    const end = event.endDateTime ? new Date(event.endDateTime) : null;
    this.editingId = event.id;
    this.form = {
      title: event.title || '',
      description: event.description || '',
      eventType: event.eventType || 'MEETING',
      category: event.category || '',
      startDate: this.toDateInput(start),
      startTime: this.toTimeInput(start, '09:00'),
      endDate: end ? this.toDateInput(end) : this.toDateInput(start),
      endTime: end ? this.toTimeInput(end, '11:00') : '11:00',
      allDay: !!event.allDay,
      venue: event.venue || '',
      organizer: event.organizer || '',
      organizerEmail: event.organizerEmail || '',
      department: event.department || '',
      campusName: event.campusName || '',
      visibility: event.visibility || 'PUBLIC',
      status: event.status || 'PLANNED',
      capacity: event.capacity ?? null,
      requiresRegistration: !!event.requiresRegistration,
      registrationDeadline: event.registrationDeadline ? String(event.registrationDeadline).substring(0, 10) : '',
      color: event.color || '#7c3aed',
      notes: event.notes || ''
    };
    this.formError = '';
    this.formOpen = true;
    this.closeDetails();
  }

  closeForm(): void {
    this.formOpen = false;
    this.saving = false;
  }

  save(): void {
    if (!this.form.title || !this.form.startDate) {
      this.formError = 'Title and start date are required.';
      return;
    }
    const startTime = this.form.allDay ? '00:00' : (this.form.startTime || '09:00');
    const endTime = this.form.allDay ? '23:59' : (this.form.endTime || '11:00');
    const payload = {
      ...this.form,
      startDateTime: `${this.form.startDate}T${startTime}:00`,
      endDateTime: `${this.form.endDate || this.form.startDate}T${endTime}:00`,
      capacity: this.form.capacity === '' || this.form.capacity === null ? null : Number(this.form.capacity),
      registrationDeadline: this.form.registrationDeadline || null
    };
    this.saving = true;
    this.formError = '';
    const request = this.editingId ? this.service.update(this.editingId, payload) : this.service.create(payload);
    request.subscribe({
      next: () => { this.saving = false; this.closeForm(); this.load(); },
      error: err => { this.saving = false; this.formError = err?.error?.message || 'Could not save event.'; }
    });
  }

  deleteEvent(event: EventItem): void {
    if (!confirm(`Delete event "${event.title}"?`)) return;
    this.service.remove(event.id).subscribe({
      next: () => this.load(),
      error: err => { this.error = err?.error?.message || 'Could not delete event.'; }
    });
  }

  viewDetails(event: EventItem): void {
    this.detailError = '';
    this.detail = null;
    this.service.detail(event.id).subscribe({
      next: detail => {
        this.detail = detail;
        this.attendeeForm = { attendeeName: '', email: '', phone: '', organization: '' };
      },
      error: err => { this.error = err?.error?.message || 'Could not load event details.'; }
    });
  }

  closeDetails(): void {
    this.detail = null;
    this.detailError = '';
  }

  editSelected(): void {
    if (this.detail) this.openEdit(this.detail);
  }

  addAttendee(): void {
    if (!this.detail || !this.attendeeForm.attendeeName.trim()) return;
    this.addingAttendee = true;
    this.detailError = '';
    this.service.createRegistration({ eventId: this.detail.id, ...this.attendeeForm }).subscribe({
      next: () => {
        this.addingAttendee = false;
        this.attendeeForm = { attendeeName: '', email: '', phone: '', organization: '' };
        this.viewDetails(this.detail!);
        this.load();
      },
      error: err => { this.addingAttendee = false; this.detailError = err?.error?.message || 'Could not add attendee.'; }
    });
  }

  setRegStatus(reg: EventRegistration, status: string): void {
    this.service.updateRegistrationStatus(reg.id, status).subscribe({
      next: () => { if (this.detail) this.viewDetails(this.detail); this.load(); },
      error: err => { this.detailError = err?.error?.message || 'Could not update registration.'; }
    });
  }

  deleteReg(reg: EventRegistration): void {
    if (!confirm(`Remove registration for ${reg.attendeeName}?`)) return;
    this.service.deleteRegistration(reg.id).subscribe({
      next: () => { if (this.detail) this.viewDetails(this.detail); this.load(); },
      error: err => { this.detailError = err?.error?.message || 'Could not remove registration.'; }
    });
  }

  toDateInput(date: Date): string {
    if (isNaN(date.getTime())) return '';
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  toTimeInput(date: Date, fallback: string): string {
    if (isNaN(date.getTime())) return fallback;
    return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  }
}




