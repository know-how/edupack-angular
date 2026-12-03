import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const hostelManagementMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/hostel-management',
    componentLoader: () => import('./hostel-dashboard/hostel-dashboard.component').then(m => m.HostelDashboardComponent)
  },
  {
    displayName: 'Hostel Management',
    iconName: 'ti-building',
    route: '/hostel-management/hostel-management',
    componentLoader: () => import('./all-hostels/all-hostels.component').then(m => m.AllHostelsComponent)
  },
  {
    displayName: 'Hostel Request',
    iconName: 'ti-clipboard',
    route: '/hostel-management/hostel-requests',
    componentLoader: () => import('./hostel-request-list/hostel-request-list.component').then(m => m.HostelRequestListComponent)
  },
  {
    displayName: 'Hostel History',
    iconName: 'ti-time',
    route: '/hostel-management/hostel-histories',
    componentLoader: () => import('./hostel-history-list/hostel-history-list.component').then(m => m.HostelHistoryListComponent)
  },
  {
    navCap: 'Settings',
  },
  {
    displayName: 'Hostel Room Categories',
    iconName: 'ti-home',
    route: '/hostel-management/categories',
    componentLoader: () => import('./hostel-category/hostel-category.component').then(m => m.HostelCategoryComponent)
  },
]
