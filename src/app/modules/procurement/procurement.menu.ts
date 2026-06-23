import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";
import { ProcurementDashboardComponent } from "./procurement-dashboard/procurement-dashboard.component";

export const procurementMenu: NavItem[] = [
    {
        navCap: 'Home',
    },
    {
        displayName: 'Dashboard',
        iconName: 'ti-dashboard',
        route: '/procurement/dashboard',
        component: ProcurementDashboardComponent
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
