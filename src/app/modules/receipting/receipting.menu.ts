import {NavItem} from "../../core/layout/sidenav/nav-item/nav-item";

export const receiptingMenu: NavItem[] = [
  {
    navCap: 'Receipting',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: '/receipts/dashboard',
    componentLoader: () => import('../finance-shared/finance-pages').then(m => m.ReceiptingDashboardComponent)
  },
  {
    displayName: 'Receipts',
    iconName: 'ti-receipt',
    route: '/receipts',
    componentLoader: () => import('./receipts/receipts.component').then(m => m.ReceiptsComponent)
  },
  {
    displayName: 'Payment Processing',
    iconName: 'ti-wallet',
    route: '/receipts/payment-processing',
    componentLoader: () => import('./payment-processing/payment-processing.component').then(m => m.PaymentProcessingComponent)
  }
]
