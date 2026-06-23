import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";
import { HolidayComponent } from "./holiday.component";

export const holidaysMenu: NavItem[] = [
    {
        navCap: 'Holidays',
    },
    {
        displayName: 'Holiday Definitions',
        iconName: 'event_note',
        route: '/parameters/holidays',
        component: HolidayComponent
    }
];
