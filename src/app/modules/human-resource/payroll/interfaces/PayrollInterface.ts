import {PayrollPayPeriodInterface} from "./PayrollPayPeriodInterface";
import {PayrollStatus} from "../../../../utilities/enums/Enums";
import {BaseInterface} from "../../../../utilities";

export interface PayrollInterface extends BaseInterface{
  status: PayrollStatus;
  payPeriod?: PayrollPayPeriodInterface;
  payrollDate: string;
}
