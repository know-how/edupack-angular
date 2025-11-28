import {CalendarEvent} from "angular-calendar";
import {HolidayInterface} from "../../../parameters/interfaces/HolidayInterface";
import {HumanResourceLeaveCalendar} from "./HumanResourceLeaveCalendarInterface";

export interface CalendarAppEvent extends CalendarEvent {
  meta: {
    id: number;
    type: 'holiday' | 'leave';
    source: HolidayInterface | HumanResourceLeaveCalendar;
  };
}
