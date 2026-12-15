import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const inventoryMenu: NavItem[] = [
  { navCap: 'Inventory' },
  {
    displayName: 'Inventory Management',
    iconName: 'warehouse',
    route: '/inventory',
    componentLoader: () => import('./inventory.component').then(m => m.InventoryManagementComponent)
  },
];
