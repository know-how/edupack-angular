import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const assetManagementMenu: NavItem[] = [
  { navCap: 'Asset Management' },
  {
    displayName: 'Fixed Assets',
    iconName: 'inventory_2',
    route: '/assets',
    componentLoader: () => import('./asset-management.component').then(m => m.AssetManagementComponent)
  },
];
