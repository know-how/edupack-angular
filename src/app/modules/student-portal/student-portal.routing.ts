import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentPortalComponent } from './student-portal.component';

const routes: Routes = [
    {
        path: '',
        component: StudentPortalComponent,
        children: [
            { path: 'dashboard', loadComponent: () => import('./pages/dashboard/student-dashboard.component').then(m => m.StudentDashboardComponent) },
            { path: 'enrollments', loadComponent: () => import('./pages/enrollments/student-enrollment-list.component').then(m => m.StudentEnrollmentListComponent) },
            { path: 'hostel', loadComponent: () => import('./pages/hostel/student-hostel.component').then(m => m.StudentHostelComponent) },
            { path: 'modules', loadComponent: () => import('./lms/student-lms-modules.component').then(m => m.StudentLmsModulesComponent) },
            { path: 'assignments', loadComponent: () => import('./lms/student-lms-assignments.component').then(m => m.StudentLmsAssignmentsComponent) },
            { path: 'classrooms', loadComponent: () => import('./lms/student-lms-classrooms.component').then(m => m.StudentLmsClassroomsComponent) },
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
