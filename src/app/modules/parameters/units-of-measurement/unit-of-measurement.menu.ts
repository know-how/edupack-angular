import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const unitOfMeasurementMenu: NavItem[] = [
    {
        navCap: 'Units of Measurement',
    },
    {
        displayName: 'Units of Measurement',
        iconName: 'straighten',
        route: '/parameters/units-of-measurement',
        componentLoader: () => import('./unit-of-measurement-list.component')
            .then(m => m.UnitOfMeasurementListComponent)
    }
];
