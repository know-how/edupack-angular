import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const campusMenu: NavItem[] = [
    {
        navCap: 'Campus',
    },
    {
        displayName: 'Campuses',
        iconName: 'location_city',
        route: '/parameters/campus',
        componentLoader: () => import('./campus.component').then(m => m.CampusComponent)
    }
];
