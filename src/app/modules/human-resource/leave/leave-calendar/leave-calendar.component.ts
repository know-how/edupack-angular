import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { HolidayService } from "../../../parameters/services/holiday/holiday.service";
import { LeaveCalendarService } from "../../services/leave-calendar/leave-calendar.service";
import { CalendarAppEvent } from "../interfaces/CalendarAppEvent";
import { CalendarView } from 'angular-calendar';
import { Subject, forkJoin, map } from "rxjs";
import { isSameDay, isSameMonth } from "date-fns";
import { LeaveCalendarAddEditEventModalComponent } from "../leave-calendar-add-edit-event-modal/leave-calendar-add-edit-event-modal.component";
import {
  CalendarMonthViewComponent,
  CalendarWeekViewComponent,
  CalendarDayViewComponent,
  CalendarPreviousViewDirective,
  CalendarNextViewDirective,
  CalendarTodayDirective,
  CalendarDatePipe,
} from 'angular-calendar';

@Component({
  selector: 'app-leave-calendar',
  templateUrl: './leave-calendar.component.html',
  styleUrls: ['./leave-calendar.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    CalendarMonthViewComponent,
    CalendarWeekViewComponent,
    CalendarDayViewComponent,
    CalendarPreviousViewDirective,
    CalendarNextViewDirective,
    CalendarTodayDirective,
    CalendarDatePipe,
  ]
})
export class LeaveCalendarComponent implements OnInit {
  private dialog = inject(MatDialog);
  private holidayService = inject(HolidayService);
  private leaveCalendarService = inject(LeaveCalendarService);

  // All properties remain the same
  view: CalendarView = CalendarView.Month;
  CalendarView = CalendarView; // Expose enum to the template
  viewDate: Date = new Date();
  activeDayIsOpen: boolean = false;
  refresh = new Subject<void>();
  events: CalendarAppEvent[] = [];
  colors = {
    holiday: { primary: '#ad2121', secondary: '#FAE3E3' },
    leave: { primary: '#1e90ff', secondary: '#D1E8FF' }
  };

  ngOnInit(): void {
    this.fetchEvents();
  }

  fetchEvents(): void {
    const year = this.viewDate.getFullYear();
    forkJoin({
      holidays: this.holidayService.getHolidays(year),
      leaves: this.leaveCalendarService.findAll(),
    }).pipe(
      map(({ holidays, leaves }) => {
        const holidayEvents: CalendarAppEvent[] = holidays.map(h => ({
          start: new Date(h.date),
          title: h.definition.name,
          color: this.colors.holiday,
          meta: { id: h.id!, type: 'holiday', source: h }
        }));
        const leaveEvents: CalendarAppEvent[] = leaves.map(l => ({
          start: new Date(l.leaveDate),
          title: l.leaveType?.name || 'Leave',
          color: this.colors.leave,
          meta: { id: l.id!, type: 'leave', source: l }
        }));
        return [...holidayEvents, ...leaveEvents];
      })
    ).subscribe(allEvents => {
      this.events = allEvents;
      this.refresh.next();
    });
  }

  // --- All other methods (dayClicked, eventClicked, etc.) are correct and remain the same ---
  dayClicked({ date, events }: { date: Date; events: CalendarAppEvent[] }): void {
    if (isSameMonth(date, this.viewDate)) {
      if ((isSameDay(this.viewDate, date) && this.activeDayIsOpen) || events.length === 0) {
        this.activeDayIsOpen = false;
        if (events.length === 0) {
          this.openAddEditModal(date);
        }
      } else {
        this.activeDayIsOpen = true;
      }
      this.viewDate = date;
    }
  }

  eventClicked({ event }: { event: CalendarAppEvent }): void {
    console.log('Event clicked:', event);
    this.openAddEditModal(event.start, event);
  }

  setView(view: CalendarView): void {
    this.view = view;
  }

  closeOpenMonthViewDay(): void {
    this.activeDayIsOpen = false;
    this.fetchEvents();
  }

  openAddEditModal(date: Date, event?: CalendarAppEvent): void {
    const dialogRef = this.dialog.open(LeaveCalendarAddEditEventModalComponent, {
      width: '400px',
      data: { date, event }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.action === 'save') {
          console.log('Save event:', result.data);
          this.fetchEvents();
        } else if (result.action === 'delete') {
          console.log('Delete event:', result.event);
          this.fetchEvents();
        }
      }
    });
  }
}
