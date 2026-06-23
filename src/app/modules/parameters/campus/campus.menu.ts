import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";
import { CampusComponent } from "./campus.component";

export const campusMenu: NavItem[] = [
    {
        navCap: 'Campus',
    },
    {
        displayName: 'Campuses',
        iconName: 'location_city',
        route: '/parameters/campus',
        component: CampusComponent
    }
];
