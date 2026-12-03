import {NgModule} from "@angular/core";
import {FinancialCurrencyComponent} from "./financial-currency/financial-currency.component";
import {FinancialsRoutes} from "./financials.routes";

@NgModule({
  imports: [
    FinancialsRoutes,
    FinancialCurrencyComponent
  ],
  declarations: [
  ],
  exports: [
  ]
})
export class FinancialsModule { }
