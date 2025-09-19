import {BaseInterface} from "../../../utilities";

export interface FinancialCurrencyInterface extends BaseInterface{
  name: string;
  code: string;
  defaultCurrency?: boolean;
}
