import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface CalendarEvent {
  id: number;
  title: string;
  date: string;
  type: 'holiday' | 'event';
  color?: string;
}

@Component({
  selector: 'app-desktop-calendar-widget',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="calendar-widget">
      <div class="widget-header">
        <span class="material-icons">event</span>
        <h3>Calendar</h3>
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
          <div class="weekday" *ngFor="let day of weekDays">{{ day }}</div>
        </div>
        
        <div class="days">
          <div *ngFor="let day of calendarDays" 
               class="day"
               [class.today]="day.isToday"
               [class.other-month]="!day.isCurrentMonth"
               [class.has-event]="day.hasEvent"
               [class.holiday]="day.isHoliday">
            <span class="day-number">{{ day.number }}</span>
            <div class="event-dots" *ngIf="day.events && day.events.length > 0">
              <span class="dot" 
                    *ngFor="let event of day.events.slice(0, 3)"
                    [style.background]="event.color || '#0078d4'"></span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="upcoming-events">
        <h4>Upcoming Events</h4>
        <div class="events-list">
          <div *ngFor="let event of upcomingEvents" class="event-item">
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
  `,
  styles: [`
    .calendar-widget {
      position: fixed;
      right: 20px;
      top: 20px;
      width: 320px;
      background: var(--bg-glass);
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      border-radius: 12px;
      border: 1px solid var(--border-glass);
      box-shadow: 
        var(--shadow-md),
        var(--shadow-glass);
      color: var(--text-primary);
      padding: 16px;
      z-index: 100;
      max-height: calc(100vh - 100px);
      overflow-y: auto;
    }

    .widget-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--border-color);
    }

    .widget-header .material-icons {
      font-size: 24px;
      color: var(--accent-primary);
    }

    .widget-header h3 {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
    }

    .calendar-grid {
      margin-bottom: 16px;
    }

    .month-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }

    .month-name {
      font-size: 14px;
      font-weight: 600;
    }

    .nav-btn {
      width: 28px;
      height: 28px;
      border: none;
      background: var(--bg-hover);
      color: var(--text-primary);
      border-radius: 6px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }

    .nav-btn:hover {
      background: var(--bg-active);
    }

    .nav-btn .material-icons {
      font-size: 18px;
    }

    .weekdays {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 4px;
      margin-bottom: 8px;
    }

    .weekday {
      text-align: center;
      font-size: 11px;
      font-weight: 600;
      color: var(--text-secondary);
      padding: 4px 0;
    }

    .days {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 4px;
    }

    .day {
      aspect-ratio: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border-radius: 6px;
      cursor: pointer;
      transition: background 0.2s;
      position: relative;
      padding: 4px;
    }

    .day:hover {
      background: var(--bg-hover);
    }

    .day.today {
      background: rgba(0, 120, 212, 0.3);
      border: 1px solid var(--accent-primary);
    }

    .day.other-month {
      opacity: 0.3;
    }

    .day.holiday {
      background: rgba(220, 38, 38, 0.2);
    }

    .day.has-event {
      font-weight: 600;
    }

    .day-number {
      font-size: 12px;
    }

    .event-dots {
      display: flex;
      gap: 2px;
      margin-top: 2px;
    }

    .dot {
      width: 4px;
      height: 4px;
      border-radius: 50%;
    }

    .upcoming-events {
      border-top: 1px solid var(--border-color);
      padding-top: 12px;
    }

    .upcoming-events h4 {
      margin: 0 0 12px 0;
      font-size: 14px;
      font-weight: 600;
    }

    .events-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 200px;
      overflow-y: auto;
    }

    .event-item {
      display: flex;
      gap: 10px;
      padding: 8px;
      background: var(--bg-hover);
      border-radius: 6px;
      transition: background 0.2s;
    }

    .event-item:hover {
      background: var(--bg-active);
    }

    .event-indicator {
      width: 4px;
      border-radius: 2px;
      flex-shrink: 0;
    }

    .event-details {
      flex: 1;
    }

    .event-title {
      font-size: 13px;
      font-weight: 500;
      margin-bottom: 2px;
    }

    .event-date {
      font-size: 11px;
      color: var(--text-secondary);
    }

    .no-events {
      text-align: center;
      padding: 20px;
      color: var(--text-tertiary);
      font-size: 13px;
    }

    .calendar-widget::-webkit-scrollbar,
    .events-list::-webkit-scrollbar {
      width: 6px;
    }

    .calendar-widget::-webkit-scrollbar-track,
    .events-list::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 3px;
    }

    .calendar-widget::-webkit-scrollbar-thumb,
    .events-list::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 3px;
    }

    .calendar-widget::-webkit-scrollbar-thumb:hover,
    .events-list::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.3);
    }
  `]
})
export class DesktopCalendarWidgetComponent implements OnInit {
  private http = inject(HttpClient);

  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  calendarDays: any[] = [];
  currentDate = new Date();
  currentYear = this.currentDate.getFullYear();
  currentMonth = this.currentDate.getMonth();
  currentMonthName = '';

  events: CalendarEvent[] = [];
  upcomingEvents: CalendarEvent[] = [];

  ngOnInit() {
    this.updateCalendar();
    this.loadEvents();
  }

  loadEvents() {
    // TODO: Replace with actual API endpoint
    // this.http.get<CalendarEvent[]>('/api/calendar/events').subscribe(events => {
    //   this.events = events;
    //   this.updateUpcomingEvents();
    //   this.updateCalendar();
    // });

    // Mock data for demonstration
    const today = new Date();
    this.events = [
      {
        id: 1,
        title: 'New Year',
        date: `${this.currentYear}-01-01`,
        type: 'holiday',
        color: '#dc2626'
      },
      {
        id: 2,
        title: 'Team Meeting',
        date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        type: 'event',
        color: '#0078d4'
      },
      {
        id: 3,
        title: 'Project Deadline',
        date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        type: 'event',
        color: '#ea580c'
      }
    ];

    this.updateUpcomingEvents();
    this.updateCalendar();
  }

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
    for (let i = 1; i <= lastDayDate; i++) {
      const dateStr = `${this.currentYear}-${String(this.currentMonth + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      const dayEvents = this.events.filter(e => e.date === dateStr);

      this.calendarDays.push({
        number: i,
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

  updateUpcomingEvents() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    this.upcomingEvents = this.events
      .filter(event => new Date(event.date) >= today)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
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
}
