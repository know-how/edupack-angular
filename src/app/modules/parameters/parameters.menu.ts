import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const parametersMenu: NavItem[] = [
    {
        navCap: 'Parameters',
    },
    {
        displayName: 'Dashboard',
        iconName: 'settings',
        route: '/parameters',
        componentLoader: () => import('./parameters.component').then(m => m.ParametersComponent)
    }
];
