import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const leaveMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard', // Standard icon for a module's main page
    route: '/human-resource/leave',
    componentLoader: () => import('./leave.component').then(m => m.LeaveComponent)
  },
  {
    displayName: 'Leave Requests',
    iconName: 'checklist_rtl', // Represents a list of requests needing action
    route: '/human-resource/leave/leave-request', // Corrected route for consistency
    componentLoader: () => import('./leave-request/leave-request.component').then(m => m.LeaveRequestComponent)
  },

  {
    displayName: 'Leave Calendar',
    iconName: 'event_busy', // Represents a list of requests needing action
    route: '/human-resource/leave/leave-calendar', // Corrected route for consistency
    componentLoader: () => import('./leave-calendar/leave-calendar.component').then(m => m.LeaveCalendarComponent)
  },

  // Changed "Settings Test" to a more professional "Configuration"
  {
    navCap: 'Configuration',
  },
  {
    displayName: 'Leave Types', // Pluralized for consistency
    iconName: 'event_available', // Represents different types of available leave days
    route: '/human-resource/leave/leave-type',
    componentLoader: () => import('./leave-type/leave-type.component').then(m => m.LeaveTypeComponent)
  },
  {
    displayName: 'Attachment Types', // Shortened for clarity
    iconName: 'attachment', // The universal icon for attachments
    route: '/human-resource/leave/leave-attachment-type',
    componentLoader: () => import('./leave-attachment-type/leave-attachment-type.component').then(m => m.LeaveAttachmentTypeComponent)
  },
  {
    displayName: 'Approval Stages', // Pluralized for consistency
    iconName: 'approval_delegation', // Perfectly represents a multi-stage approval process
    route: '/human-resource/leave/leave-approval-stages',
    componentLoader: () => import('./leave-approval-stage/leave-approval-stage.component').then(m => m.LeaveApprovalStageComponent)
  },

];
