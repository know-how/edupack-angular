import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const assetManagementMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Asset Register',
    iconName: 'important_devices',
    route: '/human-resource/asset-management',
    componentLoader: () => import('./asset-management.component').then(m => m.AssetManagementComponent)
  },
];
