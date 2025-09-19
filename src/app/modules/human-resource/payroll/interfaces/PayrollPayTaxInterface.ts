import {BaseInterface} from "../../../../utilities";

export interface PayrollPayTaxInterface extends BaseInterface{
  taxType: string;
  minimumIncome: number;
  maximumIncome: number;
  taxRate: number;
}
