import {BaseInterface} from "../../../../utilities";
import {PayrollPayComponentInterface} from "./PayrollPayComponentInterface";
import {EmployeeInterface} from "../../hr/interfaces";
import {PayrollInterface} from "./PayrollInterface";

export interface PayrollItemInterface extends BaseInterface{
  payroll?: PayrollInterface;
  employee?: EmployeeInterface;
  payComponent?: PayrollPayComponentInterface;
  amount: number;
  quantity: number;
  isTaxable: boolean;
}
