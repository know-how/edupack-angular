import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const voucherMenu: NavItem[] = [
  { navCap: 'Vouchers' },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: '/vouchers',
    componentLoader: () => import('./dashboard/voucher-dashboard.component').then(m => m.VoucherDashboardComponent)
  },
  {
    displayName: 'Vouchers',
    iconName: 'confirmation_number',
    route: '/vouchers/list',
    componentLoader: () => import('./vouchers/voucher-list.component').then(m => m.VoucherListComponent)
  },
  {
    displayName: 'Approval Stages',
    iconName: 'account_tree',
    route: '/vouchers/stages',
    componentLoader: () => import('./stages/voucher-stages.component').then(m => m.VoucherStagesComponent)
  },
  {
    displayName: 'Virements',
    iconName: 'swap_horiz',
    route: '/vouchers/virements',
    componentLoader: () => import('./virements/virement-list.component').then(m => m.VirementListComponent)
  },
  {
    displayName: 'Settings',
    iconName: 'settings',
    route: '/vouchers/settings',
    componentLoader: () => import('./settings/voucher-settings.component').then(m => m.VoucherSettingsComponent)
  },
];
