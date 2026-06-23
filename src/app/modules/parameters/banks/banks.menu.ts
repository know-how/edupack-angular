import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";
import { BanksComponent } from "./banks.component";

export const banksMenu: NavItem[] = [
    {
        navCap: 'Banks',
    },
    {
        displayName: 'Banks',
        iconName: 'account_balance',
        route: '/parameters/banks',
        component: BanksComponent
    }
];
