import { Routes } from '@angular/router';
import { VoucherManagementComponent } from './voucher-management.component';

export const voucherManagementRoutes: Routes = [
  {
    path: '',
    component: VoucherManagementComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./dashboard/voucher-dashboard.component').then(m => m.VoucherDashboardComponent)
      },
      {
        path: 'list',
        loadComponent: () => import('./vouchers/voucher-list.component').then(m => m.VoucherListComponent)
      },
      {
        path: 'stages',
        loadComponent: () => import('./stages/voucher-stages.component').then(m => m.VoucherStagesComponent)
      },
      {
        path: 'virements',
        loadComponent: () => import('./virements/virement-list.component').then(m => m.VirementListComponent)
      },
      {
        path: 'settings',
        loadComponent: () => import('./settings/voucher-settings.component').then(m => m.VoucherSettingsComponent)
      }
    ]
  }
];
