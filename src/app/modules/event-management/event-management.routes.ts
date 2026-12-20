import { Routes } from '@angular/router';

export const eventManagementRoutes: Routes = [
  { path: '', loadComponent: () => import('./event-dashboard.component').then(m => m.EventDashboardComponent) },
  { path: 'calendar', loadComponent: () => import('./event-calendar.component').then(m => m.EventCalendarComponent) },
  { path: 'list', loadComponent: () => import('./event-list.component').then(m => m.EventListComponent) },
  { path: 'registrations', loadComponent: () => import('./event-registrations.component').then(m => m.EventRegistrationsComponent) }
];
