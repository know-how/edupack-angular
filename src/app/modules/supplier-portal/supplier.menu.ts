import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const supplierMenu: NavItem[] = [
  { navCap: 'Supplier Portal' },
  { displayName: 'Dashboard', iconName: 'dashboard', route: '/suppliers', componentLoader: () => import('../finance-shared/finance-pages').then(m => m.SuppliersDashboardComponent) },
  { displayName: 'Suppliers', iconName: 'store', route: '/suppliers/list', componentLoader: () => import('../finance-shared/finance-pages').then(m => m.SuppliersPageComponent) },
  { displayName: 'Quotations', iconName: 'request_quote', route: '/suppliers/quotations', componentLoader: () => import('../finance-shared/finance-pages').then(m => m.SupplierQuotationsPageComponent) },
];
