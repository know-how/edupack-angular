import { Routes } from '@angular/router';
import { ProjectDashboardComponent } from './project-dashboard.component';
import { ProjectPortfolioComponent } from './project-portfolio.component';
import {
  ProjectMilestoneListComponent,
  ProjectRiskListComponent,
  ProjectTaskListComponent
} from './project-work-items.component';

export const projectManagementRoutes: Routes = [
  { path: '', component: ProjectDashboardComponent },
  { path: 'portfolio', component: ProjectPortfolioComponent },
  { path: 'tasks', component: ProjectTaskListComponent },
  { path: 'milestones', component: ProjectMilestoneListComponent },
  { path: 'risks', component: ProjectRiskListComponent }
];
