import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {Dir} from "@angular/cdk/bidi";
import {MatSidenavContainer} from "@angular/material/sidenav";
import {BreadcrumbComponent} from "../../core/layout/breadcrumb/breadcrumb.component";
import {CardListComponent} from "../home/card-list/card-list.component";
import {SearchableTableComponent} from "../../utilities/components/searchable-table/searchable-table.component";
import {MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatIcon} from "@angular/material/icon";
import {MatInput} from "@angular/material/input";
import {ReactiveFormsModule} from "@angular/forms";
import {HumanResourceRoutes} from "./human-resource.routes";
import {RouterLink} from "@angular/router";
import {HumanResourceComponent} from "./human-resource.component";
import {HumanResourceLayoutComponent} from "./human-resource-layout/human-resource-layout.component";
import {PayrollManagementRoutes} from "./payroll/payroll-management.routes";
import {EnumToReadableTextPipe} from "../../utilities/pipes/enum-to-readable-text.pipe";

@NgModule({
  declarations: [
    HumanResourceComponent,
    HumanResourceLayoutComponent,
    // EnumToReadableTextPipe,
  ],
  imports: [
    CommonModule,
    HumanResourceRoutes,
    PayrollManagementRoutes,
    Dir,
    MatSidenavContainer,
    CardListComponent,
    BreadcrumbComponent,
    SearchableTableComponent,
    MatCard,
    MatCardHeader,
    ReactiveFormsModule,
    MatCardTitle,
    MatCardContent,
    MatLabel,
    MatFormField,
    MatIcon,
    MatCardFooter,
    MatInput,
    RouterLink,
  ],
  // providers: [
  //   { provide: NAV_ITEMS, useValue: systemSettingsMenu }
  // ]
})
export class HumanResourceModule {

}
