import { NavItem } from '../../core/layout/sidenav/nav-item/nav-item';

export const securityMenu: NavItem[] = [
  { navCap: 'Security' },
  {
    displayName: 'Dashboard',
    iconName: 'shield',
    route: '/security',
    componentLoader: () => import('./pages/security-dashboard.component').then(m => m.SecurityDashboardComponent)
  },
  {
    displayName: 'Two-Factor Authentication',
    iconName: 'verified_user',
    route: '/security/two-factor',
    componentLoader: () => import('./pages/security-two-factor.component').then(m => m.SecurityTwoFactorComponent)
  },
  {
    displayName: 'Active Sessions',
    iconName: 'devices',
    route: '/security/sessions',
    componentLoader: () => import('./pages/security-sessions.component').then(m => m.SecuritySessionsComponent)
  },
  {
    displayName: 'Security Policies',
    iconName: 'policy',
    route: '/security/policy',
    componentLoader: () => import('./pages/security-policy.component').then(m => m.SecurityPolicyComponent)
  },
  {
    displayName: 'My Password',
    iconName: 'password',
    route: '/security/password',
    componentLoader: () => import('./pages/security-password.component').then(m => m.SecurityPasswordComponent)
  },
  {
    displayName: 'Password Reset Management',
    iconName: 'lock_reset',
    route: '/security/password-reset-management',
    componentLoader: () => import('./pages/password-change-requests.component').then(m => m.PasswordChangeRequestsComponent)
  },
  { navCap: 'Administration' },
  {
    displayName: 'User Security',
    iconName: 'manage_accounts',
    route: '/security/users',
    componentLoader: () => import('./pages/security-users.component').then(m => m.SecurityUsersComponent)
  },
  {
    displayName: 'Audit & System Health',
    iconName: 'monitor_heart',
    route: '/security/audit',
    componentLoader: () => import('./pages/security-audit.component').then(m => m.SecurityAuditComponent)
  }
];
