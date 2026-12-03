import { NavItem } from '../../../core/layout/sidenav/nav-item/nav-item';

export const userManagementMenu: NavItem[] = [
    {
        displayName: 'User Management',
        iconName: 'manage_accounts',
        route: '/system/user-management',
        children: [
            {
                displayName: 'Active Users',
                route: '/system/user-management/active-users',
                iconName: 'people'
            },
            {
                displayName: 'Provision Users',
                route: '/system/user-management/provision-users',
                iconName: 'person_add'
            },
            {
                displayName: 'User Groups',
                route: '/system/user-management/user-groups',
                iconName: 'groups'
            }
        ]
    }
];
