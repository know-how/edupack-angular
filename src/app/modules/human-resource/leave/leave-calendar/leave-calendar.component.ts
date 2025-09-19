import { Component, OnInit, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import {HolidayService} from "../../../parameters/services/holiday/holiday.service";
import {CalendarAppEvent} from "../interfaces/CalendarAppEvent";
import { CalendarView, CalendarEventAction } from 'angular-calendar';
import {Subject, forkJoin, map} from "rxjs";
import {isSameDay, isSameMonth} from "date-fns";
import {
  LeaveCalendarAddEditEventModalComponent
} from "../leave-calendar-add-edit-event-modal/leave-calendar-add-edit-event-modal.component";
import {HolidayInterface} from "../../../parameters/interfaces/HolidayInterface";

@Component({
    selector: 'app-leave-calendar',
    templateUrl: './leave-calendar.component.html',
    styleUrl: './leave-calendar.component.scss',
    standalone: false
})
export class LeaveCalendarComponent implements OnInit {
  // Services
private dialog = inject(MatDialog);
private holidayService = inject(HolidayService);
// private leaveService = inject(LeaveService);

  // Calendar State
  view: CalendarView = CalendarView.Month;
  CalendarView = CalendarView;
  viewDate: Date = new Date();
  activeDayIsOpen: boolean = false;

  refresh = new Subject<void>();
  events: {
    start: Date;
    title: any;
    color: { primary: string; secondary: string };
    meta: { id: number | null | undefined; type: string; source: HolidayInterface }
  }[] = [];

  // Define colors for different event types
  colors = {
    holiday: { primary: '#ad2121', secondary: '#FAE3E3' }, // Red for holidays
    leave: { primary: '#1e90ff', secondary: '#D1E8FF' }  // Blue for leaves
  };

  ngOnInit(): void {
    this.fetchEvents();
  }

  fetchEvents(): void {
    const year = this.viewDate.getFullYear();

    forkJoin({
               holidays: this.holidayService.getHolidays(year),
    // leaves: this.leaveService.getLeaves(year)
}).pipe(
    map(({ holidays/*, leaves */}) => {
      const holidayEvents: {
        start: Date;
        title: any;
        color: { primary: string; secondary: string };
        meta: { id: number | null | undefined; type: string; source: HolidayInterface }
      }[] = holidays.map(h => ({
        start: new Date(h.date),
        title: h.definition.name,
        color: this.colors.holiday,
        meta: { id: h.id, type: 'holiday', source: h }
      }));

      // const leaveEvents: CalendarAppEvent[] = leaves.map(l => ({
      //   start: new Date(l.leaveDate),
      //   title: `Leave: ${l.leaveType.name}`,
      //   color: this.colors.leave,
      //   meta: { id: l.id, type: 'leave', source: l }
      // }));

      return [...holidayEvents/*, ...leaveEvents*/];
    })
  ).subscribe(allEvents => {
    this.events = allEvents;
    this.refresh.next();
  });
}

  dayClicked({ date, events }: { date: Date; events: CalendarAppEvent[] }): void {
    if (isSameMonth(date, this.viewDate)) {
    if ((isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) || events.length === 0) {
      this.activeDayIsOpen = false;
      // If no events on this day, open the "add" modal immediately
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
    this.fetchEvents(); // Refetch events when month/year changes
  }

  openAddEditModal(date: Date, event?: CalendarAppEvent): void {
    const dialogRef = this.dialog.open(LeaveCalendarAddEditEventModalComponent, {
      width: '400px',
      data: { date, event }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.action === 'save') {
          // Here you would call a service to save/update the event to your backend
          console.log('Save event:', result.data);
          this.fetchEvents(); // Refresh calendar after saving
        } else if (result.action === 'delete') {
          // Here you would call a service to delete the event from your backend
          console.log('Delete event:', result.event);
          this.fetchEvents(); // Refresh calendar after deleting
        }
      }
    });
  }
}
