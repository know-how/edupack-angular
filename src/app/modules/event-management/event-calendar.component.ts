import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortalToBodyDirective } from '../../utilities/directives/portal-to-body.directive';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { CalendarItem, EventItem, EventManagementService } from './event-management.service';
import { ModuleNavigationService } from '../../core/services/module-navigation.service';

interface CalendarDay {
  date: Date;
  dateStr: string;
  dayNumber: number;
  inMonth: boolean;
  isToday: boolean;
  items: CalendarItem[];
}

@Component({
  selector: 'app-event-calendar',
  standalone: true,
  imports: [CommonModule, PortalToBodyDirective, BreadcrumbComponent],
  template: `
    <main class="pageWrapper ev-page">
      <app-breadcrumb [title]="'Event Calendar'" [breadcrumb]="['Events', 'Calendar']"></app-breadcrumb>

      <header class="page-head">
        <div class="title-block">
          <span class="title-icon"><span class="material-icons">calendar_month</span></span>
          <div><h2>Institutional Calendar</h2><p>Events, employee leave, semester dates, payroll schedules, projects and onboarding deadlines.</p></div>
        </div>
        <div class="head-actions">
          <button type="button" class="btn ghost" (click)="go('/events/list')"><span class="material-icons">event_note</span> Events List</button>
          <button type="button" class="btn primary" (click)="load()"><span class="material-icons">refresh</span> Refresh</button>
        </div>
      </header>

      <section class="filter-row">
        <span class="filter-label">Show</span>
        @for (type of visibleTypes; track type) {
          <button type="button" class="filter-chip" [class.active]="selectedTypes.includes(type)" [style.border-color]="selectedTypes.includes(type) ? typeColor(type) : null" (click)="toggleType(type)">
            <span class="dot" [style.background]="typeColor(type)"></span>{{ typeLabel(type) }}
          </button>
        }
        <span class="permission-note" *ngIf="!canViewHr"><span class="material-icons">lock</span> Only items permitted for your user groups are shown. Own upcoming leave, allowed events and public holidays are always visible.</span>
      </section>

      @if (loading) {
        <div class="state-card"><span class="spinner"></span> Loading calendar...</div>
      } @else if (error) {
        <div class="state-card error"><span>{{ error }}</span><button type="button" class="btn ghost" (click)="load()">Retry</button></div>
      } @else {
        <div class="cal-layout">
          <section class="cal-panel">
            <header class="month-head">
              <button type="button" class="nav-btn" (click)="previousMonth()"><span class="material-icons">chevron_left</span></button>
              <div class="month-title">
                <h3>{{ monthTitle }}</h3>
                <button type="button" class="today-btn" (click)="goToday()">Today</button>
              </div>
              <button type="button" class="nav-btn" (click)="nextMonth()"><span class="material-icons">chevron_right</span></button>
            </header>
            <div class="weekdays">
              @for (d of weekDays; track d) { <span>{{ d }}</span> }
            </div>
            <div class="days-grid">
              @for (day of monthDays; track day.dateStr) {
                <button type="button" class="day-cell" [class.out-month]="!day.inMonth" [class.today]="day.isToday" [class.selected]="day.dateStr === selectedDateStr" (click)="selectDay(day)">
                  <span class="day-number">{{ day.dayNumber }}</span>
                  <span class="dots">
                    @for (item of day.items.slice(0, 4); track item.id) {
                      <span class="dot" [style.background]="item.color || typeColor(item.type)"></span>
                    }
                  </span>
                  @if (day.items.length > 4) { <small class="more">+{{ day.items.length - 4 }}</small> }
                </button>
              }
            </div>
          </section>

          <aside class="day-panel">
            @if (!selectedDateStr) {
              <div class="day-empty">
                <span class="material-icons">touch_app</span>
                <h3>Select a date</h3>
                <p>Click any date on the calendar to view events, employee leave, semester milestones, payroll schedules and more.</p>
              </div>
            } @else {
              <header class="day-head">
                <div>
                  <span class="eyebrow">Selected date</span>
                  <h3>{{ selectedDate | date: 'EEEE, dd MMMM yyyy' }}</h3>
                </div>
                <span class="count-chip">{{ selectedItems.length }} item{{ selectedItems.length === 1 ? '' : 's' }}</span>
              </header>

              @if (!selectedItems.length) {
                <div class="day-empty compact">
                  <span class="material-icons">event_busy</span>
                  <h3>No scheduled items</h3>
                  <p>Nothing is scheduled for this date.</p>
                </div>
              } @else {
                <div class="day-items">
                  @for (item of selectedItems; track item.id) {
                    <article class="day-item" [style.border-left-color]="item.color || typeColor(item.type)">
                      <div class="item-top">
                        <span class="type-badge" [style.background]="(item.color || typeColor(item.type)) + '22'" [style.color]="item.color || typeColor(item.type)">{{ typeLabel(item.type) }}</span>
                        <span class="time-text">{{ item.allDay ? 'All day' : (formatTime(item.startTime) + ' - ' + formatTime(item.endTime)) }}</span>
                      </div>
                      <h4>{{ item.title }}</h4>
                      @if (item.description) { <p>{{ item.description }}</p> }
                      <div class="item-meta">
                        @if (item.venue) { <span><span class="material-icons">place</span>{{ item.venue }}</span> }
                        @if (item.status) { <span class="status-pill">{{ item.status }}</span> }
                      </div>
                      <button type="button" class="details-link" (click)="openDetails(item)">
                        View more details <span class="material-icons">arrow_forward</span>
                      </button>
                    </article>
                  }
                </div>
              }
            }
          </aside>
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
              <span class="type-chip" *ngIf="selectedEvent.campusName">{{ selectedEvent.campusName }}</span>
            </div>
            <p class="detail-desc">{{ selectedEvent.description || 'No description provided.' }}</p>
            <dl class="detail-grid">
              <div><dt>Start</dt><dd>{{ selectedEvent.startDateTime | date: 'EEEE, dd MMM yyyy HH:mm' }}</dd></div>
              <div><dt>End</dt><dd>{{ selectedEvent.endDateTime ? (selectedEvent.endDateTime | date: 'EEEE, dd MMM yyyy HH:mm') : 'â€”' }}</dd></div>
              <div><dt>Venue</dt><dd>{{ selectedEvent.venue || 'â€”' }}</dd></div>
              <div><dt>Organizer</dt><dd>{{ selectedEvent.organizer || 'â€”' }}</dd></div>
              <div><dt>Department</dt><dd>{{ selectedEvent.department || 'â€”' }}</dd></div>
              <div><dt>Attendance</dt><dd>{{ selectedEvent.registeredCount || 0 }} / {{ selectedEvent.capacity || 'âˆž' }}</dd></div>
            </dl>
            @if (selectedEvent.registrations?.length) {
              <div class="sub-title">Registered attendees</div>
              <div class="reg-list">
                @for (reg of selectedEvent.registrations; track reg.id) {
                  <div class="reg-row"><strong>{{ reg.attendeeName }}</strong><span>{{ reg.email || 'â€”' }}</span><span class="status-chip">{{ reg.status }}</span></div>
                }
              </div>
            }
            <footer class="modal-actions">
              <button type="button" class="btn ghost" (click)="selectedEvent = null">Close</button>
              <button type="button" class="btn primary" (click)="go('/events/list')"><span class="material-icons">open_in_new</span> Open Events List</button>
            </footer>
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
    .head-actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .btn { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 13px; border-radius: 8px; border: 1px solid transparent; font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .btn .material-icons { font-size: 16px; }
    .btn.primary { background: linear-gradient(135deg, #7c3aed, #2563eb); color: #fff; }
    .btn.ghost { background: rgba(148,163,184,.08); border-color: rgba(148,163,184,.28); color: #cbd5e1; }
    .filter-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .filter-label { font-size: 9.5px; text-transform: uppercase; letter-spacing: .07em; color: #94a3b8; font-weight: 650; margin-right: 2px; }
    .filter-chip { display: inline-flex; align-items: center; gap: 5px; height: 27px; padding: 0 9px; border-radius: 999px; border: 1px solid rgba(148,163,184,.25); background: rgba(148,163,184,.06); color: #94a3b8; font-size: 10px; font-weight: 650; cursor: pointer; }
    .filter-chip.active { color: #f1f5f9; background: rgba(148,163,184,.12); }
    .dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; }
    .permission-note { display: inline-flex; align-items: center; gap: 4px; margin-left: auto; font-size: 10px; color: #fcd34d; }
    .permission-note .material-icons { font-size: 14px; }
    .state-card { display: flex; align-items: center; gap: 9px; padding: 18px; border-radius: 12px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.55); font-size: 12px; color: #cbd5e1; }
    .state-card.error { justify-content: space-between; color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #a78bfa; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .cal-layout { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(280px, 1fr); gap: 12px; align-items: start; }
    .cal-panel, .day-panel { padding: 14px; border-radius: 13px; border: 1px solid rgba(148,163,184,.18); background: rgba(15,23,42,.55); }
    .month-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .month-title { display: flex; align-items: center; gap: 8px; }
    .month-title h3 { margin: 0; font-size: 14px; color: #f8fafc; font-weight: 750; }
    .today-btn { height: 23px; padding: 0 8px; border-radius: 999px; border: 1px solid rgba(139,92,246,.4); background: rgba(139,92,246,.14); color: #c4b5fd; font-size: 9px; font-weight: 700; text-transform: uppercase; cursor: pointer; }
    .nav-btn { width: 30px; height: 30px; border-radius: 8px; border: 1px solid rgba(148,163,184,.25); background: rgba(148,163,184,.06); color: #cbd5e1; cursor: pointer; display: grid; place-items: center; }
    .nav-btn .material-icons { font-size: 18px; }
    .weekdays { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-bottom: 4px; }
    .weekdays span { text-align: center; font-size: 9px; text-transform: uppercase; letter-spacing: .05em; color: #94a3b8; font-weight: 650; padding: 3px 0; }
    .days-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
    .day-cell { position: relative; min-height: 62px; padding: 6px; border-radius: 9px; border: 1px solid transparent; background: rgba(148,163,184,.04); color: #e2e8f0; text-align: left; display: flex; flex-direction: column; gap: 5px; cursor: pointer; transition: background .15s, border-color .15s; }
    .day-cell:hover { background: rgba(139,92,246,.12); border-color: rgba(139,92,246,.3); }
    .day-cell.out-month { opacity: .32; }
    .day-cell.today { border-color: rgba(56,189,248,.55); background: rgba(56,189,248,.1); }
    .day-cell.selected { border-color: #a78bfa; background: rgba(139,92,246,.2); box-shadow: 0 0 0 2px rgba(139,92,246,.15); }
    .day-number { font-size: 11px; font-weight: 650; }
    .dots { display: flex; flex-wrap: wrap; gap: 2px; }
    .more { font-size: 8px; color: #93c5fd; }
    .day-panel { display: flex; flex-direction: column; gap: 10px; min-height: 260px; }
    .day-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
    .eyebrow { font-size: 9px; text-transform: uppercase; letter-spacing: .08em; color: #a78bfa; font-weight: 750; }
    .day-head h3 { margin: 2px 0 0; font-size: 13px; color: #f8fafc; font-weight: 750; }
    .count-chip { padding: 2px 8px; border-radius: 999px; background: rgba(139,92,246,.14); border: 1px solid rgba(139,92,246,.35); color: #c4b5fd; font-size: 9px; font-weight: 700; white-space: nowrap; }
    .day-empty { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; padding: 36px 14px; color: #94a3b8; }
    .day-empty.compact { padding: 22px 8px; }
    .day-empty .material-icons { font-size: 36px; opacity: .55; color: #a78bfa; }
    .day-empty h3 { margin: 0; font-size: 12.5px; color: #e2e8f0; }
    .day-empty p { margin: 0; font-size: 10.5px; line-height: 1.45; max-width: 230px; }
    .day-items { display: flex; flex-direction: column; gap: 8px; max-height: 480px; overflow: auto; padding-right: 2px; }
    .day-item { display: flex; flex-direction: column; gap: 5px; padding: 10px; border-radius: 10px; border: 1px solid rgba(148,163,184,.14); border-left: 4px solid #8b5cf6; background: rgba(148,163,184,.04); }
    .item-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; }
    .type-badge { padding: 1px 7px; border-radius: 999px; font-size: 8px; font-weight: 750; text-transform: uppercase; letter-spacing: .04em; }
    .time-text { font-size: 9px; color: #94a3b8; }
    .day-item h4 { margin: 0; font-size: 11.5px; color: #f8fafc; font-weight: 700; }
    .day-item p { margin: 0; font-size: 10px; color: #94a3b8; line-height: 1.4; }
    .item-meta { display: flex; gap: 7px; flex-wrap: wrap; align-items: center; font-size: 9px; color: #94a3b8; }
    .item-meta span { display: inline-flex; align-items: center; gap: 2px; }
    .item-meta .material-icons { font-size: 12px; }
    .status-pill { padding: 1px 6px; border-radius: 999px; background: rgba(148,163,184,.12); border: 1px solid rgba(148,163,184,.24); font-size: 8px; font-weight: 700; text-transform: uppercase; }
    .details-link { display: inline-flex; align-items: center; gap: 3px; align-self: flex-start; border: none; background: transparent; color: #93c5fd; font-size: 10px; font-weight: 650; cursor: pointer; padding: 0; margin-top: 2px; }
    .details-link .material-icons { font-size: 14px; }
    .modal-backdrop { position: fixed; inset: 0; z-index: 20000; background: rgba(2,6,23,.68); display: grid; place-items: center; padding: 18px; }
    .modal-card { width: min(640px, 96vw); max-height: 88vh; overflow: auto; padding: 17px; border-radius: 14px; border: 1px solid rgba(148,163,184,.24); background: #0f172a; box-shadow: 0 24px 60px rgba(2,6,23,.65); display: flex; flex-direction: column; gap: 11px; }
    .modal-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 9px; }
    .modal-head h3 { margin: 2px 0 0; font-size: 16px; color: #f8fafc; }
    .icon-btn { width: 28px; height: 28px; border-radius: 7px; border: 1px solid rgba(148,163,184,.25); background: transparent; color: #94a3b8; cursor: pointer; display: grid; place-items: center; }
    .icon-btn .material-icons { font-size: 16px; }
    .chips { display: flex; gap: 5px; flex-wrap: wrap; }
    .status-chip, .type-chip { padding: 2px 8px; border-radius: 999px; font-size: 8.5px; font-weight: 750; letter-spacing: .04em; text-transform: uppercase; background: rgba(148,163,184,.14); border: 1px solid rgba(148,163,184,.28); color: #cbd5e1; }
    .type-chip { color: #c4b5fd; border-color: rgba(139,92,246,.35); background: rgba(139,92,246,.13); }
    .status-chip.confirmed, .status-chip.completed { background: rgba(34,197,94,.14); color: #86efac; }
    .status-chip.cancelled { background: rgba(239,68,68,.14); color: #fca5a5; }
    .detail-desc { margin: 0; font-size: 12px; line-height: 1.5; color: #cbd5e1; }
    .detail-grid { margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 9px 13px; }
    .detail-grid > div { display: flex; flex-direction: column; gap: 2px; padding-bottom: 6px; border-bottom: 1px solid rgba(148,163,184,.12); }
    .detail-grid dt { font-size: 9px; text-transform: uppercase; letter-spacing: .06em; color: #94a3b8; font-weight: 650; }
    .detail-grid dd { margin: 0; font-size: 11px; color: #e2e8f0; font-weight: 600; }
    .sub-title { font-size: 9.5px; text-transform: uppercase; letter-spacing: .06em; color: #94a3b8; font-weight: 650; }
    .reg-list { display: flex; flex-direction: column; gap: 5px; max-height: 150px; overflow: auto; }
    .reg-row { display: flex; gap: 8px; align-items: center; padding: 6px 8px; border-radius: 7px; background: rgba(148,163,184,.05); font-size: 10.5px; color: #cbd5e1; flex-wrap: wrap; }
    .reg-row span { color: #94a3b8; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px; }
    @media (max-width: 900px) { .cal-layout { grid-template-columns: 1fr; } }
  `]
})
export class EventCalendarComponent implements OnInit {
  private readonly service = inject(EventManagementService);
  private readonly navigation = inject(ModuleNavigationService);

