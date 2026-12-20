import {NgModule} from "@angular/core";
import {RecruitmentRoutes} from "./recruitment.routes";
import {NAV_ITEMS} from "../../../core/layout/sidenav/nav-items.token";
import {recruitmentMenu} from "./recruitment.menu";
import {BreadcrumbComponent} from "../../../core/layout/breadcrumb/breadcrumb.component";
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "@angular/material/card";
import {MatError, MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput, MatInputModule} from "@angular/material/input";
import {DatePipe, DecimalPipe, NgClass, NgForOf, NgIf} from "@angular/common";
import {DataGridComponent} from "../../../shared/ui/data-grid/data-grid.component";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatOption, MatSelect} from "@angular/material/select";
import {
  FiltableSelectInputComponent
} from "../../../utilities/components/filtable-select-input/filtable-select-input.component";
import {ApprovalStageComponent} from "./approval-stage/approval-stage.component";
import {JobCategoryComponent} from "./job-category/job-category.component";
import {SelectSchemeComponent} from "./select-scheme/select-scheme.component";
import {RowReorderTableComponent} from "../../../utilities/components/row-reorder-table/row-reorder-table.component";
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef,
  MatRow, MatRowDef,
  MatTable
} from "@angular/material/table";
import {MatButton, MatIconButton} from "@angular/material/button";
import {JobVacantComponent} from "./job-vacant/job-vacant.component";
import {MatDatepicker, MatDatepickerInput, MatDatepickerModule} from "@angular/material/datepicker";
import {MatNativeDateModule} from "@angular/material/core";
import {AllApplicantsComponent} from "./all-applicants/all-applicants.component";
import {MatCheckbox} from "@angular/material/checkbox";
import {MatIcon} from "@angular/material/icon";
import {ApplicantDetailsComponent} from "./applicant-details/applicant-details.component";
import {MatTab, MatTabGroup, MatTabLabel} from "@angular/material/tabs";
import {MatList, MatListItem, MatListItemLine} from "@angular/material/list";
import {MatDivider} from "@angular/material/divider";
import {RecruitmentComponent} from "./recruitment.component";

@NgModule({
  declarations: [
    RecruitmentComponent,
      ApprovalStageComponent,
      JobCategoryComponent,
      SelectSchemeComponent,
      JobVacantComponent,
    AllApplicantsComponent,
    ApplicantDetailsComponent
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
    DataGridComponent,
    ReactiveFormsModule,
    FormsModule,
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
    MatCheckbox,
    MatIcon,
    MatIconButton,
    MatTabGroup,
    MatTab,
    MatTabLabel,
    MatList,
    MatListItem,
    NgClass,
    DatePipe,
    MatListItemLine,
    MatDivider,
    DecimalPipe,
    MatCardActions,
    MatCardModule
  ],
  // providers: [
  //   { provide: NAV_ITEMS, useValue: recruitmentMenu }
  // ],
  exports: [
    RecruitmentComponent,
    ApprovalStageComponent,
    JobCategoryComponent,
    SelectSchemeComponent,
    JobVacantComponent,
    AllApplicantsComponent,
    ApplicantDetailsComponent,
  ]
})
export class RecruitmentModule {
}
