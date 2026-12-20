import { Routes } from '@angular/router';

export const securityRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/security-dashboard.component').then(m => m.SecurityDashboardComponent)
  },
  {
    path: 'two-factor',
    loadComponent: () => import('./pages/security-two-factor.component').then(m => m.SecurityTwoFactorComponent)
  },
  {
    path: 'sessions',
    loadComponent: () => import('./pages/security-sessions.component').then(m => m.SecuritySessionsComponent)
  },
  {
    path: 'policy',
    loadComponent: () => import('./pages/security-policy.component').then(m => m.SecurityPolicyComponent)
  },
  {
    path: 'password',
    loadComponent: () => import('./pages/security-password.component').then(m => m.SecurityPasswordComponent)
  },
  {
    path: 'users',
    loadComponent: () => import('./pages/security-users.component').then(m => m.SecurityUsersComponent)
  },
  {
    path: 'audit',
    loadComponent: () => import('./pages/security-audit.component').then(m => m.SecurityAuditComponent)
  },
  {
    path: 'password-reset-management',
    loadComponent: () => import('./pages/password-change-requests.component').then(m => m.PasswordChangeRequestsComponent)
  }
];
