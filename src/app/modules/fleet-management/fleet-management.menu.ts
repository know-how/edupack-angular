import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const fleetManagementMenu: NavItem[] = [
    {
        navCap: 'Fleet',
    },
    {
        displayName: 'Dashboard',
        iconName: 'ti-dashboard',
        route: '/fleet/dashboard',
        componentLoader: () => import('./dashboard/fleet-dashboard.component').then(m => m.FleetDashboardComponent)
    },
    {
        displayName: 'Vehicles',
        iconName: 'ti-car',
        route: '/fleet/vehicles',
        componentLoader: () => import('./vehicles/vehicle-list.component').then(m => m.VehicleListComponent)
    },
    {
        displayName: 'Vehicle Requests',
        iconName: 'ti-notepad',
        route: '/fleet/requests',
        componentLoader: () => import('./requests/vehicle-request-list.component').then(m => m.VehicleRequestListComponent)
    },
    {
        displayName: 'Daily Logs',
        iconName: 'ti-book',
        route: '/fleet/daily-logs',
        componentLoader: () => import('./daily-logs/daily-log-list.component').then(m => m.DailyLogListComponent)
    },
    {
        displayName: 'Maintenance Scheduler',
        iconName: 'ti-wrench',
        route: '/fleet/maintenance',
        componentLoader: () => import('./maintenance/maintenance-schedule.component').then(m => m.MaintenanceScheduleComponent)
    },
    {
        displayName: 'Drivers',
        iconName: 'ti-id-badge',
        route: '/fleet/drivers',
        componentLoader: () => import('./drivers/driver-list.component').then(m => m.DriverListComponent)
    },
    {
        displayName: 'Expenses',
        iconName: 'ti-receipt',
        route: '/fleet/expenses',
        componentLoader: () => import('./expenses/expense-list.component').then(m => m.ExpenseListComponent)
    },
    {
        displayName: 'Licences',
        iconName: 'ti-file',
        route: '/fleet/licenses',
        componentLoader: () => import('./licenses/license-list.component').then(m => m.LicenseListComponent)
    },
    {
        displayName: 'Fleet Managers',
        iconName: 'ti-users',
        route: '/fleet/managers',
        componentLoader: () => import('./managers/manager-list.component').then(m => m.ManagerListComponent)
    }
]
