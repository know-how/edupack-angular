import {NgModule} from "@angular/core";
import {BreadcrumbComponent} from "../../../core/layout/breadcrumb/breadcrumb.component";
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardFooter,
  MatCardHeader, MatCardModule,
  MatCardTitle
} from "@angular/material/card";
import {MatError, MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput, MatInputModule} from "@angular/material/input";
import {DatePipe, DecimalPipe, NgClass, NgForOf, NgIf} from "@angular/common";
import {SearchableTableComponent} from "../../../shared/components/searchable-table/searchable-table.component";
import {ReactiveFormsModule} from "@angular/forms";
import {MatOption, MatSelect} from "@angular/material/select";
import {
  FiltableSelectInputComponent
} from "../../../shared/components/filtable-select-input/filtable-select-input.component";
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
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatDatepicker, MatDatepickerInput, MatDatepickerModule} from "@angular/material/datepicker";
import {MatNativeDateModule} from "@angular/material/core";
import {MatCheckbox} from "@angular/material/checkbox";
import {MatIcon} from "@angular/material/icon";
import {MatTab, MatTabGroup, MatTabLabel} from "@angular/material/tabs";
import {MatList, MatListItem, MatListItemLine} from "@angular/material/list";
import {MatDivider} from "@angular/material/divider";
import {NAV_ITEMS} from "../../../core/layout/sidenav/nav-items.token";
import {leaveMenu} from "./leave.menu";
import {LeaveComponent} from "./leave.component";
import {LeaveTypeComponent} from "./leave-type/leave-type.component";
import {LeaveRoutes} from "./leave.routes";
import {LeaveAttachmentTypeComponent} from "./leave-attachment-type/leave-attachment-type.component";
import {LeaveApprovalStageComponent} from "./leave-approval-stage/leave-approval-stage.component";

@NgModule({
  declarations:[
    LeaveComponent,
    LeaveTypeComponent,
    LeaveAttachmentTypeComponent,
    LeaveApprovalStageComponent
  ],
  imports: [
    LeaveRoutes,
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
  providers: [
    { provide: NAV_ITEMS, useValue: leaveMenu }
  ]
})
export class LeaveModule {
}
