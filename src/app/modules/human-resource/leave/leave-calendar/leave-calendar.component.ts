import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { CalendarAppEvent } from '../interfaces/CalendarAppEvent';
import { LeaveApplicationInterface } from '../interfaces/LeaveApplicationInterface';
import { LeaveApplicationService } from '../../services/leave-application/leave-application.service';
import { HolidayService } from '../../../parameters/services/holiday/holiday.service';
import { HolidayInterface } from '../../../parameters/interfaces/HolidayInterface';
import { LeaveRequestFormDialogComponent } from '../leave-request/leave-request-form-dialog.component';
import { WorkflowRegistryService } from '../../../../core/workflows/workflow-registry.service';
import { forkJoin, map } from 'rxjs';
import { isSameDay } from 'date-fns';

interface CalendarDayCell {
  date: Date;
  inMonth: boolean;
  isToday: boolean;
  events: CalendarAppEvent[];
}

@Component({
  selector: 'app-leave-calendar',
  templateUrl: './leave-calendar.component.html',
  styleUrl: './leave-calendar.component.scss',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
})
export class LeaveCalendarComponent implements OnInit {
  private readonly dialog = inject(MatDialog);
  private readonly holidayService = inject(HolidayService);
  private readonly leaveApplicationService = inject(LeaveApplicationService);
  private readonly workflows = inject(WorkflowRegistryService);

  viewDate: Date = new Date();
  selectedDate: Date | null = null;
  events: CalendarAppEvent[] = [];
  monthDays: CalendarDayCell[] = [];
  weekDayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  colors: Record<string, { primary: string; secondary: string }> = {
    holiday: { primary: '#f7c948', secondary: 'rgba(247, 201, 72, 0.16)' },
    approved: { primary: '#22c55e', secondary: 'rgba(34, 197, 94, 0.14)' },
    pending: { primary: '#3b9cff', secondary: 'rgba(59, 156, 255, 0.14)' },
    rejected: { primary: '#ef4444', secondary: 'rgba(239, 68, 68, 0.14)' },
  };

  ngOnInit(): void {
    this.fetchEvents();
  }

  get monthTitle(): string {
    return new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(this.viewDate);
  }

  get selectedEvents(): CalendarAppEvent[] {
    if (!this.selectedDate) return [];
    return this.events.filter(event => isSameDay(event.start, this.selectedDate!));
  }

  fetchEvents(): void {
    const year = this.viewDate.getFullYear();
    forkJoin({
      holidays: this.holidayService.getHolidays(year),
      leaves: this.leaveApplicationService.findAll(),
    })
      .pipe(map(({ holidays, leaves }) => [
        ...this.holidayEvents(holidays || []),
        ...this.leaveEvents(leaves || []),
      ]))
      .subscribe(all => {
        this.events = all;
        this.buildMonth();
      });
  }

