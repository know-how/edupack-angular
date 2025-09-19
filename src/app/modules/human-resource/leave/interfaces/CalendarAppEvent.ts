import {CalendarEvent} from "angular-calendar";
import {Holiday} from "../../../parameters/interfaces/HolidayInterface";
import {HumanResourceLeaveCalendar} from "./HumanResourceLeaveCalendarInterface";

export interface CalendarAppEvent extends CalendarEvent {
  meta: {
    id: number;
    type: 'holiday' | 'leave';
    source: Holiday | HumanResourceLeaveCalendar;
  };
}
