import { RouterModule, Routes } from "@angular/router";
import { SystemAdminComponent } from "../system-admin/system-admin.component";
import { GroupManagementComponent } from "../system-admin/group-management/group-management.component";
import { NgModule } from "@angular/core";
import { HumanResourceComponent } from "./human-resource.component";
import { recruitmentMenu } from "./recruitment/recruitment.menu";
import { payrollManagementMenu } from "./payroll/payroll-management.menu";
import { leaveMenu } from "./leave/leave.menu";
import { hrMenu } from "./hr/hr.menu";
import { engagementAndSatisfactionMenu } from "./engagement-and-satisfaction/engagement-and-satisfaction.menu";

export const humanResourceRoutes: Routes = [
  {
    path: "",
    component: HumanResourceComponent,
  },
  { path: "system-settings-group-management", component: GroupManagementComponent },
  {
    path: "hr",
    data: { menu: hrMenu },
    loadChildren: () => import('./hr/hr.module').then(m => m.HrModule)
  },
  {
    path: "recruitment",
    data: { menu: recruitmentMenu },
    loadChildren: () => import('./recruitment/recruitment.module').then(m => m.RecruitmentModule)
  },
  {
    path: "leave",
    data: { menu: leaveMenu },
    loadChildren: () => import('./leave/leave.module').then(m => m.LeaveModule)
  },
  {
    path: "payroll",
    data: { menu: payrollManagementMenu },
    loadChildren: () => import('./payroll/payroll-management.module').then(m => m.PayrollManagementModule)
  },
  {
    path: "time-attendance",
    loadChildren: () => import('./time-attendance/time-attendance.routes').then(m => m.TIME_ATTENDANCE_ROUTES)
  },
  {
    path: "asset-management",
    loadComponent: () => import('./asset-management/asset-management.component').then(m => m.AssetManagementComponent)
  },
  {
    path: "engagement-and-satisfaction",
    data: { menu: engagementAndSatisfactionMenu },
    loadChildren: () => import('./engagement-and-satisfaction/engagement-and-satisfaction.module').then(m => m.EngagementAndSatisfactionModule)
  }
];

@NgModule({
  imports: [RouterModule.forChild(humanResourceRoutes)],
  exports: [RouterModule],
})
export class HumanResourceRoutes { }
