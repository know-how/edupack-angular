import {NavItem} from "../../core/layout/sidenav/nav-item/nav-item";

export const systemSettingsMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/system-settings',
  },
  {
    displayName: 'User Management',
    iconName: 'ti-user',
    route: '/system-settings/system-settings-user-management',
  },
  {
    displayName: 'Group Management',
    iconName: 'ti-layers-alt',
    route: '/system-settings/system-settings-group-management',
  },
]
