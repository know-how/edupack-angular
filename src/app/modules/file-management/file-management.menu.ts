import {NavItem} from "../../core/layout/sidenav/nav-item/nav-item";

export const fileManagementMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/file-management',
  },
  {
    navCap: 'Settings',
  },
  {
    displayName: 'File Tag',
    iconName: 'ti-tag',
    route: '/file-tag-management',
  },
  {
    displayName: 'File Version',
    iconName: 'ti-tag',
    route: '/file-tag-management',
  },
  {
    displayName: 'File Categories',
    iconName: 'ti-tag',
    route: '/file-category-management',
  },
  {
    displayName: 'File Access Permissions',
    iconName: 'ti-check-box',
    route: '/file-tag-management',
  }
]
