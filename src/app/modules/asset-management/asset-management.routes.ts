import { Routes } from '@angular/router';

export const assetManagementRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./asset-management.component').then(m => m.AssetManagementComponent)
  }
];
