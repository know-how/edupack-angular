import { NavItem } from '../../core/layout/sidenav/nav-item/nav-item';

export const eventManagementMenu: NavItem[] = [
  { navCap: 'Event Management' },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: '/events',
    componentLoader: () => import('./event-dashboard.component').then(m => m.EventDashboardComponent)
  },
  {
    displayName: 'Calendar',
    iconName: 'calendar_month',
    route: '/events/calendar',
    componentLoader: () => import('./event-calendar.component').then(m => m.EventCalendarComponent)
  },
  {
    displayName: 'Events',
    iconName: 'event',
    route: '/events/list',
    componentLoader: () => import('./event-list.component').then(m => m.EventListComponent)
  },
  {
    displayName: 'Registrations',
    iconName: 'how_to_reg',
    route: '/events/registrations',
    componentLoader: () => import('./event-registrations.component').then(m => m.EventRegistrationsComponent)
  }
];
