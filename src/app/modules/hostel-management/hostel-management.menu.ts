import {NavItem} from "../../core/layout/sidenav/nav-item/nav-item";

export const hostelManagementMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/hostel-management',
  },
  {
    displayName: 'Hostel Management',
    iconName: 'ti-calendar',
    route: '/hostel-management/hostel-management',
  },
  {
    displayName: 'Hostel Request',
    iconName: 'ti-calendar',
    route: '/hostel-management/hostel-requests',
  },
  {
    displayName: 'Hostel History',
    iconName: 'ti-calendar',
    route: '/hostel-management/hostel-histories',
  },
  {
    navCap: 'Settings',
  },
  {
    displayName: 'Hostel Room Categories',
    iconName: 'ti-home',
    route: '/hostel-management/categories',
  },
]
