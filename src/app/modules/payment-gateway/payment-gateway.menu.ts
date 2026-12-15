import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const paymentGatewayMenu: NavItem[] = [
  { navCap: 'Payment Gateway' },
  { displayName: 'Dashboard', iconName: 'dashboard', route: '/payment-gateway', componentLoader: () => import('../finance-shared/finance-pages').then(m => m.GatewayDashboardComponent) },
  { displayName: 'Transactions', iconName: 'credit_card', route: '/payment-gateway/transactions', componentLoader: () => import('../finance-shared/finance-pages').then(m => m.GatewayTransactionsPageComponent) },
];
