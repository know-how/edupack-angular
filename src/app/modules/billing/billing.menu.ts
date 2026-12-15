import {NavItem} from "../../core/layout/sidenav/nav-item/nav-item";

export const billingMenu: NavItem[] = [
  {
    navCap: 'Billing',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: '/billing',
    componentLoader: () => import('./billing-dashboard/billing-dashboard.component').then(m => m.BillingDashboardComponent)
  },
  {
    displayName: 'Student Accounts',
    iconName: 'ti-id-badge',
    route: '/billing/accounts',
    componentLoader: () => import('./accounts/student-accounts.component').then(m => m.StudentAccountsComponent)
  },
  {
    displayName: 'Invoices',
    iconName: 'ti-receipt',
    route: '/billing/invoices',
    componentLoader: () => import('./invoices/invoices.component').then(m => m.InvoicesComponent)
  },
  {
    displayName: 'Credit Notes',
    iconName: 'ti-arrow-down-circle',
    route: '/billing/credit-notes',
    componentLoader: () => import('./credit-notes/credit-notes.component').then(m => m.CreditNotesComponent)
  },
  {
    displayName: 'Debit Notes',
    iconName: 'ti-arrow-up-circle',
    route: '/billing/debit-notes',
    componentLoader: () => import('./debit-notes/debit-notes.component').then(m => m.DebitNotesComponent)
  },
  {
    displayName: 'Payment Allocations',
    iconName: 'ti-wallet',
    route: '/billing/allocations',
    componentLoader: () => import('./allocations/payment-allocations.component').then(m => m.PaymentAllocationsComponent)
  },
  {
    displayName: 'Billing Runs',
    iconName: 'ti-loop',
    route: '/billing/runs',
    componentLoader: () => import('./runs/billing-runs.component').then(m => m.BillingRunsComponent)
  }
]
