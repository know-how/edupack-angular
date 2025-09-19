import {RouterModule, Routes} from "@angular/router";
import {FinancialsComponent} from "./financials.component";
import {FinancialCurrencyComponent} from "./financial-currency/financial-currency.component";
import {NgModule} from "@angular/core";

export const financialsRoutes: Routes = [
  {path:"", component:FinancialsComponent},
  {path:"system-currencies", component:FinancialCurrencyComponent},
];

@NgModule({
  imports: [RouterModule.forChild(financialsRoutes)],
  exports: [RouterModule],
})
export class FinancialsRoutes { }
