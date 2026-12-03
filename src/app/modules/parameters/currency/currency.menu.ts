import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const currencyMenu: NavItem[] = [
    {
        navCap: 'Currency',
    },
    {
        displayName: 'Currencies',
        iconName: 'monetization_on',
        route: '/parameters/currency',
        componentLoader: () => import('./currency.component').then(m => m.CurrencyComponent)
    }
];
