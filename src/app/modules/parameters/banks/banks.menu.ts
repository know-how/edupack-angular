import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const banksMenu: NavItem[] = [
    {
        navCap: 'Banks',
    },
    {
        displayName: 'Banks',
        iconName: 'account_balance',
        route: '/parameters/banks',
        componentLoader: () => import('./banks.component').then(m => m.BanksComponent)
    }
];
