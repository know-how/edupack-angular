import {LeaveTypeInterface} from "./LeaveTypeInterface";
import {BaseInterface} from "../../../../utilities";

export interface HumanResourceLeaveCalendar extends BaseInterface{
  leaveDate: string; // e.g., "2023-09-15"
  leaveType: LeaveTypeInterface;
}
