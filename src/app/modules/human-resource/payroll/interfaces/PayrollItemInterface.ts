import {BaseInterface} from "../../../../utilities";
import {PayrollPayComponentInterface} from "./PayrollPayComponentInterface";
import {EmployeeInterface} from "../../hr/interfaces";

export interface PayrollItem extends BaseInterface{
  payroll?: PayrollI;
  employee?: EmployeeInterface;
  payComponent?: PayrollPayComponentInterface;
  amount: number;
  quantity: number;
  isTaxable: boolean;
  createdAt: string;
  updatedAt: string;
}
