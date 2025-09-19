import {BaseInterface} from "../../../../utilities";
import {EmployeeInterface} from "../../hr/interfaces";
import {PayrollTimeOffTypeInterface} from "./PayrollTimeOffTypeInterface";

export interface PayrollTimeOffInterface extends BaseInterface{
  employee?: EmployeeInterface;
  timeOffType?: PayrollTimeOffTypeInterface;
  startDate: string;
  endDate: string;
  duration: number;
  status:  string;
}
