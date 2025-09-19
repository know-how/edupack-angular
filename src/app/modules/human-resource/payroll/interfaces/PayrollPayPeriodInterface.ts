import {BaseInterface} from "../../../../utilities";
import {Cycle} from "../../../../utilities/enums/Enums";

export interface PayrollPayPeriodInterface extends BaseInterface{
  startDate : string;
  endDate: string;
  payDate: string;
  periodType: Cycle;
}
