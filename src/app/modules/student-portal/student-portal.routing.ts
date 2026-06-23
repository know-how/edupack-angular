import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentPortalComponent } from './student-portal.component';

const routes: Routes = [
    {
        path: '',
        component: StudentPortalComponent,
        children: [
            { path: 'dashboard', loadComponent: () => import('./pages/dashboard/student-dashboard.component').then(m => m.StudentDashboardComponent) },
            // Add more routes here (timetable, financials)
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class StudentPortalRoutingModule { }
