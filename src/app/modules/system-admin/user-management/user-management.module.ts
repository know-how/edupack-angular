import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserManagementRoutingModule } from './user-management-routing.module';
import { ActiveUsersComponent } from './components/active-users/active-users.component';
import { ProvisionUsersComponent } from './components/provision-users/provision-users.component';
import { RoleMatrixComponent } from './components/role-matrix/role-matrix.component';
import { UserSessionsComponent } from './components/user-sessions/user-sessions.component';
import { UserGroupsComponent } from './components/user-groups/user-groups.component';
import { GroupMatrixComponent } from './components/group-matrix/group-matrix.component';
import { UserManagementDashboardComponent } from './components/dashboard/user-management-dashboard.component';
import { PermissionMatrixComponent } from './components/permission-matrix/permission-matrix.component';
import { SearchableTableComponent } from '../../../utilities/components/searchable-table/searchable-table.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';

// Material Imports
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSortModule } from '@angular/material/sort';
import { MatRippleModule } from '@angular/material/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

@NgModule({
    declarations: [
        ActiveUsersComponent,
        ProvisionUsersComponent,
        RoleMatrixComponent,
        UserSessionsComponent,
        UserGroupsComponent,
        GroupMatrixComponent,
        UserManagementDashboardComponent,
        PermissionMatrixComponent
    ],
    imports: [
        CommonModule,
        UserManagementRoutingModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatTableModule,
        MatPaginatorModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatTabsModule,
        MatMenuModule,
        MatProgressSpinnerModule,
        MatCheckboxModule,
        MatTooltipModule,
        MatSortModule,
        MatRippleModule,
        ReactiveFormsModule,
        FormsModule,
        SearchableTableComponent,
        BreadcrumbComponent
    ],
    exports: [
        ActiveUsersComponent,
        ProvisionUsersComponent,
        RoleMatrixComponent,
        UserSessionsComponent,
        UserGroupsComponent,
        GroupMatrixComponent,
        UserManagementDashboardComponent,
        PermissionMatrixComponent
    ]
})
export class UserManagementModule { }

