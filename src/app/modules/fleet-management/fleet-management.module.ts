import { NgModule } from "@angular/core";
import { FleetManagementComponent } from "./fleet-management.component";
import { FleetManagementRoutingModule } from "./fleet-management-routing.module";
import { HostelManagementRoutes } from "../hostel-management/hostel-management.routes";
import { BreadcrumbComponent } from "../../core/layout/breadcrumb/breadcrumb.component";
import { MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle } from "@angular/material/card";
import { MatError, MatFormField, MatLabel } from "@angular/material/form-field";
import { MatInput, MatInputModule } from "@angular/material/input";
import { DatePipe, NgClass, NgForOf, NgIf } from "@angular/common";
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
import { NAV_ITEMS } from "../../core/layout/sidenav/nav-items.token";
import { fleetManagementMenu } from "./fleet-management.menu";

@NgModule({
  declarations: [
    FleetManagementComponent
  ],
  imports: [
    FleetManagementRoutingModule,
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
  ],
  providers: [
    { provide: NAV_ITEMS, useValue: fleetManagementMenu }
  ]
})
export class FleetManagementModule { }
