import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const feesMenu: NavItem[] = [
  { navCap: 'Fees Management' },
  { displayName: 'Dashboard', iconName: 'dashboard', route: '/fees', componentLoader: () => import('../finance-shared/finance-pages').then(m => m.FeesDashboardComponent) },
  { displayName: 'Fee Items', iconName: 'receipt_long', route: '/fees/items', componentLoader: () => import('./pages/fee-items-page.component').then(m => m.FeeItemsPageComponent) },
  { displayName: 'Fee Structures', iconName: 'account_tree', route: '/fees/structures', componentLoader: () => import('./pages/fee-structures-page.component').then(m => m.FeeStructuresPageComponent) },
  { displayName: 'Discounts', iconName: 'percent', route: '/fees/discounts', componentLoader: () => import('./pages/discounts-page.component').then(m => m.DiscountsPageComponent) },
];
