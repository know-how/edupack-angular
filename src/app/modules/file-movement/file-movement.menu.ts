import { NavItem } from '../../core/layout/sidenav/nav-item/nav-item';

export const fileMovementMenu: NavItem[] = [
  {
    displayName: 'Dashboard',
    iconName: 'ti-dashboard',
    route: '/file-movement',
    componentLoader: () => import('./dashboard/file-movement-dashboard.component').then(m => m.FileMovementDashboardComponent)
  },
  {
    displayName: 'Files',
    iconName: 'ti-folder',
    route: '/file-movement/files',
    componentLoader: () => import('./files/file-list.component').then(m => m.FileListComponent)
  },
  {
    displayName: 'Requests',
    iconName: 'ti-notepad',
    route: '/file-movement/requests',
    componentLoader: () => import('./requests/file-request-list.component').then(m => m.FileRequestListComponent)
  },
  {
    displayName: 'Transfers',
    iconName: 'ti-exchange-vertical',
    route: '/file-movement/transfers',
    componentLoader: () => import('./transfers/file-transfer-list.component').then(m => m.FileTransferListComponent)
  }
];