  previousMonth(): void {
    this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() - 1, 1);
    this.selectedDate = null;
    this.fetchEvents();
  }

  nextMonth(): void {
    this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() + 1, 1);
    this.selectedDate = null;
    this.fetchEvents();
  }

  goToday(): void {
    this.viewDate = new Date();
    this.selectedDate = null;
    this.fetchEvents();
  }

  private buildMonth(): void {
    const year = this.viewDate.getFullYear();
    const month = this.viewDate.getMonth();
    const first = new Date(year, month, 1);
    const start = new Date(first);
    start.setDate(first.getDate() - first.getDay());
    const today = new Date();
    const byDay = new Map<string, CalendarAppEvent[]>();

    this.events.forEach(event => {
      const key = this.dayKey(event.start);
      const list = byDay.get(key) ?? [];
      list.push(event);
      byDay.set(key, list);
    });

    this.monthDays = Array.from({ length: 42 }, (_, index) => {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
      return {
        date,
        inMonth: date.getMonth() === month,
        isToday: isSameDay(date, today),
        events: byDay.get(this.dayKey(date)) ?? [],
      };
    });
  }

  private dayKey(date: Date): string {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  }

  selectDay(cell: CalendarDayCell): void {
    this.selectedDate = new Date(cell.date);
  }

  openAddLeave(date?: Date): void {
    if (date) {
      this.selectedDate = new Date(date);
    }
    const ref = this.dialog.open(LeaveRequestFormDialogComponent, {
      width: 'min(980px, 95vw)',
      maxWidth: '96vw',
      data: { request: null },
      panelClass: 'org-unit-dialog-panel',
      autoFocus: 'first-tabbable',
    });
    ref.afterClosed().subscribe(saved => {
      if (saved) this.fetchEvents();
    });
  }

  editLeave(request: LeaveApplicationInterface): void {
    const ref = this.dialog.open(LeaveRequestFormDialogComponent, {
      width: 'min(980px, 95vw)',
      maxWidth: '96vw',
      data: { request },
      panelClass: 'org-unit-dialog-panel',
      autoFocus: 'first-tabbable',
    });
    ref.afterClosed().subscribe(saved => {
      if (saved) this.fetchEvents();
    });
  }

  closeSidePanel(): void {
    this.selectedDate = null;
  }

  manageHolidays(): void {
    this.workflows.openModule('/parameters', '/parameters/holidays');
  }

  daysTaken(request: LeaveApplicationInterface): number {
    const start = this.parseDate(request.startDate);
    const end = this.parseDate(request.endDate) ?? start;
    if (!start || !end) return 0;
    return Math.max(1, Math.round((end.getTime() - start.getTime()) / 86400000) + 1);
  }

  employeeName(request: LeaveApplicationInterface): string {
    return request.employee
      ? `${request.employee.firstname ?? ''} ${request.employee.lastname ?? ''}`.trim()
      : 'Unknown employee';
  }

  private holidayEvents(holidays: HolidayInterface[]): CalendarAppEvent[] {
    return holidays.map(holiday => ({
      start: this.parseDate(holiday.date) ?? new Date(holiday.date),
      title: holiday.definition?.name || 'Public Holiday',
      allDay: true,
      color: this.colors['holiday'],
      meta: { id: Number(holiday.id ?? 0), type: 'holiday' as const, source: holiday },
    }));
  }

  private leaveEvents(leaves: LeaveApplicationInterface[]): CalendarAppEvent[] {
    const result: CalendarAppEvent[] = [];
    leaves.forEach(leave => {
      const start = this.parseDate(leave.startDate);
      const end = this.parseDate(leave.endDate) ?? start;
      if (!start || !end) return;

      const color = this.colors[(leave.status || 'PENDING').toLowerCase()] || this.colors['pending'];
      const employee = leave.employee
        ? `${leave.employee.firstname ?? ''} ${leave.employee.lastname ?? ''}`.trim()
        : 'Unknown employee';

      const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
      const last = new Date(end.getFullYear(), end.getMonth(), end.getDate());
      let guard = 0;
      while (cursor <= last && guard++ < 370) {
        result.push({
          start: new Date(cursor),
          end: new Date(cursor),
          title: `${employee} · ${leave.leaveType?.name || 'Leave'}`,
          allDay: true,
          color,
          meta: { id: Number(leave.id ?? 0), type: 'leave', source: leave },
        });
        cursor.setDate(cursor.getDate() + 1);
      }
    });
    return result;
  }

  private parseDate(value?: string | null): Date | null {
    if (!value) return null;
    const raw = String(value).trim();
    const iso = raw.substring(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
      const date = new Date(`${iso}T00:00:00`);
      return isNaN(date.getTime()) ? null : date;
    }
    const parts = iso.split(/[\/\-]/);
    if (parts.length === 3) {
      const date = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
      return isNaN(date.getTime()) ? null : date;
    }
    const date = new Date(raw);
    return isNaN(date.getTime()) ? null : date;
  }
}
