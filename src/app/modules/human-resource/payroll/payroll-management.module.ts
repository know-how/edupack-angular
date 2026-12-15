import {NgModule} from "@angular/core";
import {BreadcrumbComponent} from "../../../core/layout/breadcrumb/breadcrumb.component";
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "@angular/material/card";
import {MatError, MatFormField, MatHint, MatLabel, MatSuffix} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {CommonModule, NgForOf, NgIf} from "@angular/common";
import {DataGridComponent} from "../../../shared/ui/data-grid/data-grid.component";
import {FormCardComponent} from "../../../shared/ui/form-card/form-card.component";
import {FormSectionComponent} from "../../../shared/ui/form-section/form-section.component";
import {FormActionsComponent} from "../../../shared/ui/form-actions/form-actions.component";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatOption, MatSelect} from "@angular/material/select";
import {
  FiltableSelectInputComponent
} from "../../../utilities/components/filtable-select-input/filtable-select-input.component";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle
} from "@angular/material/datepicker";
import {PayrollManagementRoutes} from "./payroll-management.routes";
import {PayrollTimeOffTypeComponent} from "./payroll-time-off-type/payroll-time-off-type.component";
import {PayrollComponent} from "./payroll.component";
import {PayrollPayTaxComponent} from "./payroll-pay-tax/payroll-pay-tax.component";
import {PayrollPayRateComponent} from "./payroll-pay-rate/payroll-pay-rate.component";
import {PayrollPayPeriodComponent} from "./payroll-pay-period/payroll-pay-period.component";
import {PayrollTimeOffComponent} from "./payroll-time-off/payroll-time-off.component";
import {PayrollPayGradeComponent} from "./payroll-pay-grade/payroll-pay-grade.component";
import {PayrollPayComponentComponent} from "./payroll-pay-component/payroll-pay-component.component";
import {
  PayrollContributionDeductionManagementComponent
} from "./payroll-contribution-deduction-management/payroll-contribution-deduction-management.component";
import {PayrollItemComponent} from "./payroll-item/payroll-item.component";
import {PayrollManagementComponent} from "./payroll-management/payroll-management.component";
import {MatIcon} from "@angular/material/icon";
import {
  PayrollContributionDeductionAddEmployeesComponent
} from "./payroll-contribution-deduction-add-employee/payroll-contribution-deduction-add-employees.component";
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef, MatNoDataRow,
  MatRow,
  MatRowDef,
  MatTable
} from "@angular/material/table";
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatTooltip} from "@angular/material/tooltip";
import {MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle} from "@angular/material/dialog";
import {MatStep, MatStepLabel, MatStepper, MatStepperNext, MatStepperPrevious} from "@angular/material/stepper";
import {MatCheckbox} from "@angular/material/checkbox";
import {MatPaginator} from "@angular/material/paginator";
import {
  PayrollContributionDeductionRemoveEmployeeComponent
} from "./payroll-contribution-deduction-remove-employee/payroll-contribution-deduction-remove-employee.component";
import {MatProgressSpinner} from "@angular/material/progress-spinner";

@NgModule({
  declarations: [
    PayrollComponent,
    PayrollTimeOffTypeComponent,
    PayrollTimeOffComponent,
    PayrollPayRateComponent,
    PayrollItemComponent,
    PayrollPayComponentComponent,
    PayrollContributionDeductionManagementComponent,
    PayrollContributionDeductionAddEmployeesComponent,
    PayrollContributionDeductionRemoveEmployeeComponent,
    PayrollPayPeriodComponent,
    PayrollPayTaxComponent,
    PayrollPayGradeComponent,
    PayrollManagementComponent,
    // EnumToReadableTextPipe,
  ],
  imports: [
    CommonModule,
    PayrollManagementRoutes,
    MatCardFooter,
    MatFormField,
    MatDatepicker,
    MatDatepickerInput,
    MatLabel,
    MatError,
    MatCardContent,
    ReactiveFormsModule,
    MatCardTitle,
    MatCardHeader,
    MatCard,
    NgIf,
    DataGridComponent,
    BreadcrumbComponent,
    MatInput,
    FiltableSelectInputComponent,
    MatDatepicker,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatSuffix,
    MatOption,
    MatSelect,
    NgForOf,
    MatIcon,
    MatHint,
    MatTable,
    MatHeaderCell,
    MatCell,
    MatButton,
    MatColumnDef,
    MatIconButton,
    MatTooltip,
    MatHeaderRow,
    MatRow,
    MatDialogActions,
    MatStepperPrevious,
    MatCheckbox,
    MatStep,
    MatPaginator,
    MatDialogContent,
    MatStepper,
    MatStepLabel,
    FormsModule,
    MatRowDef,
    MatHeaderRowDef,
    MatCellDef,
    MatHeaderCellDef,
    MatStepperNext,
    MatDialogTitle,
    FormsModule,
    MatCardActions,
    MatDialogClose,
    MatNoDataRow,
    MatProgressSpinner,
    FormCardComponent,
    FormSectionComponent,
    FormActionsComponent,
    // TitleCasePipe,
  ],
  exports: [
    PayrollComponent,
    PayrollTimeOffTypeComponent,
    PayrollTimeOffComponent,
    PayrollPayRateComponent,
    PayrollItemComponent,
    PayrollPayComponentComponent,
    PayrollContributionDeductionManagementComponent,
    PayrollContributionDeductionAddEmployeesComponent,
    PayrollContributionDeductionRemoveEmployeeComponent,
    PayrollPayPeriodComponent,
    PayrollPayTaxComponent,
    PayrollPayGradeComponent,
    PayrollManagementComponent,
  ]
})
export class PayrollManagementModule {
}
