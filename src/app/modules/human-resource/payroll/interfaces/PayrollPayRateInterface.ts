import {BaseInterface} from "../../../../utilities";
import {EmployeeInterface} from "../../hr/interfaces";
import {PayrollPayPeriodInterface} from "./PayrollPayPeriodInterface";
import {FinancialCurrencyInterface} from "../../../financials/interfaces/FinancialCurrencyInterface";

export interface PayrollPayRateInterface extends BaseInterface{
  employee: EmployeeInterface[];
  payPeriod?: PayrollPayPeriodInterface;
  effectiveDate: string;
  payRate: number;
  payType: string;
  currency?: FinancialCurrencyInterface;
}
