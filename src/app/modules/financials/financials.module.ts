import {NgModule} from "@angular/core";
import {PayrollManagementRoutes} from "../human-resource/payroll/payroll-management.routes";
import {MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {MatError, MatFormField, MatLabel} from "@angular/material/form-field";
import {ReactiveFormsModule} from "@angular/forms";
import {NgIf} from "@angular/common";
import {SearchableTableComponent} from "../../utilities/components/searchable-table/searchable-table.component";
import {BreadcrumbComponent} from "../../core/layout/breadcrumb/breadcrumb.component";
import {MatInput} from "@angular/material/input";
import {PayrollPayTaxComponent} from "../human-resource/payroll/payroll-pay-tax/payroll-pay-tax.component";
import {FinancialsComponent} from "./financials.component";
import {FinancialCurrencyComponent} from "./financial-currency/financial-currency.component";
import {FinancialsRoutes} from "./financials.routes";

@NgModule({
  imports: [
    FinancialsRoutes,
    MatCardFooter,
    MatFormField,
    MatLabel,
    MatError,
    MatCardContent,
    ReactiveFormsModule,
    MatCardTitle,
    MatCardHeader,
    MatCard,
    NgIf,
    SearchableTableComponent,
    BreadcrumbComponent,
    MatInput
  ],
  declarations: [
    FinancialsComponent,
    FinancialCurrencyComponent
  ],
  exports: [

  ]
})
export class FinancialsModule { }
