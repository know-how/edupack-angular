import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";
import { HostelDashboardComponent } from "./hostel-dashboard/hostel-dashboard.component";
import { AllHostelsComponent } from "./all-hostels/all-hostels.component";
import { HostelRequestListComponent } from "./hostel-request-list/hostel-request-list.component";
import { HostelHistoryListComponent } from "./hostel-history-list/hostel-history-list.component";
import { HostelCategoryComponent } from "./hostel-category/hostel-category.component";

export const hostelManagementMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/hostel-management',
    component: HostelDashboardComponent
  },
  {
    displayName: 'Hostel Management',
    iconName: 'ti-building',
    route: '/hostel-management/hostel-management',
    component: AllHostelsComponent
  },
  {
    displayName: 'Hostel Request',
    iconName: 'ti-clipboard',
    route: '/hostel-management/hostel-requests',
    component: HostelRequestListComponent
  },
  {
    displayName: 'Hostel History',
    iconName: 'ti-time',
    route: '/hostel-management/hostel-histories',
    component: HostelHistoryListComponent
  },
  {
    navCap: 'Settings',
  },
  {
    displayName: 'Hostel Room Categories',
    iconName: 'ti-home',
    route: '/hostel-management/categories',
    component: HostelCategoryComponent
  },
]
