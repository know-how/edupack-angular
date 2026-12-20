import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { catchError, forkJoin, of } from 'rxjs';
import { HolidayService } from '../../../modules/parameters/services/holiday.service';
import { Holiday } from '../../../modules/parameters/interfaces/holiday.interface';
import { environment } from '../../../../environments/environment';
import { ModuleNavigationService } from '../../services/module-navigation.service';
import { PermissionsService } from '../../auth/permissions.service';

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  type: string;
  color?: string;
  description?: string;
  venue?: string;
  startTime?: string;
  endTime?: string;
  route?: string;
  actionLabel?: string;
  source?: string;
  sourceId?: number;
  meta?: any;
}

@Component({
  selector: 'app-desktop-calendar-widget',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="calendar-widget" (contextmenu)="$event.stopPropagation()" (wheel)="onWidgetWheel($event)">
      <div *ngIf="view === 'calendar'" class="calendar-view">
        <div class="widget-header">
          <div class="header-left">
            <span class="material-icons">event</span>
            <h3>Calendar</h3>
          </div>
          <button type="button" class="refresh-mini" (click)="loadData()" title="Refresh calendar">
            <span class="material-icons">refresh</span>
          </button>
        </div>

        <div class="calendar-grid">
          <div class="month-header">
            <button class="nav-btn" (click)="previousMonth()"><span class="material-icons">chevron_left</span></button>
            <span class="month-name">{{ currentMonthName }} {{ currentYear }}</span>
            <button class="nav-btn" (click)="nextMonth()"><span class="material-icons">chevron_right</span></button>
          </div>

          <div class="weekdays">
            <div class="weekday" *ngFor="let day of weekDays; trackBy: trackByIndex">{{ day }}</div>
          </div>

          <div class="days">
            <div *ngFor="let day of calendarDays; trackBy: trackByDay"
                 class="day"
                 [class.today]="day.isToday"
                 [class.other-month]="!day.isCurrentMonth"
                 [class.has-event]="day.hasEvent"
                 [class.holiday]="day.isHoliday"
                 [class.selected-day]="day.dateStr === selectedDateStr && view === 'calendar'"
                 (click)="onDateClick(day)">
              <span class="day-number">{{ day.number }}</span>
              <div class="event-dots" *ngIf="day.events && day.events.length > 0">
                <span class="dot"
                      *ngFor="let event of day.events.slice(0, 3); trackBy: trackByEvent"
                      [style.background]="event.color || '#7c3aed'"></span>
              </div>
            </div>
          </div>
        </div>

        <div class="upcoming-events">
          <h4>Upcoming Events</h4>
          <div class="events-list">
            <div *ngFor="let event of upcomingEvents; trackBy: trackByEvent" class="event-item" (click)="selectEventFromList(event)">
              <div class="event-indicator" [style.background]="event.color || '#7c3aed'"></div>
              <div class="event-details">
                <div class="event-type">{{ typeLabel(event.type) }}</div>
                <div class="event-title">{{ event.title }}</div>
                <div class="event-date">{{ formatDate(event.date) }}</div>
              </div>
              <button *ngIf="event.route" type="button" class="upcoming-details" (click)="openDetails(event); $event.stopPropagation()">Details</button>
            </div>
            <div *ngIf="upcomingEvents.length === 0" class="no-events">No upcoming events</div>
          </div>
        </div>
      </div>

      <div *ngIf="view === 'day'" class="day-view">
        <div class="widget-header">
          <button class="back-btn" (click)="backToCalendar()"><span class="material-icons">arrow_back</span></button>
          <h3>{{ formatFullDate(selectedDate) }}</h3>
        </div>

        <div class="day-events-container">
          <div *ngIf="getSelectedDayEvents().length === 0" class="no-events-day">
            <span class="material-icons">event_busy</span>
            <p>No events, leave or schedules on this date</p>
          </div>

          <div *ngFor="let event of getSelectedDayEvents(); trackBy: trackByEvent" class="day-event-card" [style.border-left-color]="event.color || '#7c3aed'">
            <div class="day-event-header">
              <span class="event-type-badge" [style.background]="(event.color || '#7c3aed') + '33'" [style.color]="event.color || '#c4b5fd'">{{ typeLabel(event.type) }}</span>
              <span class="event-time">{{ formatEventTime(event) }}</span>
            </div>
            <h4 class="day-event-title">{{ event.title }}</h4>
            <p class="day-event-desc" *ngIf="event.description">{{ event.description }}</p>
            <div class="day-event-meta" *ngIf="event.venue || event.meta?.leaveType || event.meta?.employeeName">
              <span *ngIf="event.venue"><span class="material-icons">place</span>{{ event.venue }}</span>
              <span *ngIf="event.meta?.employeeName"><span class="material-icons">person</span>{{ event.meta.employeeName }}</span>
              <span *ngIf="event.meta?.leaveType"><span class="material-icons">event_busy</span>{{ event.meta.leaveType }}</span>
              <span *ngIf="event.type === 'holiday'">Applies to: {{ event.meta?.appliesTo || 'All' }}</span>
            </div>
            <button *ngIf="event.route" type="button" class="details-link" (click)="openDetails(event)">
              View more details <span class="material-icons">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .calendar-widget {
      position: fixed; right: 20px; top: 20px; width: 340px;
      background: rgba(255,255,255,0.055); backdrop-filter: blur(20px) saturate(125%);
      -webkit-backdrop-filter: blur(20px) saturate(125%); border-radius: 14px;
      border: 1px solid rgba(255,255,255,0.1);
      box-shadow: 0 4px 20px rgba(0,0,0,0.12), 0 1px 3px rgba(0,0,0,0.08), inset 0 0 0 1px rgba(255,255,255,0.04);
      color: rgba(255,255,255,0.94); padding: 16px; z-index: 50;
      box-sizing: border-box;
      display: flex; flex-direction: column;
      max-height: calc(100dvh - 100px); overflow: hidden;
      overscroll-behavior: contain;
    }
    .calendar-view { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; overflow: hidden; }
    .widget-header { display: flex; align-items: center; gap: 8px; margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--border-color); }
    .header-left { display: flex; align-items: center; gap: 8px; flex: 1; }
    .widget-header .material-icons { font-size: 24px; color: var(--accent-primary); }
    .widget-header h3 { margin: 0; font-size: 18px; font-weight: 600; color: rgba(255,255,255,0.94); }
    .refresh-mini { width: 26px; height: 26px; border-radius: 7px; border: 1px solid var(--border-color); background: rgba(255,255,255,.05); color: #cbd5e1; cursor: pointer; display: grid; place-items: center; }
    .refresh-mini .material-icons { font-size: 15px; }
    .nav-btn, .back-btn { width: 32px; height: 32px; border: none; background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.94); border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
    .nav-btn:hover, .back-btn:hover { background: var(--bg-active); transform: scale(1.05); }
    .back-btn { margin-right: 8px; background: transparent; border: 1px solid var(--border-color); }
    .back-btn .material-icons { color: var(--text-primary); font-size: 20px; }
    .calendar-grid { margin-bottom: 16px; flex-shrink: 0; }
    .month-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
    .month-name { font-size: 14px; font-weight: 600; color: rgba(255,255,255,0.94); }
    .weekdays { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-bottom: 8px; }
    .weekday { text-align: center; font-size: 11px; font-weight: 600; color: rgba(255,255,255,0.55); padding: 4px 0; }
    .days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
    .day { aspect-ratio: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; border-radius: 8px; cursor: pointer; transition: all 0.2s; position: relative; padding: 4px; border: 1px solid transparent; }
    .day:hover { background: var(--bg-hover); border-color: var(--border-color); }
    .day.today { background: rgba(0,120,212,0.15); border: 1px solid var(--accent-primary); color: var(--accent-primary); font-weight: bold; }
    .day.selected-day { border-color: #a78bfa; background: rgba(139,92,246,.18); }
    .day.other-month { opacity: 0.3; }
    .day.holiday { background: rgba(220,38,38,0.1); }
    .day-number { font-size: 12px; color: rgba(255,255,255,0.9); }
    .event-dots { display: flex; gap: 2px; margin-top: 4px; }
    .dot { width: 5px; height: 5px; border-radius: 50%; }
    .upcoming-events { border-top: 1px solid rgba(255,255,255,0.1); padding-top: 12px; display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; overflow: hidden; }
    .upcoming-events h4 { margin: 0 0 12px 0; font-size: 14px; font-weight: 600; color: rgba(255,255,255,0.55); flex-shrink: 0; }
    .events-list { display: flex; flex-direction: column; gap: 8px; flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding-right: 2px; }
    .event-item { display: flex; gap: 9px; padding: 9px; background: rgba(255,255,255,0.045); border-radius: 8px; transition: all 0.2s; cursor: pointer; border: 1px solid transparent; align-items: center; flex-shrink: 0; }
    .event-item:hover { background: var(--bg-hover); border-color: var(--border-color); transform: translateX(2px); }
    .event-indicator { width: 4px; align-self: stretch; border-radius: 2px; flex-shrink: 0; }
    .event-details { flex: 1; min-width: 0; }
    .event-type { font-size: 8px; text-transform: uppercase; letter-spacing: .06em; color: #a78bfa; font-weight: 750; }
    .event-title { font-size: 12px; font-weight: 550; margin-bottom: 2px; color: rgba(255,255,255,0.94); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .event-date { font-size: 10px; color: rgba(255,255,255,0.5); }
    .upcoming-details { border: none; background: transparent; color: #93c5fd; font-size: 10px; font-weight: 650; cursor: pointer; padding: 2px; white-space: nowrap; }
    .no-events { text-align: center; padding: 20px; color: var(--text-tertiary); font-size: 13px; font-style: italic; }
    .day-view { animation: fadeIn 0.3s ease; display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; overflow: hidden; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
    .day-events-container { display: flex; flex-direction: column; gap: 12px; flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding-right: 4px; }
    .no-events-day { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px 0; color: var(--text-tertiary); gap: 12px; }
    .no-events-day .material-icons { font-size: 48px; opacity: 0.5; }
    .day-event-card { background: rgba(255,255,255,0.045); border-radius: 8px; padding: 12px; border-left: 4px solid; box-shadow: 0 2px 4px rgba(0,0,0,0.2); display: flex; flex-direction: column; gap: 5px; }
    .day-event-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px; }
    .event-type-badge { font-size: 9px; text-transform: uppercase; padding: 2px 7px; border-radius: 999px; font-weight: 750; letter-spacing: 0.5px; }
    .event-time { font-size: 10px; color: var(--text-secondary); }
    .day-event-title { margin: 0; font-size: 13.5px; font-weight: 650; color: #f8fafc; }
    .day-event-desc { margin: 0; font-size: 11px; color: var(--text-secondary); line-height: 1.4; }
    .day-event-meta { display: flex; flex-wrap: wrap; gap: 6px 10px; margin-top: 2px; padding-top: 6px; border-top: 1px solid var(--border-color); font-size: 10px; color: var(--text-tertiary); }
    .day-event-meta span { display: inline-flex; align-items: center; gap: 3px; }
    .day-event-meta .material-icons { font-size: 12px; color: #a78bfa; }
    .details-link { display: inline-flex; align-items: center; gap: 4px; align-self: flex-start; border: none; background: transparent; color: #93c5fd; font-size: 10.5px; font-weight: 650; cursor: pointer; padding: 2px 0 0; }
    .details-link .material-icons { font-size: 14px; }
    div::-webkit-scrollbar { width: 6px; }
    div::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.14); border-radius: 3px; }
  `]
})
export class DesktopCalendarWidgetComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly holidayService = inject(HolidayService);
  private readonly navigation = inject(ModuleNavigationService);
  private readonly permissions = inject(PermissionsService);

  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  calendarDays: any[] = [];
  currentDate = new Date();
  currentYear = this.currentDate.getFullYear();
  currentMonth = this.currentDate.getMonth();
  currentMonthName = '';
  view: 'calendar' | 'day' = 'calendar';
  selectedDate: Date = new Date();
  selectedDateStr = '';
  events: CalendarEvent[] = [];
  upcomingEvents: CalendarEvent[] = [];
  private rawHolidays: Holiday[] = [];
  private nonHolidayEvents: CalendarEvent[] = [];

  trackByIndex(index: number): number { return index; }
  trackByDay(_: number, day: any): string { return day.dateStr || `${day.number}-${day.isCurrentMonth}`; }
  trackByEvent(_: number, event: CalendarEvent): string { return String(event.id); }

  ngOnInit(): void {
    this.loadData();
    this.permissions.load().then(() => this.refreshData());
  }

  loadData(): void {
    forkJoin({
      holidays: this.holidayService.findAll().pipe(catchError(() => of([] as Holiday[]))),
      calendar: this.http.get<any>(`${environment.apiUrl}/v1/events/calendar`).pipe(catchError(() => of({ items: [] })))
    }).subscribe(({ holidays, calendar }) => {
      this.rawHolidays = holidays || [];
      const items = calendar?.items || [];
      this.nonHolidayEvents = items.map((item: any) => ({
        id: String(item.id),
        title: item.title,
        date: item.startDate,
        endDate: item.endDate || item.startDate,
        type: item.type || 'event',
        color: item.color || this.typeColor(item.type),
        description: item.description,
        venue: item.venue,
        startTime: item.startTime,
        endTime: item.endTime,
        route: item.route,
        actionLabel: item.actionLabel,
        source: item.source,
        sourceId: item.sourceId,
        meta: item.meta
      } as CalendarEvent));
      this.refreshData();
    });
  }

  get monthDate(): Date {
    return new Date(this.currentYear, this.currentMonth, 1);
  }

  holidayEventsForYear(year: number): CalendarEvent[] {
    return this.rawHolidays.map(h => {
      const anyH = h as any;
      let date: Date | null = null;
      if (anyH.date) {
        date = new Date(String(anyH.date).substring(0, 10) + 'T00:00:00');
      } else if (anyH.recurrenceMonth && anyH.recurrenceDayOfMonth) {
        date = new Date(year, Number(anyH.recurrenceMonth) - 1, Number(anyH.recurrenceDayOfMonth));
      } else if (anyH.definition?.recurrenceMonth && anyH.definition?.recurrenceDayOfMonth) {
        date = new Date(year, Number(anyH.definition.recurrenceMonth) - 1, Number(anyH.definition.recurrenceDayOfMonth));
      }
      if (!date || isNaN(date.getTime())) return null;
      const canManageHolidays = this.permissions.canAccessRoute('/parameters/holidays');
      return {
        id: `holiday-${anyH.id ?? anyH.name}`,
        title: anyH.definition?.name || anyH.name || 'Public Holiday',
        date: this.dateKey(date),
        endDate: this.dateKey(date),
        type: 'holiday',
        color: '#dc2626',
        description: anyH.definition?.description || anyH.description || 'Public holiday',
        route: canManageHolidays ? '/parameters/holidays' : undefined,
        actionLabel: canManageHolidays ? 'Manage Holidays' : undefined,
        meta: { appliesTo: anyH.appliesTo || 'All', ...anyH }
      } as CalendarEvent;
    }).filter(Boolean) as CalendarEvent[];
  }

  allEventsForYear(year: number): CalendarEvent[] {
    return [...this.nonHolidayEvents, ...this.holidayEventsForYear(year)];
  }

  refreshData(): void {
    this.updateUpcomingEvents();
    this.updateCalendar();
  }

  updateCalendar(): void {
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    this.currentMonthName = monthNames[this.currentMonth];
    const firstDay = new Date(this.currentYear, this.currentMonth, 1);
    const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);
    const firstDayIndex = firstDay.getDay();
    const lastDayDate = lastDay.getDate();
    const prevLastDayDate = new Date(this.currentYear, this.currentMonth, 0).getDate();
    const today = new Date();
    const todayStr = this.dateKey(today);
    const yearEvents = this.allEventsForYear(this.currentYear);

    this.calendarDays = [];
    for (let i = firstDayIndex; i > 0; i--) {
      const d = new Date(this.currentYear, this.currentMonth - 1, prevLastDayDate - i + 1);
      this.calendarDays.push({
        number: d.getDate(), date: d, dateStr: this.dateKey(d), isCurrentMonth: false,
        isToday: false, hasEvent: false, isHoliday: false, events: []
      });
    }
    for (let i = 1; i <= lastDayDate; i++) {
      const d = new Date(this.currentYear, this.currentMonth, i);
      const dateStr = this.dateKey(d);
      const dayEvents = yearEvents.filter(e => this.covers(e, dateStr));
      this.calendarDays.push({
        number: i, date: d, dateStr, isCurrentMonth: true, isToday: dateStr === todayStr,
        hasEvent: dayEvents.length > 0, isHoliday: dayEvents.some(e => e.type === 'holiday'), events: dayEvents
      });
    }
    const remaining = 42 - this.calendarDays.length;
    for (let i = 1; i <= remaining; i++) {
      const d = new Date(this.currentYear, this.currentMonth + 1, i);
      const dateStr = this.dateKey(d);
      const dayEvents = this.allEventsForYear(d.getFullYear()).filter(e => this.covers(e, dateStr));
      this.calendarDays.push({
        number: i, date: d, dateStr, isCurrentMonth: false, isToday: false,
        hasEvent: dayEvents.length > 0, isHoliday: dayEvents.some(e => e.type === 'holiday'), events: dayEvents
      });
    }
  }

  updateUpcomingEvents(): void {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = this.dateKey(today);
    const upcoming = [...this.nonHolidayEvents, ...this.holidayEventsForYear(today.getFullYear()), ...this.holidayEventsForYear(today.getFullYear() + 1)]
      .filter(event => (event.endDate || event.date) >= todayStr)
      .sort((a, b) => `${a.date}${a.startTime || ''}`.localeCompare(`${b.date}${b.startTime || ''}`));
    const seen = new Set<string>();
    this.upcomingEvents = upcoming.filter(e => {
      const key = `${e.date}|${e.title}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 6);
  }

  previousMonth(): void {
    this.currentMonth--;
    if (this.currentMonth < 0) { this.currentMonth = 11; this.currentYear--; }
    this.updateCalendar();
  }

  nextMonth(): void {
    this.currentMonth++;
    if (this.currentMonth > 11) { this.currentMonth = 0; this.currentYear++; }
    this.updateCalendar();
  }

  onDateClick(day: any): void {
    if (!day.date) return;
    this.selectedDate = day.date;
    this.selectedDateStr = day.dateStr;
    if (!day.isCurrentMonth) {
      this.currentYear = day.date.getFullYear();
      this.currentMonth = day.date.getMonth();
      this.updateCalendar();
    }
    this.view = 'day';
  }

  onWidgetWheel(event: WheelEvent): void {
    const target = event.target as HTMLElement | null;
    if (target?.closest('.events-list, .day-events-container')) return;
    event.preventDefault();
  }

  backToCalendar(): void {
    this.view = 'calendar';
  }

  selectEventFromList(event: CalendarEvent): void {
    const date = new Date(`${event.date}T00:00:00`);
    this.selectedDate = date;
    this.selectedDateStr = event.date;
    this.currentYear = date.getFullYear();
    this.currentMonth = date.getMonth();
    this.updateCalendar();
    this.view = 'day';
  }

  getSelectedDayEvents(): CalendarEvent[] {
    if (!this.selectedDateStr) return [];
    const year = this.selectedDate ? this.selectedDate.getFullYear() : this.currentYear;
    return this.allEventsForYear(year).filter(e => this.covers(e, this.selectedDateStr));
  }

  covers(event: CalendarEvent, dateStr: string): boolean {
    if (!event.date) return false;
    const end = event.endDate || event.date;
    return dateStr >= event.date && dateStr <= end;
  }

  openDetails(event: CalendarEvent): void {
    if (event.route) {
      this.navigation.openRoute(event.route);
    }
  }

  formatEventTime(event: CalendarEvent): string {
    if (event.type === 'holiday' || !event.startTime) return 'All Day';
    return event.endTime ? `${event.startTime.substring(0, 5)} - ${event.endTime.substring(0, 5)}` : event.startTime.substring(0, 5);
  }

  formatDate(dateStr: string): string {
    const date = new Date(`${dateStr}T00:00:00`);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);
    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  formatFullDate(date: Date): string {
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  typeLabel(type: string): string {
    const labels: Record<string, string> = {
      event: 'Event', holiday: 'Holiday', leave: 'Employee Leave', semester: 'Semester', intake: 'Intake',
      payroll: 'Payroll', project: 'Project', milestone: 'Milestone', task: 'Project Task', onboarding: 'Onboarding', exam: 'Exam'
    };
    return labels[type] || type || 'Event';
  }

  typeColor(type: string): string {
    const colors: Record<string, string> = {
      event: '#7c3aed', holiday: '#dc2626', leave: '#22c55e', semester: '#0ea5e9', intake: '#6366f1',
      payroll: '#8b5cf6', project: '#f59e0b', onboarding: '#10b981', exam: '#dc2626'
    };
    return colors[type] || '#7c3aed';
  }

  dateKey(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
}
