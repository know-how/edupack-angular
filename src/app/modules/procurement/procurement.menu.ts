import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const procurementMenu: NavItem[] = [
    {
        navCap: 'Procurement',
    },
    {
        displayName: 'Dashboard',
        iconName: 'ti-dashboard',
        route: '/procurement/dashboard',
        componentLoader: () => import('./dashboard/procurement-dashboard.component').then(m => m.ProcurementDashboardComponent)
    },
    {
        displayName: 'Suppliers',
        iconName: 'ti-truck',
        route: '/procurement/suppliers',
        componentLoader: () => import('./suppliers/supplier-list.component').then(m => m.SupplierListComponent)
    },
    {
        displayName: 'Requisitions',
        iconName: 'ti-files',
        route: '/procurement/requisitions',
        componentLoader: () => import('./requisitions/requisition-list.component').then(m => m.RequisitionListComponent)
    },
    {
        displayName: 'RFQs',
        iconName: 'ti-comments',
        route: '/procurement/rfqs',
        componentLoader: () => import('./rfqs/rfq-list.component').then(m => m.RfqListComponent)
    },
    {
        displayName: 'Orders',
        iconName: 'ti-shopping-cart',
        route: '/procurement/orders',
        componentLoader: () => import('./orders/order-list.component').then(m => m.OrderListComponent)
    },
    {
        displayName: 'Variations',
        iconName: 'ti-exchange-vertical',
        route: '/procurement/variations',
        componentLoader: () => import('./variations/variation-list.component').then(m => m.VariationListComponent)
    },
    {
        displayName: 'Budget',
        iconName: 'ti-wallet',
        route: '/procurement/budget',
        componentLoader: () => import('./budget/procurement-budget.component').then(m => m.ProcurementBudgetComponent)
    }
];
