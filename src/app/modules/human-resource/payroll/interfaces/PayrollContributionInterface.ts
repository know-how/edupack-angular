import {BaseInterface} from "../../../../utilities";
import {PayrollContributionTypeInterface} from "./PayrollContributionTypeInterface";
import {EmployeeInterface} from "../../hr/interfaces";
import {PayrollPayComponentInterface} from "./PayrollPayComponentInterface";

export interface PayrollContributionInterface extends BaseInterface{
  employee?: EmployeeInterface;
  payComponent?: PayrollPayComponentInterface;
  // contributionType?: PayrollContributionTypeInterface;
  startDate: string;
  endDate: string;
  employeeAmount: number;
  companyAmount: number;
  isRecurring:  boolean;
}
