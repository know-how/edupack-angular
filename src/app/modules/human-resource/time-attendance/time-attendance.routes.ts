import { Routes } from '@angular/router';

export const TIME_ATTENDANCE_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./time-attendance-list/time-attendance-list.component').then(m => m.TimeAttendanceListComponent)
    }
];
