import { CalendarEvent } from "angular-calendar";
import { HolidayInterface } from "../../../parameters/interfaces/HolidayInterface";
import { LeaveApplicationInterface } from "./LeaveApplicationInterface";

export interface CalendarAppEvent extends CalendarEvent {
  meta: {
    id: number;
    type: 'holiday' | 'leave';
    source: HolidayInterface | LeaveApplicationInterface;
  };
}
