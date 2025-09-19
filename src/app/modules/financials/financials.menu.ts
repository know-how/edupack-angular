import {NavItem} from "../../core/layout/sidenav/nav-item/nav-item";

export const financialsMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'home',
    route: '/financial-management'
  },
  {
    navCap: 'Settings',
  },
  {
    displayName: 'System Currencies',
    iconName: 'currency_bitcoin',
    route: '/financial-management/system-currencies'
  },
]
