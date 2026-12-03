import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const procurementMenu: NavItem[] = [
    {
        navCap: 'Home',
    },
    {
        displayName: 'Dashboard',
        iconName: 'ti-dashboard',
        route: '/procurement/dashboard',
        componentLoader: () => import('./procurement-dashboard/procurement-dashboard.component').then(m => m.ProcurementDashboardComponent)
    },
    {
        displayName: 'Requisitions',
        iconName: 'ti-files',
        route: '/procurement/requisitions',
    },
    {
        displayName: 'Purchase Orders',
        iconName: 'ti-shopping-cart',
        route: '/procurement/purchase-orders',
    },
    {
        displayName: 'Suppliers',
        iconName: 'ti-truck',
        route: '/procurement/suppliers',
        disabled: true
    }
];
