import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FleetManagementComponent } from './fleet-management.component';

const routes: Routes = [
    {
        path: '',
        component: FleetManagementComponent,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            {
                path: 'dashboard',
                loadComponent: () => import('./dashboard/fleet-dashboard.component').then(m => m.FleetDashboardComponent)
            },
            {
                path: 'vehicles',
                loadComponent: () => import('./vehicles/vehicle-list.component').then(m => m.VehicleListComponent)
            },
            {
                path: 'requests',
                loadComponent: () => import('./requests/vehicle-request-list.component').then(m => m.VehicleRequestListComponent)
            },
            {
                path: 'daily-logs',
                loadComponent: () => import('./daily-logs/daily-log-list.component').then(m => m.DailyLogListComponent)
            },
            {
                path: 'maintenance',
                loadComponent: () => import('./maintenance/maintenance-schedule.component').then(m => m.MaintenanceScheduleComponent)
            },
            {
                path: 'drivers',
                loadComponent: () => import('./drivers/driver-list.component').then(m => m.DriverListComponent)
            },
            {
                path: 'expenses',
                loadComponent: () => import('./expenses/expense-list.component').then(m => m.ExpenseListComponent)
            },
            {
                path: 'licenses',
                loadComponent: () => import('./licenses/license-list.component').then(m => m.LicenseListComponent)
            },
            {
                path: 'managers',
                loadComponent: () => import('./managers/manager-list.component').then(m => m.ManagerListComponent)
            }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class FleetManagementRoutingModule { }
