import {NgModule} from "@angular/core";
import {RecruitmentRoutes} from "./recruitment.routes";
import {NAV_ITEMS} from "../../../core/layout/sidenav/nav-items.token";
import {recruitmentMenu} from "./recruitment.menu";
import {BreadcrumbComponent} from "../../../core/layout/breadcrumb/breadcrumb.component";
import {MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {MatError, MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput, MatInputModule} from "@angular/material/input";
import {NgForOf, NgIf} from "@angular/common";
import {SearchableTableComponent} from "../../../shared/components/searchable-table/searchable-table.component";
import {ReactiveFormsModule} from "@angular/forms";
import {MatOption, MatSelect} from "@angular/material/select";
import {
  FiltableSelectInputComponent
} from "../../../shared/components/filtable-select-input/filtable-select-input.component";
import {ApprovalStageComponent} from "./approval-stage/approval-stage.component";
import {JobCategoryComponent} from "./job-category/job-category.component";
import {SelectSchemeComponent} from "./select-scheme/select-scheme.component";
import {RowReorderTableComponent} from "../../../shared/components/row-reorder-table/row-reorder-table.component";
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef,
  MatRow, MatRowDef,
  MatTable
} from "@angular/material/table";
import {MatButton} from "@angular/material/button";
import {JobVacantComponent} from "./job-vacant/job-vacant.component";
import {MatDatepicker, MatDatepickerInput, MatDatepickerModule} from "@angular/material/datepicker";
import {MatNativeDateModule} from "@angular/material/core";

@NgModule({
  declarations: [
      ApprovalStageComponent,
      JobCategoryComponent,
      SelectSchemeComponent,
      JobVacantComponent
  ],
  imports: [
    RecruitmentRoutes,
    BreadcrumbComponent,
    MatCard,
    MatCardContent,
    MatCardFooter,
    MatCardHeader,
    MatCardTitle,
    MatFormField,
    MatInput,
    MatLabel,
    NgIf,
    SearchableTableComponent,
    ReactiveFormsModule,
    MatSelect,
    MatOption,
    NgForOf,
    FiltableSelectInputComponent,
    RowReorderTableComponent,
    MatTable,
    MatHeaderCell,
    MatHeaderRow,
    MatColumnDef,
    MatCell,
    MatRow,
    MatHeaderCellDef,
    MatCellDef,
    MatButton,
    MatHeaderRowDef,
    MatRowDef,
    MatError,
    MatDatepickerInput,
    MatDatepicker,
    MatDatepickerModule,
    MatInputModule,
    MatNativeDateModule,
  ],
  providers: [
    { provide: NAV_ITEMS, useValue: recruitmentMenu }
  ]
})
export class RecruitmentModule {
}
