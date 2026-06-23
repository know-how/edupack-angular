import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";
import { ParametersComponent } from "./parameters.component";

export const parametersMenu: NavItem[] = [
    {
        navCap: 'Parameters',
    },
    {
        displayName: 'Dashboard',
        iconName: 'settings',
        route: '/parameters',
        component: ParametersComponent
    }
];
