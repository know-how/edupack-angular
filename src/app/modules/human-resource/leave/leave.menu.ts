import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";
import {HrComponent} from "../hr/hr.component";
import {LeaveComponent} from "./leave.component";
import {LeaveCalendarComponent} from "./leave-calendar/leave-calendar.component";
import {LeaveTypeComponent} from "./leave-type/leave-type.component";
import {LeaveAttachmentTypeComponent} from "./leave-attachment-type/leave-attachment-type.component";
import {LeaveApprovalStageComponent} from "./leave-approval-stage/leave-approval-stage.component";
import {LeaveRequestComponent} from "./leave-request/leave-request.component";

export const leaveMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard', // Standard icon for a module's main page
    route: '/human-resource/leave',
    component: LeaveComponent
  },
  {
    displayName: 'Leave Requests',
    iconName: 'checklist_rtl', // Represents a list of requests needing action
    route: '/human-resource/leave/leave-request', // Corrected route for consistency
    component: LeaveRequestComponent
  },

  {
    displayName: 'Leave Calendar',
    iconName: 'event_busy', // Represents a list of requests needing action
    route: '/human-resource/leave/leave-calendar', // Corrected route for consistency
    component: LeaveCalendarComponent
  },

  // Changed "Settings Test" to a more professional "Configuration"
  {
    navCap: 'Configuration',
  },
  {
    displayName: 'Leave Types', // Pluralized for consistency
    iconName: 'event_available', // Represents different types of available leave days
    route: '/human-resource/leave/leave-type',
    component: LeaveTypeComponent
  },
  {
    displayName: 'Attachment Types', // Shortened for clarity
    iconName: 'attachment', // The universal icon for attachments
    route: '/human-resource/leave/leave-attachment-type',
    component: LeaveAttachmentTypeComponent
  },
  {
    displayName: 'Approval Stages', // Pluralized for consistency
    iconName: 'approval_delegation', // Perfectly represents a multi-stage approval process
    route: '/human-resource/leave/leave-approval-stages',
    component: LeaveApprovalStageComponent
  },

];
