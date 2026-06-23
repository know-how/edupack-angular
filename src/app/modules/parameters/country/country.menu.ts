import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";
import { CountryComponent } from "./country.component";

export const countryMenu: NavItem[] = [
    {
        navCap: 'Country',
    },
    {
        displayName: 'Countries',
        iconName: 'public',
        route: '/parameters/country',
        component: CountryComponent
    }
];
