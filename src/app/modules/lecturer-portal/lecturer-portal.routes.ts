import { Routes } from '@angular/router';
import { LecturerDashboardComponent } from './lecturer-dashboard.component';
import { LecturerProfileListComponent } from './lecturer-profile-list.component';
import { LecturerAssignmentListComponent } from './lecturer-assignment-list.component';
import { LecturerContentComponent } from './lecturer-content.component';
import { LecturerLmsAssignmentsComponent } from './lecturer-lms-assignments.component';
import { LecturerClassroomsComponent } from './lecturer-classrooms.component';
import { LecturerReportsComponent } from './lecturer-reports.component';

export const lecturerPortalRoutes: Routes = [
  { path: '', component: LecturerDashboardComponent },
  { path: 'profiles', component: LecturerProfileListComponent },
  { path: 'assignments', component: LecturerAssignmentListComponent },
  { path: 'content', component: LecturerContentComponent },
  { path: 'assessments', component: LecturerLmsAssignmentsComponent },
  { path: 'classrooms', component: LecturerClassroomsComponent },
  { path: 'reports', component: LecturerReportsComponent }
];
