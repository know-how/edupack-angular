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
            }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class FleetManagementRoutingModule { }
