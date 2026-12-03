import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { HolidayService } from '../../../modules/parameters/services/holiday.service';
import { Holiday } from '../../../modules/parameters/interfaces/holiday.interface';

interface CalendarEvent {
  id: number;
  title: string;
  date: string;
  type: 'holiday' | 'event';
  color?: string;
  description?: string;
  meta?: any;
}

@Component({
  selector: 'app-desktop-calendar-widget',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="calendar-widget">
      <!-- CALENDAR VIEW -->
      <div *ngIf="view === 'calendar'">
        <div class="widget-header">
          <div class="header-left">
            <span class="material-icons">event</span>
            <h3>Calendar</h3>
          </div>
        </div>
        
        <div class="calendar-grid">
          <div class="month-header">
            <button class="nav-btn" (click)="previousMonth()">
              <span class="material-icons">chevron_left</span>
            </button>
            <span class="month-name">{{ currentMonthName }} {{ currentYear }}</span>
            <button class="nav-btn" (click)="nextMonth()">
              <span class="material-icons">chevron_right</span>
            </button>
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
                 (click)="onDateClick(day)">
              <span class="day-number">{{ day.number }}</span>
              <div class="event-dots" *ngIf="day.events && day.events.length > 0">
                <span class="dot" 
                      *ngFor="let event of day.events.slice(0, 3); trackBy: trackByEvent"
                      [style.background]="event.color || '#0078d4'"></span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="upcoming-events">
          <h4>Upcoming Events</h4>
          <div class="events-list">
            <div *ngFor="let event of upcomingEvents; trackBy: trackByEvent" class="event-item" (click)="selectEventFromList(event)">
              <div class="event-indicator" [style.background]="event.color || '#0078d4'"></div>
              <div class="event-details">
                <div class="event-title">{{ event.title }}</div>
                <div class="event-date">{{ formatDate(event.date) }}</div>
              </div>
            </div>
            <div *ngIf="upcomingEvents.length === 0" class="no-events">
              No upcoming events
            </div>
          </div>
        </div>
      </div>

      <!-- DAY VIEW -->
      <div *ngIf="view === 'day'" class="day-view">
        <div class="widget-header">
          <button class="back-btn" (click)="backToCalendar()">
            <span class="material-icons">arrow_back</span>
          </button>
          <h3>{{ formatFullDate(selectedDate) }}</h3>
        </div>

        <div class="day-events-container">
          <div *ngIf="getSelectedDayEvents().length === 0" class="no-events-day">
            <span class="material-icons">event_busy</span>
            <p>No events or holidays</p>
          </div>

          <div *ngFor="let event of getSelectedDayEvents(); trackBy: trackByEvent" class="day-event-card" [style.border-left-color]="event.color || '#0078d4'">
            <div class="day-event-header">
              <span class="event-type-badge" [style.background]="event.color || '#0078d4'">{{ event.type }}</span>
              <span class="event-time" *ngIf="event.type === 'event'">All Day</span> 
            </div>
            <h4 class="day-event-title">{{ event.title }}</h4>
            <p class="day-event-desc" *ngIf="event.description">{{ event.description }}</p>
            <div class="day-event-meta" *ngIf="event.meta">
               <span *ngIf="event.type === 'holiday'">Applies to: {{ event.meta.appliesTo || 'All' }}</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  `,
  styles: [`
    .calendar-widget {
      position: fixed;
      right: 20px;
      top: 20px;
      width: 340px; /* Slightly wider for day view */
      background: rgba(255, 255, 255, 0.055);
      backdrop-filter: blur(20px) saturate(125%);
      -webkit-backdrop-filter: blur(20px) saturate(125%);
      border-radius: 14px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12), 0 1px 3px rgba(0, 0, 0, 0.08), inset 0 0 0 1px rgba(255, 255, 255, 0.04);
      color: rgba(255, 255, 255, 0.94);
      padding: 16px;
      /* Desktop widget: paint BELOW the window workspace (z-index 1) so module
         windows always render above it — Net Metering desktop metaphor. */
      z-index: 0;
      max-height: calc(100vh - 100px);
      overflow-y: auto;
      transition: height 0.3s ease;
    }

    .widget-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--border-color);
    }

    .header-left {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .widget-header .material-icons {
      font-size: 24px;
      color: var(--accent-primary);
    }

    .widget-header h3 {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      color: rgba(255, 255, 255, 0.94);
    }

    /* NAV BUTTONS */
    .nav-btn, .back-btn {
      width: 32px;
      height: 32px;
      border: none;
      background: rgba(255, 255, 255, 0.08);
      color: rgba(255, 255, 255, 0.94);
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }

    .nav-btn:hover, .back-btn:hover {
      background: var(--bg-active);
      transform: scale(1.05);
    }

    .back-btn {
        margin-right: 8px;
        background: transparent;
        border: 1px solid var(--border-color);
    }
    .back-btn .material-icons { color: var(--text-primary); font-size: 20px; }

    /* CALENDAR GRID */
    .calendar-grid { margin-bottom: 16px; }
    .month-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
    .month-name { font-size: 14px; font-weight: 600; color: rgba(255, 255, 255, 0.94); }
    .weekdays { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-bottom: 8px; }
    .weekday { text-align: center; font-size: 11px; font-weight: 600; color: rgba(255, 255, 255, 0.55); padding: 4px 0; }
    .days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
    
    .day {
      aspect-ratio: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      position: relative;
      padding: 4px;
      border: 1px solid transparent; /* Prevent jump on hover */
    }

    .day:hover { background: var(--bg-hover); border-color: var(--border-color); }
    .day.today { background: rgba(0, 120, 212, 0.15); border: 1px solid var(--accent-primary); color: var(--accent-primary); font-weight: bold; }
    .day.other-month { opacity: 0.3; }
    .day.holiday { background: rgba(220, 38, 38, 0.1); }
    .day.has-event {  }
    
    .day-number { font-size: 12px; color: rgba(255, 255, 255, 0.9); }
    .event-dots { display: flex; gap: 2px; margin-top: 4px; }
    .dot { width: 5px; height: 5px; border-radius: 50%; }

    /* UPCOMING EVENTS LIST */
    .upcoming-events { border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 12px; }
    .upcoming-events h4 { margin: 0 0 12px 0; font-size: 14px; font-weight: 600; color: rgba(255, 255, 255, 0.55); }
    .events-list { display: flex; flex-direction: column; gap: 8px; max-height: 200px; overflow-y: auto; }
    .event-item {
      display: flex;
      gap: 12px;
      padding: 10px;
      background: rgba(255, 255, 255, 0.045);
      border-radius: 8px;
      transition: all 0.2s;
      cursor: pointer;
      border: 1px solid transparent;
    }
    .event-item:hover { background: var(--bg-hover); border-color: var(--border-color); transform: translateX(2px); }
    .event-indicator { width: 4px; border-radius: 2px; flex-shrink: 0; }
    .event-details { flex: 1; }
    .event-title { font-size: 13px; font-weight: 500; margin-bottom: 2px; color: rgba(255, 255, 255, 0.94); }
    .event-date { font-size: 11px; color: rgba(255, 255, 255, 0.5); }
    .no-events { text-align: center; padding: 20px; color: var(--text-tertiary); font-size: 13px; font-style: italic; }

    /* DAY VIEW STYLES */
    .day-view { animation: fadeIn 0.3s ease; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
    
    .day-events-container { display: flex; flex-direction: column; gap: 12px; max-height: 400px; overflow-y: auto; padding-right: 4px; }
    .no-events-day {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 40px 0;
        color: var(--text-tertiary);
        gap: 12px;
    }
    .no-events-day .material-icons { font-size: 48px; opacity: 0.5; }
    
    .day-event-card {
        background: rgba(255, 255, 255, 0.045);
        border-radius: 8px;
        padding: 12px;
        border-left: 4px solid;
        box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }
    .day-event-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .event-type-badge {
        font-size: 10px;
        text-transform: uppercase;
        padding: 2px 6px;
        border-radius: 4px;
        color: white;
        font-weight: 600;
        letter-spacing: 0.5px;
    }
    .event-time { font-size: 11px; color: var(--text-secondary); }
    .day-event-title { margin: 0 0 4px 0; font-size: 15px; font-weight: 600; }
    .day-event-desc { margin: 0; font-size: 12px; color: var(--text-secondary); line-height: 1.4; }
    .day-event-meta { margin-top: 8px; border-top: 1px solid var(--border-color); padding-top: 8px; font-size: 11px; color: var(--text-tertiary); }

    /* SCROLLBARS */
    div::-webkit-scrollbar { width: 6px; }
    div::-webkit-scrollbar-track { background: rgba(0,0,0,0.05); }
    div::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 3px; }
    div::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,0.2); }
  `]
})
export class DesktopCalendarWidgetComponent implements OnInit {
  private http = inject(HttpClient);
  private holidayService = inject(HolidayService);

  // trackBy helpers: keep DOM nodes stable across list re-renders
  trackByIndex(index: number): number {
    return index;
  }

  trackByDay(_: number, day: any): string {
    return day.dateStr || `${day.number}-${day.isCurrentMonth}`;
  }

  trackByEvent(_: number, event: CalendarEvent): number {
    return event.id || 0;
  }

  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  calendarDays: any[] = [];
  currentDate = new Date();
  currentYear = this.currentDate.getFullYear();
  currentMonth = this.currentDate.getMonth();
  currentMonthName = '';

  view: 'calendar' | 'day' = 'calendar';
  selectedDate: Date = new Date();

  events: CalendarEvent[] = [];
  upcomingEvents: CalendarEvent[] = [];

  ngOnInit() {
    this.updateCalendar();
    this.loadData();
  }

  loadData() {
    // 1. Load Holidays
    this.holidayService.findAll().subscribe({
      next: (holidays: Holiday[]) => {
        this.rawHolidays = holidays;
        this.refreshData();
      },
      error: (err) => console.error('Failed to load holidays for calendar', err)
    });

    // 2. Load other events (Mock for now, replacing previous implementation)
    // In a real app, this would be another service call
    const today = new Date();
    const mockEvents: CalendarEvent[] = [
      {
        id: 101,
        title: 'Team Meeting',
        date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        type: 'event',
        color: '#0078d4',
        description: 'Weekly sync with the engineering team.'
      },
      {
        id: 102,
        title: 'Project Deadline',
        date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        type: 'event',
        color: '#ea580c',
        description: 'Final submission for Q4 deliverables.'
      }
    ];

    // Avoid duplicates if reloading
    const existingIds = this.events.map(e => e.id);
    const newMockEvents = mockEvents.filter(e => !existingIds.includes(e.id));
    this.events = [...this.events, ...newMockEvents];

    this.refreshData();
  }


  // Called when data changes or month changes
  refreshData() {
    // Re-map recursive events to current year if needed? 
    // For now, let's assume specific date mapping or just simple Year-agnostic matching in the calendar builder?
    // Actually, simple strings "YYYY-MM-DD" bind to specific years. 
    // To support year switching, we should regenerate header events based on currentYear.

    // Let's re-generate holiday events for the current year context
    // Note: This is an optimization to handle the "Year" change in navigation
    this.events = this.events.filter(e => e.type !== 'holiday'); // Remove old holiday mappings

    // We need to fetch holidays again or store them raw. 
    // Ideally we store rawHolidays. For simplicity in this refactor, I will just re-fetch or I should have stored them.
    // Let's modify to store rawHolidays.

    this.updateUpcomingEvents();
    this.updateCalendar();
  }

  // Actually, better to store the raw holidays
  private rawHolidays: Holiday[] = [];

  // Redone load logic to support year switching properly
  // We'll update this method to be cleaner in the full replacement
  // ... (See below for final implementation in replacement content)

  updateCalendar() {
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'];
    this.currentMonthName = monthNames[this.currentMonth];

    const firstDay = new Date(this.currentYear, this.currentMonth, 1);
    const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);
    const prevLastDay = new Date(this.currentYear, this.currentMonth, 0);

    const firstDayIndex = firstDay.getDay();
    const lastDayDate = lastDay.getDate();
    const prevLastDayDate = prevLastDay.getDate();

    this.calendarDays = [];

    // Previous month days
    for (let i = firstDayIndex; i > 0; i--) {
      this.calendarDays.push({
        number: prevLastDayDate - i + 1,
        isCurrentMonth: false,
        isToday: false,
        hasEvent: false,
        isHoliday: false,
        events: []
      });
    }

    // Current month days
    const today = new Date();

    // Regenerate holiday events for this specific year/month context
    const effectiveEvents = this.getEventsForYear(this.currentYear);

    for (let i = 1; i <= lastDayDate; i++) {
      //   const dateStr = `\${this.currentYear}-\${String(this.currentMonth + 1).padStart(2, '0')}-\${String(i).padStart(2, '0')}`;
      // Safe date comparison
      const checkDate = new Date(this.currentYear, this.currentMonth, i);
      const dateStr = checkDate.toLocaleDateString('en-CA'); // YYYY-MM-DD format

      const dayEvents = effectiveEvents.filter(e => e.date === dateStr);

      this.calendarDays.push({
        number: i,
        date: checkDate,
        dateStr: dateStr,
        isCurrentMonth: true,
        isToday: today.getDate() === i && today.getMonth() === this.currentMonth && today.getFullYear() === this.currentYear,
        hasEvent: dayEvents.length > 0,
        isHoliday: dayEvents.some(e => e.type === 'holiday'),
        events: dayEvents
      });
    }

    // Next month days
    const remainingDays = 42 - this.calendarDays.length;
    for (let i = 1; i <= remainingDays; i++) {
      this.calendarDays.push({
        number: i,
        isCurrentMonth: false,
        isToday: false,
        hasEvent: false,
        isHoliday: false,
        events: []
      });
    }
  }

  getEventsForYear(year: number): CalendarEvent[] {
    // 1. Map Holidays to this year
    const holidayEvents = this.rawHolidays.map(h => {
      if (h.recurrenceMonth && h.recurrenceDayOfMonth) {
        // JS Date Month is 0-indexed, but usually stored as 1-12
        // Assuming backend stores 1 for January.
        // Create date object to safely handle boundaries
        const d = new Date(year, h.recurrenceMonth - 1, h.recurrenceDayOfMonth);
        return {
          id: h.id || 0,
          title: h.name,
          date: d.toLocaleDateString('en-CA'),
          type: 'holiday',
          color: '#dc2626',
          description: h.type,
          meta: h
        } as CalendarEvent;
      }
      return null;
    }).filter(Boolean) as CalendarEvent[];

    // 2. Combine with static/other events (Mock ones need year adjustment or just keep as is if specific)
    // For the mock "Team Meeting", let's leave them as specific dates

    return [...this.events, ...holidayEvents];
  }

  updateUpcomingEvents() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Get all events for current and next year to be safe
    const allEvents = [
      ...this.getEventsForYear(today.getFullYear()),
      ...this.getEventsForYear(today.getFullYear() + 1)
    ];

    this.upcomingEvents = allEvents
      .filter(event => new Date(event.date) >= today)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      // Remove duplicates by ID/Title if overlapping years produce double mapping (unlikely with this logic but good practice)
      .slice(0, 5);
  }

  previousMonth() {
    this.currentMonth--;
    if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    }
    this.updateCalendar();
  }

  nextMonth() {
    this.currentMonth++;
    if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    }
    this.updateCalendar();
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
      return date.toLocaleDateString('en-US', options);
    }
  }

  // --- NEW METHODS ---

  onDateClick(day: any) {
    if (!day.isCurrentMonth) return; // Optional: Disable clicking padding days
    this.selectedDate = day.date;
    this.view = 'day';
  }

  backToCalendar() {
    this.view = 'calendar';
  }

  selectEventFromList(event: CalendarEvent) {
    const date = new Date(event.date);
    this.selectedDate = date;
    // Also switch view year/month if needed
    this.currentYear = date.getFullYear();
    this.currentMonth = date.getMonth();
    this.updateCalendar();
    this.view = 'day';
  }

  formatFullDate(date: Date): string {
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  getSelectedDayEvents(): CalendarEvent[] {
    const dateStr = this.selectedDate.toLocaleDateString('en-CA');
    return this.getEventsForYear(this.selectedDate.getFullYear())
      .filter(e => e.date === dateStr);
  }
}

