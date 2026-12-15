import { NavItem } from '../../core/layout/sidenav/nav-item/nav-item';

export const propertyManagementMenu: NavItem[] = [
    {
        navCap: 'Property',
    },
    {
        displayName: 'Dashboard',
        iconName: 'ti-dashboard',
        route: '/property-management',
        componentLoader: () => import('./dashboard/property-dashboard.component')
            .then(m => m.PropertyDashboardComponent)
    },
    {
        displayName: 'Properties',
        iconName: 'ti-home',
        route: '/property-management/properties',
        componentLoader: () => import('./properties/property-list.component')
            .then(m => m.PropertyListComponent)
    },
    {
        displayName: 'Service Types',
        iconName: 'ti-list',
        route: '/property-management/service-types',
        componentLoader: () => import('./service-types/service-types.component')
            .then(m => m.ServiceTypesComponent)
    }
];
