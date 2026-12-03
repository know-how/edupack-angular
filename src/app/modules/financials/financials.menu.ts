import {NavItem} from "../../core/layout/sidenav/nav-item/nav-item";

export const financialsMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'home',
    route: '/financial-management',
    componentLoader: () => import('./financials.component').then(m => m.FinancialsComponent)
  },
  {
    navCap: 'Settings',
  },
  {
    displayName: 'System Currencies',
    iconName: 'currency_bitcoin',
    route: '/financial-management/system-currencies',
    componentLoader: () => import('./financial-currency/financial-currency.component').then(m => m.FinancialCurrencyComponent)
  },
]
