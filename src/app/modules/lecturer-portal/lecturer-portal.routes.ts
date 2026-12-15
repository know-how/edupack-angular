import { Routes } from '@angular/router';
import { LecturerDashboardComponent } from './lecturer-dashboard.component';
import { LecturerProfileListComponent } from './lecturer-profile-list.component';
import { LecturerAssignmentListComponent } from './lecturer-assignment-list.component';

export const lecturerPortalRoutes: Routes = [
  { path: '', component: LecturerDashboardComponent },
  { path: 'profiles', component: LecturerProfileListComponent },
  { path: 'assignments', component: LecturerAssignmentListComponent }
];
