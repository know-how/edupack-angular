import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const holidaysMenu: NavItem[] = [
    {
        navCap: 'Holidays',
    },
    {
        displayName: 'Holiday Definitions',
        iconName: 'event_note',
        route: '/parameters/holidays',
        componentLoader: () => import('./holiday.component').then(m => m.HolidayComponent)
    }
];
