import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserManagementRoutingModule } from './user-management-routing.module';
import { ActiveUsersComponent } from './components/active-users/active-users.component';
import { ProvisionUsersComponent } from './components/provision-users/provision-users.component';
import { UserSessionsComponent } from './components/user-sessions/user-sessions.component';
import { UserGroupsComponent } from './components/user-groups/user-groups.component';
import { UserManagementDashboardComponent } from './components/dashboard/user-management-dashboard.component';
import { PermissionMatrixComponent } from './components/permission-matrix/permission-matrix.component';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { AssignGroupsDialogComponent } from './components/active-users/assign-groups-dialog.component';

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
import { MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

@NgModule({
    declarations: [],
    imports: [
        CommonModule,
        PermissionMatrixComponent,
        UserGroupsComponent,
        ActiveUsersComponent,
        ProvisionUsersComponent,
        UserSessionsComponent,
        UserManagementDashboardComponent,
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
        MatDialogModule,
        ReactiveFormsModule,
        FormsModule,
        DataGridComponent,
        BreadcrumbComponent,
        AssignGroupsDialogComponent
    ],
    exports: [
        ActiveUsersComponent,
        ProvisionUsersComponent,
        UserSessionsComponent,
        UserGroupsComponent,
        UserManagementDashboardComponent,
        PermissionMatrixComponent
    ]
})
export class UserManagementModule { }