  readonly allTypes = ['event', 'leave', 'semester', 'payroll', 'project', 'onboarding', 'exam'];
  readonly weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  today = new Date();
  viewDate = new Date(this.today.getFullYear(), this.today.getMonth(), 1);
  selectedDate: Date | null = null;
  selectedDateStr = '';
  items: CalendarItem[] = [];
  monthDays: CalendarDay[] = [];
  selectedTypes: string[] = [...this.allTypes];
  loading = true;
  error = '';
  canViewHr = false;
  canViewPayroll = false;
  canViewProjects = false;
  canViewOnboarding = false;
  canViewAdmissions = false;
  canViewExams = false;
  canViewEvents = false;
  canViewOwnLeave = false;
  selectedEvent: EventItem | null = null;

  ngOnInit(): void {
    this.load();
  }

  get monthTitle(): string {
    return new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(this.viewDate);
  }

  get selectedItems(): CalendarItem[] {
    if (!this.selectedDateStr) return [];
    return this.visibleItems().filter(item => this.covers(item, this.selectedDateStr!));
  }

  get visibleTypes(): string[] {
    return this.allTypes.filter(type => this.canShowType(type));
  }

  canShowType(type: string): boolean {
    switch (type) {
      case 'event': return this.canViewEvents || this.items.some(item => item.type === 'event');
      case 'leave': return this.canViewHr || this.canViewOwnLeave || this.items.some(item => item.type === 'leave');
      case 'semester': return this.canViewAdmissions;
      case 'payroll': return this.canViewPayroll;
      case 'project': return this.canViewProjects;
      case 'onboarding': return this.canViewOnboarding;
      case 'exam': return this.canViewExams;
      default: return true;
    }
  }

