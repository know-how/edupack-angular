import {BaseInterface} from "../../../../utilities";
import {CalculationType} from "../../../../utilities/enums/Enums";
import {PayComponentType} from "../enums/PayComponentType";

export interface PayrollPayComponentInterface extends BaseInterface{
  // The name of the pay component (e.g., "Base Salary", "Overtime", "Federal Income Tax", "401k Deduction")
  name: string;

  // The type of the component (e.g., "Earning", "Deduction", "Contribution", "Tax")
  componentType: PayComponentType;

  systemIdentifier: PayComponentType | null;

  description: string;

  // Indicates if this component is applied on every payroll run
  isRecurring: boolean;

  // The base value for calculation (e.g., a flat amount, a percentage, a multiplier)
  calculationValue: number;

  // Store the enum name in the database
  calculationType: CalculationType;

  // The order in which components are processed (e.g., 100 for Earnings, 200 for Pre-Tax Deductions, 300 for Taxes)
  processingOrder: number;
}
