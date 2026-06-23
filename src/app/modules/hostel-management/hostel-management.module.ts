import { NgModule } from "@angular/core";
import { HostelManagementRoutes } from "./hostel-management.routes";
import { NAV_ITEMS } from "../../core/layout/sidenav/nav-items.token";
import { BreadcrumbComponent } from "../../core/layout/breadcrumb/breadcrumb.component";
import { MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle } from "@angular/material/card";
import { MatError, MatFormField, MatLabel } from "@angular/material/form-field";
import { MatInput, MatInputModule } from "@angular/material/input";
import { CommonModule, DatePipe, NgClass, NgForOf, NgIf } from "@angular/common";
import { SearchableTableComponent } from "../../utilities/components/searchable-table/searchable-table.component";
import { ReactiveFormsModule } from "@angular/forms";
import { MatOption, MatSelect } from "@angular/material/select";
import {
  FiltableSelectInputComponent
} from "../../utilities/components/filtable-select-input/filtable-select-input.component";
import { RowReorderTableComponent } from "../../utilities/components/row-reorder-table/row-reorder-table.component";
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef,
  MatRow, MatRowDef,
  MatTable
} from "@angular/material/table";
import { MatButton, MatIconButton } from "@angular/material/button";
import { MatDatepicker, MatDatepickerInput, MatDatepickerModule } from "@angular/material/datepicker";
import { MatNativeDateModule } from "@angular/material/core";
import { MatCheckbox } from "@angular/material/checkbox";
import { MatIcon } from "@angular/material/icon";
import { MatTab, MatTabGroup, MatTabLabel } from "@angular/material/tabs";
import { MatList, MatListItem, MatListItemLine } from "@angular/material/list";
import { MatDivider } from "@angular/material/divider";
import { hostelManagementMenu } from "./hostel-management.menu";
import { HostelManagementComponent } from "./hostel-management.component";
import { hostelManagementRoutes } from "./hostel-management.routes";
import { HostelCategoryComponent } from "./hostel-category/hostel-category.component";

@NgModule({
  declarations: [
    HostelManagementComponent
  ],
  imports: [
    HostelManagementRoutes,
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
    CommonModule,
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
  ],
  providers: [
    { provide: NAV_ITEMS, useValue: hostelManagementMenu }
  ]
})
export class HostelManagementModule {
}
