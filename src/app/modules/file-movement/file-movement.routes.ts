import { Routes } from '@angular/router';
import { FileMovementComponent } from './file-movement.component';

export const fileMovementRoutes: Routes = [
  {
    path: '',
    component: FileMovementComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/file-movement-dashboard.component').then(m => m.FileMovementDashboardComponent)
      },
      {
        path: 'files',
        loadComponent: () => import('./files/file-list.component').then(m => m.FileListComponent)
      },
      {
        path: 'requests',
        loadComponent: () => import('./requests/file-request-list.component').then(m => m.FileRequestListComponent)
      },
      {
        path: 'transfers',
        loadComponent: () => import('./transfers/file-transfer-list.component').then(m => m.FileTransferListComponent)
      }
    ]
  }
];
