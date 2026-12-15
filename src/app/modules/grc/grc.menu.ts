import { NavItem } from '../../core/layout/sidenav/nav-item/nav-item';

export const grcMenu: NavItem[] = [
  { navCap: 'Governance' },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: '/grc',
    componentLoader: () => import('./grc-dashboard.component').then(m => m.GrcDashboardComponent)
  },
  {
    displayName: 'Risk Register',
    iconName: 'warning',
    route: '/grc/risks',
    componentLoader: () => import('./grc-register.component').then(m => m.GrcRiskRegisterComponent)
  },
  {
    displayName: 'Compliance Register',
    iconName: 'verified_user',
    route: '/grc/compliance',
    componentLoader: () => import('./grc-register.component').then(m => m.GrcComplianceRegisterComponent)
  }
];