  load(): void {
    this.loading = true;
    this.error = '';
    const year = new Date().getFullYear();
    this.service.calendar(`${year - 1}-01-01`, `${year + 2}-12-31`).subscribe({
      next: res => {
        this.items = res?.items || [];
        this.canViewHr = !!res?.canViewHr;
        this.canViewPayroll = !!res?.canViewPayroll;
        this.canViewProjects = !!res?.canViewProjects;
        this.canViewOnboarding = !!res?.canViewOnboarding;
        this.canViewAdmissions = !!res?.canViewAdmissions;
        this.canViewExams = !!res?.canViewExams;
        this.canViewEvents = !!res?.canViewEvents;
        this.canViewOwnLeave = !!res?.canViewOwnLeave;
        this.selectedTypes = [...this.visibleTypes];
        this.loading = false;
        this.buildMonth();
      },
      error: err => {
        this.loading = false;
        this.error = err?.error?.message || 'Could not load calendar data.';
      }
    });
  }

  toggleType(type: string): void {
    if (this.selectedTypes.includes(type)) {
      this.selectedTypes = this.selectedTypes.filter(t => t !== type);
    } else {
      this.selectedTypes = [...this.selectedTypes, type];
    }
    this.buildMonth();
  }

  buildMonth(): void {
    const year = this.viewDate.getFullYear();
    const month = this.viewDate.getMonth();
    const first = new Date(year, month, 1);
    const start = new Date(year, month, 1 - first.getDay());
    const todayStr = this.dateKey(this.today);
    const days: CalendarDay[] = [];
    for (let i = 0; i < 42; i++) {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const dateStr = this.dateKey(date);
      days.push({
        date,
        dateStr,
        dayNumber: date.getDate(),
        inMonth: date.getMonth() === month,
        isToday: dateStr === todayStr,
        items: this.visibleItems().filter(item => this.covers(item, dateStr))
      });
    }
    this.monthDays = days;
  }

