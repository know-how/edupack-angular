import {NgModule} from "@angular/core";
import {RouterModule, Routes} from "@angular/router";
import {PayrollComponent} from "./payroll.component";
import {PayrollTimeOffTypeComponent} from "./payroll-time-off-type/payroll-time-off-type.component";
import {PayrollPayTaxComponent} from "./payroll-pay-tax/payroll-pay-tax.component";
import {PayrollPayRateComponent} from "./payroll-pay-rate/payroll-pay-rate.component";
import {PayrollPayPeriodComponent} from "./payroll-pay-period/payroll-pay-period.component";
import {PayrollTimeOffComponent} from "./payroll-time-off/payroll-time-off.component";
import {
  PayrollContributionDeductionManagementComponent
} from "./payroll-contribution-deduction-management/payroll-contribution-deduction-management.component";
import {PayrollItemComponent} from "./payroll-item/payroll-item.component";
import {PayrollPayComponentComponent} from "./payroll-pay-component/payroll-pay-component.component";
import {PayrollPayGradeComponent} from "./payroll-pay-grade/payroll-pay-grade.component";
import {PayrollManagementComponent} from "./payroll-management/payroll-management.component";

export const payrollManagementRoutes: Routes = [
  {path:"", component:PayrollComponent},
  {path:"payroll-time-off-types", component:PayrollTimeOffTypeComponent},
  {path:"payroll-time-off-management", component:PayrollTimeOffComponent},
  {path:"payroll-pay-tax", component:PayrollPayTaxComponent},
  {path:"payroll-pay-rate", component:PayrollPayRateComponent},
  {path:"payroll-pay-grades", component:PayrollPayGradeComponent},
  {path:"payroll-component", component:PayrollPayComponentComponent},
  {path:"payroll-pay-item", component:PayrollItemComponent},
  {path:"payroll-pay-periods", component:PayrollPayPeriodComponent},
  // {path:"payroll-contribution-types", component:PayrollContributionTypeComponent},
  // {path:"payroll-deduction-types", component:PayrollDeductionTypeComponent},
  // {path:"payroll-deduction-management", component:PayrollDeductionManagementComponent},
  {path:"payroll-management", component:PayrollManagementComponent},
  {path:"payroll-contribution-deduction-management/:payComponentId", component:PayrollContributionDeductionManagementComponent},
];

@NgModule({
  imports: [RouterModule.forChild(payrollManagementRoutes)],
  exports: [RouterModule],
})
export class PayrollManagementRoutes {}
