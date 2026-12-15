import { BaseInterface } from "../../../../utilities";
import { EmployeeInterface } from "../../hr/interfaces";
import { LeaveTypeInterface } from "./LeaveTypeInterface";

export interface LeaveApplicationInterface extends BaseInterface {
  startDate: string;
  endDate: string;
  employee?: EmployeeInterface;
  leaveType?: LeaveTypeInterface;
  reason?: string;
  status?: 'PENDING' | 'APPROVED' | 'REJECTED';
}