  visibleItems(): CalendarItem[] {
    return this.items.filter(item => this.selectedTypes.includes(item.type));
  }

  covers(item: CalendarItem, dateStr: string): boolean {
    if (!item.startDate) return false;
    const end = item.endDate || item.startDate;
    return dateStr >= item.startDate && dateStr <= end;
  }

  selectDay(day: CalendarDay): void {
    this.selectedDate = day.date;
    this.selectedDateStr = day.dateStr;
  }

  previousMonth(): void {
    this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() - 1, 1);
    this.selectedDateStr = '';
    this.selectedDate = null;
    this.buildMonth();
  }

  nextMonth(): void {
    this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() + 1, 1);
    this.selectedDateStr = '';
    this.selectedDate = null;
    this.buildMonth();
  }

  goToday(): void {
    const now = new Date();
    this.today = now;
    this.viewDate = new Date(now.getFullYear(), now.getMonth(), 1);
    this.selectedDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    this.selectedDateStr = this.dateKey(now);
    this.buildMonth();
  }

  openDetails(item: CalendarItem): void {
    if (item.source === 'event' && item.sourceId) {
      this.service.detail(item.sourceId).subscribe({
        next: detail => { this.selectedEvent = detail; },
        error: err => { this.error = err?.error?.message || 'Could not load event details.'; }
      });
      return;
    }
    if (item.route) {
      this.navigation.openRoute(item.route);
    }
  }

  go(route: string): void {
    this.selectedEvent = null;
    this.navigation.openRoute(route);
  }

  formatTime(time?: string): string {
    return time ? time.substring(0, 5) : 'â€”';
  }

  typeLabel(type: string): string {
    const labels: Record<string, string> = {
      event: 'Events', leave: 'Employee Leave', semester: 'Semester / Intake', payroll: 'Payroll',
      project: 'Projects', onboarding: 'Onboarding', exam: 'Exams'
    };
    return labels[type] || type;
  }

  typeColor(type: string): string {
    const colors: Record<string, string> = {
      event: '#8b5cf6', leave: '#22c55e', semester: '#0ea5e9', payroll: '#6366f1',
      project: '#f59e0b', onboarding: '#10b981', exam: '#dc2626'
    };
    return colors[type] || '#64748b';
  }

  dateKey(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
}


