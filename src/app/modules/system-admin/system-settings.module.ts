import { NgModule } from "@angular/core";
import { GroupManagementComponent } from "./group-management/group-management.component";
import { CommonModule } from "@angular/common";
import { UserManagementModule } from "./user-management/user-management.module";
import { SystemSettingsRoutes } from "./system-settings.routes";
import { NAV_ITEMS } from "../../core/layout/sidenav/nav-items.token";
import { systemSettingsMenu } from "./system-settings.menu";
import { SystemAdminComponent } from "./system-admin.component";
import { Dir } from "@angular/cdk/bidi";
import { MatSidenavContainer } from "@angular/material/sidenav";
import { BreadcrumbComponent } from "../../core/layout/breadcrumb/breadcrumb.component";
import { CardListComponent } from "../home/card-list/card-list.component";
import { SearchableTableComponent } from "../../utilities/components/searchable-table/searchable-table.component";
import { MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle } from "@angular/material/card";
import { MatFormField, MatLabel } from "@angular/material/form-field";
import { MatIcon } from "@angular/material/icon";
import { MatInput } from "@angular/material/input";
import { ReactiveFormsModule } from "@angular/forms";

@NgModule({
  declarations: [
    SystemAdminComponent,
    GroupManagementComponent,
  ],
  imports: [
    CommonModule,
    UserManagementModule,
    SystemSettingsRoutes,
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
  ],
  providers: [
    { provide: NAV_ITEMS, useValue: systemSettingsMenu }
  ]
})
export class SystemSettingsModule { }
