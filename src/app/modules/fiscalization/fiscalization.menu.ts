import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const fiscalizationMenu: NavItem[] = [
  { navCap: 'Fiscalization' },
  { displayName: 'Dashboard', iconName: 'dashboard', route: '/fiscalization', componentLoader: () => import('../finance-shared/finance-pages').then(m => m.FiscalizationDashboardComponent) },
  { displayName: 'Fiscal Receipts', iconName: 'receipt_long', route: '/fiscalization/receipts', componentLoader: () => import('../finance-shared/finance-pages').then(m => m.FiscalReceiptsPageComponent) },
];
