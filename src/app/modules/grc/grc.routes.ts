import { Routes } from '@angular/router';
import { GrcDashboardComponent } from './grc-dashboard.component';
import { GrcComplianceRegisterComponent, GrcRiskRegisterComponent } from './grc-register.component';

export const grcRoutes: Routes = [
  { path: '', component: GrcDashboardComponent },
  { path: 'risks', component: GrcRiskRegisterComponent },
  { path: 'compliance', component: GrcComplianceRegisterComponent }
];
