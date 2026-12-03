import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const countryMenu: NavItem[] = [
    {
        navCap: 'Country',
    },
    {
        displayName: 'Countries',
        iconName: 'public',
        route: '/parameters/country',
        componentLoader: () => import('./country.component').then(m => m.CountryComponent)
    }
];
