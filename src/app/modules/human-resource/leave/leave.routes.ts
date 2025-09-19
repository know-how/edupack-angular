import {RouterModule, Routes} from "@angular/router";
import {LeaveComponent} from "./leave.component";
import {NgModule} from "@angular/core";
import {LeaveTypeComponent} from "./leave-type/leave-type.component";
import {LeaveAttachmentTypeComponent} from "./leave-attachment-type/leave-attachment-type.component";
import {LeaveApprovalStageComponent} from "./leave-approval-stage/leave-approval-stage.component";
import {LeaveRequestComponent} from "./leave-request/leave-request.component";
import {LeaveCalendarComponent} from "./leave-calendar/leave-calendar.component";

export const leaveRoutes: Routes = [
  {path:"", component:LeaveComponent},
  {path:"leave-type", component:LeaveTypeComponent},
  {path:"leave-attachment-type", component:LeaveAttachmentTypeComponent},
  {path:"leave-approval-stages", component:LeaveApprovalStageComponent},
  {path:"leave-request", component:LeaveRequestComponent},
  {path:"leave-calendar", component:LeaveCalendarComponent},
]

@NgModule({
  imports: [RouterModule.forChild(leaveRoutes)],
  exports: [RouterModule],
})
export class LeaveRoutes { }












