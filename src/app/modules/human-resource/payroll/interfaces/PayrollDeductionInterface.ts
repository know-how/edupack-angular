import {BaseInterface} from "../../../../utilities";
import {EmployeeInterface} from "../../hr/interfaces";
import {PayrollDeductionTypeInterface} from "./PayrollDeductionTypeInterface";
import {PayrollPayComponentInterface} from "./PayrollPayComponentInterface";

export interface PayrollDeductionInterface extends BaseInterface{
  employee?: EmployeeInterface;
  payComponent?: PayrollPayComponentInterface;
  // deductionType?: PayrollDeductionTypeInterface;
  startDate: string;
  endDate: string;
  amount: number;
  isRecurring:  boolean;
}
