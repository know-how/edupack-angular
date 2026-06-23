import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";
import { CurrencyComponent } from "./currency.component";

export const currencyMenu: NavItem[] = [
    {
        navCap: 'Currency',
    },
    {
        displayName: 'Currencies',
        iconName: 'monetization_on',
        route: '/parameters/currency',
        component: CurrencyComponent
    }
];
